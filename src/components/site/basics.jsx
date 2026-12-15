import { Link } from "react-router-dom";
import { ArrowUpRight, Download } from "lucide-react";
import { RESUMES } from "@/data/site";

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
 * One-line context for a case study (type · team · timeline · role), shown above
 * the project's own branded hero so the project styling stays untouched.
 */
export function CaseStudyContext({ study, crossLink }) {
  const todo = study.context.match(/\[TODO:[^\]]*\]/);
  const context = study.context.replace(/\s*·\s*\[TODO:[^\]]*\]/, "");
  return (
    <aside aria-label="Project context" className="border-b border-[#D5BCAD]/60 bg-[#FFEDDA]">
      <div className={`${SHELL} flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#63333A]">
          {context}
          {study.outcome && study.showOutcomeInContext !== false && <span> · {study.outcome}</span>}
          {todo && <Todo className="ml-2">{todo[0]}</Todo>}
        </p>
        {crossLink && (
          <Link to={crossLink.to} className="shrink-0 font-body text-sm font-semibold text-[#401216] hover:text-[#BC7821]">
            {crossLink.label} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
    </aside>
  );
}
