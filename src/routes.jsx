import { Navigate, Outlet } from "react-router-dom";

import Layout from "@/components/Layout";
import PageNotFound from "@/components/PageNotFound";
import ScrollToTop from "@/components/ScrollToTop";
import Seo from "@/components/Seo";
import SmoothScroll from "@/components/site/SmoothScroll";
import CareerMatchTransition from "@/components/career-match-project/CareerMatchTransition";
import DecisionDebtTransition from "@/components/ddt-project/DecisionDebtTransition";
import { MotionHydration } from "@/lib/motion";

import { LEGACY_REDIRECTS, ROUTES } from "@/data/site";

function Root() {
  return (
    <>
      <Seo />
      <ScrollToTop />
      <SmoothScroll />
      <CareerMatchTransition />
      <DecisionDebtTransition />
      <Layout>
        <MotionHydration>
          <Outlet />
        </MotionHydration>
      </Layout>
    </>
  );
}

/*
 * Each page is its own chunk (route `lazy`), so a visitor downloads only the page they open.
 * vite-react-ssg loads the matched page's chunk before hydrating, so the prerendered HTML
 * hydrates without a flash. Pages that need an id get a small wrapper.
 */
const page = (load, props) => () =>
  load().then(({ default: Page }) => ({ Component: props ? () => <Page {...props} /> : Page }));

/** Pages that are prerendered to static HTML (vite-react-ssg), in sitemap order. */
export const PAGES = [
  [ROUTES.home, page(() => import("@/sections/pages/Home"))],
  [ROUTES.engineering, page(() => import("@/pages/Engineering"))],
  [ROUTES.design, page(() => import("@/pages/Design"))],
  [ROUTES.experience, page(() => import("@/sections/pages/Experience"))],
  [ROUTES.about, page(() => import("@/sections/pages/About"))],
  [ROUTES.contact, page(() => import("@/sections/pages/Contact"))],
  [ROUTES.projects.careerMatch, page(() => import("@/pages/CareerMatchProject"))],
  [ROUTES.projects.decisionDebtTracker, page(() => import("@/pages/DecisionDebtProject"))],
  [ROUTES.caseStudies.zoom, page(() => import("@/pages/ZoomRedesign"))],
  [ROUTES.caseStudies.rise, page(() => import("@/pages/RiseBySynchrony"))],
  [ROUTES.caseStudies.mededge, page(() => import("@/pages/MEDEdge"))],
  [ROUTES.caseStudies.careerMatch, page(() => import("@/pages/CareerMatch"))],
  [ROUTES.experienceDeepDives.dell, page(() => import("@/pages/ExperienceDeepDive"), { id: "dell" })],
  [ROUTES.experienceDeepDives.berkeleyLab, page(() => import("@/pages/ExperienceDeepDive"), { id: "berkeley-lab" })],
];

export const routes = [
  {
    path: "/",
    element: <Root />,
    children: [
      ...PAGES.map(([path, lazy]) => (path === "/" ? { index: true, lazy } : { path: path.slice(1), lazy })),
      // Server-side 301s live in vercel.json; these cover in-app navigation.
      ...Object.entries(LEGACY_REDIRECTS).map(([from, to]) => ({ path: from.slice(1), element: <Navigate to={to} replace /> })),
      // Prerendered as 404.html, which Vercel serves (with a 404 status) for unknown paths.
      { path: "404", element: <PageNotFound /> },
      { path: "*", element: <PageNotFound /> },
    ],
  },
];
