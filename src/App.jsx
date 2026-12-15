import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import PageNotFound from '@/components/PageNotFound';
import ScrollToTop from '@/components/ScrollToTop';
import SmoothScroll from '@/components/site/SmoothScroll';

import Home from '@/sections/pages/Home';
import Experience from '@/sections/pages/Experience';
import About from '@/sections/pages/About';
import Contact from '@/sections/pages/Contact';

import Engineering from '@/pages/Engineering';
import Design from '@/pages/Design';
import ProjectPage from '@/pages/ProjectPage';
import ExperienceDeepDive from '@/pages/ExperienceDeepDive';
import ZoomRedesign from '@/pages/ZoomRedesign';
import MEDEdge from '@/pages/MEDEdge';
import RiseBySynchrony from '@/pages/RiseBySynchrony';
import CareerMatch from '@/pages/CareerMatch';

import { LEGACY_REDIRECTS, ROUTES } from '@/data/site';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <SmoothScroll />
      <Layout>
        <Routes>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.engineering} element={<Engineering />} />
          <Route path={ROUTES.design} element={<Design />} />
          <Route path={ROUTES.experience} element={<Experience />} />
          <Route path={ROUTES.about} element={<About />} />
          <Route path={ROUTES.contact} element={<Contact />} />

          <Route path={ROUTES.caseStudies.mededge} element={<MEDEdge />} />
          <Route path={ROUTES.caseStudies.zoom} element={<ZoomRedesign />} />
          <Route path={ROUTES.caseStudies.rise} element={<RiseBySynchrony />} />
          <Route path={ROUTES.caseStudies.careerMatch} element={<CareerMatch />} />

          <Route path={ROUTES.projects.careerMatch} element={<ProjectPage id="career-match" />} />
          <Route path={ROUTES.projects.decisionDebtTracker} element={<ProjectPage id="decision-debt-tracker" />} />

          <Route path={ROUTES.experienceDeepDives.dell} element={<ExperienceDeepDive id="dell" />} />
          <Route path={ROUTES.experienceDeepDives.berkeleyLab} element={<ExperienceDeepDive id="berkeley-lab" />} />

          {/* Server-side 301s live in vercel.json; these cover in-app navigation. */}
          {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
