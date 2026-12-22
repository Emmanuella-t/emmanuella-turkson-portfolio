import { useEffect, useMemo, useRef, useState } from "react";

import useFlipList from "@/components/career-match-project/useFlipList";
import { heatColor, heatText } from "./heat";
import { MAX_DAY, buildTeam, clearDependents, guidanceFor, resolveOn, viewOn } from "./model";
import { GROW, SAMPLE_LABEL } from "./content";

const SHORT = {
  payments: "Payment provider",
  checkout: "Checkout design",
  pricing: "Pricing copy",
  analytics: "Analytics tool",
  checklist: "Launch checklist owner",
  waitlist: "Beta waitlist",
};
const PLAY_TO = 42;
const PLAY_MS = 140;

/**
 * The special moment. The app's own sample team, loaded through its addSampleTeam(), on a 60-day
 * slider. Every score, total, health figure, the needs-attention order, each suggestion and both
 * unblock steps run through the app's real code (model.js). Deciding the payment question uses its
 * resolve path; clearing the two blockers uses its clear-blocker path, which still validates.
 */
export default function Grow({ reduce }) {
  const team = useMemo(buildTeam, []);
  const [decisions, setDecisions] = useState(team.decisions);
  const [day, setDay] = useState(PLAY_TO);
  const [stage, setStage] = useState(0); // 0 open, 1 decided, 2 blockers cleared
  const [decidedOn, setDecidedOn] = useState(null);
  const [drop, setDrop] = useState(0);
  const [picked, setPicked] = useState(team.idOf.get("payments"));
  const [asList, setAsList] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const timer = useRef(0);
  const [listRef, capture] = useFlipList(reduce, version);

  const v = useMemo(() => viewOn(decisions, day), [decisions, day]);
  const key = (id) => team.keyOf.get(id);
  const payId = team.idOf.get("payments");

  const moveTo = (d) => {
    capture();
    setDay(d);
    setVersion((n) => n + 1);
  };

  const stop = () => {
    clearInterval(timer.current);
    setPlaying(false);
  };
  const play = () => {
    if (playing) return stop();
    let d = day >= PLAY_TO ? Math.max(decidedOn ?? 0, 0) : day;
    moveTo(d);
    setPlaying(true);
    timer.current = setInterval(() => {
      d += 1;
      moveTo(d);
      if (d >= PLAY_TO) stop();
    }, PLAY_MS);
  };
  useEffect(() => () => clearInterval(timer.current), []);

  const decide = () => {
    try {
      const before = v.computed.get(payId)?.debt ?? 0;
      capture();
      setDecisions((list) => resolveOn(list, payId, day));
      setDrop(before);
      setDecidedOn(day);
      setStage(1);
      setPicked(team.idOf.get("checkout"));
      setVersion((n) => n + 1);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };
  const clear = () => {
    try {
      setDecisions((list) => clearDependents(list, payId, day));
      setStage(2);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };
  const reset = () => {
    stop();
    setDecisions(team.decisions);
    setStage(0);
    setDecidedOn(null);
    setPicked(payId);
    setError("");
    moveTo(PLAY_TO);
  };
  const snapshot = (which) => {
    if (which === "start") {
      reset();
      moveTo(0);
    } else if (which === "42") reset();
    else {
      setDecisions(resolveOn(team.decisions, payId, PLAY_TO));
      setDrop(viewOn(team.decisions, PLAY_TO).computed.get(payId)?.debt ?? 0);
      setDecidedOn(PLAY_TO);
      setStage(1);
      setPicked(team.idOf.get("checkout"));
      moveTo(PLAY_TO);
    }
  };

  const node = (id) => {
    const d = decisions.find((x) => x.id === id);
    const c = v.computed.get(id);
    return { d, c, k: key(id) };
  };
  const status = ({ d, c, k }) => {
    if (!c) return "Not opened yet";
    if (d.resolvedDate) return "Decided";
    const waits = d.blockers.some((b) => b.status === "active" && b.dependsOnDecisionId === payId);
    const parts = [];
    if (waits) parts.push("waits on the payment provider");
    if (c.overdueDays > 0) parts.push(`${c.overdueDays} days past target`);
    if (!parts.length) parts.push(stage === 2 && (k === "checkout" || k === "pricing") ? "ready to decide" : "open");
    return parts.join(" · ").replace(/^./, (s) => s.toUpperCase());
  };

  const sel = node(picked);
  const guide = sel.c && !sel.d.resolvedDate ? guidanceFor(sel.d, decisions, v.iso) : null;

  const renderNode = (id) => {
    const n = node(id);
    const score = n.c && !n.d.resolvedDate ? n.c.debt : null;
    return (
      <button
        type="button"
        aria-pressed={picked === id}
        disabled={!n.c}
        data-done={Boolean(n.d.resolvedDate)}
        onClick={() => setPicked(id)}
        key={id}
        className="ddt-node w-full p-3 disabled:cursor-default disabled:border-dashed disabled:text-[var(--night-muted)] sm:p-4"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="text-[15px] font-semibold leading-snug">{SHORT[n.k]}</span>
          <span className="ddt-num text-[22px] leading-none" style={score !== null ? { color: heatText(score, "dark") } : undefined}>
            {score ?? (n.d.resolvedDate ? "" : "-")}
          </span>
        </span>
        <span className="ddt-bar mt-2 block">
          {score !== null && <span style={{ transform: `scaleX(${Math.max(0.02, score / 100)})`, background: heatColor(score) }} />}
        </span>
        <span className="ddt-muted mt-1.5 block text-[13px] leading-snug">{status(n)}</span>
      </button>
    );
  };

  const linked = stage < 2;
  const ids = ["payments", "checkout", "pricing", "analytics", "checklist", "waitlist"].map((k) => team.idOf.get(k));
  const pct = (day / MAX_DAY) * 100;

  return (
    <section id="watch" aria-labelledby="watch-title" className="ddt-night scroll-mt-[var(--site-header-height,72px)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <h2 id="watch-title" className="ddt-display text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {GROW.title}
              </span>
            </span>
          </h2>
          <p className="max-w-[52ch] text-[17px] leading-[1.6] text-[#dfe3ee]">{GROW.intro}</p>
        </div>

        {/* Controls: on phones they stay at the bottom of the screen while the section is in view. */}
        <div className="sticky bottom-0 z-10 -mx-5 mt-8 border-t border-[var(--night-line)] bg-[var(--ink)] px-5 pb-3 pt-2 sm:mx-0 sm:px-0 lg:static lg:border-0 lg:p-0">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <label htmlFor="ddt-day" className="ddt-num w-[4.5rem] flex-none text-[20px]">
              Day {day}
            </label>
            <input
              id="ddt-day"
              type="range"
              min={decidedOn ?? 0}
              max={MAX_DAY}
              step={1}
              value={day}
              aria-valuetext={`Day ${day} of ${MAX_DAY}`}
              onChange={(e) => {
                stop();
                moveTo(Number(e.target.value));
              }}
              className="ddt-range min-w-[200px] flex-1"
              style={{ "--pct": `${pct}%`, "--fill": heatColor(Math.min(100, v.summary.averageDebt || 0)) }}
            />
            {reduce ? (
              <span role="group" aria-label="Snapshots" className="flex flex-wrap gap-2">
                <button type="button" className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]" onClick={() => snapshot("start")}>
                  Day 0
                </button>
                <button type="button" className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]" onClick={() => snapshot("42")}>
                  Day 42
                </button>
                <button type="button" className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]" onClick={() => snapshot("after")}>
                  After the payment decision
                </button>
              </span>
            ) : (
              <button type="button" onClick={play} className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]">
                {playing ? "Pause" : "Play six weeks"}
              </button>
            )}
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-4 border-b border-[var(--night-line)] pb-6">
          <div>
            <dt className="text-[14px] text-[#dfe3ee] sm:text-[15px]">Total debt</dt>
            <dd className="ddt-num text-[clamp(1.8rem,4vw,2.8rem)] leading-tight">{v.summary.totalDebt}</dd>
            <dd className="ddt-tech hidden sm:block">sum of open scores</dd>
          </div>
          <div>
            <dt className="text-[14px] text-[#dfe3ee] sm:text-[15px]">Decision health</dt>
            <dd className="ddt-num text-[clamp(1.8rem,4vw,2.8rem)] leading-tight">
              {v.summary.healthScore}
              <span className="ddt-muted block text-[15px] font-medium sm:inline"> out of 100</span>
            </dd>
            <dd className="ddt-tech hidden sm:block">100 × e^(−total / 160)</dd>
          </div>
          <div>
            <dt className="text-[14px] text-[#dfe3ee] sm:text-[15px]">Overdue</dt>
            <dd className="ddt-num text-[clamp(1.8rem,4vw,2.8rem)] leading-tight">{v.summary.overdueCount}</dd>
          </div>
        </dl>

        <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="ddt-label text-[#dfe3ee]">The team&rsquo;s open decisions</p>
              <span role="group" aria-label="Show the team as" className="ddt-seg">
                <button type="button" aria-pressed={!asList} onClick={() => setAsList(false)}>
                  Map
                </button>
                <button type="button" aria-pressed={asList} onClick={() => setAsList(true)}>
                  List
                </button>
              </span>
            </div>

            {asList ? (
              <ul className="mt-4 divide-y divide-[var(--night-line)] border-y border-[var(--night-line)]">
                {ids.map((id) => {
                  const n = node(id);
                  return (
                    <li key={id} className="py-3 text-[16px]">
                      <span className="font-semibold">{SHORT[n.k]}</span>:{" "}
                      {n.c && !n.d.resolvedDate ? `score ${n.c.debt}, ` : ""}
                      {status(n).toLowerCase()}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-4">
                <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)]">
                  {renderNode(ids[0])}
                  <svg aria-hidden="true" viewBox="0 0 64 120" className="mx-auto hidden h-[120px] w-16 sm:block">
                    {/* Same direction as the app's map: from the decision that blocks to the ones it holds up. */}
                    {[30, 90].map((y1) => (
                      <path
                        key={y1}
                        d={`M2 60 C 30 60, 30 ${y1}, 56 ${y1}`}
                        fill="none"
                        stroke={linked ? "#F2F4F8" : "rgb(242 244 248 / 0.25)"}
                        strokeWidth="1.75"
                        strokeDasharray={stage === 1 ? "4 4" : undefined}
                      />
                    ))}
                    {[30, 90].map((y1) => (
                      <path key={`h${y1}`} d={`M54 ${y1 - 6} L62 ${y1} L54 ${y1 + 6}`} fill="none" stroke={linked ? "#F2F4F8" : "rgb(242 244 248 / 0.25)"} strokeWidth="1.75" />
                    ))}
                  </svg>
                  <p aria-hidden="true" className="ddt-muted text-center text-[13px] sm:hidden">
                    {linked ? "↓ holds up these two" : "No longer holding them up"}
                  </p>
                  <div className="grid gap-3">
                    {renderNode(ids[1])}
                    {renderNode(ids[2])}
                  </div>
                </div>
                <p className="ddt-muted mt-6 text-[13px]">Not linked to anything</p>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {ids.slice(3).map(renderNode)}
                </div>
              </div>
            )}
            <p className="ddt-muted mt-4 text-[13px]">{SAMPLE_LABEL}</p>
          </div>

          <div className="space-y-8">
            <div>
              <p className="ddt-label text-[#dfe3ee]">Needs attention first</p>
              <p className="ddt-tech mt-1">overdue time, then score, then impact</p>
              <ol ref={listRef} className="mt-3 space-y-2">
                {v.attention.map((d, i) => (
                  <li key={d.id} data-flip className="flex items-center gap-3 rounded-[12px] border border-[var(--night-line)] px-3 py-2.5">
                    <span className="ddt-num w-4 text-[15px] text-[#dfe3ee]">{i + 1}</span>
                    <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">{SHORT[key(d.id)]}</span>
                    <span className="ddt-num text-[17px]" style={{ color: heatText(d.debt, "dark") }}>
                      {d.debt}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div aria-live="polite">
              <p className="ddt-label text-[#dfe3ee]">{SHORT[sel.k]}</p>
              {guide ? (
                <>
                  <p className="mt-2 text-[16px] leading-[1.55]">
                    <span className="text-[#dfe3ee]">What the app suggests: </span>
                    {guide.step}
                  </p>
                  {guide.why && (
                    <p className="ddt-muted mt-1.5 text-[15px] leading-[1.55]">
                      <span>Why: </span>
                      {guide.why}
                    </p>
                  )}
                  {guide.readiness && <p className="ddt-tech mt-1.5">readiness: {guide.readiness.toLowerCase()}</p>}
                </>
              ) : (
                <p className="ddt-muted mt-2 text-[15px]">{sel.d?.resolvedDate ? "Decided." : "Not opened yet on this day."}</p>
              )}
            </div>

            <div className="border-t border-[var(--night-line)] pt-6">
              {stage === 0 && (
                <button type="button" onClick={decide} className="ddt-btn w-full bg-[var(--canvas)] text-[var(--ink)] sm:w-auto">
                  Make the payment decision
                </button>
              )}
              {stage === 1 && (
                <>
                  <p className="text-[16px] leading-[1.55]" role="status">
                    Decided. It leaves the open list, so total debt falls by <span className="ddt-num">{drop}</span>. The two decisions waiting on it now get a new suggestion.
                  </p>
                  <button
                    type="button"
                    onClick={clear}
                    disabled={day < 14}
                    className="ddt-btn mt-4 w-full whitespace-normal bg-[var(--canvas)] py-3 text-left text-[var(--ink)] sm:w-auto"
                  >
                    Clear the blockers it was holding up
                  </button>
                  {day < 14 && <p className="ddt-muted mt-2 text-[15px]">Move to day 14 or later, once both have been opened.</p>}
                </>
              )}
              {stage === 2 && (
                <p className="text-[16px] leading-[1.55]" role="status">
                  Both are ready to decide. Their scores are still climbing.
                </p>
              )}
              {error && <p className="mt-3 text-[15px] font-semibold text-[#ffb4a3]">{error}</p>}
              {stage > 0 && (
                <p className="ddt-display mt-5 text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.25]">{GROW.key}</p>
              )}
              {stage > 0 && (
                <button type="button" onClick={reset} className="ddt-link ddt-link-tap mt-2 font-semibold">
                  Start over
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
