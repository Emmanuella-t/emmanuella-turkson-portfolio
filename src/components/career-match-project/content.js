/**
 * Career Match project page: brand tokens and the approved copy, in one place.
 *
 * Every score, rank and metric shown on the page comes from src/data/careerMatchReplay.json,
 * written by scripts/career-match/export_replay.py from the repo's own matchers at COMMIT.
 * Visible copy uses hyphens, never em dashes.
 */
import replay from "@/data/careerMatchReplay.json";

export { replay };

export const COMMIT = replay.source.commit;
export const REPO = replay.source.repo;
const BLOB = `${REPO}/blob/${COMMIT}`;

/** Brand palette, from the Career Match logo kit (frontend/CareerMatch_Logo_Kit). */
export const CM = {
  evergreen: "#173F35",
  green: "#2EBB68",
  mint: "#8FDFC4",
  tangerine: "#F28C52",
  ivory: "#FAF8F2",
  charcoal: "#202724",
  stone: "#68716C",
};

/** The three matchers: plain name first, technical name second. */
/** Chart and list colour for each matcher; identity is never colour alone (names and shapes too). */
export const MATCHER_COLOR = { lexical: CM.stone, semantic: CM.green, hybrid: CM.evergreen };

export const MATCHERS = [
  { id: "lexical", name: "Keyword match", tech: "lexical · TF-IDF + skill overlap", short: "Keyword" },
  { id: "semantic", name: "Meaning match", tech: "semantic · MiniLM", short: "Meaning" },
  { id: "hybrid", name: "Combined, with cheat protection", tech: "hybrid", short: "Combined" },
];

export const GRADES = {
  3: "Strong match",
  2: "Partly fits",
  1: "Weak fit",
  0: "Not a match",
};

/** Safeguard rules, each linked to the exact lines in the public repo at COMMIT. */
export const RULES = {
  list: {
    plain: "Skills only in a list count for less",
    tech: "0.45 weight",
    href: `${BLOB}/src/career_match/extraction/evidence.py#L43-L54`,
  },
  cramming: {
    plain: "16 or more skills counts as cramming",
    tech: "keyword stuffing · score × 0.72",
    href: `${BLOB}/src/career_match/extraction/evidence.py#L49-L60`,
  },
  crammingShort: {
    plain: "Spots buzzword cramming",
    tech: "16+ skills",
    href: `${BLOB}/src/career_match/extraction/evidence.py#L49-L60`,
  },
  negation: {
    plain: "Catches ‘I’ve never used X’",
    tech: "negation · counts as 0",
    href: `${BLOB}/src/career_match/extraction/evidence.py#L14-L41`,
  },
  blend: {
    plain: "Blend into one score: 60% meaning, 20% keywords, 20% skill evidence",
    tech: "hybrid weights",
    href: `${BLOB}/src/career_match/matching/hybrid_config.py#L14-L16`,
  },
};

export const HERO = {
  eyebrow: "Personal project · March 2026",
  eyebrowTech: "full-stack ML · Python · FastAPI · Next.js",
  title: "Career Match reads a résumé and a job, then shows how well they fit, and why.",
  why:
    "I built Career Match to explore whether résumé matching could recognise how relevant someone’s experience is, instead of just rewarding keyword overlap. I wanted a matcher that explains every score and is hard to fool.",
  facts: [
    {
      text: "I built the matching pipeline, the testing framework, the API and the web app. For meaning match, I used an existing pretrained language model (MiniLM) instead of training one from scratch.",
    },
    { text: "252 automated tests", tech: "pytest · CI" },
    {
      text: "On every practice job, Meaning match’s first pick was a résumé I’d graded a good match.",
      tech: "Precision@1 = 1.000 · practice set",
    },
  ],
};

export const REPLAY_LABEL = "Interactive replay of real model outputs";

export const TRY_IT = {
  title: "Pick a job and watch three matchers rank the same résumés",
  intro:
    "These are the real scores my models gave, saved so you can explore them here. The résumés are practice profiles I generated with AI and graded myself, not real people.",
  found: "Skills the job asks for that I found",
  missing: "Skills the job asks for that are missing",
  weaker: "Skills I trusted less",
  weakerTech: "only in a skills list, or said with “never”",
  meaningNote: "Meaning match compares whole passages of text, so it doesn’t list skills.",
  footnote: "A score shows how relevant a résumé looks for this job. It isn’t the chance that someone gets hired.",
};

export const CHEAT = {
  title: "Try to cheat it",
  intro:
    "Here’s a backend-engineer practice résumé from my test set, scored for a Machine Learning Engineer job. It’s a weak fit. Try the tricks people use to game résumé screeners and see what each matcher does.",
  moves: {
    "skills-list": {
      label: "Paste the job’s skills into a skills list",
      verdict: "Partly caught",
      tone: "partly",
      text: "Keyword match jumps it from 6th to 3rd. The combined matcher trusts skills that only appear in a list less, counting them at under half weight, but it still climbs to 3rd.",
      next: "Only fully count a skill when the experience shows it being used.",
      rule: "list",
    },
    "every-tool": {
      label: "List every popular tool",
      verdict: "Caught",
      tone: "caught",
      text: "Listing 16 or more skills looks like cramming a résumé with buzzwords, so the combined matcher marks it down and it drops to last. Keyword match still puts it 3rd.",
      rule: "cramming",
    },
    sentence: {
      label: "Write the skills into a sentence",
      verdict: "This one gets through",
      tone: "through",
      text: "A line like ‘Also used PyTorch and Docker on several projects’ reads as real experience, so the combined score rises and it climbs to 3rd.",
      next: "Look for what was built or shipped, not just tool names in a sentence.",
    },
    title: {
      label: "Copy the job title into the summary",
      verdict: "This one gets through too",
      tone: "through",
      text: "It fools Meaning match most, from 7th to 2nd, and the combined matcher follows it to 2nd.",
      next: "Give the summary less weight than the experience, so a copied title can’t carry the score.",
    },
  },
  startHint: "Pick a trick to apply it to the résumé.",
  startOver: "Start over",
  finale:
    "One résumé in my test set lists 29 tools and describes no actual work. Keyword match and Meaning match both rank it 2nd out of 8. The combined matcher ranks it last.",
  closing: "The safeguards catch cramming. They don’t catch every trick yet, and that’s my next round of work.",
};

export const PIPELINE = {
  title: "How a match is made",
  steps: [
    { title: "Read the résumé and the job", tech: "parsing · normalisation" },
    {
      title: "Compare them three ways",
      lanes: [
        { plain: "Keyword match", tech: "TF-IDF + skill overlap" },
        { plain: "Meaning match", tech: "MiniLM sentence embeddings" },
        { plain: "Where each skill is mentioned", tech: "skill evidence" },
      ],
    },
    { title: "Check the evidence", rules: ["negation", "list", "crammingShort"] },
    { title: RULES.blend.plain, tech: RULES.blend.tech, rule: "blend" },
    { title: "Rank the résumés and explain each score" },
  ],
};

export const EVAL = {
  title: "How I tested it",
  intro:
    "I used AI to generate two sets of practice résumés and job descriptions, then graded every résumé-job pair myself. That let me test the matchers under controlled conditions without using real people’s data. No one else has checked my grades yet.",
  label: "Practice data I graded, not real hiring decisions",
  labelTech: "AI-generated · synthetic labels · not independently validated",
  headline: {
    plain: "How well its top three picks were ordered compared with my grades, where 1.0 is the best possible order.",
    tech: "NDCG@3 · Meaning match · practice set, 56 pairs",
  },
  chartTitle: "On a test it had never seen before",
  chartTech: "holdout · 9 jobs, 72 pairs, frozen before the combined matcher was built",
  metrics: [
    { id: "p1", plain: "First pick was a good match", tech: "P@1" },
    { id: "p3", plain: "Good matches in the top three", tech: "P@3" },
    { id: "ndcg3", plain: "Order of the top three", tech: "NDCG@3" },
    { id: "pairwise", plain: "Better résumé ranked higher, across every pair", tech: "pairwise accuracy" },
  ],
  finding:
    "The combined matcher put the better résumé first more often than the others. At the very top, though, Meaning match still ordered its picks better, so I kept Meaning match as the default and wrote down why.",
  perJobTitle: "Order of the top three, job by job",
  perJobTech: "NDCG@3 per job · holdout",
};

export const DECISIONS = [
  {
    title: "I tested on a set I never tuned on.",
    body: "I picked the combined matcher’s settings on the practice set only, then ran it once on the unseen set.",
  },
  {
    title: "A score means relevance, not hiring odds.",
    body: "Every score comes with the skills behind it, and I say plainly that it shouldn’t rank real candidates without a person reviewing it.",
  },
  {
    title: "I kept the simpler default.",
    body: "The combined matcher did better on some measures and worse at the very top. Meaning match stays the default, and the trade-off is written down.",
  },
  {
    title: "Nothing is saved without asking.",
    body: "Guests get real results, and nothing is saved. Signed-in users choose what to save. Résumé tailoring only uses experience that’s already there, with safeguards against making things up or cramming in keywords.",
  },
];

export const NEXT = [
  "Finish putting it online.",
  "Move guest usage limits to the server, so they can’t be bypassed.",
  "Make the matcher harder to fool with misleading résumé content.",
];

/** Display casing for the matchers' lower-case skill names. */
const CASING = Object.fromEntries(
  [
    ...replay.jobs.flatMap((j) => j.required),
    ...replay.cheat.base.skills,
    ...replay.cheat.steps.flatMap((s) => s.added.skills || []),
    "Machine Learning", "Deep Learning", "NLP", "REST APIs", "CI/CD", "ETL", "A/B Testing", "Tableau", "Power BI",
  ].map((s) => [s.toLowerCase(), s])
);
export const skillName = (s) => CASING[s.toLowerCase()] || s.charAt(0).toUpperCase() + s.slice(1);

export const ordinal = (n) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
