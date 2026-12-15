import { Link } from "react-router-dom";
import { Eyebrow, TextLink, Track } from "./editorial";

/*
 * Engineering-track building blocks. The engineering voice is JetBrains Mono:
 * titles carry the gold braces, labels are mono, the ground is Espresso.
 */

/** A project on /engineering: real screenshot, mono title, stack, result, links. */
export function ProjectFeature({ project, image, index, kicker }) {
  const flip = index % 2 === 1;
  const primary = project.to ?? project.live;
  const FrameTag = project.to ? Link : "a";
  const frameProps = project.to
    ? { to: project.to }
    : { href: project.live, target: "_blank", rel: "noopener noreferrer" };
  return (
    <article data-feature className="grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-14">
      <FrameTag
        {...frameProps}
        tabIndex={-1}
        aria-hidden="true"
        className={`feature-frame block overflow-hidden rounded-[6px] border border-brand-vellum/10 bg-brand-vellum/5 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <img
          data-feature-img
          src={image.src}
          width={image.w}
          height={image.h}
          alt=""
          loading="lazy"
          decoding="async"
          className="feature-img block h-auto w-full"
        />
      </FrameTag>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <Eyebrow t="dark">{kicker}</Eyebrow>
        <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.02] text-brand-vellum">
          <span data-mask className="block overflow-hidden pb-[0.1em]">
            <span data-mask-inner className="block">
              {primary && project.to ? (
                <Link to={project.to} className="feature-title">
                  <Track kind="eng" wrap>{project.title}</Track>
                </Link>
              ) : (
                <Track kind="eng" wrap>{project.title}</Track>
              )}
            </span>
          </span>
        </h3>
        <p className="mt-5 max-w-[34rem] font-body text-[16px] leading-relaxed text-brand-vellum/85">{project.summary}</p>
        {project.result && (
          <p className="mt-5 border-l-2 border-brand-gold pl-4 font-mono text-[13px] leading-relaxed text-brand-goldlit">
            {project.result}
          </p>
        )}
        <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-brand-vellum/20 px-3 py-1 font-mono text-[11.5px] text-brand-vellum/85"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
          {project.to && (
            <TextLink t="dark" to={project.to} className="min-h-[44px]">
              Read the project<span className="sr-only">: {project.title}</span>
            </TextLink>
          )}
          {project.live && (
            <TextLink t="dark" href={project.live} className="min-h-[44px]">
              Live site<span className="sr-only">: {project.title}</span>
            </TextLink>
          )}
          {project.repo && (
            <TextLink t="dark" href={project.repo} className="min-h-[44px]">
              GitHub<span className="sr-only">: {project.title}</span>
            </TextLink>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * A simple top-to-bottom system diagram. It is an ordered list, so screen
 * readers get the same steps in the same order; the arrows are decoration.
 */
export function ArchitectureDiagram({ layers, caption, t = "light" }) {
  const dark = t === "dark";
  return (
    <figure>
      <ol className="flex flex-col">
        {layers.map((l, i) => (
          <li key={l.name} className="flex flex-col items-stretch">
            {i > 0 && (
              <span aria-hidden="true" className={`mx-auto block h-7 w-px ${dark ? "bg-brand-goldlit/60" : "bg-brand-gold"}`} />
            )}
            <div
              className={`rounded-[6px] border px-5 py-4 ${
                dark ? "border-brand-vellum/20 bg-brand-vellum/[0.04]" : "border-brand-ink/20 bg-white/40"
              }`}
            >
              <p className={`font-mono text-[13.5px] font-medium ${dark ? "text-brand-goldlit" : "text-brand-ink"}`}>{l.name}</p>
              <p className={`mt-1 font-body text-[14.5px] leading-snug ${dark ? "text-brand-vellum/80" : "text-brand-ink/75"}`}>
                {l.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {caption && (
        <figcaption className={`mt-4 font-mono text-[11.5px] ${dark ? "text-brand-vellum/60" : "text-brand-wine"}`}>{caption}</figcaption>
      )}
    </figure>
  );
}

/** Write-up section: mono label in the left column, content on the right. */
export function DocSection({ label, id, children }) {
  return (
    <section
      data-rise
      aria-labelledby={id}
      className="grid gap-x-12 gap-y-5 border-t border-brand-ink/15 py-12 md:grid-cols-12 md:py-16"
    >
      <h2 id={id} className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-brand-wine md:col-span-4">
        {label}
      </h2>
      <div className="font-body text-[17px] leading-relaxed text-brand-ink/90 md:col-span-8">{children}</div>
    </section>
  );
}
