import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";

/*
 * Floating pill nav at the bottom of the homepage (brief, section 9).
 * - Appears once the hero is over, so it never sits on the hero's doors.
 * - Highlights the section in view (aria-current="location").
 * - Steps aside while the footer links are on screen, so it never covers them.
 * - Clears the phone's home indicator via the safe-area inset.
 */
export default function SectionPill({ sections, showAfter, hideOver = "footer-links" }) {
  const [active, setActive] = useState(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const start = document.getElementById(showAfter);
      const cover = document.getElementById(hideOver);
      const started = start ? start.getBoundingClientRect().top < vh * 0.6 : false;
      const overFooter = cover ? cover.getBoundingClientRect().top < vh - 8 : false;
      setShown(started && !overFooter);

      // The active section is the last one whose top has passed 40% of the screen.
      let current = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= vh * 0.4) current = s.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections, showAfter, hideOver]);

  return (
    <MotionConfig reducedMotion="user">
      <nav
        aria-label="On this page"
        aria-hidden={shown ? undefined : "true"}
        {...(shown ? {} : { inert: "" })}
        className={`section-pill ${shown ? "is-shown" : ""}`}
      >
        <ul className="flex items-center gap-0.5 rounded-full border border-brand-vellum/20 bg-brand-espresso/95 p-1 shadow-[0_10px_30px_-12px_rgb(28_10_8/0.6)] backdrop-blur-md">
          {sections.map((s) => {
            const on = active === s.id;
            return (
              <li key={s.id} className="relative">
                {on && (
                  <motion.span
                    layoutId="section-pill-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-brand-gold"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                  />
                )}
                <a
                  href={`#${s.id}`}
                  aria-current={on ? "location" : undefined}
                  className={`press relative flex min-h-[44px] items-center rounded-full px-2.5 font-body text-[12.5px] font-semibold transition-colors duration-200 sm:px-4 sm:text-[13px] ${
                    on ? "text-brand-espresso" : "text-brand-vellum/85 hover:text-brand-vellum"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
}
