import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import heroPortrait from "../assets/images/hero-portrait.png";
import { SHELL } from "@/components/site/basics";
import { Button, Track } from "@/components/site/editorial";
import { ROUTES } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Homepage hero (design plan: the one special moment).
 *
 * Three depths: Espresso ground, the name in gold display type, the real
 * cutout portrait in front. Copy sits in its own column so it can never
 * cover the face at any width.
 *
 * Motion (GSAP, only when motion is allowed):
 *   - on load, the name rises in line by line, the portrait settles, the
 *     role line types in;
 *   - on scroll (1024px and up), the hero pins for 70% of a screen while the
 *     two halves of the name slide apart and grow behind the portrait, which
 *     moves at its own slower rate; then it releases;
 *   - on phones and tablets, no pin: the name drifts apart as the hero scrolls away.
 * Everything is visible in the HTML; hidden starting states are set by JS.
 */
export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const headerOffset = () =>
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-header-height")) || 72;

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions;
          if (!motion) return; // Reduced motion: the static layout is the final state.

          // Entrance, once.
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .from(q("[data-name-line]"), {
              clipPath: "inset(100% 0% 0% 0%)",
              y: 40,
              duration: 1.1,
              stagger: 0.12,
            })
            .from(q("[data-portrait-img]"), { autoAlpha: 0, y: 28, duration: 1 }, 0.15)
            .from(q("[data-copy-item]"), { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.07 }, 0.4)
            .fromTo(
              q("[data-role-line]"),
              { clipPath: "inset(0% 100% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "steps(36)" },
              0.6,
            );

          const [first, last] = q("[data-name-line]");

          if (desktop) {
            // Pinned intro: at most one screen of scrolling (here 70%).
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: root.current,
                  start: () => `top ${headerOffset()}px`,
                  end: "+=70%",
                  pin: true,
                  scrub: 0.6,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                },
              })
              .to(first, { xPercent: -9, scale: 1.12, transformOrigin: "0% 50%" }, 0)
              .to(last, { xPercent: 9, scale: 1.12, transformOrigin: "100% 50%" }, 0)
              // The portrait grows from its base at its own, slower rate.
              .to(q("[data-portrait]"), { scale: 1.045, transformOrigin: "50% 100%" }, 0);
          } else {
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: root.current,
                  start: () => `top ${headerOffset()}px`,
                  end: "bottom top",
                  scrub: 0.4,
                  invalidateOnRefresh: true,
                },
              })
              .to(first, { xPercent: -6 }, 0)
              .to(last, { xPercent: 6 }, 0);
          }
        },
      );

      // Fonts change the name's size; recalculate trigger positions once loaded.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-pinned
      aria-labelledby="hero-name"
      className="hero relative isolate overflow-hidden bg-brand-espresso text-brand-vellum"
      style={{ minHeight: "calc(100svh - var(--site-header-height))" }}
    >
      <div
        className={`${SHELL} relative flex flex-col`}
        style={{ minHeight: "calc(100svh - var(--site-header-height))" }}
      >
        {/* Top line */}
        <div className="relative z-20 flex items-start justify-between gap-6 pt-5 sm:pt-7">
          <p className="max-w-[34ch] md:max-w-none font-mono text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.18em] text-brand-goldlit sm:text-[11px]">
            Open to 2027 new-grad roles · Software engineering &amp; product design
          </p>
          <p className="hidden shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-goldlit md:block">
            Full-stack · ML/AI · UX research
          </p>
        </div>

        {/* Depth 2: the name. In flow on phones and tablets, a layer behind everything from 1024px. */}
        <h1
          id="hero-name"
          data-name
          className="hero-name pointer-events-none relative z-0 mt-6 select-none font-display font-semibold uppercase text-brand-gold lg:absolute lg:mt-0"
        >
          <span data-name-line className="block will-change-transform">
            Emmanuella
          </span>{" "}
          <span data-name-line className="block text-right will-change-transform">
            Turkson
          </span>
        </h1>

        {/* Depth 3 and copy: separate columns so text never covers the face. */}
        <div className="relative z-10 mt-auto grid grid-cols-1 items-end gap-x-10 lg:grid-cols-12">
          <div
            data-portrait
            className="order-1 -mt-[7vw] flex justify-center lg:order-2 lg:col-span-7 lg:mt-0 lg:justify-end"
          >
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

          <div className="relative z-20 order-2 pb-10 pt-8 md:max-w-[36rem] lg:order-1 lg:col-span-5 lg:max-w-none lg:pb-16 lg:pt-0">
            <p
              data-copy-item
              className="font-body text-[clamp(1.15rem,1.7vw,1.5rem)] leading-tight text-brand-vellum"
            >
              <span data-role-line className="inline-block">
                <Track kind="design" className="text-[1.18em]">Product Designer</Track>
                <span className="mx-2 font-display text-[1.1em] text-brand-goldlit">&amp;</span>
                <Track kind="eng" className="text-[0.86em]">Software Engineer</Track>
              </span>
            </p>
            <p
              data-copy-item
              className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.015em]"
            >
              I design products and build them.
            </p>
            <p
              data-copy-item
              className="mt-5 max-w-[46ch] font-body text-[16px] leading-relaxed text-brand-vellum/80 sm:text-[17px]"
            >
              I build full-stack and ML systems, from LLM security evaluation at Dell to ML research at Berkeley Lab,
              and I design the products around them, from user research to tested prototype.
            </p>
            <div data-copy-item className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to={ROUTES.engineering} variant="solid">
                Engineering work
              </Button>
              <Button to={ROUTES.design} variant="line" t="dark">
                Design case studies
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
