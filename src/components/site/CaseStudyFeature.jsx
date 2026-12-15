import React from "react";
import { Link } from "react-router-dom";
import { Eyebrow, MetaStrip, TextLink } from "./editorial";
import { Todo } from "./basics";

/*
 * Homepage copy for each featured case study. Facts (titles, strips, outcomes)
 * come from site.js; only the headline styling and short description live here.
 * Each headline is set in capitals with one italic serif phrase (brief, section 9).
 */
export const FEATURE = {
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

/**
 * Featured case study block (homepage and /design). `kicker` overrides the short
 * homepage kicker, e.g. with the full context line on /design.
 */
export default function CaseStudyFeature({ study, index, kicker }) {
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
        <Eyebrow>{(kicker ?? f.kicker).replace(/\s*·\s*\[TODO:[^\]]*\]/, "")}</Eyebrow>
        {kicker?.match(/\[TODO:[^\]]*\]/) && <Todo className="mt-2">{kicker.match(/\[TODO:[^\]]*\]/)[0]}</Todo>}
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

