import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Head } from "vite-react-ssg";

import castoro from "@fontsource/castoro/files/castoro-latin-400-normal.woff2?url";
import host from "@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2?url";
import Hero from "@/components/ddt-project/Hero";
import Story from "@/components/ddt-project/Story";
import Curve from "@/components/ddt-project/Curve";
import Grow from "@/components/ddt-project/Grow";
import Bring from "@/components/ddt-project/Bring";
import Break from "@/components/ddt-project/Break";
import Terminal from "@/components/ddt-project/Terminal";
import HowItWorks from "@/components/ddt-project/HowItWorks";
import AppShots from "@/components/ddt-project/AppShots";
import { APP, BAND, DECISIONS, NEXT, REPO } from "@/components/ddt-project/content";
import { land, startArrival, veilActive } from "@/components/ddt-project/transition";
import useSectionMotion from "@/components/site/useSectionMotion";
import { useReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

const Title = ({ id, children, className = "" }) => (
  <h2 id={id} className={`ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] ${className}`}>
    <span data-mask className="block overflow-hidden pb-[0.08em]">
      <span data-mask-inner className="block">
        {children}
      </span>
    </span>
  </h2>
);

/**
 * Decision Debt Tracker project page. Same type and colours as the redesigned app; every score,
 * total, suggestion and message comes from the app's own logic, copied byte for byte into
 * src/vendor/decision-debt-tracker and checked on every build. No WebGL. Direct loads show the
 * page at once; in-site navigation arrives through the transition. Reduced motion: no transition,
 * no autoplay, no scroll motion.
 */
export default function DecisionDebtProject() {
  const scope = useRef(null);
  const logoRef = useRef(null);
  const reduce = useReducedMotion();
  const [autoplay, setAutoplay] = useState(false);
  useSectionMotion(scope);

  useIso(() => {
    startArrival();
    if (!veilActive()) {
      setAutoplay(true);
      return;
    }
    const h1 = scope.current?.querySelector("[data-hero-title]");
    let split = null;
    if (h1) {
      split = SplitText.create(h1, { type: "lines", mask: "lines" });
      gsap.set(split.lines, { yPercent: 105 });
    }
    land(logoRef.current, () => {
      if (split) {
        gsap.to(split.lines, { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, onComplete: () => split.revert() });
      }
      setAutoplay(true);
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" }, ({ conditions }) => {
        if (!conditions.motion) return;

        // The score curves draw once as the chart comes into view.
        const lines = scope.current.querySelectorAll("[data-curve] [data-line]");
        if (lines.length) {
          gsap.fromTo(
            lines,
            { attr: { "stroke-dasharray": 1, "stroke-dashoffset": 1 } },
            {
              attr: { "stroke-dashoffset": 0 },
              duration: 1.2,
              ease: "power2.out",
              stagger: 0.12,
              scrollTrigger: { trigger: lines[0].closest("svg"), start: "top 80%", once: true },
            }
          );
        }

        // The how-it-works lanes draw node by node as they scroll through.
        scope.current.querySelectorAll("[data-pipeline]").forEach((list) => {
          const segs = list.querySelectorAll("[data-seg]");
          const nodes = list.querySelectorAll("[data-node]");
          const axis = conditions.wide ? "scaleX" : "scaleY";
          gsap.set(segs, { [axis]: 0 });
          gsap.set(nodes, { scale: 0.4, opacity: 0.35 });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: list, start: conditions.wide ? "top 80%" : "top 75%", end: conditions.wide ? "bottom 65%" : "bottom 60%", scrub: 0.6 },
          });
          nodes.forEach((n, i) => {
            tl.to(n, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" }, i);
            if (segs[i]) tl.to(segs[i], { [axis]: 1, duration: 0.75, ease: "none" }, i + 0.25);
          });
        });
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className="ddt">
      {import.meta.env.SSR && (
        <Head>
          <link rel="preload" as="font" type="font/woff2" href={castoro} crossOrigin="" />
          <link rel="preload" as="font" type="font/woff2" href={host} crossOrigin="" />
        </Head>
      )}
      <Hero ref={logoRef} reduce={reduce} autoplay={autoplay} />
      <Story />
      <Curve />
      <Grow reduce={reduce} />
      <Bring />
      <Break />
      <Terminal reduce={reduce} />
      <HowItWorks />

      <section aria-labelledby="decisions-title" className="border-t border-[var(--line)]">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
          <Title id="decisions-title">Decisions I made, and what they cost</Title>
          <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {DECISIONS.map((d) => (
              <li key={d.title} className="border-t-2 border-[var(--ink)] pt-5">
                <h3 className="ddt-display text-[clamp(1.4rem,2.2vw,1.75rem)] leading-[1.15]">{d.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[17px] leading-[1.6]">{d.body}</p>
                <p className="ddt-muted mt-2 max-w-[52ch] text-[16px] leading-[1.6]">
                  <span className="font-semibold text-[var(--ink)]">The cost: </span>
                  {d.cost}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppShots reduce={reduce} />

      <section aria-labelledby="next-title" className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-[clamp(64px,8vw,112px)] sm:px-8 lg:grid-cols-2">
          <Title id="next-title">What I&rsquo;d do next</Title>
          <ul className="space-y-4">
            {NEXT.map((n) => (
              <li key={n} className="flex gap-4 border-b border-[var(--line)] pb-4 text-[17px] leading-[1.55]">
                <span aria-hidden="true" className="mt-[0.5em] h-2.5 w-2.5 flex-none rounded-full bg-[var(--ember)]" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="band-title" className="ddt-night">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,128px)] sm:px-8">
          <Title id="band-title" className="text-[clamp(2.4rem,5vw,4.2rem)]">
            {BAND.title}
          </Title>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-[#dfe3ee]">{BAND.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={APP} target="_blank" rel="noreferrer" className="ddt-btn min-h-[56px] bg-[var(--canvas)] px-7 text-[17px] text-[var(--ink)]">
              Try the real app<span className="ddt-sr"> (opens in a new tab)</span>
            </a>
            <a href={REPO} target="_blank" rel="noreferrer" className="ddt-btn ddt-btn-line min-h-[56px] px-7 text-[17px]">
              See the code on GitHub<span className="ddt-sr"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
