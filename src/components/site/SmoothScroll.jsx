import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUERY = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
let lenis = null;
let linkScroll = false;

/** True while a link-driven glide is under way (the pill ignores its direction). */
export const isLinkScrolling = () => linkScroll;

/**
 * Lenis smooth scrolling (brief, section 10): desktop with a mouse or trackpad only.
 * Phones, tablets, touch screens and reduced motion keep native scrolling.
 * Lenis is driven by GSAP's ticker so ScrollTrigger scenes (the hero, the deck)
 * read the same scroll position on the same frame. Same-page links (#section)
 * glide and respect each section's scroll-margin-top; links marked
 * data-scroll-instant (Skip intro) jump. Focus moves to the target either way.
 */

/** Scroll to a y position or element: through Lenis when it runs, natively otherwise. */
export function jumpTo(target, { immediate = true } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "instant" });
  else target.scrollIntoView({ block: "start" });
}

function onLinkClick(e) {
  if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest?.("a[href]");
  if (!a) return;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
  const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  linkScroll = true;
  lenis.scrollTo(el, {
    immediate: a.hasAttribute("data-scroll-instant"),
    force: true,
    onComplete: () => requestAnimationFrame(() => (linkScroll = false)),
  });
  window.history.pushState(window.history.state, "", url.hash);
  if (!el.hasAttribute("tabindex") && !el.matches("a,button,input,select,textarea")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
export default function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    let tick = null;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", onLinkClick);
    };
    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      document.removeEventListener("click", onLinkClick);
      lenis.destroy();
      lenis = null;
    };
    const sync = () => (mq.matches ? start() : stop());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  // A new page always opens at the top, with no glide.
  useEffect(() => {
    if (!lenis || window.location.hash) return;
    lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
