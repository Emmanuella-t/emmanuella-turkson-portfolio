import { HOW } from "./content";

function Lane({ title, steps, accent }) {
  return (
    <div>
      <p className="ddt-label">{title}</p>
      <ol data-pipeline className="relative mt-5 grid gap-y-6 lg:flex lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.text} className="relative grid grid-cols-[18px_1fr] gap-x-4 lg:block lg:flex-1 lg:pr-4">
            {i < steps.length - 1 && (
              <span
                data-seg
                aria-hidden="true"
                className="absolute left-[8px] top-[18px] h-[calc(100%+24px-18px)] w-[2px] origin-top bg-[var(--ink)] lg:left-[18px] lg:top-[8px] lg:h-[2px] lg:w-[calc(100%-18px)] lg:origin-left"
              />
            )}
            <span
              data-node
              aria-hidden="true"
              className="relative z-[1] mt-[3px] block h-[18px] w-[18px] rounded-full border-[3px] border-[var(--ink)]"
              style={{ background: accent[i] ?? "#fff" }}
            />
            <span className="lg:mt-4 lg:block">
              <span className="block text-[16px] font-semibold leading-snug">{s.text}</span>
              {s.tech && <span className="ddt-tech mt-1 block">{s.tech}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two lanes: the web app and the command-line tool, drawn node by node as they scroll in. */
export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="border-t border-[var(--line)] bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-[clamp(64px,8vw,112px)] sm:px-8">
        <h2 id="how-title" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
          <span data-mask className="block overflow-hidden pb-[0.08em]">
            <span data-mask-inner className="block">
              {HOW.title}
            </span>
          </span>
        </h2>
        <div className="mt-10 space-y-12">
          <Lane title="Web app" steps={HOW.web} accent={["#fff", "#fff", "#3E64D8", "#E5A23A", "#D9482B", "#fff"]} />
          <Lane title="Command-line tool" steps={HOW.cli} accent={[]} />
        </div>
        <div className="mt-12 grid gap-x-16 gap-y-5 border-t border-[var(--line)] pt-8 lg:grid-cols-2">
          <p className="max-w-[56ch] text-[17px] leading-[1.6]">{HOW.storage}</p>
          <p className="ddt-muted max-w-[56ch] text-[17px] leading-[1.6]">{HOW.built}</p>
        </div>
      </div>
    </section>
  );
}
