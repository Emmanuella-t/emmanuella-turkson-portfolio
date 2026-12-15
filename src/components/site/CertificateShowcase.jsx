import { useRef, useState } from "react";
import { X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { CERTIFICATES } from "@/data/site";
import { SHELL, Todo } from "./basics";
import { SectionHeading, Track } from "./editorial";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Certificate showcase (brief, section 9), on /engineering.
 * - Desktop with motion: a layered spread of slightly rotated cards that drift at
 *   different speeds as the page scrolls (parallax, not pinned). Hover or focus
 *   lifts and straightens a card.
 * - Phones, tablets and reduced motion: a calm static grid.
 * - Each card is a button that opens the certificate larger in a modal dialog:
 *   Esc closes it, focus stays inside it, and focus returns to the card.
 * - Name and issuer are real text (caption on the card, alt text in the dialog).
 */

// Spread positions for the desktop layout: left %, top %, rotation, drift speed.
const SPREAD = [
  { x: 0, y: 3, r: -5, s: -6 },
  { x: 34, y: 0, r: 3, s: 4 },
  { x: 68, y: 5, r: -2.5, s: -3 },
  { x: 5, y: 50, r: 4, s: 5 },
  { x: 37, y: 47, r: -3.5, s: -5 },
  { x: 69, y: 53, r: 2, s: 3 },
];

const issuerLine = (c) => [c.issuer, c.date].filter(Boolean).join(" · ");

export default function CertificateShowcase() {
  const scope = useRef(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const [open, setOpen] = useState(null);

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

  const show = (c, e) => {
    opener.current = e.currentTarget;
    setOpen(c);
    // Wait a frame so the dialog has its content before it opens.
    requestAnimationFrame(() => dialog.current?.showModal());
  };
  const close = () => dialog.current?.close();
  const onClose = () => {
    setOpen(null);
    opener.current?.focus();
  };

  return (
    <section
      ref={scope}
      aria-labelledby="certificates-title"
      className="overflow-x-clip border-t border-brand-vellum/10 py-[clamp(80px,11vw,140px)]"
    >
      <div className={SHELL}>
        <SectionHeading t="dark" eyebrow="Certificates" id="certificates-title">
          Always <Track kind="eng">learning</Track>
        </SectionHeading>

        <ul className="cert-spread mt-12 lg:mt-16">
          {CERTIFICATES.map((c, i) => {
            const p = SPREAD[i % SPREAD.length];
            return (
              <li
                key={c.slug}
                data-cert
                data-speed={p.s}
                className="cert-slot"
                style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--r": `${p.r}deg` }}
              >
                <button
                  type="button"
                  onClick={(e) => show(c, e)}
                  aria-haspopup="dialog"
                  className="cert-card group block w-full text-left"
                >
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
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-brand-wine">
                      {issuerLine(c)}
                    </span>
                    {!c.issuer && <Todo className="mt-1">[TODO: confirm issuer]</Todo>}
                    <span className="sr-only"> (open larger)</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={onClose}
        onClick={(e) => e.target === dialog.current && close()}
        aria-labelledby="cert-dialog-title"
        className="cert-dialog"
      >
        {open && (
          <div className="flex max-h-[calc(100svh-3rem)] flex-col">
            <div className="flex items-start justify-between gap-6 px-5 pb-4 pt-5 sm:px-7">
              <div>
                <h3 id="cert-dialog-title" className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight text-brand-ink">
                  {open.name}
                </h3>
                <p className="mt-1 font-mono text-[11.5px] uppercase tracking-[0.12em] text-brand-wine">{issuerLine(open)}</p>
              </div>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-ink/25 text-brand-ink transition-colors hover:bg-brand-ink hover:text-brand-cream"
              >
                <X size={18} aria-hidden />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="min-h-0 overflow-auto px-5 pb-6 sm:px-7">
              <img
                src={`/certificates/${open.slug}.webp`}
                width={open.full[0]}
                height={open.full[1]}
                alt={`Certificate: ${open.name}${open.issuer ? `, issued by ${open.issuer}` : ""}${open.date ? `, ${open.date}` : ""}`}
                className="mx-auto block h-auto max-h-[calc(100svh-12rem)] w-auto max-w-full rounded-[3px]"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
