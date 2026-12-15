import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageIntro, SHELL, Todo } from "@/components/site/basics";
import { PROJECTS } from "@/data/site";

/** Brief section 4: engineering project template. Filled from the repos in Phase 4. */
const SECTIONS = [
  "Problem",
  "My role & timeline",
  "Stack",
  "Architecture",
  "Key decisions & trade-offs",
  "Testing / evaluation",
  "Results",
  "What I'd do next",
];

export default function ProjectPage({ id }) {
  const p = Object.values(PROJECTS).find((x) => x.id === id);

  return (
    <div className="min-h-screen bg-[#FFEDDA] text-[#401216]">
      <PageIntro eyebrow="Engineering project" title={p.title}>
        <p>{p.summary}</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm font-semibold">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
              GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
              Live demo <ArrowUpRight size={15} aria-hidden />
            </a>
          )}
          {p.caseStudy && (
            <Link to={p.caseStudy} className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
              See the design case study <ArrowRight size={15} aria-hidden />
            </Link>
          )}
        </p>
      </PageIntro>

      <div className={`${SHELL} space-y-14 border-t border-[#D5BCAD]/60 py-16`}>
        {SECTIONS.map((title) => (
          <section key={title} aria-label={title}>
            <h2 className="font-display text-3xl font-semibold">{title}</h2>
            {title === "Stack" ? (
              <p className="mt-4 font-mono text-sm">{p.stack.join(" · ")}</p>
            ) : title === "Testing / evaluation" && p.tests ? (
              <p className="mt-4 font-mono text-sm">{p.tests}</p>
            ) : title === "Results" && p.result ? (
              <p className="mt-4 font-mono text-sm">{p.result}</p>
            ) : (
              <Todo className="mt-4">[TODO: Phase 4 - fill from the {p.title} repo]</Todo>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
