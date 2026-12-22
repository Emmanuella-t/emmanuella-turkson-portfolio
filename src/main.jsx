import { ViteReactSSG } from "vite-react-ssg";

import { routes } from "@/routes";
import "@/index.css";
// Career Match project page styles: global so its prerendered HTML is styled before hydration
// (route chunks get no <link> in the static HTML). Its fonts still download only on that page.
import "@/components/career-match-project/cm.css";
// Global like cm.css, so the prerendered page paints styled before its chunk loads.
import "@/components/ddt-project/ddt.css";

// Prerendered at build time (vite-react-ssg): every page ships as static HTML,
// then React hydrates it in the browser.
export const createRoot = ViteReactSSG({ routes });
