import { useRef } from "react";

import { PageIntro, ResumeLinks, SHELL } from "@/components/site/basics";
import { SectionHeading, TextLink } from "@/components/site/editorial";
import useSectionMotion from "@/components/site/useSectionMotion";
import { EXPERIENCE, ROUTES, SKILLS } from "@/data/site";

// Order (brief): internships, then projects, then campus roles, then education and
// certifications. Dell / Berkeley Lab / CFPB come from site.js; the rest is the
// existing copy from the previous Experience page.
const fromSite = (e) => ({
  title: e.role,
  org: e.company,
  date: e.dates,
  location: e.location,
  points: e.bullets,
  methods: e.methods,
  deepDive: e.deepDive,
  key: e.id,
});

const GROUPS = [
  {
    id: "internships",
    label: "Internships",
    items: [
      fromSite(EXPERIENCE.dell),
      fromSite(EXPERIENCE.berkeleyLab),
      fromSite(EXPERIENCE.cfpb),
      {
        key: "hertechtrail",
        title: "UI/UX Design Intern",
        org: "HerTechTrail",
        date: "Jun - Aug 2023",
        points: [
          "Collaborated on team projects including skincare mobile application",
          "Designed end-to-end user experiences focusing on customer needs",
          "Participated in design critiques and user testing sessions",
          "Created wireframes and high-fidelity mockups",
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    items: [
      {
        key: "zoom",
        title: "Accessibility Design Lead",
        org: "Zoom Redesign Project",
        date: "Nov 2024",
        to: ROUTES.caseStudies.zoom,
        points: [
          "Led the redesign of Zoom's accessibility features for hearing-impaired users",
          "Designed AI sign language avatar feature",
          "Conducted user research and usability testing with deaf community",
          "Created comprehensive design system and documentation",
        ],
      },
      {
        key: "safeg",
        title: "Project Lead",
        org: "Safe G Mobile App",
        date: "Aug 2024",
        points: [
          "Led UI/UX design for mental health and self-care mobile application",
          "Presented project at UNCF Innovate for Impact competition",
          "Designed safety features for college campus communities",
          "Developed user flows and interactive prototypes",
        ],
      },
    ],
  },
  {
    id: "campus",
    label: "Campus & leadership",
    items: [
      { key: "ra", title: "Resident Assistant", org: "Philander Smith University", date: "Aug 2026 - Present" },
      { key: "cso", title: "Social Media Coordinator", org: "Computer Science Organization", date: "2023 - Present" },
      {
        key: "tutor",
        title: "Calculus Peer Tutor",
        org: "Philander Smith University",
        date: "Sep 2024 - Aug 2025",
        points: [
          "Known for clarity and patient teaching",
          "Help students grasp complex mathematical concepts",
          "Develop supplementary learning materials",
        ],
      },
    ],
  },
  {
    id: "education",
    label: "Education",
    items: [
      {
        key: "bsc",
        title: "BSc. Computer Science",
        org: "Philander Smith University",
        date: "Expected May 2027",
        location: "Little Rock, Arkansas",
        points: [
          "Pursuing comprehensive computer science education",
          "Focus on human-computer interaction and accessibility",
          "Member of design and technology initiatives",
        ],
      },
      {
        key: "htt-cert",
        title: "UX Design Professional Certificate",
        org: "HerTechTrail",
        date: "2023",
        points: [
          "Completed comprehensive UX design training",
          "Mastered user research, wireframing, and prototyping",
          "Developed portfolio projects in accessibility design",
        ],
      },
    ],
  },
];

const SKILL_GROUPS = [
  ["Languages", SKILLS.languages],
  ["Full-stack", SKILLS.fullStack],
  ["AI & machine learning", SKILLS.ml],
  ["Engineering tools", SKILLS.tooling],
  ["Design skills", SKILLS.design],
  ["Design tools", SKILLS.designTools],
];

function Row({ item }) {
  return (
    <li data-row className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1.3fr)] md:py-10">
      <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-brand-wine md:pt-1.5">{item.date}</p>
      <div>
        <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.08]">{item.org}</h3>
        <p className="mt-1.5 font-body text-[15px] text-brand-wine">
          {item.title}
          {item.location && ` · ${item.location}`}
        </p>
      </div>
      <div>
        {item.points?.length > 0 && (
          <ul className="space-y-2.5 font-body text-[16px] leading-relaxed text-brand-ink/85">
            {item.points.map((p) => (
              <li key={p} className="border-l border-brand-ink/20 pl-4">
                {p}
              </li>
            ))}
          </ul>
        )}
        {item.methods && (
          <ul aria-label="Methods" className="mt-4 flex flex-wrap gap-2">
            {item.methods.map((m) => (
              <li key={m} className="rounded-full border border-brand-ink/20 px-3 py-1 font-mono text-[11.5px]">
                {m}
              </li>
            ))}
          </ul>
        )}
        {(item.deepDive || item.to) && (
          <TextLink to={item.deepDive ?? item.to} className="mt-4 min-h-[44px]">
            {item.deepDive ? "Read the deep dive" : "Read the case study"}
            <span className="sr-only">: {item.org}</span>
          </TextLink>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  const scope = useRef(null);
  useSectionMotion(scope);

  return (
    <div ref={scope} className="bg-brand-cream text-brand-ink">
      <PageIntro eyebrow="Internships · Projects · Education" title="Experience">
        <p>Building skills through real-world projects and continuous learning.</p>
        <div className="mt-8 flex flex-col gap-3">
          <ResumeLinks which="swe" />
          <ResumeLinks which="ux" />
        </div>
      </PageIntro>

      {GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={`${g.id}-title`} className="border-t border-brand-ink/10 py-[clamp(64px,9vw,112px)]">
          <div className={SHELL}>
            <SectionHeading eyebrow="Experience" id={`${g.id}-title`}>
              {g.label}
            </SectionHeading>
            <ul className="mt-8 divide-y divide-brand-ink/12 border-y border-brand-ink/12">
              {g.items.map((item) => (
                <Row key={item.key} item={item} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section aria-labelledby="skills-title" className="bg-brand-espresso py-[clamp(72px,10vw,128px)] text-brand-vellum">
        <div className={SHELL}>
          <SectionHeading t="dark" eyebrow="Toolkit" id="skills-title">
            Skills & tools
          </SectionHeading>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map(([label, items]) => (
              <div key={label} data-rise>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-goldlit">{label}</h3>
                <ul className="mt-4 space-y-2 border-t border-brand-vellum/15 pt-4 font-body text-[16px] text-brand-vellum/90">
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-x-10 border-t border-brand-vellum/15 pt-8">
            <TextLink t="dark" to={`${ROUTES.engineering}#certificates`} className="min-h-[44px]">
              All certificates
            </TextLink>
            <TextLink t="dark" to={ROUTES.engineering} className="min-h-[44px]">
              Engineering projects
            </TextLink>
            <TextLink t="dark" to={ROUTES.design} className="min-h-[44px]">
              Design case studies
            </TextLink>
          </div>
        </div>
      </section>
    </div>
  );
}
