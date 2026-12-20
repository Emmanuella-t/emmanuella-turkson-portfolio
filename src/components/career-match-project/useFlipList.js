import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * FLIP for a reordering list: call capture() right before the state change that reorders it.
 * Rows glide from where they were to their new rank; an interrupted glide starts from where
 * the row is on screen. With reduced motion the list simply updates.
 */
export default function useFlipList(reduce, version) {
  const ref = useRef(null);
  const state = useRef(null);

  const capture = useCallback(() => {
    if (reduce || !ref.current) return;
    state.current = Flip.getState(ref.current.querySelectorAll("[data-flip]"));
  }, [reduce]);

  useIso(() => {
    if (!state.current) return;
    Flip.from(state.current, {
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.015,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }),
    });
    state.current = null;
  }, [version]);

  return [ref, capture];
}
