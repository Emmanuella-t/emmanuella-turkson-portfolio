/**
 * Every number on the Decision Debt Tracker page comes from here, and everything here comes
 * from the app's own logic (src/vendor/decision-debt-tracker, byte-for-byte copies of web/lib
 * at the pinned commit). Nothing is tuned or rounded differently for the page.
 *
 * The sample is the app's own SAMPLE_TEAM, loaded through its real addSampleTeam(). Day 0 is the
 * day the payment provider question was opened; the team is loaded as of day 38, the "today"
 * the app's sample is written for.
 */
import { computeDebt, computeHealthScore } from "@/vendor/decision-debt-tracker/lib/scoring";
import { summarize, needsAttention } from "@/vendor/decision-debt-tracker/lib/analytics";
import { addISODays, diffISODays } from "@/vendor/decision-debt-tracker/lib/dates";
import { SAMPLE_TEAM, addSampleTeam } from "@/vendor/decision-debt-tracker/lib/sample-team";
import { guidanceInput, suggestActions, nextBestStep } from "@/vendor/decision-debt-tracker/lib/guidance";
import { deriveReadiness, READINESS_LABELS } from "@/vendor/decision-debt-tracker/lib/readiness";
import {
  withDebt,
  commitDecision,
  resolutionDraft,
  clearBlockerDraft,
  activeBlockers,
} from "@/vendor/decision-debt-tracker/lib/data/decisions";

export const START = "2026-09-01";
export const LOADED_ON_DAY = 38;
export const MAX_DAY = 60;

export const dayISO = (day) => addISODays(START, day);
/** Noon, so the app's local-date helpers land on the same calendar day everywhere. */
export const dateOf = (iso) => new Date(`${iso}T12:00:00`);
export const dayOf = (iso) => diffISODays(START, iso);

/** The app's sample team, as the app itself builds it. Keys follow SAMPLE_TEAM's order. */
export function buildTeam() {
  const { next, ids } = addSampleTeam([], dayISO(LOADED_ON_DAY));
  const keyOf = new Map(ids.map((id, i) => [id, SAMPLE_TEAM[i].key]));
  return { decisions: next, keyOf, idOf: new Map(ids.map((id, i) => [SAMPLE_TEAM[i].key, id])) };
}

/** What the team looks like on a given day: only decisions created by then. */
export function viewOn(decisions, day) {
  const iso = dayISO(day);
  const date = dateOf(iso);
  const existing = decisions.filter((d) => (diffISODays(d.createdDate, iso) ?? -1) >= 0);
  const summary = summarize(existing, date);
  const computed = new Map(existing.map((d) => [d.id, withDebt(d, date)]));
  return { iso, date, existing, summary, computed, attention: needsAttention(summary.open, 3) };
}

/** The app's own suggestion and readiness for one decision, as its detail page builds them. */
export function guidanceFor(decision, decisions, iso) {
  const input = guidanceInput(decision);
  const result = suggestActions(input, {
    today: iso,
    decisions: decisions
      .filter((item) => item.id !== decision.id)
      .map((item) => ({ id: item.id, title: item.title, resolved: Boolean(item.resolvedDate) })),
  });
  const best = nextBestStep(input, result, iso);
  const readiness = deriveReadiness(decision);
  return {
    step: best.kind === "suggestion" ? best.suggestion.text : best.kind === "action" ? best.text : best.message,
    why: best.kind === "suggestion" ? best.suggestion.why : best.kind === "action" ? best.why : "",
    readiness: readiness ? READINESS_LABELS[readiness.state] : null,
  };
}

/** Step 1: make the upstream decision, through the app's resolve path. */
export function resolveOn(decisions, id, day) {
  const iso = dayISO(day);
  const decision = decisions.find((d) => d.id === id);
  const draft = resolutionDraft(decision, { resolvedDate: iso, outcome: "Launch with the provider Finance approved.", closeBlockers: true });
  return commitDecision(decisions, draft, { today: iso, id });
}

/**
 * Step 2: clear the blockers that pointed at it. The app refuses "criteria met" for a blocker
 * with no criteria written down, so these are cleared as "not applicable", with a reason.
 */
export function clearDependents(decisions, upstreamId, day) {
  const iso = dayISO(day);
  let next = decisions;
  for (const d of decisions) {
    const links = activeBlockers(d).filter((b) => b.dependsOnDecisionId === upstreamId);
    for (const blocker of links) {
      const current = next.find((item) => item.id === d.id);
      const draft = clearBlockerDraft(current, blocker.id, {
        clearedHow: "not_applicable",
        reason: "The payment provider decision has been made.",
        resolvedDate: iso,
      });
      next = commitDecision(next, draft, { today: iso, id: d.id });
    }
  }
  return next;
}

/** One sample item's score on a given day, through computeDebt with its real dates. */
export function itemScore(key, day) {
  const item = SAMPLE_TEAM.find((s) => s.key === key);
  const created = LOADED_ON_DAY - item.openedDaysAgo;
  if (day < created) return null;
  const createdDate = dayISO(created);
  const dueDate = item.targetAfterDays === undefined ? null : addISODays(createdDate, item.targetAfterDays);
  return computeDebt({ createdDate, dueDate, impact: item.impact, stress: item.stress, today: dateOf(dayISO(day)) });
}

export const sampleItem = (key) => SAMPLE_TEAM.find((s) => s.key === key);

/** The score curve for a rating pair, no target date, days 0..max. */
export function curve(rating, max = 90) {
  return Array.from({ length: max + 1 }, (_, day) =>
    computeDebt({ createdDate: START, dueDate: null, impact: rating, stress: rating, today: dateOf(dayISO(day)) }).debt
  );
}

export { computeHealthScore, SAMPLE_TEAM };
