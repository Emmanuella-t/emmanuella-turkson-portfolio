import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { PageIntro, SHELL, Todo } from "@/components/site/basics";
import { EXPERIENCE, ROUTES } from "@/data/site";

/**
 * Brief section 6: system-design write-up. Flows, tools and decisions come from
 * Emmanuella - until then every architectural section stays a TODO.
 * Dell stays general: no internal tool names, screenshots, code or data.
 */
export default function ExperienceDeepDive({ id }) {
  const e = Object.values(EXPERIENCE).find((x) => x.id === id);

  const sections = [
    ["Context", <Todo key="t">[TODO: one line on the team and the problem]</Todo>],
    ["What I built", <Todo key="t">[TODO: my part, separated from the team's]</Todo>],
    ["System diagram", <Todo key="t">[TODO: data flow from Emmanuella - not inferred from résumé bullets]</Todo>],
    ["Key decisions", <Todo key="t">[TODO: two or three choices and why]</Todo>],
    ["How I evaluated it", <Todo key="t">[TODO: evaluation method]</Todo>],
    [
      "Results",
      <ul key="r" className="space-y-2 font-body leading-relaxed text-[#401216]/80">
        {e.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>,
    ],
    ["What I'd do next", <Todo key="t">[TODO: next steps]</Todo>],
    ["Video", <Todo key="t">[TODO: video] 45-60s talking-head video</Todo>],
  ];

  return (
    <div className="min-h-screen bg-[#FFEDDA] text-[#401216]">
      <PageIntro eyebrow={`${e.role} · ${e.dates} · ${e.location}`} title={e.company}>
        <p>{e.summary}</p>
        {e.methods && (
          <p className="mt-4 font-mono text-sm text-[#63333A]">Methods: {e.methods.join(" · ")}</p>
        )}
      </PageIntro>
      <div className={`${SHELL} space-y-14 border-t border-[#D5BCAD]/60 py-16`}>
        {sections.map(([title, body]) => (
          <section key={title} aria-label={title}>
            <h2 className="mb-4 font-display text-3xl font-semibold">{title}</h2>
            {body}
          </section>
        ))}
        <Link to={ROUTES.engineering} className="inline-flex items-center gap-1.5 font-body text-sm font-semibold hover:text-[#BC7821]">
          <ArrowLeft size={15} aria-hidden /> Back to Engineering
        </Link>
      </div>
    </div>
  );
}
