import { useRef } from "react";

import { PageIntro, ResumeLinks, SHELL } from "@/components/site/basics";
import { SectionHeading, TextLink, Track } from "@/components/site/editorial";
import CaseStudyFeature from "@/components/site/CaseStudyFeature";
import useSectionMotion from "@/components/site/useSectionMotion";
import { DESIGN_ORDER, ROUTES } from "@/data/site";

/* Brief, section 5. Case studies only, in the agreed order, each with its context line. */
export default function Design() {
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <PageIntro eyebrow="Product design · UX research" title={<Track kind="design">Design</Track>}>
        <p>
          I design for high-stakes decisions in clinical care, accessibility and money, where clarity and user
          control matter most. My process runs from research to tested prototypes.
        </p>
        <ResumeLinks which="ux" className="mt-8" />
      </PageIntro>

      <section aria-labelledby="case-studies-title" className="border-t border-brand-ink/10 py-[clamp(80px,11vw,140px)]">
        <div className={SHELL}>
          <SectionHeading eyebrow="Case studies" id="case-studies-title">
            Selected <Track kind="design">case studies</Track>
          </SectionHeading>

          <div className="mt-[clamp(56px,8vw,96px)] space-y-[clamp(88px,12vw,150px)]">
            {DESIGN_ORDER.map((study, i) => (
              <CaseStudyFeature key={study.id} study={study} index={i} kicker={study.context} />
            ))}
          </div>

          <div className="mt-[clamp(72px,10vw,120px)] flex flex-wrap gap-x-10 gap-y-1 border-t border-brand-ink/15 pt-8">
            <TextLink to={ROUTES.engineering} className="min-h-[44px]">
              Engineering projects
            </TextLink>
            <TextLink to={ROUTES.experience} className="min-h-[44px]">
              Full experience
            </TextLink>
          </div>
        </div>
      </section>
    </div>
  );
}
