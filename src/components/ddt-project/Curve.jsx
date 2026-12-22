import { useMemo, useState } from "react";

import { curve } from "./model";
import { CURVE } from "./content";

const MAX = 90;
const W = 640;
const H = 300;
const PAD = { l: 44, r: 112, t: 16, b: 40 };
const SERIES = [
  { r: 5, name: "Rated 5 and 5", color: "#D9482B" },
  { r: 3, name: "Rated 3 and 3", color: "#3E64D8" },
  { r: 1, name: "Rated 1 and 1", color: "#596179" },
];
const TABLE_DAYS = [0, 7, 14, 21, 28, 35, 42, 60, 90];
const x = (d) => PAD.l + (d / MAX) * (W - PAD.l - PAD.r);
const y = (v) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);

/**
 * The real score curve for three rating pairs with no target date, days 0 to 90, from computeDebt.
 * Direct labels at the line ends, a crosshair on hover, and the same numbers as a table.
 */
export default function Curve() {
  const [table, setTable] = useState(false);
  const [hover, setHover] = useState(null);
  const data = useMemo(() => SERIES.map((s) => ({ ...s, v: curve(s.r, MAX) })), []);
  const full = data[0].v.indexOf(100);

  const onMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    const d = Math.round(((px - PAD.l) / (W - PAD.l - PAD.r)) * MAX);
    setHover(d >= 0 && d <= MAX ? d : null);
  };

  return (
    <section aria-labelledby="curve-title" className="border-t border-[var(--line)]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-16 gap-y-10 px-5 py-[clamp(64px,8vw,112px)] sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <h2 id="curve-title" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {CURVE.title}
              </span>
            </span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6]">{CURVE.body[0]}</p>
          <p className="ddt-tech mt-2">impact 1-5 · stress 1-5</p>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6]">
            {CURVE.body[1]} A decision rated 5 and 5 reaches 100 after {full} days open.
          </p>
          <p className="ddt-muted mt-4 max-w-[52ch] text-[16px] leading-[1.6]">{CURVE.unrated}</p>
          <details className="group mt-6 border-t border-[var(--line)] pt-2">
            <summary className="ddt-link-tap cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden">
              <span className="ddt-link">Show the formula</span>
            </summary>
            <p className="ddt-tech mt-2 text-[13px] leading-[1.7] text-[var(--ink)]">
              {CURVE.formula}, capped at 100
            </p>
            <a href={CURVE.link} target="_blank" rel="noreferrer" className="ddt-link ddt-link-tap font-semibold">
              View this formula on GitHub<span className="ddt-sr"> (opens in a new tab)</span>
            </a>
          </details>
        </div>

        <div>
          <div className="flex justify-end">
            <span role="group" aria-label="Show the curves as" className="ddt-seg">
              <button type="button" aria-pressed={!table} onClick={() => setTable(false)}>
                Chart
              </button>
              <button type="button" aria-pressed={table} onClick={() => setTable(true)}>
                Table
              </button>
            </span>
          </div>
          {table ? (
            <div className="ddt-card mt-4 overflow-x-auto p-2">
              <table className="w-full min-w-[420px] text-left text-[15px]">
                <caption className="ddt-sr">Score by days open, for three rating pairs, with no target date</caption>
                <thead>
                  <tr className="border-b border-[var(--line)]">
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Days open
                    </th>
                    {data.map((s) => (
                      <th key={s.r} scope="col" className="px-3 py-3 text-right font-semibold">
                        {s.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE_DAYS.map((d) => (
                    <tr key={d} className="border-b border-[var(--line)] last:border-0">
                      <th scope="row" className="ddt-num px-3 py-2.5 font-medium">
                        {d}
                      </th>
                      {data.map((s) => (
                        <td key={s.r} className="ddt-num px-3 py-2.5 text-right font-medium">
                          {s.v[d]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <figure className="ddt-card relative mt-4 p-3 sm:p-5">
              <svg
                data-curve
                viewBox={`0 0 ${W} ${H}`}
                className="block h-auto w-full touch-pan-y"
                role="img"
                aria-label={`Score by days open. Rated 5 and 5 reaches 100 at day ${full}; rated 3 and 3 is ${data[1].v[MAX]} at day 90; rated 1 and 1 is ${data[2].v[MAX]} at day 90.`}
                onPointerMove={onMove}
                onPointerLeave={() => setHover(null)}
              >
                {[0, 50, 100].map((v) => (
                  <g key={v}>
                    <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="rgb(27 34 56 / 0.1)" />
                    <text x={PAD.l - 10} y={y(v) + 5} textAnchor="end" fontSize="14" fill="#596179">
                      {v}
                    </text>
                  </g>
                ))}
                {[0, 30, 60, 90].map((d) => (
                  <text key={d} x={x(d)} y={H - 16} textAnchor="middle" fontSize="14" fill="#596179">
                    {d}
                  </text>
                ))}
                {data.map((s) => (
                  <g key={s.r}>
                    <path
                      data-line
                      d={s.v.map((v, d) => `${d ? "L" : "M"}${x(d).toFixed(1)},${y(v).toFixed(1)}`).join("")}
                      fill="none"
                      stroke={s.color}
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      pathLength="1"
                    />
                    <text x={x(MAX) + 10} y={y(s.v[MAX]) + 5} fontSize="14" fontWeight="600" fill="#1B2238">
                      {s.name}
                    </text>
                  </g>
                ))}
                {hover !== null && (
                  <g aria-hidden="true">
                    <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} stroke="#1B2238" strokeWidth="1" />
                    {data.map((s) => (
                      <circle key={s.r} cx={x(hover)} cy={y(s.v[hover])} r="5" fill={s.color} stroke="#fff" strokeWidth="2" />
                    ))}
                  </g>
                )}
              </svg>
              <p className="mt-1 flex justify-between text-[14px] text-[var(--muted)]">
                <span>Score (vertical)</span>
                <span>Days open (horizontal)</span>
              </p>
              {hover !== null && (
                <p className="pointer-events-none absolute left-5 top-5 rounded-[12px] bg-[var(--ink)] px-3 py-2 text-[14px] text-[var(--canvas)]">
                  <span className="ddt-num block">Day {hover}</span>
                  {data.map((s) => (
                    <span key={s.r} className="block">
                      {s.name}: <span className="ddt-num">{s.v[hover]}</span>
                    </span>
                  ))}
                </p>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
