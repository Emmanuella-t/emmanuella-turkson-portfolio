import { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

export * from "framer-motion";

/*
 * Prerender-safe reduced motion for the framer-motion case studies.
 * The prerendered HTML is built without a reduced-motion preference, so the first
 * client render must match it: useReducedMotion() returns false until the page has
 * hydrated. Right after hydration, visitors who prefer reduced motion get the page
 * remounted once (see MotionHydration), so every component renders its real
 * reduced-motion branch: no hidden starting states, no movement.
 */
const Hydrated = createContext(false);

export function useReducedMotion() {
  const hydrated = useContext(Hydrated);
  const reduce = useFramerReducedMotion();
  return hydrated ? Boolean(reduce) : false;
}

export function MotionHydration({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    setHydrated(true);
    const sync = () => setReduce(mq.matches);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <Hydrated.Provider value={hydrated}>
      <div key={hydrated && reduce ? "reduced" : "motion"} className="contents">
        {children}
      </div>
    </Hydrated.Provider>
  );
}
