import { forwardRef, useEffect, useRef, useState } from "react";

import Mark from "./Mark";
import { heatColor, heatText } from "./heat";
import { itemScore, sampleItem } from "./model";
import { HERO, REPO, SAMPLE_LABEL } from "./content";

const END = 42;
const STEP_MS = 190; // 42 days in about 8 seconds
const ROWS = ["payments", "analytics", "checklist", "waitlist"];

function Meta({ s, className, hidden }) {
  return (
    <p aria-hidden={hidden ? "true" : undefined} className={`ddt-muted text-[13px] leading-snug sm:text-[14px] ${className}`}>
      Open {s.daysOpen} {s.daysOpen === 1 ? "day" : "days"}
      {s.overdueDays > 0 && (
        <span className="font-semibold text-[var(--ember-text)]">
          {" "}
          · {s.overdueDays} {s.overdueDays === 1 ? "day" : "days"} past its target date
        </span>
      )}
    </p>
  );
}

function Row({ k, day, lead }) {
  const item = sampleItem(k);
  const real = itemScore(k, day);
  // Not opened yet on this day: the row keeps its final size, hidden, so the board never jumps.
  const s = real ?? itemScore(k, END);
  return (
    <li
      aria-hidden={real ? undefined : "true"}
      className={`rounded-[14px] px-3 py-3 sm:px-4 ${lead ? "bg-[var(--canvas)]" : ""} ${real ? "" : "invisible"}`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-snug sm:text-[16px]">{item.title}</p>
          {/* The day-42 line sits invisibly in the same cell, so the row is always its final height. */}
          <div className="mt-0.5 grid">
            <Meta s={s} className="[grid-area:1/1]" />
            <Meta s={itemScore(k, END)} className="invisible [grid-area:1/1]" hidden />
          </div>
        </div>
        <p className="flex-none text-right">
          <span className="ddt-num block text-[26px] leading-none" style={{ color: heatText(s.debt) }}>
            {s.debt}
          </span>
          <span className="ddt-muted block text-[13px]">out of 100</span>
        </p>
      </div>
      <div className="ddt-bar mt-2.5">
        <span style={{ transform: `scaleX(${Math.max(0.02, s.debt / 100)})`, background: heatColor(s.debt) }} />
      </div>
      {lead && <p className="ddt-tech mt-1.5">impact {item.impact} · stress {item.stress}</p>}
    </li>
  );
}

/**
 * The first screen: what the app is, and its real scoring at work. One stuck decision ages a day
 * every 0.19 s from day 0 to day 42 through the app's own computeDebt, then holds. The other
 * decisions appear on the day they were opened. Reduced motion: two still states to switch between.
 */
const Hero = forwardRef(function Hero({ reduce, autoplay }, logoRef) {
  const [day, setDay] = useState(END);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(0);
  const board = useRef(null);

  const play = () => {
    clearInterval(timer.current);
    setDay(0);
    setPlaying(true);
    timer.current = setInterval(() => {
      setDay((d) => {
        if (d + 1 >= END) {
          clearInterval(timer.current);
          setPlaying(false);
          return END;
        }
        return d + 1;
      });
    }, STEP_MS);
  };

  // Plays once, when the board is on screen and the page has arrived.
  useEffect(() => {
    if (!autoplay || reduce || !board.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(board.current);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [autoplay, reduce]);

  const lead = itemScore("payments", day);

  return (
    <section aria-labelledby="ddt-title" className="relative">
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-14 gap-y-8 px-5 pb-14 pt-[calc(var(--site-header-height,72px)+8px)] lg:grid-rows-[auto_1fr] lg:gap-y-6 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-20 lg:pt-[calc(var(--site-header-height,72px)+44px)]">
        {/* Phones: intro, then the live board, then the rest. Desktop: text left, board right. */}
        <div className="lg:col-start-1 lg:row-start-1 lg:pt-2">
          <p className="flex items-center gap-3">
            <Mark ref={logoRef} size={44} />
            <span className="text-[17px] font-semibold uppercase leading-none tracking-[0.1em]">Decision Debt Tracker</span>
          </p>
          <p className="ddt-label mt-6">{HERO.eyebrow}</p>
          <p className="ddt-tech mt-1">{HERO.tech}</p>
          <h1 id="ddt-title" data-hero-title className="ddt-display mt-4 text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.04]">
            {HERO.title}
          </h1>
        </div>

        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
          <p className="max-w-[56ch] text-[17px] leading-[1.6]">{HERO.what}</p>
          <p className="ddt-muted mt-4 max-w-[56ch] text-[16px] leading-[1.6]">{HERO.why}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#watch" className="ddt-btn ddt-btn-solid">
              Try it
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v12m0 0 5-5m-5 5L2 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href={REPO} className="ddt-btn ddt-btn-line" target="_blank" rel="noreferrer">
              See the code on GitHub<span className="ddt-sr"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <figure ref={board} className="ddt-card relative order-2 m-0 self-start p-4 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 shadow-[0_24px_48px_-30px_rgb(27_34_56/0.35)] sm:p-6">
          <figcaption className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[16px] font-semibold">A sample team&rsquo;s open decisions</span>
            {reduce ? (
              <span role="group" aria-label="Show the board on" className="ddt-seg">
                {[0, END].map((d) => (
                  <button key={d} type="button" aria-pressed={day === d} onClick={() => setDay(d)}>
                    Day {d}
                  </button>
                ))}
              </span>
            ) : (
              <span className="ddt-num rounded-full bg-[var(--canvas)] px-3 py-1.5 text-[15px]">
                Day <span className="inline-block w-[2ch] text-right">{day}</span>
              </span>
            )}
          </figcaption>
          <ol className="mt-4 space-y-2">
            {ROWS.map((k, i) => (
              <Row key={k} k={k} day={day} lead={i === 0} />
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="ddt-tech">computeDebt() · scoring.ts</p>
            {!reduce && (
              <button type="button" onClick={play} disabled={playing} className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]">
                Play again
              </button>
            )}
          </div>
          <p className="ddt-muted mt-3 border-t border-[var(--line)] pt-3 text-[13px]">{SAMPLE_LABEL}</p>
          <p className="ddt-sr" aria-live="polite">
            {!playing && lead ? `Day ${day}: the payment provider decision scores ${lead.debt} out of 100.` : ""}
          </p>
        </figure>

        <ul className="order-4 grid gap-x-10 gap-y-5 border-t border-[var(--line)] pt-8 sm:grid-cols-3 lg:col-span-2 lg:mt-4">
          {HERO.facts.map((f) => (
            <li key={f.text} className="text-[16px] leading-[1.55]">
              <span className="block">{f.text}</span>
              <span className="ddt-tech mt-1 block">{f.tech}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

export default Hero;
