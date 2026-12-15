import { Head } from "vite-react-ssg";
import { useLocation } from "react-router-dom";

import { SITE_URL } from "@/data/site";
import { DEFAULT_IMAGE, NOT_FOUND, PERSON_JSONLD, SEO } from "@/data/seo";

/**
 * Title, description, canonical URL, Open Graph and Twitter tags for the current
 * route, written into the prerendered HTML. The homepage also carries the Person
 * JSON-LD. Unknown paths get the not-found text and noindex.
 */
export default function Seo() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const page = SEO[path];
  const meta = page ?? NOT_FOUND;
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const image = `${SITE_URL}${DEFAULT_IMAGE.src}`;

  return (
    <Head>
      <html lang="en" />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {page ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}

      <meta property="og:type" content={path === "/" ? "profile" : "website"} />
      <meta property="og:site_name" content="Emmanuella Turkson" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(DEFAULT_IMAGE.w)} />
      <meta property="og:image:height" content={String(DEFAULT_IMAGE.h)} />
      <meta property="og:image:alt" content={DEFAULT_IMAGE.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={DEFAULT_IMAGE.alt} />

      {path === "/" && <script type="application/ld+json">{JSON.stringify(PERSON_JSONLD)}</script>}
    </Head>
  );
}
