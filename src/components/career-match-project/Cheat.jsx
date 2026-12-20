import { useState } from "react";

import { CHEAT, GRADES, MATCHERS, RULES, ordinal, replay } from "./content";

const { base, steps, poolSize, stuffingCase, job } = replay.cheat;
const START = steps.find((s) => s.id === "start");
const MOVES = steps.filter((s) => s.id !== "start");

const VERDICT = {
  caught: { cls: "bg-[var(--cm-green)] text-[var(--cm-ever)]", icon: "M3 8.5 6.5 12 13 4.5" },
  partly: { cls: "ring-1 ring-inset ring-[var(--cm-mint)] text-[var(--cm-mint)]", icon: "M3 8h10" },
  through: { cls: "ring-1 ring-inset ring-[var(--cm-ivory)] text-[var(--cm-ivory)]", icon: "M8 3v10m0 0 4-4m-4 4L4 9" },
};

function GitHubRule({ id }) {
  const r = RULES[id];
  return (
    <div className="mt-5 rounded-[14px] bg-[rgb(250_248_242/0.06)] p-4 ring-1 ring-inset ring-[rgb(250_248_242/0.14)]">
      <p className="text-[14px] font-semibold">{r.plain}</p>
      <p className="cm-tech mt-0.5">{r.tech}</p>
      <a href={r.href} target="_blank" rel="noreferrer" className="cm-link mt-2 inline-flex min-h-[44px] items-center text-[14px] font-semibold text-[var(--cm-mint)]">
        View this rule on GitHub<span className="cm-sr"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

/** Eight slots: a hollow node where the résumé started, a filled node where it is now. */
function Track({ from, to, label }) {
  const pos = (r) => `calc(7px + (100% - 14px) * ${(r - 1) / (poolSize - 1)})`;
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  return (
    <div className="cm-track" role="img" aria-label={label}>
      <span className="cm-track-line" />
      {Array.from({ length: poolSize }, (_, i) => (
        <span key={i} className="cm-track-slot" style={{ left: pos(i + 1) }} />
      ))}
      <span className="cm-track-move" style={{ left: pos(lo), width: `calc((100% - 14px) * ${(hi - lo) / (poolSize - 1)})` }} />
      <span className="cm-track-node ring-2 ring-inset ring-[rgb(250_248_242/0.7)]" style={{ left: pos(from) }} />
      <span className="cm-track-node bg-[var(--cm-green)] shadow-[0_0_0_3px_var(--cm-ever)]" style={{ left: pos(to) }} />
    </div>
  );
}

function Paper({ step }) {
  const added = step.added;
  return (
    <article aria-label="Practice résumé" className="cm-paper p-5 text-[14.5px] leading-[1.6] sm:p-7">
      <p className="cm-tech !text-[var(--cm-stone)]">Practice résumé · {base.id}</p>
      <h3 className="cm-display mt-3 text-[20px] leading-snug text-[var(--cm-ever)]">
        {added.summary && (
          <>
            <ins>{added.summary}</ins>{" "}
          </>
        )}
        {base.summary}
      </h3>
      <p className="mt-3">
        {base.experience}
        {added.experience && (
          <>
            {" "}
            <ins>{added.experience}</ins>
          </>
        )}
      </p>
      <p className="mt-3">
        <span className="font-semibold">Skills: </span>
        {base.skills.join(", ")}
        {added.skills && (
          <>
            , <ins>{added.skills.join(", ")}</ins>
          </>
        )}
      </p>
    </article>
  );
}

/**
 * Try to cheat it: one weak-fit practice résumé, the tricks people use on résumé screeners,
 * and what each matcher really did with each one. Some are caught, one partly, two get through.
 */
export default function Cheat() {
  const [moveId, setMoveId] = useState("start");
  const step = steps.find((s) => s.id === moveId);
  const copy = CHEAT.moves[moveId];

  return (
    <section id="cheat" aria-labelledby="cheat-title" className="cm-dark relative overflow-hidden">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,128px)] sm:px-8">
        <div className="max-w-[760px]">
          <h2 id="cheat-title" className="cm-display text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1] text-[var(--cm-ivory)]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {CHEAT.title}
              </span>
            </span>
          </h2>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.65] text-[rgb(250_248_242/0.88)] sm:text-[17px]">{CHEAT.intro}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="lg:sticky lg:top-[calc(var(--site-header-height,72px)+24px)]">
              <Paper step={step} />
              <p className="cm-tech mt-3">
                job · {job.title} · My grade: {GRADES[base.grade]}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div role="group" aria-label="Tricks" className="grid gap-2 sm:grid-cols-2">
              {MOVES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={moveId === m.id}
                  onClick={() => setMoveId(m.id)}
                  className="min-h-[56px] rounded-[14px] px-4 py-3 text-left text-[14.5px] font-semibold leading-snug ring-1 ring-inset ring-[rgb(250_248_242/0.22)] transition-[background-color,color,transform] duration-150 active:scale-[0.98] aria-pressed:bg-[var(--cm-ivory)] aria-pressed:text-[var(--cm-ever)] aria-pressed:ring-[var(--cm-ivory)] [@media(hover:hover)]:hover:ring-[var(--cm-mint)]"
                >
                  {CHEAT.moves[m.id].label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMoveId("start")}
              disabled={moveId === "start"}
              className="cm-link mt-3 inline-flex min-h-[44px] items-center text-[14px] font-semibold text-[var(--cm-mint)] disabled:opacity-50 disabled:no-underline"
            >
              {CHEAT.startOver}
            </button>

            <ul className="mt-6 space-y-5 border-t border-[rgb(250_248_242/0.14)] pt-6">
              {MATCHERS.map((m) => {
                const now = step[m.id];
                const was = START[m.id];
                const delta = now.score - was.score;
                return (
                  <li key={m.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span>
                        <span className="block text-[15px] font-semibold">{m.name}</span>
                        <span className="cm-tech block">{m.tech}</span>
                      </span>
                      <span className="text-right">
                        <span className="cm-display text-[28px] leading-none">{now.score.toFixed(1)}</span>
                        {moveId !== "start" && (
                          <span className="cm-tech ml-2">
                            {delta >= 0 ? "+" : "−"}
                            {Math.abs(delta).toFixed(1)}
                          </span>
                        )}
                        <span className="mt-1 block text-[13px] text-[rgb(250_248_242/0.8)]">
                          {ordinal(now.rank)} of {poolSize}
                        </span>
                        {m.id === "hybrid" && now.stuffing && (
                          <span className="mt-1.5 inline-block whitespace-nowrap rounded-full bg-[var(--cm-tangerine)] px-2 py-0.5 text-[12px] font-semibold text-[var(--cm-ink)]">
                            <span className="cm-sr">keyword stuffing penalty, </span>score × 0.72
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="mt-2">
                      <Track
                        from={was.rank}
                        to={now.rank}
                        label={`${m.name}: started ${ordinal(was.rank)} of ${poolSize}, now ${ordinal(now.rank)}`}
                      />
                      <div className="cm-tech mt-1 flex justify-between">
                        <span>1st</span>
                        <span>{ordinal(poolSize)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div aria-live="polite" className="mt-8 min-h-[180px] rounded-[20px] bg-[rgb(0_0_0/0.16)] p-5 sm:p-6">
              {copy ? (
                <>
                  <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold ${VERDICT[copy.tone].cls}`}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d={VERDICT[copy.tone].icon} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {copy.verdict}
                  </p>
                  <p className="mt-4 text-[16px] leading-[1.6]">{copy.text}</p>
                  {copy.next && (
                    <p className="mt-4 text-[15px] leading-[1.6] text-[rgb(250_248_242/0.88)]">
                      <span className="font-semibold text-[var(--cm-mint)]">What I&rsquo;d add next: </span>
                      {copy.next}
                    </p>
                  )}
                  {copy.rule && <GitHubRule id={copy.rule} />}
                </>
              ) : (
                <p className="text-[15px] text-[rgb(250_248_242/0.8)]">{CHEAT.startHint}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-[rgb(250_248_242/0.14)] pt-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <p className="cm-tech">real test case · {stuffingCase.id}</p>
            <p className="mt-3 text-[17px] leading-[1.65]">{CHEAT.finale}</p>
          </div>
          <ul className="space-y-3 self-center">
            {MATCHERS.map((m) => {
              const r = stuffingCase.rank[m.id];
              return (
                <li key={m.id} className="grid grid-cols-[minmax(0,9.5rem)_1fr_auto] items-center gap-4">
                  <span className="text-[14px] font-semibold">{m.short}</span>
                  <Track from={r} to={r} label={`${m.name} ranks it ${ordinal(r)} of ${stuffingCase.poolSize}`} />
                  <span className="cm-display w-12 text-right text-[20px]">{r === stuffingCase.poolSize ? "Last" : ordinal(r)}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="cm-display mt-16 max-w-[24ch] text-[clamp(1.7rem,3.4vw,2.8rem)] leading-[1.1] text-[var(--cm-ivory)]">{CHEAT.closing}</p>
      </div>
    </section>
  );
}
