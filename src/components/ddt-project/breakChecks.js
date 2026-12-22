/**
 * "Try to break it": each case runs the app's real check on a real draft and returns the message
 * the app shows. Validation messages come from validateDecision; the double-save message and the
 * set-aside notice are the app's own UI text (components/providers/AppState.tsx), shown for the
 * result its real functions return.
 */
import { validateDecision, cleanDraft } from "@/vendor/decision-debt-tracker/lib/validation";
import {
  acceptSubmission,
  commitDecision,
  decisionToDraft,
  emptyDraft,
  loadDecisionStore,
  newBlockerDraft,
  saveDecisions,
} from "@/vendor/decision-debt-tracker/lib/data/decisions";
import { DECISIONS_STORAGE_KEY } from "@/vendor/decision-debt-tracker/lib/constants";
import { addISODays, localTodayISO } from "@/vendor/decision-debt-tracker/lib/dates";

const TITLE = "Which payment provider do we launch with?";

function base(today, over = {}) {
  return { ...emptyDraft(addISODays(today, -10)), title: TITLE, impact: 3, stress: 3, ...over };
}
const check = (draft, today, decisions = [], ignoreId) => validateDecision(cleanDraft(draft), { today, decisions, ignoreId });

function memory() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

export const CASES = [
  { id: "blank", try: "Leave it blank", run: (t) => check(base(t, { title: "" }), t).errors.title },
  { id: "symbols", try: "Use only symbols", sample: "???", run: (t) => check(base(t, { title: "???" }), t).errors.title },
  {
    id: "long",
    try: "Write 121 characters",
    run: (t) => check(base(t, { title: `${TITLE} `.repeat(4).slice(0, 121) }), t).errors.title,
  },
  {
    id: "duplicate",
    try: "Ask the same question twice",
    note: "Warns, then still saves",
    run: (t) => {
      const saved = commitDecision([], base(t), { today: t });
      const r = check(base(t), t, saved);
      // The app lists every warning for a draft; this is the one about the repeated question.
      const saves = Object.keys(r.errors).length === 0;
      return `${r.warnings.find((w) => /already asks/.test(w))}${saves ? "" : " (refused)"}`;
    },
  },
  {
    id: "twice",
    try: "Click save twice",
    note: "The second click is refused",
    run: () => {
      const seen = new Set();
      acceptSubmission(seen, "submission-1");
      return acceptSubmission(seen, "submission-1") ? "Saved twice" : "This change was already saved.";
    },
  },
  {
    id: "leap",
    try: "Use a date that doesn't exist",
    sample: "29 Feb 2027",
    run: (t) => check(base(t, { createdDate: "2027-02-29" }), t).errors.createdDate,
  },
  { id: "future", try: "Start it in the future", run: (t) => check(base(t, { createdDate: addISODays(t, 1) }), t).errors.createdDate },
  {
    id: "before",
    try: "Set the target before the start",
    run: (t) => check(base(t, { dueDate: addISODays(t, -20) }), t).errors.dueDate,
  },
  { id: "rating", try: "Rate it 7 out of 5", run: (t) => check(base(t, { impact: 7 }), t).errors.impact },
  {
    id: "itself",
    try: "Make a decision wait on itself",
    run: (t) => {
      const [saved] = commitDecision([], base(t), { today: t });
      const draft = decisionToDraft(saved);
      draft.blockers = [{ ...newBlockerDraft("dependency", t), description: "This decision", dependsOnDecisionId: saved.id }];
      const errors = check(draft, t, [saved], saved.id).errors;
      return errors[Object.keys(errors).find((k) => k.endsWith("dependsOnDecisionId"))];
    },
  },
  {
    id: "ready",
    try: "Mark it ready while it's blocked",
    run: (t) => {
      const blocker = { ...newBlockerDraft("missing_information", t), description: "The finance team's numbers" };
      return check(base(t, { stage: "ready_to_decide", blockers: [blocker] }), t).errors.stage;
    },
  },
  {
    id: "corrupt",
    try: "Corrupt the saved data",
    note: "Readable decisions load; the broken one is set aside, not deleted",
    run: (t) => {
      const store = memory();
      saveDecisions(commitDecision([], base(t), { today: t }), store);
      const raw = JSON.parse(store.getItem(DECISIONS_STORAGE_KEY));
      raw.decisions.push({ id: "broken", title: 42 });
      store.setItem(DECISIONS_STORAGE_KEY, JSON.stringify(raw));
      const result = loadDecisionStore(store);
      const n = result.quarantined;
      return `${n} saved ${n === 1 ? "entry" : "entries"} could not be fully read and ${n === 1 ? "was" : "were"} kept aside unchanged.`;
    },
    loaded: (t) => {
      const store = memory();
      saveDecisions(commitDecision([], base(t), { today: t }), store);
      const raw = JSON.parse(store.getItem(DECISIONS_STORAGE_KEY));
      raw.decisions.push({ id: "broken", title: 42 });
      store.setItem(DECISIONS_STORAGE_KEY, JSON.stringify(raw));
      return loadDecisionStore(store).decisions.length;
    },
  },
];

export const today = () => localTodayISO();
