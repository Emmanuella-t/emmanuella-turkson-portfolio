import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import useFlipList from "./useFlipList";
import { GRADES, MATCHERS, MATCHER_COLOR, TRY_IT, ordinal, replay, skillName } from "./content";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
const rank = (job, m) => [...job.resumes].sort((a, b) => b[m].score - a[m].score);

function Chips({ items, tone }) {
  if (!items.length) return <p className="text-[14px] text-[var(--cm-stone)]">None</p>;
  const cls =
    tone === "found"
      ? "bg-[var(--cm-sage)] text-[var(--cm-ever)]"
      : tone === "weaker"
        ? "border border-dashed border-[var(--cm-stone)] text-[var(--cm-ink)]"
        : "border border-[var(--cm-line)] text-[var(--cm-ink)]";
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className={`rounded-full px-2.5 py-1 text-[13px] font-medium ${cls}`}>
          {skillName(s)}
        </li>
      ))}
    </ul>
  );
}

/**
 * Try it: the nine unseen-test jobs, every judged résumé, ranked by all three matchers with
 * their real scores. Picking a résumé draws one trace through its place in each column (the
 * line-and-node of the logo), so you can see how differently the matchers rank it.
 */
export default function TryIt({ reduce }) {
  const [jobId, setJobId] = useState(replay.jobs[0].id);
  const job = replay.jobs.find((j) => j.id === jobId);
  const ranks = useMemo(() => Object.fromEntries(MATCHERS.map((m) => [m.id, rank(job, m.id)])), [job]);
  const [picked, setPicked] = useState(() => ranks.hybrid[0].id);
  const [hover, setHover] = useState(null);
  const [phoneMatcher, setPhoneMatcher] = useState("hybrid");
  const [version, setVersion] = useState(0);
  const [gridRef, capture] = useFlipList(reduce, version);
  const [trace, setTrace] = useState(null);
  const active = hover || picked;
  const resume = job.resumes.find((r) => r.id === picked) || job.resumes[0];

  const chooseJob = (id) => {
    if (id === jobId) return;
    const next = replay.jobs.find((j) => j.id === id);
    setJobId(id);
    setPicked(rank(next, "hybrid")[0].id);
    setHover(null);
  };

  const measure = useCallback(() => {
    const grid = gridRef.current;
    if (!grid || window.innerWidth < 1024) return setTrace(null);
    const box = grid.getBoundingClientRect();
    const pts = MATCHERS.map((m) => {
      const el = grid.querySelector(`[data-col="${m.id}"] [data-id="${active}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { l: r.left - box.left, r: r.right - box.left, y: r.top - box.top + r.height / 2 };
    });
    if (pts.some((p) => !p)) return setTrace(null);
    let d = "";
    const nodes = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = { x: pts[i].r, y: pts[i].y };
      const b = { x: pts[i + 1].l, y: pts[i + 1].y };
      const mx = (a.x + b.x) / 2;
      d += `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y} `;
      nodes.push(a, b);
    }
    setTrace({ d, nodes, w: box.width, h: box.height, key: `${jobId}-${active}` });
  }, [active, jobId, gridRef]);

  useIso(() => {
    measure();
  }, [measure, version]);

  useEffect(() => {
    const ro = new ResizeObserver(() => measure());
    if (gridRef.current) ro.observe(gridRef.current);
    return () => ro.disconnect();
  }, [measure, gridRef]);

  // Re-rank with a glide when the job changes.
  const onJob = (id) => {
    capture();
    chooseJob(id);
    setVersion((v) => v + 1);
  };

  return (
    <section id="try-it" aria-labelledby="try-title" className="scroll-mt-[calc(var(--site-header-height,72px)+12px)] border-t border-[var(--cm-line)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,120px)] sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <h2 id="try-title" className="cm-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05] text-[var(--cm-ever)]">
              <span data-mask className="block overflow-hidden pb-[0.08em]">
                <span data-mask-inner className="block">
                  {TRY_IT.title}
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-[56ch] text-[16px] leading-[1.65]">{TRY_IT.intro}</p>
        </div>

        <div className="mt-10">
          <p id="job-label" className="mb-3 text-[13px] font-semibold text-[var(--cm-ever)]">
            Job
          </p>
          <div role="group" aria-labelledby="job-label" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {replay.jobs.map((j) => (
              <button key={j.id} type="button" aria-pressed={j.id === jobId} onClick={() => onJob(j.id)} className="cm-pill flex-none whitespace-nowrap">
                {j.title}
              </button>
            ))}
          </div>
        </div>

        <div role="group" aria-label="Show matcher" className="cm-seg mt-6 w-full lg:!hidden">
          {MATCHERS.map((m) => (
            <button key={m.id} type="button" aria-pressed={phoneMatcher === m.id} onClick={() => setPhoneMatcher(m.id)} className="flex-1">
              {m.short}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="relative mt-6 grid gap-x-12 gap-y-8 lg:mt-10 lg:grid-cols-3">
          {MATCHERS.map((m) => (
            <div key={m.id} data-col={m.id} className={phoneMatcher === m.id ? "" : "hidden lg:block"}>
              <div className="flex items-start gap-2.5 border-b border-[var(--cm-line)] pb-3">
                <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 flex-none rounded-full" style={{ background: MATCHER_COLOR[m.id] }} />
                <div>
                  <h3 className="cm-display text-[19px] leading-tight text-[var(--cm-ever)]">{m.name}</h3>
                  <p className="cm-tech mt-0.5">{m.tech}</p>
                </div>
              </div>
              <ol className="mt-3 space-y-1.5" aria-label={`${m.name} ranking for ${job.title}`}>
                {ranks[m.id].map((r, i) => (
                  <li key={r.id} data-flip>
                    <button
                      type="button"
                      data-id={r.id}
                      aria-pressed={picked === r.id}
                      onClick={() => setPicked(r.id)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(r.id)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
                      className={`cm-row flex min-h-[60px] w-full items-center gap-3 px-3 py-2 text-left ${
                        active === r.id ? "lg:bg-[rgb(23_63_53/0.05)]" : ""
                      }`}
                    >
                      <span className="cm-display w-4 flex-none text-right text-[16px] text-[var(--cm-stone)]">{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 block text-[13.5px] font-medium leading-snug">{r.summary}</span>
                        <span className="mt-1 block text-[11.5px] text-[var(--cm-stone)]">My grade: {GRADES[r.grade]}</span>
                      </span>
                      <span className="cm-display w-11 flex-none text-right text-[18px] text-[var(--cm-ever)]">
                        {r[m.id].score.toFixed(1)}
                        <span className="cm-sr"> out of 100</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          {trace && (
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block" width={trace.w} height={trace.h} viewBox={`0 0 ${trace.w} ${trace.h}`}>
              <path
                key={trace.key}
                d={trace.d}
                fill="none"
                stroke="var(--cm-green)"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                className={reduce ? "" : "cm-draw"}
              />
              {trace.nodes.map((n, i) => (
                <circle key={i} cx={n.x} cy={n.y} r="4" fill="var(--cm-green)" stroke="var(--cm-ivory)" strokeWidth="2" />
              ))}
            </svg>
          )}
        </div>

        <div className="mt-10 rounded-[22px] bg-white p-5 ring-1 ring-[var(--cm-line)] sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="cm-display text-[22px] text-[var(--cm-ever)]">Why this match</h3>
            <p className="text-[13px] text-[var(--cm-stone)]">
              {resume.summary} · My grade: {GRADES[resume.grade]}
            </p>
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-[var(--cm-line)] py-4">
            {MATCHERS.map((m) => {
              const pos = ranks[m.id].findIndex((r) => r.id === resume.id) + 1;
              return (
                <div key={m.id}>
                  <dt className="text-[12px] font-semibold text-[var(--cm-ever)] sm:text-[13px]">{m.name}</dt>
                  <dd className="mt-1">
                    <span className="cm-display text-[22px] text-[var(--cm-ever)]">{resume[m.id].score.toFixed(1)}</span>
                    <span className="block text-[12px] text-[var(--cm-stone)] sm:ml-1.5 sm:inline">
                      {ordinal(pos)} of {job.resumes.length}
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <div>
              <h4 className="mb-2 text-[14px] font-semibold">{TRY_IT.found}</h4>
              <Chips items={resume.hybrid.matched} tone="found" />
            </div>
            <div>
              <h4 className="mb-2 text-[14px] font-semibold">{TRY_IT.missing}</h4>
              <Chips items={resume.hybrid.missing} tone="missing" />
            </div>
            <div>
              <h4 className="text-[14px] font-semibold">{TRY_IT.weaker}</h4>
              <p className="cm-tech mb-2">{TRY_IT.weakerTech}</p>
              <Chips items={resume.hybrid.weaker} tone="weaker" />
            </div>
          </div>
          <p className="mt-5 text-[13px] text-[var(--cm-stone)]">{TRY_IT.meaningNote}</p>
        </div>
        <p className="mt-4 text-[13px] text-[var(--cm-stone)]">{TRY_IT.footnote}</p>
      </div>
    </section>
  );
}
