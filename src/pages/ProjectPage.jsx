import { useRef } from "react";

import { PageIntro, SHELL, Todo } from "@/components/site/basics";
import { TextLink, Track } from "@/components/site/editorial";
import { ArchitectureDiagram, DocSection } from "@/components/site/engineering";
import useSectionMotion from "@/components/site/useSectionMotion";
import { PROJECTS, ROUTES } from "@/data/site";
import { PROJECT_PAGES } from "@/data/projectPages";

/**
 * Engineering project page (brief, section 4 template): Problem · Role & timeline ·
 * Stack · Architecture · Key decisions & trade-offs · Testing / evaluation ·
 * Results · What I'd do next · Links. Content: src/data/projectPages.js.
 */
export default function ProjectPage({ id }) {
  const p = Object.values(PROJECTS).find((x) => x.id === id);
  const page = PROJECT_PAGES[id];
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <PageIntro eyebrow={page.eyebrow} t="dark" title={<Track kind="eng" wrap className="text-[0.62em]">{p.title}</Track>}>
        <p>{p.summary}</p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
          {p.repo && (
            <TextLink t="dark" href={p.repo} className="min-h-[44px]">
              GitHub repository
            </TextLink>
          )}
          {p.live && (
            <TextLink t="dark" href={p.live} className="min-h-[44px]">
              Live site
            </TextLink>
          )}
          {p.caseStudy && (
            <TextLink t="dark" to={p.caseStudy} className="min-h-[44px]">
              Design case study
            </TextLink>
          )}
        </div>
      </PageIntro>

      <div className={`${SHELL} pb-[clamp(72px,10vw,120px)] pt-6`}>
        <DocSection label="Problem" id="problem">
          {page.problem.map((t) => (
            <p key={t} className="mb-4 last:mb-0">
              {t}
            </p>
          ))}
        </DocSection>

        <DocSection label="My role & timeline" id="role">
          <p>{page.role.text}</p>
          {page.role.todo && <Todo className="mt-3">{page.role.todo}</Todo>}
        </DocSection>

        <DocSection label="Stack" id="stack">
          <dl className="grid gap-6 sm:grid-cols-3">
            {page.stack.map((g) => (
              <div key={g.group}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-wine">{g.group}</dt>
                <dd className="mt-2">
                  <ul className="space-y-1 font-mono text-[14px]">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </DocSection>

        <DocSection label="Architecture" id="architecture">
          <div className={page.architecture.second ? "grid gap-10 lg:grid-cols-2" : ""}>
            <div>
              {page.architecture.second && (
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-wine">Web app</p>
              )}
              <ArchitectureDiagram layers={page.architecture.layers} caption={page.architecture.caption} />
            </div>
            {page.architecture.second && (
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-wine">
                  {page.architecture.second.title}
                </p>
                <ArchitectureDiagram layers={page.architecture.second.layers} />
              </div>
            )}
          </div>
          {page.architecture.note && (
            <p className="mt-6 border-l-2 border-brand-gold pl-4 text-[16px]">{page.architecture.note}</p>
          )}
        </DocSection>

        <DocSection label="Key decisions & trade-offs" id="decisions">
          <ol className="space-y-7">
            {page.decisions.map((d) => (
              <li key={d.title}>
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight">{d.title}</h3>
                <p className="mt-2">{d.body}</p>
              </li>
            ))}
          </ol>
          {page.tradeoff && (
            <p className="mt-8 border-l-2 border-brand-gold pl-4 text-[16px]">
              <span className="font-semibold">Open trade-off: </span>
              {page.tradeoff}
            </p>
          )}
        </DocSection>

        <DocSection label="Testing & evaluation" id="testing">
          <ul className="space-y-3">
            {page.testing.map((t) => (
              <li key={t} className="border-l border-brand-ink/20 pl-4">
                {t}
              </li>
            ))}
          </ul>
        </DocSection>

        <DocSection label="Results" id="results">
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.03em] text-brand-ink">
              {page.results.headline.value}
            </span>
            <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-brand-wine">{page.results.headline.label}</span>
          </p>
          <p className="mt-3">{page.results.headline.note}</p>
          {page.results.table && (
            <div className="mt-8 overflow-x-auto bg-brand-cream">
              <table className="w-full min-w-[30rem] border-collapse text-left font-mono text-[14px]">
                <caption className="mb-3 text-left font-mono text-[11px] uppercase tracking-[0.16em] text-brand-wine">
                  {page.results.table.caption}
                </caption>
                <thead>
                  <tr className="border-b border-brand-ink/25">
                    {page.results.table.columns.map((c, i) => (
                      <th key={c} scope="col" className={`py-2 pr-4 font-medium ${i ? "text-right" : ""}`}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.results.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-brand-ink/10">
                      {r.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-2.5 pr-4 font-normal">
                            {cell}
                          </th>
                        ) : (
                          <td key={i} className="py-2.5 pr-4 text-right tabular-nums">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {page.results.live && p.live && (
            <TextLink href={p.live} className="mt-5 min-h-[44px]">
              Try the live app
            </TextLink>
          )}
        </DocSection>

        <DocSection label="What I'd do next" id="next">
          <ul className="space-y-3">
            {page.next.map((t) => (
              <li key={t} className="border-l border-brand-ink/20 pl-4">
                {t}
              </li>
            ))}
          </ul>
        </DocSection>

        <DocSection label="Links" id="links">
          <div className="flex flex-wrap gap-x-8 gap-y-1">
            {p.repo && (
              <TextLink href={p.repo} className="min-h-[44px]">
                GitHub repository
              </TextLink>
            )}
            {p.live && (
              <TextLink href={p.live} className="min-h-[44px]">
                Live site
              </TextLink>
            )}
            {p.caseStudy && (
              <TextLink to={p.caseStudy} className="min-h-[44px]">
                Design case study
              </TextLink>
            )}
            <TextLink to={ROUTES.engineering} className="min-h-[44px]">
              All engineering work
            </TextLink>
          </div>
        </DocSection>
      </div>
    </div>
  );
}
