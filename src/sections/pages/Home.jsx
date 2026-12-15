import React, { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Hero from "@/sections/Hero";
import SectionPill from "@/components/site/SectionPill";
import { SHELL, ResumeLinks } from "@/components/site/basics";
import { Eyebrow, MetaStrip, SectionHeading, TextLink, Track } from "@/components/site/editorial";
import { AWARDS, DESIGN_ORDER, FEATURED_EXPERIENCE, ROUTES } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Homepage copy for each featured case study. Facts (titles, strips, outcomes)
 * come from site.js; only the headline styling and short description live here.
 * Each headline is set in capitals with one italic serif phrase (brief, section 9).
 */
const FEATURE = {
  zoom: {
    headline: ["Zoom ", { i: "accessibility" }, " redesign"],
    kicker: "Accessibility · Concept redesign",
    description:
      "A redesign of Zoom's accessibility experience for Deaf and hard-of-hearing users, centered on captions, sign-language support and meeting controls.",
    image: { src: "/home/zoom.webp", w: 1024, h: 768 },
  },
  rise: {
    headline: ["Rise ", { i: "by Synchrony" }],
    kicker: "Fintech · Student credit",
    description:
      "A student credit-building experience that brings guidance to consequential financial decisions while keeping students in control.",
    image: { src: "/home/rise.webp", w: 1600, h: 900 },
  },
  mededge: {
    headline: ["Med", { i: "Edge" }],
    kicker: "Pitch competition project · TMCF The Pitch · Healthcare AI",
    description:
      "An AI-assisted clinical workspace that helps clinicians review patient context, spot risk and evaluate guidance without losing control of care decisions.",
    image: { src: "/home/mededge.webp", w: 1600, h: 900 },
  },
  "career-match": {
    headline: ["Career ", { i: "Match" }],
    kicker: "AI product · Personal project",
    description:
      "Explainable resume-to-job matching that moves beyond keyword overlap toward semantic understanding, with honest evaluation and failure analysis.",
    image: { src: "/home/career-match.webp", w: 1448, h: 1086 },
  },
};

const PILL_SECTIONS = [
  { id: "selected-work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const anchorStyle = { scrollMarginTop: "var(--site-header-height)" };

function Headline({ parts }) {
  return parts.map((p, i) =>
    typeof p === "string" ? (
      <React.Fragment key={i}>{p}</React.Fragment>
    ) : (
      <em key={i} className="font-medium italic">
        {p.i}
      </em>
    ),
  );
}

function CaseStudyFeature({ study, index }) {
  const f = FEATURE[study.id];
  const flip = index % 2 === 1;
  return (
    <article data-feature className="grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-14">
      {/* The picture repeats the title link, so it is skipped by keyboard and screen readers. */}
      <Link
        to={study.to}
        tabIndex={-1}
        aria-hidden="true"
        className={`feature-frame group block overflow-hidden rounded-[6px] bg-brand-ink/5 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <img
          data-feature-img
          src={f.image.src}
          width={f.image.w}
          height={f.image.h}
          alt=""
          loading="lazy"
          decoding="async"
          className="feature-img block h-auto w-full"
        />
      </Link>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <Eyebrow>{f.kicker}</Eyebrow>
        <h3 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.01em]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              <Link to={study.to} className="feature-title">
                <Headline parts={f.headline} />
              </Link>
            </span>
          </span>
        </h3>
        <p className="mt-5 max-w-[34rem] font-body text-[16px] leading-relaxed text-brand-ink/80">{f.description}</p>
        <MetaStrip
          className="mt-7"
          items={[
            { label: "Role", value: study.strip.role },
            { label: "Project", value: study.strip.project },
            { label: "Outcome", value: study.strip.outcome },
          ]}
        />
        <TextLink to={study.to} className="mt-7 min-h-[44px]">
          Read the case study<span className="sr-only">: {study.title}</span>
        </TextLink>
      </div>
    </article>
  );
}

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

function Awards() {
  const [wins, ...rest] = AWARDS;
  return (
    <section
      id="awards"
      style={anchorStyle}
      aria-labelledby="awards-title"
      className="bg-brand-espresso py-[clamp(88px,12vw,150px)] text-brand-vellum"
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
            <li key={a.label} className="border-b border-brand-vellum/15 py-5 md:py-6">
              <span data-mask className="block overflow-hidden pb-[0.1em]">
                <span
                  data-mask-inner
                  className="block font-display text-[clamp(1.6rem,3.6vw,3.25rem)] font-medium leading-[1.05]"
                >
                  {a.to ? (
                    <Link to={a.to} className="link-draw transition-colors duration-200 hover:text-brand-goldlit">
                      {a.label}
                      <span className="sr-only"> (Rise by Synchrony case study)</span>
                    </Link>
                  ) : (
                    a.label
                  )}
                </span>
              </span>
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
                  <li key={a.label} className="font-body text-[16px] leading-snug text-brand-vellum/90">
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const scope = useRef(null);

  // Section motion (brief, section 10). Content is visible in the HTML; hidden
  // starting states are set here only, and only when motion is allowed.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        ({ conditions }) => {
          if (!conditions.motion) return;

          // Headlines rise through a mask, once.
          gsap.utils.toArray("[data-mask-inner]").forEach((el) => {
            gsap.from(el, {
              yPercent: 105,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
            });
          });

          // Case study pictures enter through a clipping reveal, then drift slower than the text.
          gsap.utils.toArray("[data-feature]").forEach((article) => {
            const frame = article.querySelector(".feature-frame");
            const img = article.querySelector("[data-feature-img]");
            gsap.from(frame, {
              clipPath: "inset(18% 0% 18% 0%)",
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: frame, start: "top 85%", once: true },
            });
            if (conditions.desktop) {
              gsap.fromTo(
                img,
                { yPercent: -4, scale: 1.1 },
                {
                  yPercent: 4,
                  scale: 1.1,
                  ease: "none",
                  scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            }
          });

          // Experience rows stagger in.
          ScrollTrigger.batch("[data-row]", {
            start: "top 88%",
            once: true,
            onEnter: (rows) =>
              gsap.from(rows, { autoAlpha: 0, y: 24, duration: 0.7, ease: "power2.out", stagger: 0.1 }),
          });

          // Smaller award groups follow the headline reveal.
          ScrollTrigger.batch("[data-award-group]", {
            start: "top 90%",
            once: true,
            onEnter: (groups) =>
              gsap.from(groups, { autoAlpha: 0, y: 18, duration: 0.6, ease: "power2.out", stagger: 0.08 }),
          });
        },
      );
    },
    { scope },
  );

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
