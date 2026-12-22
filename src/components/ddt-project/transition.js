/**
 * The transition into the Decision Debt Tracker page (in-site navigation only). Same method as the
 * Career Match page, its own look:
 * 1. A Night Ledger panel wipes up over the page you are leaving.
 * 2. The closing ring draws round, blue to amber to ember, and its dot lands at the top.
 * 3. The new page mounts underneath; the ring flies onto the hero's mark as the panel lifts.
 * Direct loads and reduced motion never see it. If the page is slow, the panel lifts on its own.
 */
import gsap from "gsap";

let veil = null;
let mark = null;
let drawn = null;
let safety = 0;
let fast = false;
let arrival = false;

export const veilActive = () => Boolean(veil);

const NS = "http://www.w3.org/2000/svg";
const ARCS = [
  ["M108.8 67.16 A34 34 0 0 1 129.44 117", "#6F8FF0"],
  ["M129.44 117 A34 34 0 0 1 73.95 121.86", "#E5A23A"],
  ["M73.95 121.86 A34 34 0 0 1 83 70.56", "#D9482B"],
];

function buildMark(done) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "60 60 80 80");
  svg.setAttribute("aria-hidden", "true");
  const paths = ARCS.map(([d, stroke]) => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", stroke);
    p.setAttribute("stroke-width", "8");
    p.setAttribute("pathLength", "1");
    p.setAttribute("stroke-dasharray", "1");
    p.setAttribute("stroke-dashoffset", done ? "0" : "1");
    svg.appendChild(p);
    return p;
  });
  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("cx", "100");
  dot.setAttribute("cy", "66");
  dot.setAttribute("r", "5");
  dot.setAttribute("fill", "#F2F4F8");
  if (!done) dot.setAttribute("opacity", "0");
  svg.appendChild(dot);
  return { svg, paths, dot };
}

function cleanup() {
  clearTimeout(safety);
  fast = false;
  veil?.remove();
  veil = mark = drawn = null;
}

function makeVeil() {
  const v = document.createElement("div");
  v.className = "ddt-veil";
  v.setAttribute("aria-hidden", "true");
  document.body.appendChild(v);
  return v;
}

/** Cover the current page, draw the ring, then call go() to change route. */
export function coverAndGo(go) {
  if (veil) return go();
  veil = makeVeil();
  gsap.fromTo(veil, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.28, ease: "power3.inOut", onComplete: go });
  const built = buildMark(false);
  mark = built.svg;
  veil.appendChild(mark);
  drawn = new Promise((resolve) => {
    const tl = gsap.timeline({ delay: 0.08, onComplete: resolve });
    built.paths.forEach((p) => tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: 0.15, ease: "none" }));
    tl.to(built.dot, { attr: { opacity: 1 }, duration: 0.08 });
  });
  safety = setTimeout(() => land(null), 3000);
}

/* Touch: change route at once; the page shows the panel on its first frame and lifts it in ~0.3 s. */
export const markArrival = () => (arrival = true);

export function startArrival() {
  if (!arrival) return false;
  arrival = false;
  veil = makeVeil();
  veil.style.clipPath = "inset(0% 0% 0% 0%)";
  mark = buildMark(true).svg;
  veil.appendChild(mark);
  drawn = null;
  fast = true;
  safety = setTimeout(() => land(null), 1500);
  return true;
}

/** Lift the panel and fly the ring onto the page's own mark. */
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
      if (mark) tl.to(mark, { opacity: 0, y: -12, duration: 0.18, ease: "power2.in" }, 0);
      tl.to(v, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.3, ease: "power3.inOut" }, 0.02);
      return;
    }
    const r = logoEl?.getBoundingClientRect();
    if (mark && r && r.width > 0 && r.bottom > 0) {
      const m = mark.getBoundingClientRect();
      tl.to(
        mark,
        { x: r.left - m.left, y: r.top - m.top, scale: r.width / m.width, transformOrigin: "0 0", duration: 0.44, ease: "power3.inOut" },
        0
      );
      tl.to(mark, { opacity: 0, duration: 0.12, ease: "none" }, 0.34);
    }
    tl.to(v, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.44, ease: "power3.inOut" }, 0.02);
  });
}
