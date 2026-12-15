import { forwardRef } from "react";
import { Head } from "vite-react-ssg";
import { motion } from "framer-motion";

import manifest from "@/data/imageManifest.json";

/*
 * Drop-in <img> for case-study images.
 * - If the source has WebP variants (npm run images -> imageManifest.json), it serves
 *   them through srcset; otherwise it renders the original untouched.
 * - Lazy by default. `priority` marks the one above-the-fold image: eager, high fetch
 *   priority, and a <link rel="preload"> in the prerendered <head>.
 * - It adds the source's natural width/height (the size the original file gave the browser)
 *   unless the caller passes its own, and never adds styles, so layout stays as before.
 */
const lookup = (src) => {
  if (typeof src !== "string") return null;
  try {
    return manifest[decodeURI(src)] || manifest[src] || null;
  } catch {
    return manifest[src] || null;
  }
};

export const imgSources = (src) => {
  const m = lookup(src);
  if (!m) return null;
  const srcSet = m.v.map((w) => `${m.b}-${w}.webp ${w}w`).join(", ");
  // Fallback for browsers that ignore srcset: the variant nearest the original's 1x size.
  const fallbackW = m.v.find((w) => w >= Math.min(m.w, 1600)) ?? m.v[m.v.length - 1];
  return { src: `${m.b}-${fallbackW}.webp`, srcSet, width: m.w, height: m.h };
};

const Img = forwardRef(function Img(
  { src, srcSet, sizes, loading, decoding = "async", priority = false, ...rest },
  ref
) {
  const opt = srcSet ? null : imgSources(src);
  // Lazy by default only for optimised sources; anything else keeps the caller's behaviour.
  const mode = loading ?? (priority ? "eager" : opt ? "lazy" : undefined);
  // "auto" lets lazy images pick a variant from their laid-out width; browsers without
  // it (and eager images) fall back to the viewport width.
  const finalSizes = sizes ?? (opt ? (mode === "lazy" ? "auto, 100vw" : "100vw") : undefined);
  const extra = priority ? { fetchpriority: "high" } : {}; // React 18 only knows the lowercase attribute

  return (
    <>
      {priority && opt ? (
        <Head>
          <link rel="preload" as="image" href={opt.src} imageSrcSet={opt.srcSet} imageSizes={finalSizes} {...extra} />
        </Head>
      ) : null}
      <img
        ref={ref}
        src={opt ? opt.src : src}
        srcSet={opt ? opt.srcSet : srcSet}
        sizes={finalSizes}
        loading={mode}
        decoding={decoding}
        // The original file's own size, exactly what the browser used to lay it out before.
        // sizes="auto" needs it too: without width/height, Chrome sizes the box as 300x150.
        width={opt ? opt.width : undefined}
        height={opt ? opt.height : undefined}
        data-opt={opt ? "" : undefined}
        {...extra}
        {...rest}
      />
    </>
  );
});

export default Img;

/** framer-motion version of Img, for the places that used <motion.img>. */
export const MotionImg = motion.create(Img);
