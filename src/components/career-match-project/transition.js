/**
 * The transition into the Career Match page (in-site navigation only).
 *
 * 1. An evergreen panel wipes up over the page you are leaving.
 * 2. The Career Match mark draws: the C, then the trace out to the M, ending in its node.
 * 3. The new page mounts underneath; the mark flies onto the page's own logo as the panel lifts.
 *
 * Direct loads and reduced motion never see it. The panel is a plain element on <body>, so it
 * survives the route change. If the page is slow to mount, the panel lifts on its own.
 */
import gsap from "gsap";
import { ICON_BOX, LOGO_DARK, LOGO_GREEN } from "./logoPaths";

let veil = null;
let mark = null;
let drawn = null;
let safety = 0;

export const veilActive = () => Boolean(veil);

const SVG_NS = "http://www.w3.org/2000/svg";

function buildMark() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `${ICON_BOX.x} -28 ${ICON_BOX.w} 216`);
  svg.setAttribute("aria-hidden", "true");
  svg.style.overflow = "hidden";
  const defs = document.createElementNS(SVG_NS, "defs");
  const clip = document.createElementNS(SVG_NS, "clipPath");
  clip.id = "cm-veil-draw";
  const rect = document.createElementNS(SVG_NS, "rect");
  rect.setAttribute("x", String(ICON_BOX.x));
  rect.setAttribute("y", "-28");
  rect.setAttribute("height", "216");
  rect.setAttribute("width", "0");
  clip.appendChild(rect);
  defs.appendChild(clip);
  svg.appendChild(defs);
  const g = document.createElementNS(SVG_NS, "g");
  g.setAttribute("clip-path", "url(#cm-veil-draw)");
  // The kit's reversed colours: Soft White and Career Green on Deep Evergreen.
  [
    ["#FFFFFF", LOGO_DARK],
    ["#2EBB68", LOGO_GREEN],
  ].forEach(([fill, d]) => {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("fill", fill);
    p.setAttribute("fill-rule", "evenodd");
    p.setAttribute("d", d);
    g.appendChild(p);
  });
  svg.appendChild(g);
  return { svg, rect };
}

function cleanup() {
  clearTimeout(safety);
  fast = false;
  veil?.remove();
  veil = mark = drawn = null;
}

/** Cover the current page, draw the mark, then call go() to change route. */
export function coverAndGo(go) {
  if (veil) return go();
  veil = document.createElement("div");
  veil.className = "cm-veil";
  veil.setAttribute("aria-hidden", "true");
  document.body.appendChild(veil);

  gsap.fromTo(
    veil,
    { clipPath: "inset(100% 0% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.28, ease: "power3.inOut", onComplete: go }
  );

  const built = buildMark();
  mark = built.svg;
  veil.appendChild(mark);
  drawn = new Promise((resolve) => {
    gsap.to(built.rect, { attr: { width: ICON_BOX.w }, duration: 0.4, ease: "power2.inOut", delay: 0.08, onComplete: resolve });
  });

  // Never leave a visitor behind the panel.
  safety = setTimeout(() => land(null), 3000);
}

/*
 * Touch: no cover before the route change (a phone spends that time rendering anyway).
 * The tap marks an arrival; the page shows the panel on its first frame, mark already drawn,
 * then lifts it in about 0.3 s.
 */
let arrival = false;
export const markArrival = () => (arrival = true);

/** Called by the page before its first paint: true when a touch arrival should show the panel. */
export function startArrival() {
  if (!arrival) return false;
  arrival = false;
  veil = document.createElement("div");
  veil.className = "cm-veil";
  veil.setAttribute("aria-hidden", "true");
  veil.style.clipPath = "inset(0% 0% 0% 0%)";
  const built = buildMark();
  built.rect.setAttribute("width", String(ICON_BOX.w));
  mark = built.svg;
  veil.appendChild(mark);
  document.body.appendChild(veil);
  drawn = null;
  fast = true;
  safety = setTimeout(() => land(null), 1500);
  return true;
}
let fast = false;

/** Lift the panel and fly the mark onto the page's own logo (the lockup <svg>). */
export function land(logoEl, onDone) {
  if (!veil) return onDone?.();
  clearTimeout(safety);
  const v = veil;
  Promise.resolve(drawn).then(() => {
    if (v !== veil) return;
    const tl = gsap.timeline({
      onComplete: () => {
        cleanup();
        onDone?.();
      },
    });
    const quick = fast;
    fast = false;
    if (quick) {
      // Touch arrival: the mark fades as the panel lifts; total about 0.3 s.
      if (mark) tl.to(mark, { opacity: 0, y: -12, duration: 0.18, ease: "power2.in" }, 0);
      tl.to(v, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.3, ease: "power3.inOut" }, 0.02);
      return;
    }
    const r = logoEl?.getBoundingClientRect();
    if (mark && r && r.width > 0 && r.bottom > 0) {
      const m = mark.getBoundingClientRect();
      const scale = r.width / ICON_BOX.vw;
      const tx = r.left + (ICON_BOX.x - ICON_BOX.vx) * scale;
      const tw = ICON_BOX.w * scale;
      tl.to(
        mark,
        {
          x: tx - m.left,
          y: r.top - m.top,
          scale: tw / m.width,
          transformOrigin: "0 0",
          duration: 0.44,
          ease: "power3.inOut",
        },
        0
      );
      tl.to(mark, { opacity: 0, duration: 0.12, ease: "none" }, 0.34);
    }
    tl.to(v, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.44, ease: "power3.inOut" }, 0.02);
  });
}
