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
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "Postgres", "scikit-learn", "MiniLM"],
    summary:
      "Full-stack résumé-to-job matching app with lexical, semantic and hybrid ranking, plus safeguards against keyword stuffing and misleading résumé signals.",
    // reports/semantic_matcher_v0_1_evaluation.md: Semantic Matcher v0.1 on the
    // v0.2 development benchmark (8 jobs x 7 résumés = 56 pairs).
    result: "0.900 NDCG@3 and 1.000 Precision@1 across 56 candidate-role pairs (development set, synthetic labels)",
    tests: "252 pytest tests",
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
  zoom: {
    id: "zoom",
    title: "Zoom Accessibility Redesign",
    to: ROUTES.caseStudies.zoom,
    context: "Concept redesign · Accessibility · Three-person team · November 2024 · UI/UX Designer",
    strip: { role: "UI/UX Designer", project: "Accessibility redesign · Concept", outcome: "Accessibility · Deaf and hard-of-hearing users" },
    outcome: "Accessibility · Deaf and hard-of-hearing users", // confirmed by Emmanuella
    showOutcomeInContext: false, // the context line already says "Accessibility"
  },
  rise: {
    id: "rise",
    title: "Rise by Synchrony",
    to: ROUTES.caseStudies.rise,
    context: "Pitch competition · Fintech · Three-person team · 2026 · UX/UI Designer",
    strip: { role: "UX/UI Designer", project: "Student credit · Synchrony Bank Pitch Competition", outcome: "1st place, 2026" },
    outcome: "1st place, 2026 Synchrony Bank Pitch Competition",
  },
  mededge: {
    id: "mededge",
    title: "MedEdge",
    to: ROUTES.caseStudies.mededge,
    // Created for TMCF The Pitch; no placement to show. Projected figures stay
    // on the case study page only (in its "Projected outcomes" section).
    context: "Pitch competition project · TMCF The Pitch · Healthcare AI",
    strip: { role: "Product Designer", project: "TMCF The Pitch", outcome: "Clinical AI" },
    outcome: "Clinical AI",
    showOutcomeInContext: false, // repeats "Healthcare AI" on the case study strip
  },
  careerMatch: {
    id: "career-match",
    title: "Career Match",
    to: ROUTES.caseStudies.careerMatch,
    project: ROUTES.projects.careerMatch,
    context: "Personal project · AI product · Ongoing · Product Designer & full-stack builder · [TODO: team]",
    strip: {
      role: "Product Designer & builder",
      project: "AI career matching",
      outcome: "Designed & built · 0.900 NDCG@3 (development set, synthetic labels)",
    },
    outcome: "Designed & built · 0.900 NDCG@3 (development set, synthetic labels)",
  },
};

/** Homepage featured work and /design use this order. Case studies only. */
export const DESIGN_ORDER = [
  CASE_STUDIES.zoom,
  CASE_STUDIES.rise,
  CASE_STUDIES.mededge,
  CASE_STUDIES.careerMatch,
];

/* ------------------------------------------------------------------ */
/* Awards (brief section 7)                                            */
/* ------------------------------------------------------------------ */

export const AWARDS = [
  {
    group: "Competitions",
    // `org` keys the organizer's logo (public/logos), shown only once approved.
    items: [
      { result: "Winner", name: "Synchrony Bank Pitch Competition 2026", org: "synchrony", to: ROUTES.caseStudies.rise, label: "Winner · Synchrony Bank Pitch Competition 2026" },
      { result: "Winner", name: "Rewriting the Code Rewrite AI Summer Challenge 2026", org: "rewriting-the-code", label: "Winner · Rewriting the Code Rewrite AI Summer Challenge 2026" },
      { result: "Winner", name: "HBCUFI Data for Good", org: "hbcufi", label: "Winner · HBCUFI Data for Good" },
      { result: "1st Runner-Up", name: "HBCUFI Innovation Pitch", org: "hbcufi", label: "1st Runner-Up · HBCUFI Innovation Pitch" },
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
    items: [
      { label: "Rewriting the Code", org: "rewriting-the-code" },
      { label: "ColorStack", org: "colorstack" },
      { label: "Girls Who Code", org: "girls-who-code" },
    ],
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
/* Certificates (brief section 9) - list approved at Checkpoint 1       */
/* ------------------------------------------------------------------ */

export const CERTIFICATES = [
  { name: "Building RAG Agents with LLMs", issuer: "NVIDIA Deep Learning Institute", date: "Oct 2026", file: "nvidiapost.png", slug: "nvidia-rag-agents", card: [640, 528], full: [802, 662] },
  { name: "Generative AI Essentials: Using LLMs to Work with Data", issuer: "IBM SkillsBuild", date: "Oct 2026", file: "genAi.png", slug: "ibm-genai-essentials", card: [640, 501], full: [698, 546] },
  { name: "Build an AI Agent", issuer: "IBM SkillsBuild", date: "Jul 2026", file: "ibm ai agent.png", slug: "ibm-build-ai-agent", card: [640, 489], full: [816, 624] },
  { name: "Arkansas Summer Research Institute - Certificate of Completion", issuer: "Arkansas NSF EPSCoR", date: "Jun 2023", file: "ASRI 2023 CERT Turkson.pdf.pdf", slug: "asri-2023", card: [640, 495], full: [1600, 1236] },
  // Issuer left off until Emmanuella confirms it (both certificates show the DataCamp name).
  // Images: public/certificates/<slug>.webp and <slug>-card.webp, made from the files in
  // .claude/docs/Supporting-documents.
  { name: "Introduction to Deep Learning in Python", issuer: null, date: "May 2024", file: "Deep Learning certificate.pdf", slug: "deep-learning-python", card: [640, 369], full: [1600, 923] },
  { name: "CI/CD for Machine Learning", issuer: null, date: "Apr 2024", file: "ML certificate.pdf", slug: "cicd-for-ml", card: [640, 369], full: [1600, 923] },
];
