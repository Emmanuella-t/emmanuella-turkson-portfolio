import { useRef } from "react";

import { ResumeLinks, SHELL } from "@/components/site/basics";
import { Eyebrow, SectionHeading, TextLink } from "@/components/site/editorial";
import useSectionMotion from "@/components/site/useSectionMotion";
import { PERSON } from "@/data/site";

// The old page had a form that only pretended to send (it showed "Thanks for
// reaching out!" without sending anything). Until there is a real endpoint,
// contact goes straight to email and the profiles below.
const OPEN_TO = [
  "Full-time & internship opportunities",
  "Design collaborations",
  "Freelance projects",
  "Speaking engagements",
];

const PROFILES = [
  ["LinkedIn", PERSON.linkedin],
  ["GitHub", PERSON.github],
  ["Fiverr", "https://www.fiverr.com/ella_turkson/buying?source=avatar_menu_profile"],
];

export default function Contact() {
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <section className="pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className={SHELL}>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.02em]">
            Let&apos;s work <span className="italic text-brand-wine">together</span>
          </h1>
          <p className="mt-8 font-body text-[17px] text-brand-ink/80 sm:text-lg">I&apos;m currently open to:</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {OPEN_TO.map((o) => (
              <li key={o} className="rounded-full border border-brand-ink/20 px-4 py-2 font-body text-[15px] text-brand-wine">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="email-title" className="bg-brand-espresso py-[clamp(72px,10vw,128px)] text-brand-vellum">
        <div className={SHELL}>
          <SectionHeading t="dark" eyebrow="The quickest way" id="email-title">
            Email me
          </SectionHeading>
          <a
            href={`mailto:${PERSON.email}`}
            className="link-draw mt-8 inline-block break-all font-display text-[clamp(2rem,6vw,4.5rem)] font-medium leading-none text-brand-goldlit transition-colors hover:text-brand-vellum"
          >
            {PERSON.email}
          </a>
          <p data-rise className="mt-8 max-w-[56ch] font-body text-[16px] text-brand-vellum/80">
            Based in {PERSON.location}. Available for remote work and collaborations worldwide.
          </p>
        </div>
      </section>

      <section aria-labelledby="profiles-title" className="py-[clamp(72px,10vw,128px)]">
        <div className={`${SHELL} grid gap-12 md:grid-cols-2`}>
          <div data-rise>
            <SectionHeading eyebrow="Profiles" id="profiles-title">
              Connect with me
            </SectionHeading>
            <ul className="mt-8 divide-y divide-brand-ink/12 border-y border-brand-ink/12">
              {PROFILES.map(([name, url]) => (
                <li key={name}>
                  <TextLink href={url} className="min-h-[56px] w-full text-[17px]">
                    {name}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
          <div data-rise>
            <SectionHeading eyebrow="Résumés" id="resumes-title">
              Download
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-4">
              <ResumeLinks which="swe" />
              <ResumeLinks which="ux" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
