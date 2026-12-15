import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SHELL } from "./basics";

/*
 * Shared editorial building blocks (Phase 2 design plan).
 *
 * The two voices are the site's wayfinding:
 *   design      -> italic Cormorant
 *   engineering -> JetBrains Mono inside { braces }
 * The braces are decoration only: screen readers hear just the words.
 */

const TONES = {
  dark: {
    ground: "bg-brand-espresso text-brand-vellum",
    muted: "text-brand-vellum/75",
    label: "text-brand-goldlit",
    rule: "border-brand-vellum/15",
    link: "text-brand-vellum hover:text-brand-goldlit",
  },
  light: {
    ground: "bg-brand-cream text-brand-ink",
    muted: "text-brand-wine",
    label: "text-brand-wine",
    rule: "border-brand-ink/15",
    link: "text-brand-ink hover:text-brand-wine",
  },
};

export const tone = (t = "light") => TONES[t] ?? TONES.light;

/** A word set in one of the two voices. `wrap` lets a long engineering line break. */
export function Track({ kind, children, className = "", wrap = false }) {
  if (kind === "eng") {
    return (
      <span className={`${wrap ? "" : "whitespace-nowrap "}font-mono font-normal not-italic tracking-[-0.01em] ${className}`}>
        <span aria-hidden="true" className="text-brand-gold">{"{\u202F"}</span>
        {children}
        <span aria-hidden="true" className="text-brand-gold">{"\u202F}"}</span>
      </span>
    );
  }
  return <em className={`font-display font-medium italic ${className}`}>{children}</em>;
}

/** Small mono label above a heading. Lit gold on Espresso, Wine on Cream. */
export function Eyebrow({ children, t = "light", as: Tag = "p", className = "" }) {
  return (
    <Tag className={`font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${tone(t).label} ${className}`}>
      {children}
    </Tag>
  );
}

/** A full-width band on one of the two grounds, with the shared content edges. */
export function Band({ t = "light", as: Tag = "section", className = "", inner = "", children, ...rest }) {
  return (
    <Tag className={`${tone(t).ground} ${className}`} {...rest}>
      <div className={`${SHELL} ${inner}`}>{children}</div>
    </Tag>
  );
}

/** Section heading: optional eyebrow, then a display h2. */
export function SectionHeading({ eyebrow, children, t = "light", className = "", id }) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow t={t}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="mt-3 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.015em]"
      >
        {children}
      </h2>
    </div>
  );
}

function isExternal(href) {
  return /^(https?:)?\/\//.test(href) || href?.startsWith("mailto:") || href?.endsWith(".pdf");
}

/**
 * The one button pair. `solid` is gold on either ground; `line` is an outline in
 * the ground's text colour. Internal paths use the router, others open safely.
 */
export function Button({ to, href, variant = "solid", t = "dark", children, className = "", newTab, ...rest }) {
  const target = to ?? href;
  const external = !to && isExternal(target);
  const opensTab = newTab ?? (external && !target.startsWith("mailto:"));
  const base =
    "press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 font-body text-[15px] font-semibold";
  const styles =
    variant === "solid"
      ? "bg-brand-gold text-brand-espresso hover:bg-brand-goldlit"
      : t === "dark"
        ? "border border-brand-vellum/40 text-brand-vellum hover:border-brand-goldlit hover:text-brand-goldlit"
        : "border border-brand-ink/35 text-brand-ink hover:border-brand-ink hover:bg-brand-ink hover:text-brand-cream";
  const Icon = opensTab ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      <Icon size={16} aria-hidden className="link-arrow" />
      {opensTab && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );
  const cls = `${base} ${styles} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  return (
    <a href={target} className={cls} {...(opensTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {content}
    </a>
  );
}

/** The one text-link look: drawn underline, trailing arrow. */
export function TextLink({ to, href, t = "light", children, className = "", arrow = true, newTab, ...rest }) {
  const target = to ?? href;
  const external = !to && isExternal(target);
  const opensTab = newTab ?? (external && !target?.startsWith("mailto:"));
  const Icon = opensTab ? ArrowUpRight : ArrowRight;
  const cls = `link-draw inline-flex items-center gap-1.5 font-body text-[15px] font-semibold transition-colors duration-200 ${tone(t).link} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <Icon size={15} aria-hidden className="link-arrow" />}
      {opensTab && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  return (
    <a href={target} className={cls} {...(opensTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {content}
    </a>
  );
}

/**
 * Role · Project · Outcome strip. Items with no value are left out, so a missing
 * outcome never shows as an empty slot.
 */
export function MetaStrip({ items, t = "light", className = "" }) {
  const shown = items.filter((i) => i.value);
  const cols = ["", "sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3"][Math.min(shown.length, 3)];
  return (
    <dl className={`grid gap-x-8 gap-y-4 border-t pt-5 ${cols} ${tone(t).rule} ${className}`}>
      {shown.map((i) => (
        <div key={i.label}>
          <dt className={`font-mono text-[10.5px] uppercase tracking-[0.18em] ${tone(t).label}`}>{i.label}</dt>
          <dd className="mt-1.5 font-body text-[15px] leading-snug">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
