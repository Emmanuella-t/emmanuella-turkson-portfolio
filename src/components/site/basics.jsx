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
      className={`inline-block rounded border border-dashed border-[#BC7821] bg-[#BC7821]/10 px-2 py-1 font-mono text-[11px] text-[#7A4A12] ${className}`}
    >
      {children}
    </span>
  );
}

/** Opens the résumé PDF in a new tab, with a separate download link. */
export function ResumeLinks({ which = "swe", tone = "light", className = "" }) {
  const r = RESUMES[which];
  const text = tone === "dark" ? "text-[#FFEDAD]/85 hover:text-[#E0A13A]" : "text-[#63333A] hover:text-[#BC7821]";
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      <a
        href={r.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 font-body text-sm font-semibold transition-colors ${text}`}
      >
        {r.label}
        <ArrowUpRight size={15} aria-hidden />
        <span className="sr-only">(PDF, opens in a new tab)</span>
      </a>
      <a
        href={r.href}
        download={r.downloadName}
        className={`inline-flex items-center gap-1.5 font-body text-sm transition-colors ${text}`}
      >
        <Download size={14} aria-hidden />
        Download
        <span className="sr-only">{r.label} (PDF)</span>
      </a>
    </span>
  );
}

export function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="bg-[#FFEDDA] pb-12 pt-16 sm:pb-16 sm:pt-24">
      <div className={SHELL}>
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#BC7821]">{eyebrow}</p>
        )}
        <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1.02] tracking-tight text-[#401216]">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-3xl font-body text-base leading-relaxed text-[#401216]/80 sm:text-lg">{children}</div>}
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
          {study.outcome && <span className="text-[#7A4A12]"> · {study.outcome}</span>}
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
