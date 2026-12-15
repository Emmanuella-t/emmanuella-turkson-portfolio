import { useRef } from "react";

import { PageIntro, SHELL, Todo } from "@/components/site/basics";
import { TextLink, Track } from "@/components/site/editorial";
import { DocSection } from "@/components/site/engineering";
import useSectionMotion from "@/components/site/useSectionMotion";
import { EXPERIENCE, ROUTES } from "@/data/site";

/**
 * Experience deep dive (brief, section 6): a system-design write-up.
 * Flows, tools and decisions must come from Emmanuella, so every section the
 * résumé can't support is a TODO. TODO-only sections show in development and are
 * left out of the production build, so visitors never see an empty heading.
 * Dell stays general: no internal tool names, screenshots, code or data.
 */
const TODO_SECTIONS = [
  ["Context", "[TODO: one line on the team and the problem]"],
  ["What I built", "[TODO: my part, separated from the team's]"],
  ["System diagram", "[TODO: data flow from Emmanuella, not inferred from résumé bullets]"],
  ["Key decisions", "[TODO: two or three choices and why]"],
  ["How I evaluated it", "[TODO: evaluation method]"],
];

export default function ExperienceDeepDive({ id }) {
  const e = Object.values(EXPERIENCE).find((x) => x.id === id);
  const scope = useRef(null);
  useSectionMotion(scope);
  const dev = import.meta.env.DEV;

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <PageIntro eyebrow={`${e.role} · ${e.dates} · ${e.location}`} t="dark" title={e.shortCompany ?? e.company}>
        <p>{e.summary}</p>
        {e.methods && (
          <ul aria-label="Methods" className="mt-6 flex flex-wrap gap-2">
            {e.methods.map((m) => (
              <li key={m} className="rounded-full border border-brand-vellum/25 px-3 py-1 font-mono text-[12px] text-brand-vellum/90">
                {m}
              </li>
            ))}
          </ul>
        )}
      </PageIntro>

      <div className={`${SHELL} pb-[clamp(72px,10vw,120px)] pt-6`}>
        {dev &&
          TODO_SECTIONS.map(([label, todo]) => (
            <DocSection key={label} label={label} id={label.toLowerCase().replace(/\W+/g, "-")}>
              <Todo>{todo}</Todo>
            </DocSection>
          ))}

        <DocSection label="Results" id="results">
          <ul className="space-y-3">
            {e.bullets.map((b) => (
              <li key={b} className="border-l border-brand-ink/20 pl-4">
                {b}
              </li>
            ))}
          </ul>
        </DocSection>

        {dev && (
          <>
            <DocSection label="What I'd do next" id="next">
              <Todo>[TODO: next steps]</Todo>
            </DocSection>
            <DocSection label="Video" id="video">
              <Todo>[TODO: video] 45-60s talking-head video</Todo>
            </DocSection>
          </>
        )}

        <DocSection label="More" id="more">
          <div className="flex flex-wrap gap-x-8 gap-y-1">
            <TextLink to={ROUTES.engineering} className="min-h-[44px]">
              <Track kind="eng">Engineering</Track>
            </TextLink>
            <TextLink to={ROUTES.experience} className="min-h-[44px]">
              Full experience
            </TextLink>
          </div>
        </DocSection>
      </div>
    </div>
  );
}
