/**
 * Engineering project pages (brief, section 4 template).
 *
 * Every statement here comes from the project's public GitHub repo, read at:
 *   career-match            fd95304 (2026-09-01)
 *   decision-debt-tracker   e8bde8a (2026-10-19)
 * Anything the repos don't say is a "[TODO: ...]" and is listed in the
 * "Missing from Emmanuella" report. Re-check these pages when the repos change.
 */

export const PROJECT_PAGES = {
  "career-match": {
    eyebrow: "Full-stack ML product · Personal project",
    problem: [
      "Résumé screeners that count shared keywords reward the words a résumé repeats, not the experience behind them, and they rarely say why one résumé ranks above another.",
      "Career Match ranks how well a résumé fits a job and explains the result: matched, missing and weak skills, with safeguards against keyword stuffing and negated claims.",
    ],
    role: {
      text: "I designed the product and built it end to end: the Python ML package, the FastAPI service and the Next.js app.",
      todo: "[TODO: team, if any, and project timeline]",
    },
    stack: [
      { group: "Product", items: ["Next.js", "TypeScript", "Clerk (sign-in)"] },
      { group: "Service", items: ["Python", "FastAPI", "SQLAlchemy", "Postgres (Neon)"] },
      { group: "ML", items: ["scikit-learn (TF-IDF)", "sentence-transformers (MiniLM)", "pytest"] },
    ],
    architecture: {
      caption: "Request path for a match, from the product UI to the selected matcher.",
      layers: [
        { name: "Next.js product UI", detail: "Paste or upload a résumé and a job description; see score, matched, missing and weak skills" },
        { name: "FastAPI service", detail: "POST /api/v1/match for everyone; sign-in-protected endpoints for saved résumés, history and jobs" },
        { name: "Matchers", detail: "Semantic (MiniLM, default) · Hybrid (semantic + TF-IDF + evidence-aware skills) · Lexical baseline (TF-IDF + skill overlap)" },
        { name: "Neon Postgres", detail: "Saved résumés, match history and saved jobs for signed-in users. Guest analyses are never stored." },
      ],
    },
    decisions: [
      {
        title: "A development set and a frozen holdout",
        body: "Matchers are developed and analysed on one benchmark (56 pairs) and compared on a separate frozen holdout (72 pairs). The hybrid matcher's weights were chosen on the development set only.",
      },
      {
        title: "Scores are relevance signals, not hiring odds",
        body: "Each match is a 0-100 relevance score with the skills behind it. The repo states plainly that no matcher is ready to rank real candidates without human review.",
      },
      {
        title: "Semantic stays the default over hybrid",
        body: "On the holdout, hybrid ranked pairs better (0.824 vs 0.804 pairwise) but trailed semantic on NDCG@3 (0.848 vs 0.892). The trade-off is documented rather than hidden, and semantic remains the default.",
      },
      {
        title: "Nothing is saved without asking",
        body: "Guests get real analyses with no persistence. Signed-in users save analyses explicitly, and résumé tailoring never overwrites the original résumé or invents experience.",
      },
    ],
    testing: [
      "252 pytest tests, run in CI. Job-listing API calls are mocked, so tests never call real services.",
      "Three benchmarks with separate jobs: a 16-pair sanity check, a 56-pair development set and a 72-pair frozen holdout.",
      "Labels are synthetic and not independently validated, so results are reported as development results only.",
    ],
    results: {
      headline: { value: "0.900", label: "NDCG@3, Semantic Matcher v0.1", note: "with 1.000 Precision@1 across 56 candidate-role pairs (development set, synthetic labels)" },
      table: {
        caption: "Frozen holdout (72 pairs, synthetic labels)",
        columns: ["Matcher", "Precision@1", "NDCG@3", "Pairwise"],
        rows: [
          ["Lexical baseline", "1.000", "0.739", "0.573"],
          ["Semantic", "1.000", "0.892", "0.804"],
          ["Hybrid", "1.000", "0.848", "0.824"],
        ],
      },
    },
    next: [
      "Finish the live deployment (hosted Next.js front end, hosted FastAPI + MiniLM back end). It's in progress.",
      "Move guest limits from the browser to the server, so they can't be bypassed.",
    ],
  },

  "decision-debt-tracker": {
    eyebrow: "Web app + Python CLI · Personal project",
    problem: [
      "Open decisions quietly hold work up, and the longer they stay open the more they cost. Most task tools track the work, not the decisions blocking it.",
      "Decision Debt Tracker gives each open decision a debt score that grows over time, shows what it's blocked on, and suggests the next step.",
    ],
    role: {
      text: "I designed and built both interfaces: the Next.js web app and the Python command-line tool.",
      todo: "[TODO: project timeline]",
    },
    stack: [
      { group: "Web app", items: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Vitest"] },
      { group: "CLI", items: ["Python", "SQLite", "unittest"] },
    ],
    architecture: {
      caption: "Two separate interfaces. They share the idea of a debt score, not a database.",
      layers: [
        { name: "Web app (Next.js)", detail: "Dashboard sorted by debt, blockers, next actions, evidence and a weekly health score" },
        { name: "Scoring, validation and guidance", detail: "Typed modules in web/lib: debt score, blocker rules, input validation, recommendations" },
        { name: "Browser localStorage", detail: "Where the web app keeps its data. No server, no account." },
      ],
      second: {
        title: "Command-line tool",
        layers: [
          { name: "ddt add · list · resolve", detail: "Python CLI" },
          { name: "SQLite", detail: "The CLI's own local database, plus Markdown report export" },
        ],
      },
      note: "The web app stores data in the browser's localStorage. SQLite is used only by the command-line tool.",
    },
    decisions: [
      {
        title: "Debt that grows with time",
        body: "A decision's score rises with days open (fastest in the first weeks, then levelling off), is weighted by its impact and stress ratings, and gets an extra push once it's overdue. Scores run 0-100.",
      },
      {
        title: "Local-first, no account",
        body: "The web app keeps everything in the browser, so it works without sign-up or a server. The trade-off: data stays on one device.",
      },
      {
        title: "Recover from bad data instead of crashing",
        body: "Saved records are validated on load. Older formats are upgraded, and anything unreadable is set aside in a quarantine store instead of breaking the dashboard.",
      },
      {
        title: "No duplicate submissions",
        body: "Each form submission carries an ID, and a repeated ID is ignored, so a double click can't create the same decision twice.",
      },
    ],
    tradeoff:
      "The web app and the CLI currently use different score formulas. The Settings page explains the difference, and the repo plans to make the CLI formula the single source of truth before migrating saved records.",
    testing: [
      "86 Vitest tests for the web app's logic in web/lib.",
      "13 Python unittest tests for the CLI's database, scoring and validation.",
    ],
    results: {
      headline: { value: "99", label: "automated tests", note: "86 Vitest + 13 Python unittest" },
      live: true,
    },
    next: [
      "Make one score formula authoritative across the web app and the CLI.",
      "From the repo's roadmap: a Supabase back end, historical debt trend charts and a mobile-friendly PWA.",
    ],
  },
};
