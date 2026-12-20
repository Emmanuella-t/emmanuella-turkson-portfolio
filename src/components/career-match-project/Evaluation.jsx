import { useState } from "react";

import { EVAL, MATCHERS, MATCHER_COLOR, replay } from "./content";

const HOLD = replay.metrics.holdout;
const DEV = replay.metrics.development.semantic;
const fmt = (v) => v.toFixed(3);

/** Marker shapes, so a matcher is never told apart by colour alone. */
function Mark({ id, size = 12, ring = "var(--cm-ivory)" }) {
  const c = MATCHER_COLOR[id];
  const s = size;
  if (id === "lexical") return <rect x={-s / 2} y={-s / 2} width={s} height={s} rx="2" fill={c} stroke={ring} strokeWidth="2" />;
  if (id === "semantic") return <circle r={s / 2 + 0.5} fill={c} stroke={ring} strokeWidth="2" />;
  const r = s / 2 + 2;
  return <path d={`M0,${-r} L${r},0 L0,${r} L${-r},0 Z`} fill={c} stroke={ring} strokeWidth="2" />;
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {MATCHERS.map((m) => (
        <li key={m.id} className="flex items-center gap-2 text-[13px] font-semibold">
          <svg aria-hidden="true" width="16" height="16" viewBox="-8 -8 16 16">
            <Mark id={m.id} size={10} />
          </svg>
          {m.name}
        </li>
      ))}
    </ul>
  );
}

function HoldoutBars() {
  return (
    <div className="space-y-7">
      {EVAL.metrics.map((metric) => (
        <div key={metric.id}>
          <p className="text-[15px] font-semibold leading-snug">
            {metric.plain} <span className="cm-tech ml-1">{metric.tech}</span>
          </p>
          <ul className="mt-2.5 space-y-[2px]">
            {MATCHERS.map((m) => {
              const v = HOLD[m.id][metric.id];
              return (
                <li key={m.id} className="grid grid-cols-[5.5rem_1fr_3.2rem] items-center gap-3">
                  <span className="text-[12.5px] text-[var(--cm-stone)]">{m.short}</span>
                  <span className="relative h-[14px] rounded-[4px] bg-[rgb(23_63_53/0.07)]">
                    <span
                      data-bar
                      className="absolute inset-y-0 left-0 rounded-[4px]"
                      style={{ width: `${v * 100}%`, background: MATCHER_COLOR[m.id] }}
                    />
                  </span>
                  <span className="text-right text-[13.5px] font-semibold tabular-nums">{fmt(v)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function HoldoutTable() {
  return (
    <table className="w-full border-collapse text-left text-[14px]">
      <caption className="cm-sr">{EVAL.chartTitle}</caption>
      <thead>
        <tr className="border-b border-[var(--cm-line)]">
          <th scope="col" className="py-2 pr-3 font-semibold">
            Measure
          </th>
          {MATCHERS.map((m) => (
            <th key={m.id} scope="col" className="px-2 py-2 text-right font-semibold">
              {m.short}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {EVAL.metrics.map((metric) => (
          <tr key={metric.id} className="border-b border-[var(--cm-line)]">
            <th scope="row" className="py-2.5 pr-3 font-normal">
              {metric.plain} <span className="cm-tech block">{metric.tech}</span>
            </th>
            {MATCHERS.map((m) => (
              <td key={m.id} className="px-2 py-2.5 text-right tabular-nums">
                {fmt(HOLD[m.id][metric.id])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const LO = 0.5;
const x = (v) => `${((v - LO) / (1 - LO)) * 100}%`;
const OFFSET = { lexical: -7, semantic: 0, hybrid: 7 };

function PerJobDots() {
  return (
    <div>
      <div className="relative ml-[9.5rem] h-5 sm:ml-[12rem]" aria-hidden="true">
        {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((t) => (
          <span key={t} className="cm-tech absolute -translate-x-1/2" style={{ left: x(t) }}>
            {t.toFixed(1)}
          </span>
        ))}
      </div>
      <ul className="mt-1">
        {replay.jobs.map((j) => (
          <li key={j.id} className="group grid grid-cols-[9.5rem_1fr] items-center sm:grid-cols-[12rem_1fr]">
            <span className="py-2 pr-3 text-[13px] leading-tight">{j.title}</span>
            <span className="relative block h-10 border-l border-[var(--cm-line)]">
              {[0.6, 0.7, 0.8, 0.9, 1].map((t) => (
                <span key={t} aria-hidden="true" className="absolute inset-y-0 w-px bg-[var(--cm-line)]" style={{ left: x(t) }} />
              ))}
              <span
                className="absolute inset-0"
                role="img"
                aria-label={`${j.title}: ${MATCHERS.map((m) => `${m.short} ${fmt(j.ndcg3[m.id])}`).join(", ")}`}
              >
                {MATCHERS.map((m) => (
                  <svg
                    key={m.id}
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="-9 -9 18 18"
                    className="absolute -translate-x-1/2 -translate-y-1/2 overflow-visible"
                    style={{ left: x(j.ndcg3[m.id]), top: `calc(50% + ${OFFSET[m.id]}px)` }}
                  >
                    <title>{`${m.name}: ${fmt(j.ndcg3[m.id])}`}</title>
                    <Mark id={m.id} size={10} />
                  </svg>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PerJobTable() {
  return (
    <table className="w-full border-collapse text-left text-[14px]">
      <caption className="cm-sr">{EVAL.perJobTitle}</caption>
      <thead>
        <tr className="border-b border-[var(--cm-line)]">
          <th scope="col" className="py-2 pr-3 font-semibold">
            Job
          </th>
          {MATCHERS.map((m) => (
            <th key={m.id} scope="col" className="px-2 py-2 text-right font-semibold">
              {m.short}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {replay.jobs.map((j) => (
          <tr key={j.id} className="border-b border-[var(--cm-line)]">
            <th scope="row" className="py-2 pr-3 font-normal">
              {j.title}
            </th>
            {MATCHERS.map((m) => (
              <td key={m.id} className="px-2 py-2 text-right tabular-nums">
                {fmt(j.ndcg3[m.id])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * How I tested it: the practice-set headline, then the unseen test, where the combined
 * matcher wins on pairs but trails Meaning match at the very top. Every chart has a table view.
 */
export default function Evaluation() {
  const [table, setTable] = useState(false);
  const words = EVAL.finding.split(" ");

  return (
    <section id="evaluation" aria-labelledby="eval-title" className="border-t border-[var(--cm-line)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,128px)] sm:px-8">
        <h2 id="eval-title" className="cm-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05] text-[var(--cm-ever)]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              {EVAL.title}
            </span>
          </span>
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="cm-display text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.85] text-[var(--cm-ever)]">{fmt(DEV.ndcg3)}</p>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6]">{EVAL.headline.plain}</p>
            <p className="cm-tech mt-2">{EVAL.headline.tech}</p>
          </div>
          <div className="lg:pt-3">
            <p className="max-w-[60ch] text-[16px] leading-[1.65]">{EVAL.intro}</p>
            <p className="cm-sage-ground mt-6 inline-block rounded-[14px] bg-[var(--cm-sage)] px-4 py-3">
              <span className="block text-[14px] font-semibold text-[var(--cm-ever)]">{EVAL.label}</span>
              <span className="cm-tech block">{EVAL.labelTech}</span>
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--cm-line)] pt-10">
          <div>
            <h3 className="cm-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-[var(--cm-ever)]">{EVAL.chartTitle}</h3>
            <p className="cm-tech mt-1">{EVAL.chartTech}</p>
          </div>
          <button type="button" aria-pressed={table} onClick={() => setTable((t) => !t)} className="cm-pill">
            {table ? "Show as a chart" : "Show as a table"}
          </button>
        </div>
        {!table && (
          <div className="mt-6">
            <Legend />
          </div>
        )}

        <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>{table ? <HoldoutTable /> : <HoldoutBars />}</div>
          <div>
            <h4 className="text-[15px] font-semibold">
              {EVAL.perJobTitle} <span className="cm-tech ml-1">{EVAL.perJobTech}</span>
            </h4>
            <div className="mt-4">{table ? <PerJobTable /> : <PerJobDots />}</div>
          </div>
        </div>

        <p data-words className="cm-display mt-20 max-w-[30ch] text-[clamp(1.6rem,3.2vw,2.7rem)] leading-[1.15] text-[var(--cm-ever)]">
          {words.map((w, i) => (
            <span key={i} data-word>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
