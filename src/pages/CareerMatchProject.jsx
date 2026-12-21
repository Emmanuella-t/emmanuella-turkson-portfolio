import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

import { Head } from "vite-react-ssg";
import spartan from "@fontsource-variable/league-spartan/files/league-spartan-latin-wght-normal.woff2?url";
import montserrat from "@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url";
import Hero from "@/components/career-match-project/Hero";
import TryIt from "@/components/career-match-project/TryIt";
import Cheat from "@/components/career-match-project/Cheat";
import Pipeline from "@/components/career-match-project/Pipeline";
import Evaluation from "@/components/career-match-project/Evaluation";
import { DECISIONS, NEXT, REPO } from "@/components/career-match-project/content";
import { land, startArrival, veilActive } from "@/components/career-match-project/transition";
import useSectionMotion from "@/components/site/useSectionMotion";
import { useReducedMotion } from "@/lib/motion";
import { ROUTES } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Career Match project page: the prototype for the portfolio's immersive motion language.
 * Brand fonts and colours from the Career Match kit; every number from the repo's own matchers
 * (src/data/careerMatchReplay.json). No WebGL. Direct loads show the page at once; in-site
 * navigation arrives through the transition in. Reduced motion: no transition, no scroll motion.
 */
export default function CareerMatchProject() {
  const scope = useRef(null);
  const logoRef = useRef(null);
  const reduce = useReducedMotion();
  const [autoplay, setAutoplay] = useState(false);
  useSectionMotion(scope);

  // Arriving through the transition: lift the panel onto the logo, then reveal the headline.
  useIso(() => {
    startArrival();
    if (!veilActive()) {
      setAutoplay(true);
      return;
    }
    const h1 = scope.current?.querySelector("[data-hero-title]");
    let split = null;
    if (h1) {
      split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "cm-line" });
      gsap.set(split.lines, { yPercent: 105 });
    }
    land(logoRef.current, () => {
      if (split) {
        gsap.to(split.lines, {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.07,
          onComplete: () => split.revert(),
        });
      }
      setAutoplay(true);
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" },
        ({ conditions }) => {
          if (!conditions.motion) return;

          // The pipeline's trace draws as you scroll through it, node by node.
          const list = scope.current.querySelector("[data-pipeline]");
          if (list) {
            const segs = list.querySelectorAll("[data-seg]");
            const nodes = list.querySelectorAll("[data-node]");
            const axis = conditions.wide ? "scaleX" : "scaleY";
            gsap.set(segs, { [axis]: 0 });
            gsap.set(nodes, { scale: 0.3, opacity: 0.35 });
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: list,
                start: conditions.wide ? "top 78%" : "top 72%",
                end: conditions.wide ? "bottom 70%" : "bottom 62%",
                scrub: 0.6,
              },
            });
            nodes.forEach((n, i) => {
              tl.to(n, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" }, i);
              if (segs[i]) tl.to(segs[i], { [axis]: 1, duration: 0.75, ease: "none" }, i + 0.25);
            });
          }

          // The finding brightens word by word as it scrolls through the screen.
          const words = scope.current.querySelectorAll("[data-word]");
          if (words.length) {
            gsap.fromTo(
              words,
              { opacity: 0.18 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.08,
                // Dim only from the moment the paragraph reaches the bottom edge, out of sight.
                immediateRender: false,
                scrollTrigger: { trigger: words[0].parentElement, start: "top bottom", end: "bottom 45%", scrub: true },
              }
            );
          }

          // Holdout bars grow once, from the baseline.
          scope.current.querySelectorAll("#evaluation [data-bar]").forEach((bar) => {
            gsap.from(bar, {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: bar, start: "top 90%", once: true },
            });
          });
        }
      );
    },
    { scope }
  );

  return (
    <div ref={scope} className="cm">
      {/* Font preloads belong to the prerendered HTML only; in-site arrivals already have the fonts loading. */}
      {import.meta.env.SSR && (
        <Head>
          <link rel="preload" as="font" type="font/woff2" href={spartan} crossOrigin="" />
          <link rel="preload" as="font" type="font/woff2" href={montserrat} crossOrigin="" />
        </Head>
      )}
      <Hero ref={logoRef} reduce={reduce} autoplay={autoplay} />
      <TryIt reduce={reduce} />
      <Cheat />
      <Pipeline />
      <Evaluation />

      <section aria-labelledby="decisions-title" className="border-t border-[var(--cm-line)]">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(72px,9vw,128px)] sm:px-8">
          <h2 id="decisions-title" className="cm-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.05] text-[var(--cm-ever)]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                Decisions I made, and what they cost
              </span>
            </span>
          </h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {DECISIONS.map((d) => (
              <li key={d.title} className="border-t-2 border-[var(--cm-ever)] pt-5">
                <h3 className="cm-display text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.15] text-[var(--cm-ever)]">
                  <span data-mask className="block overflow-hidden pb-[0.08em]">
                    <span data-mask-inner className="block">
                      {d.title}
                    </span>
                  </span>
                </h3>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.65]">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="next-title" className="cm-dark">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-[clamp(72px,9vw,128px)] sm:px-8 lg:grid-cols-[1fr_1fr]">
          <h2 id="next-title" className="cm-display text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-[var(--cm-ivory)]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                What I&rsquo;d do next
              </span>
            </span>
          </h2>
          <div>
            <ul className="space-y-4">
              {NEXT.map((n) => (
                <li key={n} className="flex gap-4 border-b border-[rgb(250_248_242/0.14)] pb-4 text-[17px] leading-[1.55]">
                  <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 flex-none rounded-full bg-[var(--cm-green)]" />
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={REPO} target="_blank" rel="noreferrer" className="cm-btn bg-[var(--cm-ivory)] text-[var(--cm-ever)]">
                See the code on GitHub<span className="cm-sr"> (opens in a new tab)</span>
              </a>
              <Link to={ROUTES.caseStudies.careerMatch} className="cm-btn cm-btn-line text-[var(--cm-ivory)]">
                Read the design case study
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
