import { forwardRef, useEffect, useMemo, useRef, useState } from "react";

import { CareerMatchLogo } from "./Logo";
import useFlipList from "./useFlipList";
import { CM, GRADES, HERO, MATCHERS, REPLAY_LABEL, REPO, replay } from "./content";

const JOB = replay.jobs.find((j) => j.id === replay.cheat.job.id);
const STUFFING = replay.cheat.stuffingCase;
const MODES = [MATCHERS[0], MATCHERS[2]];
const COLOR = { lexical: CM.stone, semantic: CM.green, hybrid: CM.evergreen };

const ranked = (mode) => [...JOB.resumes].sort((a, b) => b[mode].score - a[mode].score);

/**
 * The first screen: what Career Match is, and the real thing working. The card replays the
 * matchers' real scores for one practice job; it starts on Keyword match and, once, glides into
 * the Combined ranking, where the résumé that lists 29 tools drops from 2nd to last.
 */
const Hero = forwardRef(function Hero({ reduce, autoplay }, logoRef) {
  const [mode, setMode] = useState(reduce ? "hybrid" : "lexical");
  const [version, setVersion] = useState(0);
  const touched = useRef(false);
  const [listRef, capture] = useFlipList(reduce, version);
  const rows = useMemo(() => ranked(mode), [mode]);

  const choose = (m) => {
    if (m === mode) return;
    capture();
    setMode(m);
    setVersion((v) => v + 1);
  };

  useEffect(() => {
    if (!autoplay || reduce) return;
    const t = setTimeout(() => {
      if (!touched.current) choose("hybrid");
    }, 1400);
    return () => clearTimeout(t);
  }, [autoplay, reduce]);

  return (
    <section aria-labelledby="cm-title" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-14 gap-y-10 px-5 pb-16 pt-[calc(var(--site-header-height,72px)+28px)] sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-20 lg:pt-[calc(var(--site-header-height,72px)+44px)]">
        <div className="lg:pt-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--cm-line)] bg-white px-3 py-1.5 text-[12px] font-semibold text-[var(--cm-ever)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--cm-green)]" />
            {REPLAY_LABEL}
          </p>
          <CareerMatchLogo ref={logoRef} className="mt-7 block h-auto w-[208px] sm:w-[240px]" />
          <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--cm-ever)]">
            {HERO.eyebrow}
          </p>
          <p className="cm-tech mt-1">{HERO.eyebrowTech}</p>
          <h1 id="cm-title" data-hero-title className="cm-display mt-5 text-[clamp(2.15rem,4.6vw,3.9rem)] leading-[1.03] text-[var(--cm-ever)]">
            {HERO.title}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.65] sm:text-[17px]">{HERO.why}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#try-it" className="cm-btn cm-btn-solid">
              Try it
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v12m0 0 5-5m-5 5L2 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href={REPO} className="cm-btn cm-btn-line text-[var(--cm-ever)]" target="_blank" rel="noreferrer">
              See the code on GitHub
              <span className="cm-sr"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <figure className="relative m-0 self-start rounded-[26px] border border-[var(--cm-line)] bg-white p-4 shadow-[0_1px_0_rgb(23_63_53/0.04),0_24px_48px_-28px_rgb(23_63_53/0.28)] sm:p-6">
          <figcaption className="flex flex-wrap items-end justify-between gap-3">
            <span>
              <span className="cm-tech block">Job</span>
              <span className="cm-display block text-[22px] leading-tight text-[var(--cm-ever)]">{JOB.title}</span>
            </span>
          </figcaption>
          <div role="group" aria-label="Rank with" className="cm-seg mt-4 w-full sm:w-auto">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mode === m.id}
                onClick={() => {
                  touched.current = true;
                  choose(m.id);
                }}
                className="flex-1 sm:flex-none"
              >
                {m.id === "hybrid" ? (
                  <>
                    Combined<span className="hidden sm:inline">, with cheat protection</span>
                  </>
                ) : (
                  m.name
                )}
              </button>
            ))}
          </div>
          <p className="cm-sr" aria-live="polite">
            Ranked by {MATCHERS.find((m) => m.id === mode).name}
          </p>
          <div className="mt-4 flex items-baseline justify-between px-1">
            <span className="cm-tech">practice résumé · my grade</span>
            <span className="cm-tech">score out of 100</span>
          </div>
          <ol ref={listRef} className="relative mt-2 space-y-1.5">
            {rows.map((r, i) => {
              const s = r[mode];
              const stuffed = r.id === STUFFING.id;
              return (
                <li key={r.id} data-flip className="flex items-center gap-3 rounded-[12px] px-2 py-2 sm:gap-4">
                  <span className="cm-display w-5 flex-none text-right text-[17px] text-[var(--cm-stone)]">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-medium leading-snug">{r.summary}</span>
                    <span className="mt-1.5 flex items-center gap-3">
                      <span className="cm-bar flex-1">
                        <span style={{ transform: `scaleX(${s.score / 100})`, background: COLOR[mode] }} />
                      </span>
                      <span className="w-[5.6rem] flex-none text-[11.5px] text-[var(--cm-stone)]">{GRADES[r.grade]}</span>
                    </span>
                    {stuffed && (
                      <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[var(--cm-sage)] px-2 py-0.5 text-[12px] font-semibold text-[var(--cm-ever)]">
                          Lists {STUFFING.skillCount} tools
                        </span>
                        {mode === "hybrid" && s.stuffing && (
                          <span className="rounded-full bg-[var(--cm-tangerine)] px-2 py-0.5 text-[12px] font-semibold text-[var(--cm-ink)]">
                            <span className="cm-sr">keyword stuffing penalty, </span>score × 0.72
                          </span>
                        )}
                      </span>
                    )}
                  </span>
                  <span className="cm-display w-12 flex-none text-right text-[19px] text-[var(--cm-ever)]">{s.score.toFixed(1)}</span>
                </li>
              );
            })}
          </ol>
        </figure>

        <ul className="grid gap-x-10 gap-y-6 border-t border-[var(--cm-line)] pt-8 sm:grid-cols-[1.6fr_1fr_1.3fr] lg:col-span-2">
          {HERO.facts.map((f) => (
            <li key={f.text} className="text-[15px] leading-[1.6]">
              <span className="block">{f.text}</span>
              {f.tech && <span className="cm-tech mt-1.5 block">{f.tech}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

export default Hero;
