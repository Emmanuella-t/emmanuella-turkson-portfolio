import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { PageIntro, ResumeLinks, SHELL, Todo } from "@/components/site/basics";
import { DESIGN_ORDER } from "@/data/site";
import { Track } from "@/components/site/editorial";

const IMAGES = {
  mededge: { src: "/case-studies/mededge-thumbnail.png", alt: "MedEdge clinical workspace screens" },
  zoom: { src: "/case-studies/zoom-thumbnail.png", alt: "Zoom accessibility redesign screens" },
  rise: {
    src: "/case-studies/synchrony_rise_case_stucy/assets/01_hero/rise-hero-three-phone.jpg",
    alt: "Three Rise by Synchrony mobile screens",
  },
  "career-match": {
    src: "/case-studies/career_match_case_study/career-match-case-study-thumbnail.png",
    alt: "Career Match product screens",
  },
};

/** Phase 1 structure; visual design arrives in Phases 2-4. */
export default function Design() {
  return (
    <div className="min-h-screen bg-[#FFEDDA] text-[#401216]">
      <PageIntro eyebrow="Product design · UX research" title={<Track kind="design">Design</Track>}>
        <p>
          I design for high-stakes decisions in clinical care, accessibility and money, where clarity and user
          control matter most. My process runs from research to tested prototypes.
        </p>
        <ResumeLinks which="ux" className="mt-8" />
      </PageIntro>

      <section aria-labelledby="case-studies-heading" className="border-t border-[#D5BCAD]/60 py-16 sm:py-24">
        <div className={SHELL}>
          <h2 id="case-studies-heading" className="font-display text-4xl font-semibold sm:text-5xl">
            Case Studies
          </h2>
          <ul className="mt-12 space-y-20">
            {DESIGN_ORDER.map((cs) => {
              const img = IMAGES[cs.id];
              const todo = cs.context.match(/\[TODO:[^\]]*\]/);
              return (
                <li key={cs.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Link to={cs.to} className="block lg:col-span-7" aria-label={`${cs.title} case study`}>
                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="h-auto w-full" />
                  </Link>
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#63333A]">
                      {cs.context.replace(/\s*·\s*\[TODO:[^\]]*\]/, "")}
                    </p>
                    {todo && <Todo className="mt-2">{todo[0]}</Todo>}
                    <h3 className="mt-4 font-display text-4xl font-semibold">{cs.title}</h3>
                    {cs.outcome && <p className="mt-4 font-body font-semibold text-[#63333A]">{cs.outcome}</p>}
                    <Link to={cs.to} className="mt-6 inline-flex items-center gap-1.5 font-body text-sm font-semibold hover:text-[#BC7821]">
                      Read the case study <ArrowRight size={15} aria-hidden />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
