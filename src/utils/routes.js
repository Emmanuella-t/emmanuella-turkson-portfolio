import { ROUTES } from "@/data/site";

/** Legacy page names still used by older components -> current paths. */
const PAGE_PATHS = {
  home: ROUTES.home,
  work: ROUTES.design,
  design: ROUTES.design,
  engineering: ROUTES.engineering,
  experience: ROUTES.experience,
  about: ROUTES.about,
  contact: ROUTES.contact,
  mededge: ROUTES.caseStudies.mededge,
  zoomredesign: ROUTES.caseStudies.zoom,
  careermatch: ROUTES.caseStudies.careerMatch,
};

/**
 * Resolve a page name ("MEDEdge", "Work") or a path ("/case-studies/mededge")
 * to the current URL. Paths pass through unchanged.
 */
export function createPageUrl(pageName) {
  if (!pageName) return ROUTES.home;
  if (pageName.startsWith("/")) return pageName;
  const key = pageName.toLowerCase().replace(/[\s-]/g, "");
  if (PAGE_PATHS[key]) return PAGE_PATHS[key];
  return "/" + pageName.toLowerCase().replace(/ /g, "-");
}
