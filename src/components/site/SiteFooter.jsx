import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PERSON } from "@/data/site";
import { SHELL, ResumeLinks } from "./basics";
import { Eyebrow, TextLink } from "./editorial";

/*
 * Footer (brief, section 9): an oversized looping "LET'S TALK · DOWNLOAD CV"
 * marquee, with separate working links for contact and each résumé.
 * The marquee is decoration (hidden from screen readers); the links below carry
 * the meaning. It speeds up with scrolling, has a visible pause button, and
 * stands still with reduced motion.
 */
function Phrase() {
  return (
    <span className="marquee-phrase" aria-hidden="true">
      <em className="font-display font-medium italic text-brand-goldlit">Let&rsquo;s talk</em>
      <span className="marquee-dot">·</span>
      <span className="font-mono font-normal tracking-[-0.03em] text-brand-vellum">
        <span className="text-brand-gold">{"{ "}</span>Download CV<span className="text-brand-gold">{" }"}</span>
      </span>
      <span className="marquee-dot">·</span>
    </span>
  );
}

function Marquee() {
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  // Scroll speed nudges the loop faster, then it eases back.
  useEffect(() => {
    const el = track.current;
    if (!el || !el.getAnimations || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let boost = 0;
    let raf = 0;
    const tick = () => {
      boost *= 0.92;
      const anim = el.getAnimations()[0];
      if (anim && !pausedRef.current) anim.playbackRate = 1 + boost;
      raf = boost > 0.02 ? requestAnimationFrame(tick) : 0;
      if (!raf && anim && !pausedRef.current) anim.playbackRate = 1;
    };
    const onScroll = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(16, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      boost = Math.min(4, Math.max(boost, v * 2.5));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative">
      <div className="marquee overflow-hidden" aria-hidden="true">
        <div ref={track} className={`marquee-track ${paused ? "is-paused" : ""}`}>
          {[0, 1].map((half) => (
            <span key={half} className="marquee-half">
              <Phrase />
              <Phrase />
            </span>
          ))}
        </div>
      </div>
      <div className={SHELL}>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle press mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-vellum/25 px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-vellum/85 transition-colors duration-200 hover:border-brand-goldlit hover:text-brand-goldlit"
        >
          {paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
          {paused ? "Play" : "Pause"} animation
        </button>
      </div>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      style={{ scrollMarginTop: "var(--site-header-height)" }}
      className="bg-brand-espresso pb-[calc(2.5rem+var(--safe-bottom))] pt-[clamp(72px,10vw,120px)] text-brand-vellum"
    >
      <h2 className="sr-only">Contact</h2>
      <Marquee />

      <div id="footer-links" className={`${SHELL} mt-[clamp(56px,8vw,96px)]`}>
        <div className="grid gap-12 border-t border-brand-vellum/15 pt-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <Eyebrow t="dark">Open to full-time roles · Starting 2027</Eyebrow>
            <a
              href={`mailto:${PERSON.email}`}
              className="link-draw mt-4 inline-block font-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight text-brand-vellum transition-colors duration-200 hover:text-brand-goldlit"
            >
              {PERSON.email}
            </a>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">Contact</h3>
            <ul className="mt-3 flex flex-col">
              <li>
                <TextLink t="dark" href={`mailto:${PERSON.email}`} arrow={false} className="min-h-[44px]">
                  Email
                </TextLink>
              </li>
              <li>
                <TextLink t="dark" href={PERSON.linkedin} className="min-h-[44px]">
                  LinkedIn
                </TextLink>
              </li>
              <li>
                <TextLink t="dark" href={PERSON.github} className="min-h-[44px]">
                  GitHub
                </TextLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">Résumés</h3>
            <div className="mt-3 flex flex-col">
              <ResumeLinks which="swe" tone="dark" />
              <ResumeLinks which="ux" tone="dark" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-brand-vellum/10 pt-6">
          <img src="/logo-white.png" alt="" aria-hidden="true" className="h-9 w-auto opacity-80" />
          <p className="font-body text-[13px] text-brand-vellum/60">© 2026 {PERSON.name}</p>
        </div>
      </div>
    </footer>
  );
}
