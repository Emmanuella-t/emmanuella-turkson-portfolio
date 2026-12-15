import { useRef } from "react";
import { Link } from "react-router-dom";

import Hero from "@/sections/Hero";
import SectionPill from "@/components/site/SectionPill";
import CaseStudyFeature from "@/components/site/CaseStudyFeature";
import CertificateDeck from "@/components/site/CertificateDeck";
import useSectionMotion from "@/components/site/useSectionMotion";
import { SHELL, ResumeLinks } from "@/components/site/basics";
import { SectionHeading, TextLink, Track } from "@/components/site/editorial";
import { AWARDS, DESIGN_ORDER, FEATURED_EXPERIENCE, LOGOS, ROUTES } from "@/data/site";

const PILL_SECTIONS = [
  { id: "selected-work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const anchorStyle = { scrollMarginTop: "var(--site-header-height)" };

function ExperienceRow({ item }) {
  return (
    <li data-row className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.25fr)] md:py-10">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-brand-wine md:pt-2">{item.dates}</p>
      <div>
        <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05]">
          {item.company}
        </h3>
        <p className="mt-1.5 font-body text-[15px] text-brand-wine">
          {item.role} · {item.location}
        </p>
      </div>
      <div>
        <p className="font-body text-[16px] leading-relaxed text-brand-ink/85">{item.summary}</p>
        {item.deepDive && (
          <TextLink to={item.deepDive} className="mt-3 min-h-[44px]">
            Read the deep dive<span className="sr-only">: {item.shortCompany ?? item.company}</span>
          </TextLink>
        )}
      </div>
    </li>
  );
}

/* An organization's official logo on a small cream tile, unchanged. The text beside it names the org. */
function LogoTile({ org, size = "md" }) {
  const logo = LOGOS[org];
  if (!logo) return null;
  const box = size === "sm" ? "h-10 w-[6.5rem] px-2.5 py-2" : "h-14 w-[9.5rem] px-4 py-3";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-[6px] bg-brand-cream ${box}`}>
      <img src={logo.src} width={logo.w} height={logo.h} alt="" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
    </span>
  );
}

function Awards() {
  const [wins, ...rest] = AWARDS;
  return (
    <section
      id="awards"
      style={anchorStyle}
      aria-labelledby="awards-title"
      className="overflow-x-clip bg-brand-espresso py-[clamp(88px,12vw,150px)] text-brand-vellum"
    >
      <div className={SHELL}>
        <SectionHeading t="dark" eyebrow="Awards & honors" id="awards-title">
          Recognition
        </SectionHeading>

        <h3 className="mt-14 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">
          {wins.group}
        </h3>
        <ul className="mt-4 border-t border-brand-vellum/15">
          {wins.items.map((a) => (
            <li
              key={a.label}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 border-b border-brand-vellum/15 py-5 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:gap-x-8 md:py-6"
            >
              <p
                className={`col-span-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] md:col-span-1 ${
                  a.result === "Winner" ? "text-brand-goldlit" : "text-brand-vellum/70"
                }`}
              >
                {a.result}
              </p>
              <span data-mask className="block overflow-hidden pb-[0.1em]">
                <span
                  data-mask-inner
                  className="block font-display text-[clamp(1.6rem,3.6vw,3.25rem)] font-medium leading-[1.05]"
                >
                  {a.to ? (
                    <Link to={a.to} className="link-draw transition-colors duration-200 hover:text-brand-goldlit">
                      {a.name}
                      <span className="sr-only"> (Rise by Synchrony case study)</span>
                    </Link>
                  ) : (
                    a.name
                  )}
                </span>
              </span>
              <LogoTile org={a.org} />
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          {rest.map((g) => (
            <div key={g.group} data-award-group>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">
                {g.group}
              </h3>
              <ul className="mt-4 space-y-2.5 border-t border-brand-vellum/15 pt-4">
                {g.items.map((a) => (
                  <li key={a.label} className="flex items-center gap-4 font-body text-[16px] leading-snug text-brand-vellum/90">
                    {a.org && <LogoTile org={a.org} size="sm" />}
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 lg:mt-20">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">Certificates</h3>
          <CertificateDeck />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const scope = useRef(null);

  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream font-body text-brand-ink">
      <Hero />

      {/* Selected work: design case studies only, in the agreed order. */}
      <section
        id="selected-work"
        style={anchorStyle}
        aria-labelledby="work-title"
        className="bg-brand-cream py-[clamp(88px,12vw,150px)]"
      >
        <div className={SHELL}>
          <SectionHeading eyebrow="Selected work" id="work-title">
            Design <Track kind="design">case studies</Track>
          </SectionHeading>

          <div className="mt-[clamp(56px,8vw,96px)] space-y-[clamp(88px,12vw,160px)]">
            {DESIGN_ORDER.map((study, i) => (
              <CaseStudyFeature key={study.id} study={study} index={i} />
            ))}
          </div>

          <div className="mt-[clamp(72px,10vw,120px)] flex flex-wrap gap-x-10 gap-y-3 border-t border-brand-ink/15 pt-8">
            <TextLink to={ROUTES.design} className="min-h-[44px]">
              All design work
            </TextLink>
            <TextLink to={ROUTES.engineering} className="min-h-[44px]">
              Engineering projects
            </TextLink>
          </div>
        </div>
      </section>

      {/* Experience: editorial rows. */}
      <section
        id="experience"
        style={anchorStyle}
        aria-labelledby="experience-title"
        className="border-t border-brand-ink/10 bg-brand-cream py-[clamp(88px,12vw,150px)]"
      >
        <div className={SHELL}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Experience" id="experience-title">
              Where I&rsquo;ve <Track kind="design">worked</Track>
            </SectionHeading>
            <TextLink to={ROUTES.experience} className="min-h-[44px]">
              Full experience
            </TextLink>
          </div>

          <ul className="mt-12 divide-y divide-brand-ink/15 border-y border-brand-ink/15">
            {FEATURED_EXPERIENCE.map((item) => (
              <ExperienceRow key={item.id} item={item} />
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-1">
            <ResumeLinks which="swe" />
            <ResumeLinks which="ux" />
          </div>
        </div>
      </section>

      <Awards />

      <SectionPill sections={PILL_SECTIONS} showAfter="selected-work" />
    </div>
  );
}
