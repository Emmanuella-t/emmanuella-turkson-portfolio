/**
 * Single source of truth for portfolio content shared across pages.
 *
 * Sources, in order of precedence (see BRIEF.md, kept locally):
 *   1. Technical facts (stack, architecture, what an app does): the project's own repo.
 *   2. Everything else: the refresh brief, then the résumés, then the existing site.
 * Never add metrics, dates or claims here that none of those sources support.
 * Anything still missing is written as a "[TODO: ...]" string and listed in the
 * "Missing from Emmanuella" report.
 */

export const SITE_URL = "https://emmanuella-turkson-portfolio.vercel.app";

export const PERSON = {
  name: "Emmanuella Turkson",
  email: "imturkson@gmail.com",
  linkedin: "https://www.linkedin.com/in/emmanuella-turkson",
  github: "https://github.com/Emmanuella-t",
  school: "Philander Smith University",
  degree: "B.S. in Computer Science",
  graduation: "Expected May 2027",
  location: "Little Rock, Arkansas",
};

export const RESUMES = {
  swe: {
    label: "Software engineering résumé",
    shortLabel: "SWE résumé",
    href: "/resume/Emmanuella-Turkson-SWE-Resume.pdf",
    downloadName: "Emmanuella-Turkson-SWE-Resume.pdf",
  },
  ux: {
    label: "Product design résumé",
    shortLabel: "UX résumé",
    href: "/resume/Emmanuella-Turkson-UX-Resume.pdf",
    downloadName: "Emmanuella-Turkson-UX-Resume.pdf",
  },
};

/** Every public route. Old URLs redirect here (see vercel.json). */
export const ROUTES = {
  home: "/",
  engineering: "/engineering",
  design: "/design",
  about: "/about",
  contact: "/contact",
  experience: "/experience",
  caseStudies: {
    mededge: "/case-studies/mededge",
    zoom: "/case-studies/zoom-redesign",
    rise: "/case-studies/rise-by-synchrony",
    careerMatch: "/case-studies/career-match",
  },
  projects: {
    careerMatch: "/projects/career-match",
    decisionDebtTracker: "/projects/decision-debt-tracker",
  },
  experienceDeepDives: {
    dell: "/experience/dell",
    berkeleyLab: "/experience/berkeley-lab",
  },
};

/** Legacy URL -> new URL. Mirrored as 301s in vercel.json and netlify.toml. */
export const LEGACY_REDIRECTS = {
  "/home": ROUTES.home,
  "/work": ROUTES.design,
  "/mededge": ROUTES.caseStudies.mededge,
  "/zoomredesign": ROUTES.caseStudies.zoom,
  "/careermatch": ROUTES.caseStudies.careerMatch,
  "/mindmate": ROUTES.design,
  "/swap": ROUTES.caseStudies.rise,
};

export const NAV = [
  { label: "Engineering", to: ROUTES.engineering },
  { label: "Design", to: ROUTES.design },
  { label: "About", to: ROUTES.about },
  { label: "Contact", to: ROUTES.contact },
];

/* ------------------------------------------------------------------ */
/* Professional experience (brief section 6, used everywhere)          */
/* ------------------------------------------------------------------ */

export const EXPERIENCE = {
  dell: {
    id: "dell",
    company: "Dell Technologies",
    role: "Software Engineering Intern",
    dates: "May - Aug 2025",
    year: "2025",
    location: "Austin, TX",
    summary:
      "Built Python and LangChain evaluation pipelines for command-injection vulnerabilities across 10,000+ enterprise CLI sessions, cutting manual security triage time by 40%.",
    bullets: [
      "Built Python and LangChain evaluation pipelines that analyzed command-injection vulnerabilities across 10,000+ enterprise CLI sessions, cutting manual security triage time by 40%.",
      "Built a Python CLI security tool that detects command-injection and root-shell attack patterns.",
      "Benchmarked four LLMs for vulnerability detection; the best model detected 6/6 seeded vulnerabilities. Documented reliability, failure modes and security considerations.",
    ],
    deepDive: ROUTES.experienceDeepDives.dell,
  },
  berkeleyLab: {
    id: "berkeley-lab",
    company: "Lawrence Berkeley National Laboratory",
    shortCompany: "Berkeley Lab",
    role: "Data Science Research Intern",
    dates: "Jun - Aug 2024",
    year: "2024",
    location: "Berkeley, CA",
    summary:
      "Developed and troubleshot a Python ML pipeline for molecular selectivity prediction, improving validation accuracy by 15%.",
    bullets: [
      "Developed and troubleshot a Python ML pipeline for molecular selectivity prediction with multidisciplinary scientists.",
      "Improved validation accuracy by 15% through model experimentation, data augmentation and CNNs.",
      "Communicated findings to guide research decisions.",
    ],
    /** Methods confirmed by Emmanuella for use on the site. */
    methods: ["Transfer learning", "Cheminformatics", "3D CNNs", "VoxNet", "SVMs"],
    deepDive: ROUTES.experienceDeepDives.berkeleyLab,
  },
  cfpb: {
    id: "cfpb",
    company: "Consumer Financial Protection Bureau",
    shortCompany: "CFPB",
    role: "Data Science Research Intern",
    dates: "Sep - Dec 2023",
    year: "2023",
    location: "Remote",
    summary:
      "Analyzed 200+ survey responses and five focus groups, and turned the findings into product requirements for CreditBoost, a financial education prototype.",
    bullets: [
      "Analyzed 200+ survey responses and five focus groups, identifying three major challenges in young adults' financial decisions.",
      "Turned findings and usability feedback into product requirements for CreditBoost, a financial education mobile prototype, contributing to a 25% increase in student outreach.",
    ],
    related: null, // Brief: link to CreditBoost on /design - no CreditBoost material on /design yet.
  },
  hertechtrail: {
    id: "hertechtrail",
    company: "HerTechTrail",
    role: "UI/UX Design Intern",
    dates: "Jun - Aug 2023",
    year: "2023",
    location: "Remote",
  },
};

/** Homepage / About order. */
export const FEATURED_EXPERIENCE = [EXPERIENCE.dell, EXPERIENCE.berkeleyLab, EXPERIENCE.cfpb];

/* ------------------------------------------------------------------ */
/* Engineering projects (brief section 4, checked against the repos)   */
/* ------------------------------------------------------------------ */

export const PROJECTS = {
  careerMatch: {
    id: "career-match",
    title: "Career Match",
    to: ROUTES.projects.careerMatch,
    caseStudy: ROUTES.caseStudies.careerMatch,
    // Repo: Next.js + TypeScript frontend, FastAPI service, Python ML package
    // (scikit-learn TF-IDF, sentence-transformers MiniLM), Postgres via SQLAlchemy.
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "scikit-learn", "MiniLM"],
    summary:
      "Full-stack résumé-to-job matching app with lexical, semantic and hybrid ranking, plus safeguards against keyword stuffing and misleading résumé signals.",
    // reports/semantic_matcher_v0_1_evaluation.md: Semantic Matcher v0.1 on the
    // v0.2 development benchmark (8 jobs x 7 résumés = 56 pairs).
    result: "0.900 NDCG@3 and 1.000 Precision@1 across 56 candidate-role pairs (development evaluation)",
    repo: "https://github.com/Emmanuella-t/career-match",
    live: null, // README: "Live deployment: in progress"
  },
  decisionDebtTracker: {
    id: "decision-debt-tracker",
    title: "Decision Debt Tracker",
    to: ROUTES.projects.decisionDebtTracker,
    // Repo: Next.js + TypeScript web app (browser localStorage), plus a separate
    // Python CLI with SQLite. Tests: 86 Vitest (web/lib) + 13 Python unittest.
    stack: ["Next.js", "TypeScript", "Python", "SQLite", "Vitest"],
    summary:
      "Helps teams find blocked decisions, diagnose what they depend on and pick the next step, with weighted scoring and rule-based recommendations.",
    result: "86 Vitest tests + 13 Python unit tests",
    repo: "https://github.com/Emmanuella-t/decision-debt-tracker",
    live: "https://decision-debt-tracker.vercel.app",
  },
  safeguard: {
    id: "safeguard",
    title: "Safeguard",
    to: null, // No full page yet: the card links to the live site.
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
    summary:
      "Responsive educational site with a crisis-support ribbon, quick exit and interactive knowledge checks, hardened with HTTP security headers, a Content Security Policy and caching.",
    repo: null,
    live: "https://child-abuse-awareness.netlify.app/",
  },
};

/** /engineering order (brief: do not add others). */
export const ENGINEERING_ITEMS = [
  { kind: "project", item: PROJECTS.careerMatch },
  { kind: "project", item: PROJECTS.decisionDebtTracker },
  { kind: "experience", item: EXPERIENCE.dell },
  { kind: "project", item: PROJECTS.safeguard },
  { kind: "experience", item: EXPERIENCE.berkeleyLab },
];

/* ------------------------------------------------------------------ */
/* Design case studies (brief section 5)                               */
/* ------------------------------------------------------------------ */

export const CASE_STUDIES = {
  mededge: {
    id: "mededge",
    title: "MedEdge",
    to: ROUTES.caseStudies.mededge,
    context: "Concept project · Healthcare AI · Six-person team · May - Dec 2024 · Product Designer",
    outcome: "Projected 35% fewer prescription errors (target for future clinical validation)",
  },
  zoom: {
    id: "zoom",
    title: "Zoom Accessibility Redesign",
    to: ROUTES.caseStudies.zoom,
    context: "Concept redesign · Accessibility · Three-person team · November 2024 · UI/UX Designer",
    outcome: null,
  },
  rise: {
    id: "rise",
    title: "Rise by Synchrony",
    to: ROUTES.caseStudies.rise,
    context: "Pitch competition · Fintech · Three-person team · 2026 · UX/UI Designer",
    outcome: "1st place, 2026 Synchrony Bank Pitch Competition",
  },
  careerMatch: {
    id: "career-match",
    title: "Career Match",
    to: ROUTES.caseStudies.careerMatch,
    project: ROUTES.projects.careerMatch,
    context: "Personal project · AI product · Ongoing · Product Designer & full-stack builder · [TODO: team]",
    outcome: "0.900 NDCG@3 in a development evaluation",
  },
};

export const DESIGN_ORDER = [
  CASE_STUDIES.mededge,
  CASE_STUDIES.zoom,
  CASE_STUDIES.rise,
  CASE_STUDIES.careerMatch,
];

/* ------------------------------------------------------------------ */
/* Awards (brief section 7)                                            */
/* ------------------------------------------------------------------ */

export const AWARDS = [
  {
    group: "Competition wins",
    items: [
      { label: "Winner, Synchrony Bank Pitch Competition 2026", to: ROUTES.caseStudies.rise },
      { label: "Winner, Rewriting the Code Rewrite AI Summer Challenge 2026" },
      { label: "1st Runner-Up, HBCUFI Innovation Pitch" },
    ],
  },
  {
    group: "Scholarships & honors",
    items: [
      { label: "President's List" },
      { label: "George Taylor Scholarship" },
      { label: "Harvard WeCode-RTC 2024 Scholar" },
      { label: "Tapia 2024 Scholar" },
      { label: "Splunk HBCU Scholar" },
      { label: "McKinley Newton Honors Academy" },
    ],
  },
  {
    group: "Affiliations",
    items: [{ label: "Rewriting the Code" }, { label: "ColorStack" }, { label: "Girls Who Code" }],
  },
  {
    group: "Leadership",
    items: [
      { label: "Founder, Save Our World (nonprofit)" },
      { label: "Social Media Coordinator, Computer Science Organization" },
      { label: "Calculus Peer Tutor" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Skills (Experience page)                                            */
/* ------------------------------------------------------------------ */

export const SKILLS = {
  languages: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL"],
  fullStack: ["React", "Next.js", "REST APIs", "SQLite", "Git"],
  ml: ["PyTorch", "scikit-learn", "LangChain", "LLM evaluation", "Semantic retrieval & ranking", "CNNs"],
  tooling: ["Linux", "pytest", "Vitest", "ESLint"],
  design: ["Visual Design", "Wireframing", "User Research", "Usability Testing", "Interaction Design", "Prototyping"],
  designTools: ["Figma", "Canva", "Adobe XD", "Adobe Photoshop", "Adobe Illustrator", "Sketch", "Balsamiq"],
};

/* ------------------------------------------------------------------ */
/* Certificates (brief section 9) - NOT published until approved       */
/* ------------------------------------------------------------------ */

export const CERTIFICATES_PENDING_APPROVAL = [
  { name: "Building RAG Agents with LLMs", issuer: "NVIDIA Deep Learning Institute", date: "Oct 2026", file: "nvidiapost.png" },
  { name: "Generative AI Essentials: Using LLMs to Work with Data", issuer: "IBM SkillsBuild", date: "Oct 2026", file: "genAi.png" },
  { name: "Build an AI Agent", issuer: "IBM SkillsBuild", date: "Jul 2026", file: "ibm ai agent.png" },
  { name: "Introduction to Deep Learning in Python", issuer: "[TODO: confirm issuer - DataCamp format]", date: "May 2024", file: "Deep Learning certificate.pdf" },
  { name: "Introduction to Data Science in Python", issuer: "[TODO: confirm issuer - DataCamp format]", date: "Apr 2024", file: "Data science certificate.pdf" },
  { name: "Introduction to Object-Oriented Programming in Python", issuer: "[TODO: confirm issuer - DataCamp format]", date: "Apr 2024", file: "OOP certificate.pdf" },
  { name: "Introduction to Python", issuer: "[TODO: confirm issuer - DataCamp format]", date: "Apr 2024", file: "Intro to Python certificate.pdf" },
  { name: "CI/CD for Machine Learning", issuer: "[TODO: confirm issuer - DataCamp format]", date: "Apr 2024", file: "ML certificate.pdf" },
  { name: "Intermediate Python", issuer: "[TODO: confirm issuer - DataCamp format]", date: "Feb 2024", file: "Intermediate Python certificate.pdf" },
  { name: "Arkansas Summer Research Institute - Certificate of Completion", issuer: "Arkansas NSF EPSCoR", date: "Jun 2023", file: "ASRI 2023 CERT Turkson.pdf.pdf" },
  { name: "Advancing Catalyst Design through Generative Modeling and Machine Learning (research poster)", issuer: "Lawrence Berkeley National Laboratory", date: "2024", file: "Advancing Catalyst Design through Generative Modeling and Machine Learning.pdf" },
];
