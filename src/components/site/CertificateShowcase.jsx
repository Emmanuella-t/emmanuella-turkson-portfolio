import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { CERTIFICATES } from "@/data/site";
import { SHELL } from "./basics";
import { SectionHeading, Track } from "./editorial";
import useCertificateLightbox, { issuerLine } from "./CertificateLightbox";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Certificate showcase (brief, section 9), on /engineering: every certificate.
 * - Desktop with motion: a staggered three-column spread of slightly rotated cards
 *   that drift at different speeds as the page scrolls (not pinned). Hover or focus
 *   lifts and straightens a card.
 * - Phones, tablets and reduced motion: a calm static grid.
 * - Each card is a button that opens the shared lightbox.
 */

// Rotation and drift speed per card, repeated in order.
const SPREAD = [
  { r: -4, s: -5 },
  { r: 2.5, s: 4 },
  { r: -2, s: -3 },
  { r: 3, s: 5 },
  { r: -3, s: -4 },
  { r: 1.5, s: 3 },
];

export default function CertificateShowcase() {
  const scope = useRef(null);
  const { show, lightbox } = useCertificateLightbox();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-cert]", scope.current).forEach((card) => {
          gsap.fromTo(
            card,
            { yPercent: -Number(card.dataset.speed) },
            {
              yPercent: Number(card.dataset.speed),
              ease: "none",
              scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="certificates"
      aria-labelledby="certificates-title"
      className="overflow-x-clip border-t border-brand-vellum/10 py-[clamp(80px,11vw,140px)]"
    >
      <div className={SHELL}>
        <SectionHeading t="dark" eyebrow="Certificates" id="certificates-title">
          Always <Track kind="eng">learning</Track>
        </SectionHeading>

        <ul className="cert-spread mt-12 lg:mt-16 lg:pb-14">
          {CERTIFICATES.map((c, i) => {
            const p = SPREAD[i % SPREAD.length];
            return (
              <li key={c.slug} data-cert data-speed={p.s} className="cert-slot" style={{ "--r": `${p.r}deg` }}>
                <button type="button" onClick={(e) => show(c, e)} aria-haspopup="dialog" className="cert-card group block w-full text-left">
                  <span className="block overflow-hidden rounded-[3px] bg-white">
                    <img
                      src={`/certificates/${c.slug}-card.webp`}
                      width={c.card[0]}
                      height={c.card[1]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </span>
                  <span className="block px-1 pb-1 pt-3">
                    <span className="block font-body text-[14.5px] font-semibold leading-snug text-brand-ink">{c.name}</span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-brand-wine">{issuerLine(c)}</span>
                    <span className="sr-only"> (open larger)</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {lightbox}
    </section>
  );
}
