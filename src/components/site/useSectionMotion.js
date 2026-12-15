import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Shared section motion (brief, section 10) for any page that uses the
 * data-mask / data-feature / data-row / data-award-group / data-rise hooks.
 * Content is visible in the HTML; hidden starting states are set here only,
 * and only when motion is allowed.
 */
export default function useSectionMotion(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        ({ conditions }) => {
          if (!conditions.motion) return;

          // Headlines rise through a mask, once.
          gsap.utils.toArray("[data-mask-inner]").forEach((el) => {
            gsap.from(el, {
              yPercent: 105,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el.parentElement, start: "top 88%", once: true },
            });
          });

          // Case study pictures enter through a clipping reveal, then drift slower than the text.
          gsap.utils.toArray("[data-feature]").forEach((article) => {
            const frame = article.querySelector(".feature-frame");
            const img = article.querySelector("[data-feature-img]");
            gsap.from(frame, {
              clipPath: "inset(18% 0% 18% 0%)",
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: frame, start: "top 85%", once: true },
            });
            if (conditions.desktop) {
              gsap.fromTo(
                img,
                { yPercent: -4, scale: 1.1 },
                {
                  yPercent: 4,
                  scale: 1.1,
                  ease: "none",
                  scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            }
          });

          // Experience rows stagger in.
          ScrollTrigger.batch("[data-row]", {
            start: "top 88%",
            once: true,
            onEnter: (rows) =>
              gsap.from(rows, { autoAlpha: 0, y: 24, duration: 0.7, ease: "power2.out", stagger: 0.1 }),
          });

          // Generic blocks (project rows, deep-dive sections) rise in.
          ScrollTrigger.batch("[data-rise]", {
            start: "top 90%",
            once: true,
            onEnter: (els) =>
              gsap.from(els, { autoAlpha: 0, y: 20, duration: 0.6, ease: "power2.out", stagger: 0.08 }),
          });

          // Smaller award groups follow the headline reveal.
          ScrollTrigger.batch("[data-award-group]", {
            start: "top 90%",
            once: true,
            onEnter: (groups) =>
              gsap.from(groups, { autoAlpha: 0, y: 18, duration: 0.6, ease: "power2.out", stagger: 0.08 }),
          });
        },
      );
    },
    { scope },
  );
}
