import { EXPERIENCE, PERSON, PROJECTS, ROUTES, SITE_URL } from "@/data/site";
import riseStudy from "./caseStudies/rise";
import { FEATURE } from "@/components/site/CaseStudyFeature";

/**
 * Per-page title and description (Phase 6). Every line is taken from copy that is
 * already on the page; nothing here is new information.
 */
const NAME = PERSON.name;
const t = (page) => `${page} - ${NAME}`;

export const DEFAULT_IMAGE = { src: "/og/og-default.jpg", w: 1200, h: 630, alt: `${NAME}: Software Engineer and Product Designer` };

export const SEO = {
  [ROUTES.home]: {
    title: `${NAME} - Software Engineer & Product Designer`,
    description:
      "Computer Science student at Philander Smith University (May 2027). I build full-stack and ML systems and design for high-stakes decisions in clinical care, accessibility and money. Open to full-time roles · Starting 2027.",
  },
  [ROUTES.engineering]: {
    title: t("Engineering"),
    description:
      "I build full-stack applications and ML systems, and I test them as if they'll fail. Projects: Career Match, Decision Debt Tracker and Safeguard, plus work at Dell and Berkeley Lab.",
  },
  [ROUTES.design]: {
    title: t("Design"),
    description:
      "I design for high-stakes decisions in clinical care, accessibility and money. Case studies: Zoom accessibility redesign, Rise by Synchrony, MedEdge and Career Match.",
  },
  [ROUTES.experience]: {
    title: t("Experience"),
    description: "Internships at Dell Technologies, Lawrence Berkeley National Laboratory, the CFPB and HerTechTrail, plus projects, campus roles, education and skills.",
  },
  [ROUTES.about]: {
    title: t("About"),
    description: "I'm a Ghanaian technologist studying Computer Science at Philander Smith University. I design products and build them.",
  },
  [ROUTES.contact]: {
    title: t("Contact"),
    description: `Email ${PERSON.email}, or find me on LinkedIn and GitHub. Based in ${PERSON.location}.`,
  },
  [ROUTES.caseStudies.zoom]: { title: t("Zoom Accessibility Redesign"), description: FEATURE.zoom.description },
  [ROUTES.caseStudies.rise]: { title: t("Rise by Synchrony"), description: riseStudy.seo.description },
  [ROUTES.caseStudies.mededge]: { title: t("MedEdge"), description: FEATURE.mededge.description },
  [ROUTES.caseStudies.careerMatch]: { title: t("Career Match case study"), description: FEATURE["career-match"].description },
  [ROUTES.projects.careerMatch]: { title: t("Career Match"), description: PROJECTS.careerMatch.summary },
  [ROUTES.projects.decisionDebtTracker]: { title: t("Decision Debt Tracker"), description: PROJECTS.decisionDebtTracker.summary },
  [ROUTES.experienceDeepDives.dell]: { title: t("Dell Technologies"), description: EXPERIENCE.dell.summary },
  [ROUTES.experienceDeepDives.berkeleyLab]: { title: t("Berkeley Lab"), description: EXPERIENCE.berkeleyLab.summary },
};

export const NOT_FOUND = { title: t("Page not found"), description: "This page doesn't exist. Head back to the homepage." };

/** Person structured data (schema.org), from facts already on the site. */
export const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  url: SITE_URL,
  email: `mailto:${PERSON.email}`,
  jobTitle: "Software Engineer and Product Designer",
  image: `${SITE_URL}/og/og-default.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Little Rock", addressRegion: "AR", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.school },
  knowsAbout: ["Full-stack development", "Machine learning", "LLM evaluation", "UX research", "Product design", "Accessibility"],
  sameAs: [PERSON.linkedin, PERSON.github],
};
