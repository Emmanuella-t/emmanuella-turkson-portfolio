import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { SHELL } from "@/components/site/basics";
import { Button, Eyebrow } from "@/components/site/editorial";
import { ROUTES } from "@/data/site";

/*
 * 404 page. Prerendered once as 404.html, so the missing path is filled in
 * after hydration (the build doesn't know which URL a visitor typed).
 */
export default function PageNotFound() {
  const { pathname } = useLocation();
  const [path, setPath] = useState(null);
  useEffect(() => setPath(pathname), [pathname]);

  return (
    <section className="flex min-h-[75svh] items-center bg-brand-espresso py-24 text-brand-vellum">
      <div className={SHELL}>
        <Eyebrow t="dark">Error 404</Eyebrow>
        <h1 className="mt-4 font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.92] tracking-[-0.02em]">
          Page not <span className="italic text-brand-goldlit">found</span>
        </h1>
        <p className="mt-6 max-w-[48ch] font-body text-[17px] leading-relaxed text-brand-vellum/85">
          {path && path !== "/404" ? (
            <>
              Nothing lives at <span className="font-mono text-[15px] text-brand-goldlit">{path}</span>.{" "}
            </>
          ) : null}
          The page may have moved. Start from the homepage or one of the two tracks.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to={ROUTES.home}>Go to the homepage</Button>
          <Button to={ROUTES.engineering} variant="line">
            Engineering
          </Button>
          <Button to={ROUTES.design} variant="line">
            Design
          </Button>
        </div>
      </div>
    </section>
  );
}
