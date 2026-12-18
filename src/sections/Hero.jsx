import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { Head } from "vite-react-ssg";

// WebP of hero-portrait.png (same 544x467 cutout, alpha kept): 31 KB instead of 247 KB.
import heroPortrait from "../assets/images/hero-portrait.webp";
import { SHELL } from "@/components/site/basics";
import { Track } from "@/components/site/editorial";
import { jumpTo } from "@/components/site/SmoothScroll";
import { ROUTES } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BEATS = 6;
const SKIP_TARGET = "#selected-work";

/*
 * Homepage hero: "One person. Both sides of the product."
 *
 * Six beats. The markup is the same everywhere; the presentation depends on
 * the screen and motion settings:
 *   - 1024px and up, motion allowed: one pinned stage, about one screen of
 *     scrolling per beat, scrubbed so scrolling back reverses the story.
 *     JS adds `is-pinned` to switch the beats from sections to layers.
 *   - phones and tablets: the beats are normal sections that reveal on scroll.
 *   - reduced motion: the beats are static sections; nothing pins or moves.
 * All copy is visible in the HTML. Hidden starting states are set by JS only.
 */
export default function Hero() {
  const root = useRef(null);
  const story = useRef(null); // the pinned ScrollTrigger, for the doors' focus jump

  useGSAP(
    () => {
      const el = root.current;
      const q = gsap.utils.selector(root);
      const headerOffset = () =>
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-header-height")) || 72;
      const counters = q("[data-count]");
      const showCount = (node, v) => {
        node.textContent = Math.round(v).toLocaleString("en-US");
      };

      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions;
          if (!motion) return; // Reduced motion: static sections.

          // Beat 0 entrance, once on load: the name rises, the portrait settles,
          // the role line types in.
          gsap
            .timeline({ defaults: { ease: "expo.out" } })
            .from(q("[data-name-line]"), { clipPath: "inset(100% 0% 0% 0%)", y: 40, duration: 1.1, stagger: 0.12 })
            .from(q("[data-portrait-img]"), { autoAlpha: 0, y: 28, duration: 1 }, 0.15)
            .fromTo(
              q("[data-role-line]"),
              { clipPath: "inset(0% 100% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "steps(36)" },
              0.55,
            );

          const [first, last] = q("[data-name-line]");

          if (!desktop) {
            // Phones and tablets: beats reveal as they arrive; numbers count once.
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: { trigger: q('[data-beat="0"]')[0], start: () => `top ${headerOffset()}px`, end: "bottom top", scrub: 0.4 },
              })
              .to(first, { xPercent: -6 }, 0)
              .to(last, { xPercent: 6 }, 0);

            q("[data-beat]").forEach((beat) => {
              if (beat.dataset.beat === "0") return;
              const items = beat.querySelectorAll("[data-reveal]");
              const tl = gsap.timeline({ scrollTrigger: { trigger: beat, start: "top 78%", once: true } });
              tl.from(items, { autoAlpha: 0, y: 24, duration: 0.7, ease: "expo.out", stagger: 0.08 });
              beat.querySelectorAll("[data-piece]").forEach((piece, i) => {
                tl.from(piece, { autoAlpha: 0, duration: 0.4, ease: "power1.out" }, 0.35 + i * 0.22);
              });
              beat.querySelectorAll("[data-count]").forEach((node) => {
                const o = { v: 0 };
                showCount(node, 0);
                tl.to(o, { v: Number(node.dataset.count), duration: 1.2, ease: "power2.out", onUpdate: () => showCount(node, o.v) }, 0.2);
              });
              beat.querySelectorAll("[data-door]").forEach((door) => {
                tl.from(door, { x: door.dataset.door === "eng" ? -30 : 30, autoAlpha: 0, duration: 0.8, ease: "expo.out" }, 0.1);
              });
            });
            return () => counters.forEach((n) => showCount(n, Number(n.dataset.count)));
          }

          // ---- Desktop: the pinned story ----------------------------------
          el.classList.add("is-pinned");
          const beat = (n) => q(`[data-beat="${n}"]`)[0];
          const fills = q("[data-progress-fill]");
          const setProgress = (p) => {
            const current = Math.min(BEATS - 1, Math.round(p * (BEATS - 1)));
            fills.forEach((f, i) => f.classList.toggle("is-on", i <= current));
            el.classList.toggle("doors-live", p > 0.9);
          };

          // Later beats start hidden (opacity only, so screen readers still reach them).
          gsap.set([beat(1), beat(2), beat(3), beat(4)], { opacity: 0, y: 30 });
          gsap.set(q("[data-doors-line], [data-door-content]"), { opacity: 0, y: 20 });
          gsap.set(q('[data-door="design"]'), { clipPath: "inset(0% 0% 0% 100%)" });
          gsap.set(q('[data-door="eng"]'), { opacity: 0 });
          gsap.set(q("[data-piece]"), { opacity: 0 });
          counters.forEach((n) => showCount(n, 0));

          const counterState = counters.map(() => ({ v: 0 }));
          const portrait = q("[data-portrait]")[0];

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut", duration: 0.5 },
            scrollTrigger: {
              trigger: el,
              start: () => `top ${headerOffset()}px`,
              end: () => `+=${(BEATS - 1) * 100}%`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => setProgress(self.progress),
              onRefresh: (self) => setProgress(self.progress),
            },
          });
          story.current = tl.scrollTrigger;

          // Beat 0 -> 1: the name splits, the portrait shifts aside.
          tl.to(first, { xPercent: -38, opacity: 0.2, duration: 0.7 }, 0.15)
            .to(last, { xPercent: 38, opacity: 0.2, duration: 0.7 }, 0.15) // slides right, behind the portrait
            .to(portrait, { xPercent: 12, scale: 0.82, transformOrigin: "100% 100%", duration: 0.7 }, 0.15)
            .to(q("[data-role-line]"), { opacity: 0, y: -16 }, 0.15)
            .to(beat(1), { opacity: 1, y: 0 }, 0.4)
            .to([first, last], { opacity: 0, duration: 0.4 }, 0.9)

            // 1 -> 2: design voice, warm cream glow.
            .to(beat(1), { opacity: 0, y: -30 }, 1.15)
            .to(q("[data-glow]"), { opacity: 1, duration: 0.6 }, 1.2)
            .to(beat(2), { opacity: 1, y: 0 }, 1.4)

            // 2 -> 3: engineering voice; the numbers count up.
            .to(beat(2), { opacity: 0, y: -30 }, 2.15)
            .to(q("[data-glow]"), { opacity: 0, duration: 0.5 }, 2.15)
            .to(beat(3), { opacity: 1, y: 0 }, 2.4);
          counters.forEach((node, i) => {
            tl.to(
              counterState[i],
              { v: Number(node.dataset.count), duration: 0.4, ease: "power1.out", onUpdate: () => showCount(node, counterState[i].v) },
              2.45,
            );
          });

          // 3 -> 4: the people; the mono line arrives piece by piece.
          tl.to(beat(3), { opacity: 0, y: -30 }, 3.15).to(beat(4), { opacity: 1, y: 0 }, 3.4);
          // Every beat finishes before its resting point (the whole number on the timeline).
          q("[data-piece]").forEach((piece, i) => tl.to(piece, { opacity: 1, duration: 0.15 }, 3.5 + i * 0.12));

          // 4 -> 5: pick a side; the screen splits into the two doors.
          tl.to(beat(4), { opacity: 0, y: -30 }, 4.1)
            .to(portrait, { opacity: 0, duration: 0.4 }, 4.1)
            .to(q("[data-doors-line]"), { opacity: 1, y: 0, duration: 0.35 }, 4.25)
            .to(q('[data-door="eng"]'), { opacity: 1, duration: 0.3 }, 4.3)
            .to(q('[data-door="design"]'), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.inOut" }, 4.35)
            .to(q("[data-door-content]"), { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, 4.6)
            .set({}, {}, BEATS - 1); // the last screen is a hold before the release

          return () => {
            el.classList.remove("is-pinned", "doors-live");
            story.current = null;
            counters.forEach((n) => showCount(n, Number(n.dataset.count)));
          };
        },
      );

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  // A keyboard user can reach the doors before Beat 5: jump the story to its end.
  const revealDoors = () => {
    const st = story.current;
    if (st && window.scrollY < st.end - 2) jumpTo(st.end);
  };

  return (
    <section
      ref={root}
      id="top"
      data-pinned
      aria-labelledby="hero-name"
      className="story relative isolate bg-brand-espresso text-brand-vellum"
    >
      <div className="story-stage relative">
        <div data-glow aria-hidden="true" className="story-glow pointer-events-none absolute inset-0" />

        {/* Progress and Skip intro: always visible while the story runs. */}
        <div className={`story-controls ${SHELL} relative z-40 pt-3`}>
          {/* Fixed lines: visible on load, not part of the beats. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pt-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-goldlit sm:text-[11px]">
            <p>Open to full-time roles · Starting 2027</p>
            <p>Full-stack · ML/AI · UX research</p>
          </div>
          <div className="flex items-center justify-between gap-6">
          <ol aria-hidden="true" className="story-progress items-center gap-1.5">
            {Array.from({ length: BEATS }, (_, i) => (
              <li key={i} data-progress-fill className="story-progress-bar" />
            ))}
          </ol>
          <a
            href={SKIP_TARGET}
            data-scroll-instant
            className="link-draw ml-auto inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-goldlit transition-colors duration-200 hover:text-brand-vellum"
          >
            Skip intro <ArrowDown size={13} aria-hidden />
          </a>
          </div>
        </div>

        {/* Beat 0: the name behind the real portrait, and the role line. */}
        <div data-beat="0" className="story-beat story-beat-0">
          <div className={`${SHELL} relative flex h-full flex-col justify-center lg:justify-start`}>
            <h1
              id="hero-name"
              data-name
              className="hero-name pointer-events-none relative z-0 mt-4 select-none font-display font-semibold uppercase text-brand-gold lg:absolute lg:mt-0"
            >
              <span data-name-line className="block will-change-transform">
                Emmanuella
              </span>{" "}
              <span data-name-line className="block text-right will-change-transform lg:text-left">
                Turkson
              </span>
            </h1>

            <div className="relative z-10 grid grid-cols-1 lg:mt-auto items-end gap-x-10 lg:grid-cols-12">
              <div
                data-portrait
                className="order-1 mt-[2.8vw] flex justify-center lg:order-2 lg:col-span-7 lg:mt-0 lg:justify-end"
              >
                {/* The portrait is the homepage's largest paint on phones: fetch it with the HTML. */}
                <Head>
                  <link rel="preload" as="image" href={heroPortrait} type="image/webp" fetchpriority="high" />
                </Head>
                <img
                  data-portrait-img
                  src={heroPortrait}
                  alt="Portrait of Emmanuella Turkson"
                  width={544}
                  height={467}
                  draggable={false}
                  fetchpriority="high"
                  className="hero-portrait pointer-events-none block h-auto select-none object-contain object-bottom"
                />
              </div>
              <div className="relative z-20 order-2 pb-10 pt-8 lg:order-1 lg:col-span-5 lg:pb-16 lg:pt-0">
                <p className="font-body text-[clamp(1.35rem,2.2vw,2.1rem)] leading-tight text-brand-vellum">
                  <span data-role-line className="inline-block">
                    <Track kind="design" className="text-[1.18em]">Product Designer</Track>
                    <span className="mx-2 font-display text-[1.1em] text-brand-goldlit">&amp;</span>
                    <Track kind="eng" className="text-[0.86em]">Software Engineer</Track>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Beat 1 */}
        <div data-beat="1" className="story-beat story-text-beat">
          <div className={SHELL}>
            <p data-reveal className="story-copy font-display text-[clamp(1.9rem,min(3.4vw,6.2svh),3.25rem)] font-semibold leading-[1.05] tracking-[-0.01em]">
              Final-year Computer Science student at Philander Smith University, Class of 2027.
            </p>
          </div>
        </div>

        {/* Beat 2: design voice */}
        <div data-beat="2" className="story-beat story-text-beat story-beat-2">
          <div className={SHELL}>
            <div className="story-copy">
              <p data-reveal className="font-display text-[clamp(2.25rem,min(4.4vw,8svh),4.25rem)] font-medium italic leading-[1.02]">
                Every project starts with someone I haven&rsquo;t met yet.
              </p>
              <p data-reveal className="story-proof mt-8">
                Zoom accessibility redesign · 200+ survey responses at CFPB
              </p>
            </div>
          </div>
        </div>

        {/* Beat 3: engineering voice */}
        <div data-beat="3" className="story-beat story-text-beat">
          <div className={SHELL}>
            <div className="story-copy">
              <p data-reveal className="text-[clamp(1.6rem,min(2.9vw,5.4svh),2.75rem)] leading-[1.2] text-brand-vellum">
                <Track kind="eng" wrap>Then I build what they need.</Track>
              </p>
              <p data-reveal className="story-proof mt-8">
                LLM security evaluation across <span className="sr-only">10,000+</span>
                <span aria-hidden="true">
                  <span data-count="10000" className="tabular-nums">10,000</span>+
                </span>{" "}
                CLI sessions at Dell · ML research at Berkeley Lab
              </p>
            </div>
          </div>
        </div>

        {/* Beat 4: the people */}
        <div data-beat="4" className="story-beat story-text-beat">
          <div className={SHELL}>
            <div className="story-copy">
              <p data-reveal className="font-display text-[clamp(2.4rem,min(4.8vw,8.6svh),4.75rem)] font-medium italic leading-[1]">
                Honestly? It&rsquo;s always about the people on the other side of the screen.
              </p>
              <p data-reveal className="story-proof mt-8">
                <span data-piece>Deaf users in meetings</span>
                <span data-piece> · clinicians under pressure</span>
                <span data-piece> · students facing their first credit decision</span>
              </p>
            </div>
          </div>
        </div>

        {/* Beat 5: pick a side. The two halves are the doors. */}
        <div data-beat="5" className="story-beat story-doors">
          <p
            data-doors-line
            data-reveal
            className={`${SHELL} story-doors-line font-display text-[clamp(1.75rem,min(3vw,5.5svh),2.75rem)] font-semibold leading-tight`}
          >
            Pick a side. I never could.
          </p>
          <div className="story-doors-grid grid grid-cols-1 md:grid-cols-2">
            <Link
              to={ROUTES.engineering}
              data-door="eng"
              onFocus={revealDoors}
              className="door door-eng group bg-brand-espresso text-brand-vellum"
            >
              <span data-door-content className="door-inner">
                <span id="door-eng-name" className="door-title text-[clamp(2.25rem,min(4.6vw,9svh),4.5rem)]">
                  <Track kind="eng" className="text-[0.8em]">Engineering</Track>
                </span>
                <span id="door-eng-desc" className="mt-4 block font-mono text-[12px] uppercase tracking-[0.16em] text-brand-goldlit">
                  Full-stack, data and ML work
                </span>
                {/* Engineering is the left half, so its arrow points left. */}
                <ArrowLeft aria-hidden className="door-arrow door-arrow-left mt-8 text-brand-goldlit" size={28} />
              </span>
            </Link>
            <Link
              to={ROUTES.design}
              data-door="design"
              onFocus={revealDoors}
              className="door door-design group bg-brand-cream text-brand-ink"
            >
              <span data-door-content className="door-inner">
                <span id="door-design-name" className="door-title text-[clamp(2.75rem,min(5.6vw,11svh),5.5rem)]">
                  <Track kind="design">Design</Track>
                </span>
                <span id="door-design-desc" className="mt-4 block font-mono text-[12px] uppercase tracking-[0.16em] text-brand-wine">
                  Product and UX case studies
                </span>
                <ArrowRight aria-hidden className="door-arrow mt-8 text-brand-wine" size={28} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
