import { useState } from "react";

import { CASES, today } from "./breakChecks";
import { BREAK } from "./content";

/**
 * A grid of small live tests. Each box runs its check through the app's real code on a tap and
 * shows the message the app returns, with pinned links to the code and the test behind it.
 */
export default function Break() {
  const [out, setOut] = useState({});

  return (
    <section aria-labelledby="break-title" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
          <h2 id="break-title" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {BREAK.title}
              </span>
            </span>
          </h2>
          <p className="max-w-[52ch] text-[17px] leading-[1.6]">{BREAK.intro}</p>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c) => {
            const links = BREAK.links[c.id];
            const said = out[c.id];
            return (
              <li key={c.id} className="ddt-card flex flex-col p-5">
                <p className="text-[17px] font-semibold leading-snug">
                  {c.try}
                  {c.sample && <span className="ddt-muted font-normal"> ({c.sample})</span>}
                </p>
                <div className="mt-3 flex-1" aria-live="polite">
                  {said ? (
                    <>
                      {c.note && <p className="ddt-muted text-[14px]">{c.note}</p>}
                      <p className="mt-1 rounded-[12px] bg-[var(--canvas)] px-3 py-2.5 text-[16px] leading-[1.5]">&ldquo;{said}&rdquo;</p>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOut((o) => ({ ...o, [c.id]: c.run(today()) }))}
                      className="ddt-btn ddt-btn-line min-h-[44px] px-4 text-[15px]"
                    >
                      Run it<span className="ddt-sr">: {c.try}</span>
                    </button>
                  )}
                </div>
                <p className="mt-3 flex flex-wrap gap-x-5 text-[15px]">
                  <a href={links.code} target="_blank" rel="noreferrer" className="ddt-link ddt-link-tap font-semibold">
                    See the code<span className="ddt-sr"> for {c.try.toLowerCase()} (opens in a new tab)</span>
                  </a>
                  {links.test && (
                    <a href={links.test} target="_blank" rel="noreferrer" className="ddt-link ddt-link-tap font-semibold">
                      See the test<span className="ddt-sr"> for {c.try.toLowerCase()} (opens in a new tab)</span>
                    </a>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
