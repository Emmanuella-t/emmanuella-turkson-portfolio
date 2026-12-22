/**
 * Decision Debt Tracker page copy (.claude/plans/decision-debt-tracker-copy.md, approved 21 Dec 2026).
 * Every number that depends on the sample is computed live from the app's code (model.js), never
 * written here. Test counts and links are pinned to the commit the vendored logic was copied from.
 */
import manifest from "@/vendor/decision-debt-tracker/manifest.json";

export const COMMIT = manifest.commit;
export const SHORT = COMMIT.slice(0, 7);
export const REPO = "https://github.com/Emmanuella-t/decision-debt-tracker";
export const APP = "https://decision-debt-tracker.vercel.app";
export const blob = (file, line) => `${REPO}/blob/${COMMIT}/${file}${line ? `#L${line}` : ""}`;

export const SAMPLE_LABEL = "Sample scenario. Scores come from the app's real scoring code.";

export const HERO = {
  eyebrow: "Personal project · October 2026",
  tech: "TypeScript · Next.js · Python · SQLite",
  title: "Decision Debt Tracker shows which unmade decisions deserve your attention first.",
  what: "Decision debt is what builds up when a decision keeps getting put off. The longer it waits, the more it weighs, and other work can end up waiting on it too.",
  why: "Most productivity tools track tasks. I wanted to explore what they miss: how decisions that keep getting put off pile up and add to the mental load. And I wanted to help people see which ones deserve their attention first.",
  facts: [
    // Counted at the pinned commit: `npx vitest run lib` (92) and `python -m unittest` (16).
    { text: "92 automated tests on the web app's logic", tech: "Vitest" },
    { text: "16 tests on the command-line tool", tech: "Python unittest" },
    { text: "Your decisions stay in your browser", tech: "localStorage" },
  ],
};

export const STORY = {
  title: "Every team has a decision nobody wants to make.",
  close: "On a task list, each of these is still one line.",
  tech: "the score uses only time open, time past target, impact and stress",
};

export const CURVE = {
  title: "How the score grows",
  body: [
    "Every open decision gets a score from 0 to 100. It's built from four things you can see: how long it has been open, how far past its target date it is, how much it matters to the work, and how heavy it feels. You rate those last two from 1 to 5.",
    "The score climbs fastest in the first weeks, then levels off.",
  ],
  unrated: "If you don't rate a decision, the app doesn't guess. It shows “No debt score until impact and stress are both set.”",
  formula:
    "(0.78 × (1 − e^(−days open / 21)) + 0.22 × (1 − e^(−days past target / 14))) × (0.75 + 0.1 × impact) × (0.75 + 0.1 × stress)",
  link: blob("web/lib/scoring.ts", 35),
};

export const GROW = {
  title: "Watch the debt grow",
  intro: "Move through 60 days with a sample team of six decisions. Arrows show which decision is waiting on which.",
  key: "Clearing a blocker doesn't lower a score. Only making the decision does.",
};

export const BRING = {
  title: "Bring your own decision",
  intro: "Type in something you're stuck on, and the app's real code will score it and suggest a first step. It all runs in your browser. Nothing is saved or sent.",
};

const T = "web/lib/behavior.test.ts";
const V = "web/lib/validation.ts";
/** Each case runs the app's real check (Break.jsx). Messages are the app's own; links are pinned. */
export const BREAK = {
  title: "Try to break it",
  intro: "Each box runs the app's real checks. The messages are the ones the app actually shows.",
  links: {
    blank: { code: blob(V, 137), test: blob(T, 64) },
    symbols: { code: blob(V, 138), test: blob(T, 64) },
    long: { code: blob(V, 139), test: blob(T, 64) },
    duplicate: { code: blob(V, 236) },
    twice: { code: blob("web/lib/data/decisions.ts", 1071), test: blob(T, 275) },
    leap: { code: blob(V, 95), test: blob(T, 43) },
    future: { code: blob(V, 152), test: blob(T, 84) },
    before: { code: blob(V, 159), test: blob(T, 76) },
    rating: { code: blob(V, 87), test: blob(T, 105) },
    itself: { code: blob(V, 308), test: blob("web/lib/milestone-b.test.ts", 159) },
    ready: { code: blob(V, 198), test: blob(T, 119) },
    corrupt: { code: blob("web/lib/data/decisions.ts", 374), test: blob(T, 344) },
  },
};

export const CLI = {
  title: "The command-line tool",
  body: "The project also has a Python command-line tool. It keeps decisions in a local SQLite database, lists them by score, and writes a weekly report in Markdown.",
  // Recorded at 434ada2; the Python tool has not changed since. Do not tie this to the vendored commit.
  label: "Replay of a real session, recorded at commit 434ada2.",
  note: "The command-line tool uses its own, older scoring formula, so its numbers differ from the web app's.",
};

/** Recorded with `python -m ddt` at the pinned commit (scratchpad ddt-session/session.txt), unedited. */
export const SESSION = [
  ["$", 'python -m ddt add --title "Choose the launch date" --category Product --impact 5 --stress 4 --created 2026-11-02 --due 2026-12-01'],
  ["", "Added decision #1: Choose the launch date"],
  ["$", 'python -m ddt add --title "Pick a payments vendor" --category Engineering --impact 4 --stress 3 --created 2026-11-23'],
  ["", "Added decision #2: Pick a payments vendor"],
  ["$", 'python -m ddt add --title "Approve the Q1 hiring plan" --category Operations --impact 3 --stress 2 --created 2026-12-14'],
  ["", "Added decision #3: Approve the Q1 hiring plan"],
  ["$", "python -m ddt list"],
  ["", "Active decisions (sorted by debt):"],
  ["", "  #1 [Product] debt=100 days_open= 49 overdue= 20 due=2026-12-01  Choose the launch date"],
  ["", "  #2 [Engineering] debt= 52 days_open= 28 overdue=  0 due=-  Pick a payments vendor"],
  ["", "  #3 [Operations] debt= 14 days_open=  7 overdue=  0 due=-  Approve the Q1 hiring plan"],
  ["$", "python -m ddt summary"],
  ["", "Active decisions: 3"],
  ["", "Total debt: 166"],
  ["", "Average debt: 55.3"],
  ["", "Decision health score: 44/100"],
  ["$", 'python -m ddt add --title "Choose a CRM" --category Sales --impact 7 --stress 2'],
  ["err", "Error: impact must be between 1 and 5."],
  ["$", 'python -m ddt add --title "Plan the team offsite" --category Operations --impact 3 --stress 2 --created 2026-13-40'],
  ["err", "Date error: Invalid date '2026-13-40'. Expected format YYYY-MM-DD."],
  ["$", "python -m ddt resolve --id 3"],
  ["", "Resolved decision #3"],
  ["$", "python -m ddt list --all"],
  ["", "Active decisions (sorted by debt):"],
  ["", "  #1 [Product] debt=100 days_open= 49 overdue= 20 due=2026-12-01  Choose the launch date"],
  ["", "  #2 [Engineering] debt= 52 days_open= 28 overdue=  0 due=-  Pick a payments vendor"],
  ["", "Resolved decisions:"],
  ["", "  #3 [Operations] resolved=2026-12-21  Approve the Q1 hiring plan"],
  ["$", "python -m ddt report --week 2026-51"],
  ["", "Wrote report: reports\\2026-W51.md"],
];

export const HOW = {
  title: "How it works",
  web: [
    { text: "You add a decision" },
    { text: "Saved in your browser", tech: "localStorage · versioned, with migrations" },
    { text: "Scored", tech: "computeDebt()" },
    { text: "Checked for what's in the way", tech: "deriveReadiness()" },
    { text: "Given a next step", tech: "suggestActions()" },
    { text: "Shown on your board" },
  ],
  cli: [
    { text: "You add a decision" },
    { text: "Saved in a local database", tech: "SQLite" },
    { text: "Listed by score" },
    { text: "Written up as a weekly report", tech: "Markdown" },
  ],
  storage:
    "The web app keeps everything in your browser's local storage. No account, and your decisions are never sent to a server. SQLite is used only by the command-line tool.",
  built:
    "I built all of it myself as a personal project: the Python command-line tool, the scoring logic, the SQLite storage and the Next.js and TypeScript web app.",
};

export const DECISIONS = [
  {
    title: "Scores you can explain",
    body: "Every score comes from four inputs you can see, through one fixed formula.",
    cost: "It's a simple model, and I haven't tested it with real users yet.",
  },
  {
    title: "Local first",
    body: "Your decisions stay in your browser. No account, and your decisions are never sent to a server.",
    cost: "They live on one device, and teammates can't share a board.",
  },
  {
    title: "Guidance you can act on",
    body: "Suggestions are built from fixed rules and your own answers. Each one says why it was suggested and which answers it used, and nothing is cleared for you.",
    cost: "When your answer is long free text, the app asks a short question instead of guessing.",
  },
  {
    title: "The score is separate from what's blocking it",
    body: "Blockers, evidence and readiness never change the score; only time, the target date and the ratings do.",
    cost: "A blocked decision isn't scored higher for being blocked.",
  },
];

export const NEXT = [
  "Make the Python and TypeScript scoring formulas match, so the command-line tool and the web app give the same score.",
  "Test the scoring model with real users, to see whether the decisions it ranks highest are the ones people feel need attention first.",
  "Show patterns over time. Today the app saves the total debt once a day and charts it. Next, I want people to see patterns in their own decisions, like how long their decisions usually stay open before they're made.",
];

export const BAND = {
  title: "Try the real app",
  body: "Load the sample team, or add a decision of your own. Everything stays in your browser.",
};
