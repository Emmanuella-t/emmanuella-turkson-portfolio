import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { RESUMES, ROUTES } from "@/data/site";

export const SHELL = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/**
 * Marks missing content. Visible in development only, so gaps are easy to spot
 * while building and never shown to visitors in production.
 */
export function Todo({ children, className = "" }) {
  if (!import.meta.env.DEV) return null;
  return (
    <span
      className={`inline-block rounded border border-dashed border-[#BC7821] bg-[#BC7821]/10 px-2 py-1 font-mono text-[11px] text-[#63333A] ${className}`}
    >
      {children}
    </span>
  );
}

/** Opens the résumé PDF in a new tab, with a separate download link. */
export function ResumeLinks({ which = "swe", tone = "light", className = "" }) {
  const r = RESUMES[which];
  const text =
    tone === "dark" ? "text-brand-vellum hover:text-brand-goldlit" : "text-brand-ink hover:text-brand-wine";
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 ${className}`}>
      <a
        href={r.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-draw inline-flex min-h-[44px] items-center gap-1.5 font-body text-[15px] font-semibold transition-colors duration-200 ${text}`}
      >
        {r.label}
        <ArrowUpRight size={15} aria-hidden className="link-arrow" />
        <span className="sr-only">(PDF, opens in a new tab)</span>
      </a>
      <a
        href={r.href}
        download={r.downloadName}
        className={`link-draw inline-flex min-h-[44px] items-center gap-1.5 font-body text-[15px] transition-colors duration-200 ${text}`}
      >
        <Download size={14} aria-hidden />
        Download
        <span className="sr-only">{r.label} (PDF)</span>
      </a>
    </span>
  );
}

/** Page opening: eyebrow, display h1, intro copy. `t` picks the ground. */
export function PageIntro({ eyebrow, title, children, t = "light" }) {
  const dark = t === "dark";
  return (
    <section className={`${dark ? "bg-brand-espresso text-brand-vellum" : "bg-brand-cream text-brand-ink"} pb-14 pt-20 sm:pb-20 sm:pt-28`}>
      <div className={SHELL}>
        {eyebrow && (
          <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${dark ? "text-brand-goldlit" : "text-brand-wine"}`}>
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
          {title}
        </h1>
        {children && (
          <div className={`mt-8 max-w-[62ch] font-body text-[17px] leading-relaxed sm:text-lg ${dark ? "text-brand-vellum/85" : "text-brand-ink/85"}`}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Context strip shown above each case study's own branded page (type · team ·
 * timeline · role), so the project's styling stays untouched below it.
 */
export function CaseStudyContext({ study, crossLink }) {
  const todo = study.context.match(/\[TODO:[^\]]*\]/);
  const context = study.context.replace(/\s*·\s*\[TODO:[^\]]*\]/, "");
  return (
    <aside aria-label="Project context" className="border-b border-brand-ink/10 bg-brand-cream">
      <div className={`${SHELL} flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8`}>
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
          <Link
            to={ROUTES.design}
            className="link-draw shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-wine hover:text-brand-ink"
          >
            Design
          </Link>
          <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-brand-ink/80">
            <span aria-hidden="true" className="mr-4 hidden text-brand-ink/30 sm:inline">/</span>
            {context}
            {study.outcome && study.showOutcomeInContext !== false && <span> · {study.outcome}</span>}
            {todo && <Todo className="ml-2">{todo[0]}</Todo>}
          </p>
        </div>
        {crossLink && (
          <Link
            to={crossLink.to}
            className="link-draw inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-body text-[14px] font-semibold text-brand-ink hover:text-brand-wine"
          >
            {crossLink.label} <ArrowRight size={15} aria-hidden className="link-arrow" />
          </Link>
        )}
      </div>
    </aside>
  );
}
