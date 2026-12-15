import { ViteReactSSG } from "vite-react-ssg";

import { routes } from "@/routes";
import "@/index.css";

// Prerendered at build time (vite-react-ssg): every page ships as static HTML,
// then React hydrates it in the browser.
export const createRoot = ViteReactSSG({ routes });
