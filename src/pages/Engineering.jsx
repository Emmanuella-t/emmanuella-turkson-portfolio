import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageIntro, ResumeLinks, SHELL, Todo } from "@/components/site/basics";
import { EXPERIENCE, PROJECTS } from "@/data/site";
import { Track } from "@/components/site/editorial";

const PROJECT_ORDER = [PROJECTS.careerMatch, PROJECTS.decisionDebtTracker, PROJECTS.safeguard];
const EXPERIENCE_ORDER = [EXPERIENCE.dell, EXPERIENCE.berkeleyLab];

/** Phase 1 structure; visual design arrives in Phases 2-4. */
export default function Engineering() {
  return (
    <div className="min-h-screen bg-[#FFEDDA] text-[#401216]">
      <PageIntro eyebrow="Software engineering · ML/AI · Data" t="dark" title={<Track kind="eng" className="text-[0.72em]">Engineering</Track>}>
        <p>
          I build full-stack applications and ML systems, and I test them as if they'll fail. At Dell, I
          benchmarked four LLMs for command-injection detection across 10,000+ CLI sessions. My own projects
          ship with test suites and honest evaluations.
        </p>
        <ResumeLinks which="swe" tone="dark" className="mt-8" />
      </PageIntro>

      <section aria-labelledby="projects-heading" className="border-t border-[#D5BCAD]/60 py-16 sm:py-24">
        <div className={SHELL}>
          <h2 id="projects-heading" className="font-display text-4xl font-semibold sm:text-5xl">
            Projects
          </h2>
          <ul className="mt-10 divide-y divide-[#D5BCAD]/60 border-y border-[#D5BCAD]/60">
            {PROJECT_ORDER.map((p) => (
              <li key={p.id} className="grid gap-4 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <div>
                  <h3 className="font-display text-3xl font-semibold">{p.title}</h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#63333A]">
                    {p.stack.join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="font-body leading-relaxed text-[#401216]/80">{p.summary}</p>
                  {p.result && <p className="mt-3 font-mono text-sm text-[#63333A]">{p.result}</p>}
                  {p.tests && <p className="mt-1 font-mono text-sm text-[#63333A]">{p.tests}</p>}
                  <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm font-semibold">
                    {p.to && (
                      <Link to={p.to} className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
                        View project <ArrowRight size={15} aria-hidden />
                      </Link>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
                        GitHub <ArrowUpRight size={15} aria-hidden />
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#BC7821]">
                        Live site <ArrowUpRight size={15} aria-hidden />
                      </a>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="border-t border-[#D5BCAD]/60 py-16 sm:py-24">
        <div className={SHELL}>
          <h2 id="experience-heading" className="font-display text-4xl font-semibold sm:text-5xl">
            Experience
          </h2>
          <ul className="mt-10 divide-y divide-[#D5BCAD]/60 border-y border-[#D5BCAD]/60">
            {EXPERIENCE_ORDER.map((e) => (
              <li key={e.id} className="grid gap-4 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <div>
                  <h3 className="font-display text-3xl font-semibold">{e.company}</h3>
                  <p className="mt-1 font-body text-sm text-[#63333A]">
                    {e.role} · {e.dates} · {e.location}
                  </p>
                </div>
                <div>
                  <p className="font-body leading-relaxed text-[#401216]/80">{e.summary}</p>
                  <Link to={e.deepDive} className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold hover:text-[#BC7821]">
                    Read the deep dive <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              </li>
            ))}
            <li className="grid gap-4 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <div>
                <h3 className="font-display text-3xl font-semibold">{EXPERIENCE.cfpb.company}</h3>
                <p className="mt-1 font-body text-sm text-[#63333A]">
                  {EXPERIENCE.cfpb.role} · {EXPERIENCE.cfpb.dates} · {EXPERIENCE.cfpb.location}
                </p>
              </div>
              <div>
                <ul className="space-y-2 font-body leading-relaxed text-[#401216]/80">
                  {EXPERIENCE.cfpb.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {/* Brief: link to CreditBoost on /design. /design has no CreditBoost entry yet. */}
                <Todo className="mt-4 block">[TODO: CreditBoost material for /design, then link it here]</Todo>
                <Todo className="mt-4 block">[TODO: video] CFPB talking-head video (45-60s)</Todo>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="certificates-heading" className="border-t border-[#D5BCAD]/60 py-16 sm:py-24">
        <div className={SHELL}>
          <h2 id="certificates-heading" className="font-display text-4xl font-semibold sm:text-5xl">
            Certificates
          </h2>
          <Todo className="mt-6">[TODO: certificate showcase - waiting for approval of the certificate list]</Todo>
        </div>
      </section>
    </div>
  );
}
