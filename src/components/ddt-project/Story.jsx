import { useEffect, useRef, useState } from "react";

import { heatColor, heatText } from "./heat";
import { itemScore, sampleItem, computeHealthScore } from "./model";
import { SAMPLE_LABEL, STORY } from "./content";

const KEYS = ["payments", "checkout", "pricing"];
const SHORT = { payments: "Payment provider", checkout: "Checkout design", pricing: "Pricing copy" };
const WORDS = ["None", "One", "Two", "Three"];

function weekData(week) {
  const day = week * 7;
  const rows = KEYS.map((k) => ({ k, s: itemScore(k, day) })).filter((r) => r.s);
  const total = rows.reduce((n, r) => n + r.s.debt, 0);
  return { day, rows, total, health: computeHealthScore(total), late: rows.filter((r) => r.s.overdueDays > 0).length };
}

const WEEKS = [1, 3, 6].map((week) => ({ week, ...weekData(week) }));

/** What each week says. Week 6's count of late decisions is read from the data, not written in. */
function text(w) {
  if (w.week === 1)
    return "It starts as a small open question: which payment provider do we launch with? Nobody's against deciding. It just isn't anyone's first job this week.";
  if (w.week === 3) return "Two more decisions now wait on it: the checkout design and the pricing copy. They can't move until it does.";
  const lead = w.late === w.rows.length ? "Every target date has passed." : `${WORDS[w.late]} of the three are now past their target date,`;
  return `${lead} and the team's decision health has fallen to ${w.health} out of 100.`;
}

function Board({ w }) {
  return (
    <div className="ddt-card p-4 sm:p-5">
      <p className="flex items-baseline justify-between gap-3">
        <span className="ddt-label">Week {w.week}</span>
        <span className="ddt-muted ddt-num text-[14px]">Day {w.day}</span>
      </p>
      <ul className="mt-3 space-y-3">
        {KEYS.map((k) => {
          const r = w.rows.find((x) => x.k === k);
          return (
            <li key={k}>
              <p className="flex items-baseline justify-between gap-3">
                <span className={`text-[15px] font-semibold ${r ? "" : "text-[var(--muted)]"}`}>
                  {SHORT[k]}
                  {k !== "payments" && <span className="ddt-muted font-normal"> · waits on the payment provider</span>}
                </span>
                <span className="ddt-num text-[20px]" style={r ? { color: heatText(r.s.debt) } : undefined}>
                  {r ? r.s.debt : "-"}
                </span>
              </p>
              <div className="ddt-bar mt-1.5">
                {r && <span style={{ transform: `scaleX(${Math.max(0.02, r.s.debt / 100)})`, background: heatColor(r.s.debt) }} />}
              </div>
              {r && r.s.overdueDays > 0 && (
                <p className="mt-1 text-[13px] font-semibold text-[var(--ember-text)]">{r.s.overdueDays} days past its target date</p>
              )}
              {!r && <p className="ddt-muted mt-1 text-[13px]">Not opened yet</p>}
            </li>
          );
        })}
      </ul>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-3">
        <div>
          <dt className="ddt-muted text-[13px]">Total debt</dt>
          <dd className="ddt-num text-[22px]">{w.total}</dd>
        </div>
        <div>
          <dt className="ddt-muted text-[13px]">Decision health</dt>
          <dd className="ddt-num text-[22px]">
            {w.health}
            <span className="ddt-muted text-[14px] font-medium"> out of 100</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

/**
 * Weeks 1, 3 and 6 of the sample, scored by computeDebt. Desktop: the board stays in view while
 * the three weeks scroll past beside it (about two screens; a sticky column, not a scroll pin).
 * Phone: each week carries its own board.
 */
export default function Story() {
  const [active, setActive] = useState(0);
  const steps = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="story-title" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
        <h2 id="story-title" className="ddt-display max-w-[18ch] text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              {STORY.title}
            </span>
          </span>
        </h2>
        <div className="mt-10 grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <ol>
            {WEEKS.map((w, i) => (
              <li
                key={w.week}
                ref={(el) => (steps.current[i] = el)}
                data-step={i}
                className={`py-6 lg:flex lg:min-h-[56vh] lg:flex-col lg:py-0 ${i === 0 ? "lg:justify-start lg:pt-16" : "lg:justify-center"}`}
              >
                <p className="ddt-label text-[var(--accent)]">Week {w.week}</p>
                <p
                  className={`ddt-display mt-3 max-w-[30ch] text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.2] transition-colors duration-300 ${
                    active === i ? "" : "lg:text-[var(--muted)]"
                  }`}
                >
                  {text(w)}
                </p>
                <div className="mt-5 lg:hidden">
                  <Board w={w} />
                </div>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-210px)]">
              <Board w={WEEKS[active]} />
              <p className="ddt-muted mt-3 text-[13px]">{SAMPLE_LABEL}</p>
            </div>
          </div>
        </div>
        <p className="mt-8 max-w-[40ch] text-[clamp(1.2rem,2vw,1.5rem)] font-semibold leading-snug">{STORY.close}</p>
        <p className="ddt-tech mt-2">{STORY.tech}</p>
        <p className="ddt-muted mt-3 text-[13px] lg:hidden">{SAMPLE_LABEL}</p>
      </div>
    </section>
  );
}
