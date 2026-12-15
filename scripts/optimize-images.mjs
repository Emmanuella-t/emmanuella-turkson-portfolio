/**
 * Image optimizer for the Rise and MedEdge case studies.
 *
 *   npm run images            # convert anything new or changed
 *   npm run images -- --force # rebuild every variant
 *
 * For each source listed in scripts/image-sources.json it writes WebP variants to
 * public/opt/<slug>-<width>.webp and records them in src/data/imageManifest.json,
 * which <Img> (src/components/site/Img.jsx) reads to build srcset. The original
 * files stay where they are, so nothing breaks if a source isn't in the manifest.
 *
 * - Photos and screenshots (PNG/JPEG): WebP variants at the widths below, never
 *   wider than the original (and never above 2560px).
 * - SVGs that are mostly an embedded photo ("raster" in image-sources.json):
 *   rasterised at 2x, then treated like a PNG.
 * - Real vector SVGs ("vector"): kept as SVG, optimised in place with SVGO.
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { optimize } from "svgo";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC, "opt");
const MANIFEST = path.join(ROOT, "src", "data", "imageManifest.json");
const SOURCES = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "image-sources.json"), "utf8"));

const WIDTHS = [480, 800, 1200, 1600, 2000, 2560];
const MAX_W = 2560;
const force = process.argv.includes("--force");

// Short, URL-safe names (Windows caps paths at 260 characters): the file's own name,
// trimmed, plus a hash of the full path so two files with the same name never collide.
const slugOf = (p) => {
  const base = path.basename(p).replace(/\.[a-z0-9]+$/i, "").normalize("NFKD")
    .replace(/[^\w]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase().slice(0, 40);
  const hash = createHash("sha1").update(p).digest("hex").slice(0, 6);
  return `${base}-${hash}`;
};

const kb = (n) => `${Math.round(n / 1024)} KB`;
fs.mkdirSync(OUT_DIR, { recursive: true });
const manifest = {};
const report = [];

for (const [src, kind = "photo"] of Object.entries(SOURCES)) {
  const file = path.join(PUBLIC, decodeURI(src));
  if (!fs.existsSync(file)) {
    console.warn("missing:", src);
    continue;
  }
  const before = fs.statSync(file).size;

  if (kind === "vector") {
    const svg = fs.readFileSync(file, "utf8");
    const { data } = optimize(svg, {
      path: file,
      multipass: true,
      floatPrecision: 2,
      plugins: ["preset-default"],
    });
    if (data.length < svg.length) fs.writeFileSync(file, data);
    report.push([src, before, Math.min(before, data.length), "svg (optimised)"]);
    continue;
  }

  // Rasterise SVGs at 2x so text and edges stay crisp; read rasters as they are.
  // Read with Node and hand sharp the bytes: libvips can't open Windows paths over 260 chars.
  const buf = fs.readFileSync(file);
  const load = () => (kind === "raster" ? sharp(buf, { density: 192 }) : sharp(buf));
  const input = load();
  const meta = await input.metadata();
  const natural = meta.width;
  const top = Math.min(natural, MAX_W);
  const widths = [...new Set([...WIDTHS.filter((w) => w < top), top])];
  const slug = slugOf(src);
  const isPng = kind === "raster" || /\.png$/i.test(src);

  let largest = 0;
  for (const w of widths) {
    const out = path.join(OUT_DIR, `${slug}-${w}.webp`);
    const stale = !fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(file).mtimeMs;
    if (force || stale) {
      await load()
        .resize({ width: w, withoutEnlargement: true })
        // Screenshots and cutouts carry text and hard edges: higher quality keeps them clean.
        .webp(isPng ? { quality: 88, alphaQuality: 95, smartSubsample: true, effort: 5 } : { quality: 82, effort: 5 })
        .toFile(out);
    }
    if (w === top) largest = fs.statSync(out).size;
  }
  // Sizes as a browser would see them (CSS pixels): rasterised SVGs keep their 1x size.
  const scale = kind === "raster" ? 0.5 : 1;
  manifest[src] = {
    w: Math.round(natural * scale),
    h: Math.round(meta.height * scale),
    b: `/opt/${slug}`,
    v: widths,
  };
  report.push([src, before, largest, `webp ${widths.join("/")}`]);
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");

let tb = 0, ta = 0;
for (const [src, b, a, note] of report.sort((x, y) => y[1] - x[1])) {
  tb += b; ta += a;
  console.log(`${kb(b).padStart(9)} -> ${kb(a).padStart(8)}  ${note.padEnd(34)} ${src}`);
}
console.log(`TOTAL ${kb(tb)} -> ${kb(ta)} (largest variant each)`);
