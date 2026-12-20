import { PIPELINE, RULES } from "./content";

function RuleChip({ id }) {
  const r = RULES[id];
  return (
    <li className="rounded-[14px] bg-white p-3.5 ring-1 ring-[var(--cm-line)]">
      <p className="text-[14px] font-semibold leading-snug">{r.plain}</p>
      <p className="cm-tech mt-0.5">{r.tech}</p>
      <a href={r.href} target="_blank" rel="noreferrer" className="cm-link mt-1 inline-flex min-h-[44px] items-center text-[13px] font-semibold text-[var(--cm-ever)]">
        View this rule on GitHub<span className="cm-sr"> (opens in a new tab)</span>
      </a>
    </li>
  );
}

/**
 * How a match is made: the logo's trace-and-node, drawn on scroll from résumé to ranked list.
 * Horizontal from 1024px, vertical below. The line pieces and nodes are plain elements, so
 * the whole diagram is in the HTML at full strength; scroll-drawing is set up from JS only.
 */
export default function Pipeline() {
  const last = PIPELINE.steps.length - 1;
  return (
    <section id="pipeline" aria-labelledby="pipe-title" className="cm-sage-ground bg-[var(--cm-sage)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,128px)] sm:px-8">
        <h2 id="pipe-title" className="cm-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05] text-[var(--cm-ever)]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              {PIPELINE.title}
            </span>
          </span>
        </h2>

        <ol data-pipeline className="mt-12 grid gap-0 lg:mt-16 lg:grid-cols-5 lg:gap-6">
          {PIPELINE.steps.map((s, i) => (
            <li key={s.title} data-step className="grid grid-cols-[28px_1fr] gap-x-4 lg:block">
              <div aria-hidden="true" className="relative flex flex-col items-center lg:h-[14px] lg:flex-row">
                <span data-node className="cm-node mt-1 lg:mt-0" />
                {i < last && (
                  <span
                    data-seg
                    className="cm-seg-line w-[2px] flex-1 lg:absolute lg:left-[14px] lg:right-[-24px] lg:top-1/2 lg:h-[2px] lg:w-auto lg:-translate-y-1/2"
                  />
                )}
              </div>
              <div data-body className="pb-10 lg:pb-0 lg:pt-6">
                <h3 className="cm-display text-[19px] leading-[1.2] text-[var(--cm-ever)]">{s.title}</h3>
                {s.tech && <p className="cm-tech mt-1">{s.tech}</p>}
                {s.lanes && (
                  <ul className="mt-4 space-y-2">
                    {s.lanes.map((l) => (
                      <li key={l.plain} className="flex items-start gap-2.5 rounded-[14px] bg-white p-3.5 ring-1 ring-[var(--cm-line)]">
                        <span aria-hidden="true" className="mt-1.5 h-2 w-2 flex-none rounded-full bg-[var(--cm-green)]" />
                        <span>
                          <span className="block text-[14px] font-semibold leading-snug">{l.plain}</span>
                          <span className="cm-tech block">{l.tech}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.rules && (
                  <ul className="mt-4 space-y-2">
                    {s.rules.map((id) => (
                      <RuleChip key={id} id={id} />
                    ))}
                  </ul>
                )}
                {s.rule && (
                  <a
                    href={RULES[s.rule].href}
                    target="_blank"
                    rel="noreferrer"
                    className="cm-link mt-2 inline-flex min-h-[44px] items-center text-[13px] font-semibold text-[var(--cm-ever)]"
                  >
                    View this rule on GitHub<span className="cm-sr"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
