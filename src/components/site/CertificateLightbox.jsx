import { useRef, useState } from "react";
import { X } from "lucide-react";

export const issuerLine = (c) => [c.issuer, c.date].filter(Boolean).join(" · ");

/**
 * Certificate lightbox shared by the homepage deck and the /engineering showcase.
 * A native modal <dialog>: Esc and the backdrop close it, focus stays inside it
 * while open, and focus returns to the card that opened it.
 * Returns `show(certificate, event)` and the dialog element to render.
 */
export default function useCertificateLightbox() {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [open, setOpen] = useState(null);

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

  const lightbox = (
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
              alt={`Certificate: ${open.name}, issued by ${open.issuer}${open.date ? `, ${open.date}` : ""}`}
              className="mx-auto block h-auto max-h-[calc(100svh-12rem)] w-auto max-w-full rounded-[3px]"
            />
          </div>
        </div>
      )}
    </dialog>
  );

  return { show, lightbox };
}
