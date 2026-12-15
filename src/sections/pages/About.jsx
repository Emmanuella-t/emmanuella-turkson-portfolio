import { useRef } from "react";

import { ResumeLinks, SHELL } from "@/components/site/basics";
import { Eyebrow, SectionHeading, TextLink } from "@/components/site/editorial";
import useSectionMotion from "@/components/site/useSectionMotion";
import { PERSON, ROUTES } from "@/data/site";

// Copy carried over from the previous About page.
const VALUES = [
  ["Empathy first", "Understanding users deeply before designing solutions"],
  ["Inclusive design", "Building for everyone, not just the majority"],
  ["Continuous learning", "Always growing, always curious"],
  ["Impact over output", "Quality and meaning matter more than quantity"],
];

const FACTS = [
  ["Location", PERSON.location],
  ["Education", "BSc Computer Science, Philander Smith University (Expected 2027)"],
  ["Specialization", "Accessibility design, healthcare UX, human-centered design"],
  ["Passion", "Creating technology that empowers everyone"],
];

export default function About() {
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <section className="pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className={`${SHELL} grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20`}>
          <div>
            <Eyebrow>About</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.02em]">
              Hi, I&apos;m <span className="italic text-brand-wine">Emmanuella</span>
            </h1>
            <p className="mt-8 max-w-[40ch] font-body text-[clamp(1.15rem,1.8vw,1.4rem)] leading-relaxed text-brand-ink/85">
              I design products and build them.
            </p>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="feature-frame overflow-hidden rounded-[10px] shadow-[0_30px_60px_-30px_rgb(64_18_22/0.55)]">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6912295bcf607c90c75bc0c1/90ac0a901_emmanuellaspicture.jpeg"
                alt="Emmanuella Turkson"
                width="800"
                height="800"
                className="aspect-square h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="border-t border-brand-ink/10 py-[clamp(72px,10vw,128px)]">
        <div className={`${SHELL} grid gap-10 md:grid-cols-12`}>
          <div className="md:col-span-4">
            <SectionHeading eyebrow="Story" id="story-title">
              From curiosity to commitment
            </SectionHeading>
          </div>
          <div data-rise className="space-y-5 font-body text-[17px] leading-relaxed text-brand-ink/85 md:col-span-8 md:text-lg">
            <p>
              I&apos;ve always been fascinated by how design shapes the way we interact with the world. What started
              as an interest in visual aesthetics became a commitment to solving real problems, especially for
              people who are often overlooked.
            </p>
            <p>
              I&apos;m a Ghanaian technologist studying Computer Science at Philander Smith University (expected May
              2027). My design work centers on accessibility, healthcare and money: a Zoom redesign for Deaf and
              hard-of-hearing users, MedEdge, a concept for AI-assisted clinical review, and Rise, a student
              credit experience that won first place at the 2026 Synchrony Bank Pitch Competition.
            </p>
            <p>
              I also build what I design. At Dell, I built Python and LangChain evaluation pipelines for
              command-injection vulnerabilities across 10,000+ enterprise CLI sessions. At Berkeley Lab, I worked
              with scientists to build a machine-learning pipeline for molecular selectivity prediction. In my own
              projects, Career Match and Decision Debt Tracker, I ship test suites and honest evaluations alongside
              the interface.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-title" className="bg-brand-espresso py-[clamp(72px,10vw,128px)] text-brand-vellum">
        <div className={SHELL}>
          <SectionHeading t="dark" eyebrow="Purpose" id="purpose-title">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                Design with <span className="italic text-brand-goldlit">purpose</span>
              </span>
            </span>
          </SectionHeading>
          <div data-rise className="mt-8 max-w-[60ch] space-y-4 font-body text-[17px] leading-relaxed text-brand-vellum/85 md:text-lg">
            <p>I&apos;m driven by the belief that good design can make a tangible difference in people&apos;s lives.</p>
            <p>
              Whether it&apos;s making virtual meetings accessible for deaf users or helping patients communicate with
              doctors more effectively, I approach every project with empathy and intention.
            </p>
          </div>

          <h3 className="mt-16 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">My values</h3>
          <ul className="mt-4 grid gap-x-10 border-t border-brand-vellum/15 sm:grid-cols-2">
            {VALUES.map(([title, text]) => (
              <li key={title} data-row className="border-b border-brand-vellum/15 py-6">
                <p className="font-display text-[1.75rem] font-semibold leading-tight">{title}</p>
                <p className="mt-1.5 font-body text-[16px] text-brand-vellum/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="facts-title" className="py-[clamp(72px,10vw,128px)]">
        <div className={`${SHELL} grid gap-10 md:grid-cols-12`}>
          <div className="md:col-span-4">
            <SectionHeading eyebrow="Quick facts" id="facts-title">
              At a glance
            </SectionHeading>
          </div>
          <dl className="divide-y divide-brand-ink/12 border-y border-brand-ink/12 md:col-span-8">
            {FACTS.map(([k, v]) => (
              <div key={k} data-row className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-wine sm:pt-1">{k}</dt>
                <dd className="font-body text-[17px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="connect-title" className="border-t border-brand-ink/10 py-[clamp(72px,10vw,128px)]">
        <div className={SHELL}>
          <SectionHeading eyebrow="Let's connect" id="connect-title">
            Let&apos;s <span className="italic text-brand-wine">talk</span>
          </SectionHeading>
          <p data-rise className="mt-6 max-w-[56ch] font-body text-[17px] leading-relaxed text-brand-ink/85">
            Whether you have a project in mind, want to collaborate, or just want to chat about design - I&apos;m all ears.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-1">
            <TextLink href={`mailto:${PERSON.email}`} className="min-h-[44px]">
              Email me
            </TextLink>
            <TextLink href={PERSON.linkedin} className="min-h-[44px]">
              LinkedIn
            </TextLink>
            <TextLink to={ROUTES.contact} className="min-h-[44px]">
              Contact page
            </TextLink>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <ResumeLinks which="swe" />
            <ResumeLinks which="ux" />
          </div>
        </div>
      </section>
    </div>
  );
}
