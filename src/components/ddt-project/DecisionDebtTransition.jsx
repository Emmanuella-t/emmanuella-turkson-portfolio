import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/data/site";

const TARGET = ROUTES.projects.decisionDebtTracker;

/**
 * Listens for plain clicks on links into the Decision Debt Tracker page and plays its transition in
 * before the route changes. Runs in the capture phase, ahead of React Router's own handler.
 * The transition code and the page chunk load on the click, so other pages carry none of it.
 */
export default function DecisionDebtTransition() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const isTarget = (a) => {
      if (!a) return false;
      const url = new URL(a.href, window.location.href);
      return url.origin === window.location.origin && url.pathname.replace(/\/$/, "") === TARGET;
    };
    // Start fetching the page, the transition and the brand fonts as soon as a finger or
    // pointer reaches the link. Fonts that are already loaded save the page a second layout.
    let warmed = false;
    let pointer = "mouse";
    const warm = (e) => {
      if (e.pointerType) pointer = e.pointerType;
      else if (e.type === "touchstart") pointer = "touch";
      if (warmed || !isTarget(e.target.closest?.("a[href]"))) return;
      warmed = true;
      import("@/pages/DecisionDebtProject");
      import("./transition");
      document.fonts?.load('400 1em "Castoro"').catch(() => {});
      document.fonts?.load('400 1em "Host Grotesk Variable"').catch(() => {});
      document.fonts?.load('600 1em "Host Grotesk Variable"').catch(() => {});
    };
    const onPointerDown = (e) => {
      pointer = e.pointerType || "mouse";
      warm(e);
    };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.replace(/\/$/, "") !== TARGET) return;
      if (window.location.pathname.replace(/\/$/, "") === TARGET) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      const to = url.pathname + url.search + url.hash;
      const page = import("@/pages/DecisionDebtProject");
      const touch = pointer !== "mouse";
      import("./transition").then(({ coverAndGo, markArrival }) => {
        if (touch) {
          // Touch: change route at once; the page lifts a short panel on arrival.
          markArrival();
          page.then(() => navigate(to), () => navigate(to));
        } else {
          coverAndGo(() => page.then(() => navigate(to), () => navigate(to)));
        }
      });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });
    document.addEventListener("touchstart", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("touchstart", warm);
      document.removeEventListener("focusin", warm);
    };
  }, [navigate, pathname]);

  return null;
}
