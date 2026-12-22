/**
 * Fails the build if the vendored Decision Debt Tracker logic differs from its manifest.
 * The files in src/vendor/decision-debt-tracker/lib are byte-for-byte copies of web/lib
 * at the pinned commit; the manifest holds their SHA-256 hashes.
 */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..", "src", "vendor", "decision-debt-tracker");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
const bad = [];
for (const [file, hash] of Object.entries(manifest.files)) {
  const local = path.join(root, "lib", file.replace(/^web\/lib\//, ""));
  const got = fs.existsSync(local) ? createHash("sha256").update(fs.readFileSync(local)).digest("hex") : "missing";
  if (got !== hash) bad.push(`${file}: ${got === "missing" ? "missing" : "changed"}`);
}
if (bad.length) {
  console.error(`Decision Debt Tracker vendor check failed (commit ${manifest.commit.slice(0, 7)}):\n  ${bad.join("\n  ")}`);
  process.exit(1);
}
console.log(`Decision Debt Tracker logic: ${Object.keys(manifest.files).length} files match commit ${manifest.commit.slice(0, 7)}.`);
