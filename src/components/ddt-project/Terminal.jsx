import { useEffect, useRef, useState } from "react";

import { CLI, SESSION } from "./content";

const CHAR_MS = 14;
const LINE_MS = 120;
const total = SESSION.length;

/**
 * Replay of a real command-line session, recorded at the pinned commit. Commands type out, output
 * lines appear; it starts once it's on screen. The whole transcript is always in the page for
 * screen readers, and reduced motion shows it complete and still.
 */
export default function Terminal({ reduce }) {
  const [line, setLine] = useState(total);
  const [chars, setChars] = useState(0);
  const [running, setRunning] = useState(false);
  const box = useRef(null);
  const timer = useRef(0);
  const pos = useRef({ line: total, chars: 0 });

  const tick = () => {
    const p = pos.current;
    if (p.line >= total) {
      setRunning(false);
      return;
    }
    const [kind, text] = SESSION[p.line];
    if (kind === "$" && p.chars < text.length) {
      p.chars = Math.min(text.length, p.chars + 3);
      setChars(p.chars);
      timer.current = setTimeout(tick, CHAR_MS);
      return;
    }
    p.line += 1;
    p.chars = 0;
    setLine(p.line);
    setChars(0);
    timer.current = setTimeout(tick, kind === "$" ? LINE_MS * 2 : LINE_MS);
  };

  const start = (from = 0) => {
    clearTimeout(timer.current);
    pos.current = { line: from, chars: 0 };
    setLine(from);
    setChars(0);
    setRunning(true);
    timer.current = setTimeout(tick, 250);
  };
  const pause = () => {
    clearTimeout(timer.current);
    setRunning(false);
  };
  const resume = () => {
    setRunning(true);
    timer.current = setTimeout(tick, 60);
  };

  useEffect(() => {
    if (reduce || !box.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          start(0);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(box.current);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, [reduce]);

  const done = line >= total;

  return (
    <section aria-labelledby="cli-title" className="border-t border-[var(--line)]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-16 gap-y-8 px-5 py-[clamp(64px,8vw,112px)] sm:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <div>
          <h2 id="cli-title" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {CLI.title}
              </span>
            </span>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6]">{CLI.body}</p>
          <p className="ddt-muted mt-4 max-w-[46ch] text-[16px] leading-[1.6]">{CLI.note}</p>
        </div>
        <figure ref={box} className="m-0">
          <figcaption className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[15px] font-semibold">{CLI.label}</span>
            {!reduce && (
              <span className="flex gap-2">
                {running ? (
                  <button type="button" onClick={pause} className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]">
                    Pause
                  </button>
                ) : (
                  !done && (
                    <button type="button" onClick={resume} className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]">
                      Resume
                    </button>
                  )
                )}
                <button type="button" onClick={() => start(0)} className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]">
                  Replay
                </button>
              </span>
            )}
          </figcaption>
          <div className="ddt-term mt-3 p-4 sm:p-6">
            <pre className="ddt-sr">{SESSION.map(([k, t]) => (k === "$" ? `$ ${t}` : t)).join("\n")}</pre>
            <pre aria-hidden="true" className="min-h-[34em] sm:min-h-[30em]">
              {SESSION.slice(0, Math.min(total, line + 1)).map(([kind, text], i) => {
                const current = i === line && !done;
                if (kind === "$") {
                  return (
                    <span key={i} className="block">
                      <span className="text-[#8fa8f5]">$ </span>
                      {current ? text.slice(0, chars) : text}
                      {current && <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-[#e4e8f2]" />}
                    </span>
                  );
                }
                if (current) return null;
                return (
                  <span key={i} className={`block ${kind === "err" ? "text-[#ffb4a3]" : "text-[#c3c9d8]"}`}>
                    {text}
                  </span>
                );
              })}
            </pre>
          </div>
        </figure>
      </div>
    </section>
  );
}
