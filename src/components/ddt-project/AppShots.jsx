import { useEffect, useRef } from "react";

import Img from "@/components/site/Img";

const BASE = "/projects/decision-debt-tracker";

/** Plays muted once it's on screen (never with reduced motion); native controls pause it. */
function Clip({ src, poster, label, reduce, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (reduce || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      controls
      preload="none"
      aria-label={label}
    />
  );
}

function Shot({ src, alt, label, w, h }) {
  return (
    <figure className="m-0">
      <Img src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 40vw, 100vw" className="block h-auto w-full rounded-[14px] border border-[var(--line)]" />
      <figcaption className="mt-2 text-[15px] font-semibold">{label}</figcaption>
    </figure>
  );
}

/** Screens and recordings of the redesigned app, captured from its build at the pinned commit. */
export default function AppShots({ reduce }) {
  return (
    <section aria-labelledby="shots-title" className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
        <h2 id="shots-title" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              The app
            </span>
          </span>
        </h2>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6]">
          The first visit asks one question, then two quick ratings, and shows where the score is heading if the decision stays open.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)]">
          <figure className="m-0 mx-auto w-full max-w-[340px]">
            <Clip
              src={`${BASE}/first-visit-phone.webm`}
              poster={`${BASE}/first-visit-phone-poster.png`}
              label="Recording: the first visit on a phone"
              reduce={reduce}
              className="block aspect-[390/844] w-full rounded-[28px] border-[6px] border-[var(--ink)] bg-[var(--ink)] object-cover"
            />
            <figcaption className="mt-2 text-[15px] font-semibold">First visit, on a phone</figcaption>
          </figure>
          <div className="grid gap-6">
            <Shot
              src={`${BASE}/desktop-board.png`}
              alt="The board: open decisions in three columns by stage, each card with its score and heat bar, and the decisions that need attention first along the top."
              label="The board"
              w={2880}
              h={1800}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Shot
                src={`${BASE}/desktop-map.png`}
                alt="The map: decisions as nodes with arrows showing which one waits on which."
                label="The map"
                w={2880}
                h={1800}
              />
              <Shot
                src={`${BASE}/desktop-decision.png`}
                alt="A decision page: its score out of 100, how late it is, its readiness, and the next step the app suggests."
                label="A decision"
                w={2880}
                h={1800}
              />
            </div>
          </div>
        </div>
        <figure className="m-0 mt-10">
          <Clip
            src={`${BASE}/resolve-desktop.webm`}
            poster={`${BASE}/desktop-decision.png`}
            label="Recording: loading the sample team and resolving a decision"
            reduce={reduce}
            className="block aspect-[1280/800] w-full rounded-[18px] border border-[var(--line)] bg-[var(--ink)] object-cover"
          />
          <figcaption className="mt-2 text-[15px] font-semibold">Loading the sample team and resolving a decision</figcaption>
        </figure>
      </div>
    </section>
  );
}
