import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/data/site";

const TARGET = ROUTES.projects.careerMatch;

/**
 * Listens for plain clicks on links into the Career Match page and plays its transition in
 * before the route changes. Runs in the capture phase, ahead of React Router's own handler.
 * The transition code and the page chunk load on the click, so other pages carry none of it.
 */
export default function CareerMatchTransition() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const isTarget = (a) => {
      if (!a) return false;
      const url = new URL(a.href, window.location.href);
      return url.origin === window.location.origin && url.pathname.replace(/\/$/, "") === TARGET;
    };
    // Start fetching the page and the transition as soon as a pointer reaches the link.
    let warmed = false;
    const warm = (e) => {
      if (warmed || !isTarget(e.target.closest?.("a[href]"))) return;
      warmed = true;
      import("@/pages/CareerMatchProject");
      import("./transition");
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
      const page = import("@/pages/CareerMatchProject");
      import("./transition").then(({ coverAndGo }) =>
        coverAndGo(() => page.then(() => navigate(to), () => navigate(to)))
      );
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("touchstart", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("touchstart", warm);
      document.removeEventListener("focusin", warm);
    };
  }, [navigate, pathname]);

  return null;
}
