import { useRef } from "react";

import { PageIntro, ResumeLinks, SHELL } from "@/components/site/basics";
import { SectionHeading, TextLink, Track } from "@/components/site/editorial";
import { ProjectFeature } from "@/components/site/engineering";
import CertificateShowcase from "@/components/site/CertificateShowcase";
import useSectionMotion from "@/components/site/useSectionMotion";
import { EXPERIENCE, PROJECTS, ROUTES } from "@/data/site";

/* Brief, section 4: projects first ("View my work"), then experience. No other items. */
const PROJECTS_SHOWN = [
  { project: PROJECTS.careerMatch, kicker: "Full-stack ML product · March 2026", image: { src: "/home/career-match.webp", w: 1448, h: 1086 } },
  { project: PROJECTS.decisionDebtTracker, kicker: "Web app + Python CLI · October 2026", image: { src: "/project-shots/decision-debt-tracker.webp", w: 1440, h: 900 } },
  { project: PROJECTS.safeguard, kicker: "Educational website", image: { src: "/project-shots/safeguard.webp", w: 1440, h: 900 } },
];
// CFPB restored at Emmanuella's request (2026-12-15), shown with its acronym.
const EXPERIENCE_SHOWN = [
  { e: EXPERIENCE.dell },
  { e: EXPERIENCE.berkeleyLab },
  { e: EXPERIENCE.cfpb, name: "Consumer Financial Protection Bureau (CFPB)" },
];

function ExperienceEntry({ e, name }) {
  return (
    <li data-row className="grid gap-x-10 gap-y-4 py-10 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)] md:py-12">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-brand-goldlit md:pt-2">{e.dates}</p>
      <div>
        <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.05] text-brand-vellum">
          {name ?? e.company}
        </h3>
        <p className="mt-2 font-body text-[15px] text-brand-vellum/75">
          {e.role} · {e.location}
        </p>
      </div>
      <div>
        <ul className="space-y-3 font-body text-[16px] leading-relaxed text-brand-vellum/85">
          {e.bullets.map((b) => (
            <li key={b} className="border-l border-brand-vellum/20 pl-4">
              {b}
            </li>
          ))}
        </ul>
        {e.methods && (
          <ul aria-label="Methods" className="mt-5 flex flex-wrap gap-2">
            {e.methods.map((m) => (
              <li key={m} className="rounded-full border border-brand-vellum/20 px-3 py-1 font-mono text-[11.5px] text-brand-vellum/85">
                {m}
              </li>
            ))}
          </ul>
        )}
        {e.deepDive && (
          <TextLink t="dark" to={e.deepDive} className="mt-5 min-h-[44px]">
            Read the deep dive<span className="sr-only">: {e.shortCompany ?? e.company}</span>
          </TextLink>
        )}
      </div>
    </li>
  );
}

export default function Engineering() {
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-espresso text-brand-vellum">
      <PageIntro eyebrow="Software engineering · ML/AI · Data" t="dark" title={<Track kind="eng" className="text-[0.72em]">Engineering</Track>}>
        <p>
          I build full-stack applications and ML systems, and I test them as if they'll fail. At Dell, I
          benchmarked four LLMs for command-injection detection across 10,000+ CLI sessions. My own projects
          ship with test suites and honest evaluations.
        </p>
        <ResumeLinks which="swe" tone="dark" className="mt-8" />
      </PageIntro>

      <section aria-labelledby="projects-title" className="border-t border-brand-vellum/10 py-[clamp(80px,11vw,140px)]">
        <div className={SHELL}>
          <SectionHeading t="dark" eyebrow="Projects" id="projects-title">
            View my <Track kind="eng">work</Track>
          </SectionHeading>
          <div className="mt-[clamp(56px,8vw,96px)] space-y-[clamp(88px,12vw,150px)]">
            {PROJECTS_SHOWN.map((p, i) => (
              <ProjectFeature key={p.project.id} index={i} {...p} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="eng-experience-title" className="border-t border-brand-vellum/10 py-[clamp(80px,11vw,140px)]">
        <div className={SHELL}>
          <SectionHeading t="dark" eyebrow="Experience" id="eng-experience-title">
            Engineering <Track kind="eng">experience</Track>
          </SectionHeading>
          <ul className="mt-10 divide-y divide-brand-vellum/15 border-y border-brand-vellum/15">
            {EXPERIENCE_SHOWN.map((x) => (
              <ExperienceEntry key={x.e.id} {...x} />
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-10">
            <TextLink t="dark" to={ROUTES.experience} className="min-h-[44px]">
              Full experience
            </TextLink>
            <TextLink t="dark" to={ROUTES.design} className="min-h-[44px]">
              Design case studies
            </TextLink>
          </div>
        </div>
      </section>

      <CertificateShowcase />
    </div>
  );
}
