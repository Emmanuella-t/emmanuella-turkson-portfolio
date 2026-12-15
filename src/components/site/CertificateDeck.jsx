import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { HOME_CERTIFICATES, ROUTES } from "@/data/site";
import { TextLink } from "./editorial";
import useCertificateLightbox, { issuerLine } from "./CertificateLightbox";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Final tilt of each card in the fanned row, and its small offset inside the deck.
const TILT = [-3, 2, -1.5, 2.5, -2, 1.5];
const DECK_TILT = [-1.5, 2, -3, 3.5, -4.5, 5];

/**
 * Homepage certificate row, in Recognition: a "fanning deck".
 * The markup is a tidy row (six columns on desktop, two on phones) and that is what
 * reduced motion, and anyone without JS, sees. With motion, GSAP starts every card
 * stacked on the first card's spot and scrubs them out one by one (NVIDIA first)
 * as the row scrolls into view; scrolling back gathers them again. No pinning.
 * Once fanned, each card floats gently at its own pace. Hover or focus lifts,
 * straightens and raises a card (CSS); click opens the lightbox. Until the row has
 * fanned out the cards are inert (see setFanned).
 */
export default function CertificateDeck() {
  const deck = useRef(null);
  const { show, lightbox } = useCertificateLightbox();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const slots = gsap.utils.toArray("[data-deck-slot]", deck.current);
        const floats = gsap.utils.toArray("[data-deck-float]", deck.current);
        const n = slots.length;
        gsap.set(slots, { "--z": (i) => n - i });

        // The deck sits where the first card ends up, so it reads as "this pile becomes this row".
        const target = () => {
          const f = slots[0];
          return { x: deck.current.clientWidth / 2, y: f.offsetTop + f.offsetHeight / 2 };
        };
        const dx = (i) => target().x - (slots[i].offsetLeft + slots[i].offsetWidth / 2) + i * 5;
        const dy = (i) => target().y - (slots[i].offsetTop + slots[i].offsetHeight / 2) + i * 4;

        const drift = floats.map((el, i) =>
          gsap.fromTo(
            el,
            { y: 0 },
            { y: -7, duration: 2.3 + ((i * 0.53) % 1.4), ease: "sine.inOut", yoyo: true, repeat: -1, paused: true, delay: i * 0.21 },
          ),
        );
        // While the cards overlap (stacked or mid-fan) the deck is inert: no taps, no Tab
        // stops, hidden from assistive tech, so there are never overlapping targets.
        // Fanned, it is an ordinary row of buttons again.
        const setFanned = (on) => {
          deck.current.inert = !on;
        };
        setFanned(false);

        let floating = false;
        const setFloating = (on) => {
          setFanned(on);
          if (on === floating) return;
          floating = on;
          drift.forEach((t, i) => {
            if (on) t.restart(true);
            else {
              t.pause();
              gsap.to(floats[i], { y: 0, duration: 0.35, ease: "power2.out" });
            }
          });
        };

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: deck.current,
            start: "top 60%",
            end: "top 22%",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setFloating(self.progress > 0.99),
            onRefresh: (self) => setFloating(self.progress > 0.99),
          },
        });
        slots.forEach((el, i) => {
          tl.fromTo(
            el,
            { x: () => dx(i), y: () => dy(i), "--tilt": `${DECK_TILT[i % DECK_TILT.length]}deg` },
            { x: 0, y: 0, "--tilt": `${TILT[i % TILT.length]}deg` },
            i * 0.38,
          );
        });

        return () => {
          if (deck.current) deck.current.inert = false;
        };
      });
    },
    { scope: deck },
  );

  return (
    <div>
      <ul ref={deck} className="cert-deck mt-6" style={{ "--n": HOME_CERTIFICATES.length }}>
        {HOME_CERTIFICATES.map((c) => (
          <li key={c.slug} data-deck-slot className="deck-slot">
            <div data-deck-float>
              <button type="button" onClick={(e) => show(c, e)} aria-haspopup="dialog" className="deck-card">
                <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[3px] bg-white">
                  <img
                    src={`/certificates/${c.slug}-card.webp`}
                    width={c.card[0]}
                    height={c.card[1]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-contain"
                  />
                </span>
                <span className="block px-1 pb-0.5 pt-2.5">
                  <span className="line-clamp-2 block min-h-[2.5em] font-body text-[13px] font-semibold leading-[1.25] text-brand-ink">
                    {c.name}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] uppercase leading-[1.4] tracking-[0.1em] text-brand-wine">
                    {issuerLine(c)}
                  </span>
                  <span className="sr-only"> (open larger)</span>
                </span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <TextLink t="dark" to={`${ROUTES.engineering}#certificates`} className="mt-8 min-h-[44px]">
        See all on Engineering
      </TextLink>
      {lightbox}
    </div>
  );
}
