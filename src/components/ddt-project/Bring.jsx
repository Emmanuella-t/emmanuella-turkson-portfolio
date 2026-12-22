import { useId, useState } from "react";

import { QUICK_START_CHOICES, vagueTitleHint } from "@/vendor/decision-debt-tracker/lib/blockers";
import { quickStartErrors, draftFromQuickStart } from "@/vendor/decision-debt-tracker/lib/quickstart";
import { commitDecision, withDebt } from "@/vendor/decision-debt-tracker/lib/data/decisions";
import { addISODays, localTodayISO } from "@/vendor/decision-debt-tracker/lib/dates";
import { heatColor, heatText } from "./heat";
import { dateOf, guidanceFor } from "./model";
import { BRING } from "./content";

function Rating({ name, label, hint, value, onChange }) {
  const id = useId();
  return (
    <fieldset>
      <legend className="text-[16px] font-semibold">{label}</legend>
      <p id={`${id}-hint`} className="ddt-muted text-[15px]">
        {hint}
      </p>
      <div className="ddt-rate mt-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n}>
            <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} className="ddt-sr" aria-describedby={`${id}-hint`} />
            {n}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Bring your own decision. The app's own Quick Start checks, then its real save path
 * (commitDecision) on an in-memory list, then its score, readiness and first suggestion.
 * Nothing is stored or sent: the result lives in this component's state only.
 */
export default function Bring() {
  const [title, setTitle] = useState("");
  const [choice, setChoice] = useState("");
  const [days, setDays] = useState(14);
  const [impact, setImpact] = useState(3);
  const [stress, setStress] = useState(3);
  const [due, setDue] = useState("");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const run = (rated) => {
    const quick = quickStartErrors(title, choice);
    setErrors(quick);
    if (quick.title || quick.choice) {
      setResult(null);
      document.getElementById(quick.title ? "bring-title" : "bring-choice-0")?.focus();
      return;
    }
    const today = localTodayISO();
    const draft = {
      ...draftFromQuickStart(title, choice, today),
      createdDate: addISODays(today, -Math.max(0, Math.min(365, Number(days) || 0))),
      dueDate: due,
      impact: rated ? impact : null,
      stress: rated ? stress : null,
    };
    try {
      const saved = commitDecision([], draft, { today })[0];
      const computed = withDebt(saved, dateOf(today));
      setResult({ computed, guide: guidanceFor(saved, [saved], today), hint: vagueTitleHint(title) });
    } catch (e) {
      // The app's own validation message, for example a decide-by date before the start.
      setErrors({ form: e.message });
      setResult(null);
    }
  };

  const c = result?.computed;

  return (
    <section aria-labelledby="bring-title-h" className="border-t border-[var(--line)]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-16 gap-y-10 px-5 py-[clamp(64px,8vw,112px)] sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div>
          <h2 id="bring-title-h" className="ddt-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
            <span data-mask className="block overflow-hidden pb-[0.08em]">
              <span data-mask-inner className="block">
                {BRING.title}
              </span>
            </span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6]">{BRING.intro}</p>

          <form
            noValidate
            className="mt-8 space-y-7"
            onSubmit={(e) => {
              e.preventDefault();
              run(true);
            }}
          >
            <div>
              <label htmlFor="bring-title" className="text-[16px] font-semibold">
                What are you trying to decide?
              </label>
              <input
                id="bring-title"
                className="ddt-field mt-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Should we launch our product in November or January?"
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "bring-title-error" : undefined}
                autoComplete="off"
              />
              {errors.title && (
                <p id="bring-title-error" className="ddt-error mt-2">
                  {errors.title}
                </p>
              )}
            </div>

            <fieldset aria-describedby={errors.choice ? "bring-choice-error" : undefined}>
              <legend className="text-[16px] font-semibold">What&rsquo;s holding you up?</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {QUICK_START_CHOICES.map((q, i) => (
                  <label key={q.value} className="ddt-choice text-[16px]">
                    <input
                      id={`bring-choice-${i}`}
                      type="radio"
                      name="bring-choice"
                      value={q.value}
                      checked={choice === q.value}
                      onChange={() => setChoice(q.value)}
                      className="h-5 w-5 flex-none accent-[var(--ink)]"
                    />
                    {q.label}
                  </label>
                ))}
              </div>
              {errors.choice && (
                <p id="bring-choice-error" className="ddt-error mt-2">
                  {errors.choice}
                </p>
              )}
            </fieldset>

            <div>
              <label htmlFor="bring-days" className="text-[16px] font-semibold">
                How long has it been waiting?
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  id="bring-days"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={365}
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="ddt-field ddt-num w-28"
                />
                <span className="text-[16px]">days</span>
              </div>
            </div>

            <Rating name="bring-impact" label="How much does it affect the work?" hint="1 is slight, 5 is major." value={impact} onChange={setImpact} />
            <Rating name="bring-stress" label="How heavy does it feel while it stays open?" hint="1 is light, 5 is heavy." value={stress} onChange={setStress} />

            <div>
              <label htmlFor="bring-due" className="text-[16px] font-semibold">
                Is there a date you need to decide by? <span className="ddt-muted font-normal">(optional)</span>
              </label>
              <input id="bring-due" type="date" value={due} onChange={(e) => setDue(e.target.value)} className="ddt-field mt-2 sm:w-64" />
            </div>

            {errors.form && <p className="ddt-error">{errors.form}</p>}

            <div className="flex flex-wrap gap-3">
              <button type="submit" className="ddt-btn ddt-btn-solid">
                Score it
              </button>
              <button type="button" onClick={() => run(false)} className="ddt-btn ddt-btn-line">
                Skip the ratings
              </button>
            </div>
          </form>
        </div>

        <div aria-live="polite" className="lg:sticky lg:top-[calc(var(--site-header-height,72px)+32px)] lg:self-start">
          {c ? (
            <div className="ddt-card p-5 sm:p-7">
              <p className="text-[17px] font-semibold leading-snug">{c.title}</p>
              {c.scored ? (
                <>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="ddt-num text-[64px] leading-none" style={{ color: heatText(c.debt) }}>
                      {c.debt}
                    </span>
                    <span className="ddt-muted text-[17px]">out of 100</span>
                  </p>
                  <div className="ddt-bar mt-3">
                    <span style={{ transform: `scaleX(${Math.max(0.02, c.debt / 100)})`, background: heatColor(c.debt) }} />
                  </div>
                </>
              ) : (
                <p className="mt-4 rounded-[12px] bg-[var(--canvas)] px-4 py-3 text-[16px] text-[var(--muted)]">
                  No debt score until impact and stress are both set.
                </p>
              )}
              <ul className="mt-5 space-y-2 text-[16px] leading-[1.55]">
                <li>
                  Open {c.daysOpen} {c.daysOpen === 1 ? "day" : "days"}
                </li>
                {c.overdueDays > 0 && (
                  <li className="font-semibold text-[var(--ember-text)]">
                    {c.overdueDays} {c.overdueDays === 1 ? "day" : "days"} past your date
                  </li>
                )}
                {result.guide.readiness && <li>Readiness: {result.guide.readiness}</li>}
              </ul>
              <div className="mt-5 border-t border-[var(--line)] pt-5">
                <p className="text-[16px] leading-[1.55]">
                  <span className="font-semibold">A first step: </span>
                  {result.guide.step}
                </p>
                {result.guide.why && (
                  <p className="ddt-muted mt-2 text-[15px] leading-[1.55]">
                    <span className="font-semibold">Why: </span>
                    {result.guide.why}
                  </p>
                )}
                {result.hint && <p className="mt-4 rounded-[12px] bg-[var(--canvas)] px-4 py-3 text-[15px] leading-[1.55]">{result.hint}</p>}
              </div>
              <p className="ddt-tech mt-5">quickStartErrors() · commitDecision() · computeDebt() · suggestActions()</p>
            </div>
          ) : (
            <div className="rounded-[20px] border border-dashed border-[rgb(27_34_56/0.25)] p-7">
              <p className="ddt-muted text-[16px] leading-[1.6]">Your score, readiness and a first step appear here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
