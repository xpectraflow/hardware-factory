"use client";

import { useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { checks, criticalErrors, decision, scoring } from "./exercise";
import styles from "./page.module.css";

type Attempt = { met: string[]; critical?: boolean };

function outcome({ met, critical }: Attempt) {
  if (critical === undefined) return "Pending review";
  if (critical) return "Fail · Critical error";
  return met.length >= 9 ? "Pass" : "Fail · Below 9";
}

export function Scorecard() {
  const [attempts, setAttempts] = useState<Attempt[]>([{ met: [] }, { met: [] }, { met: [] }]);
  const [active, setActive] = useState(0);
  const picker = useRef<HTMLDivElement>(null);
  const current = attempts[active];
  const result = outcome(current);
  const completed = attempts.filter(attempt => attempt.critical !== undefined).length;
  const passed = attempts.filter(attempt => outcome(attempt) === "Pass").length;

  function update(next: Attempt) {
    setAttempts(previous => previous.map((item, i) => i === active ? next : item));
  }

  function nextAttempt() {
    const index = attempts.findIndex(attempt => attempt.critical === undefined);
    setActive(index);
    picker.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
    picker.current?.scrollIntoView({ block: "start" });
  }

  const report = [
    "# S2 sensor review · Self-assessment",
    "Fictional exercise. Scores reflect the reviewer's checks.",
    ...attempts.map((attempt, i) => {
      const missed = checks.filter(check => !attempt.met.includes(check.title)).map(check => check.title);
      return [
        `## Attempt ${i + 1} · ${outcome(attempt)}`,
        `${attempt.met.length}/${checks.length} checks met`,
        missed.length ? "Unchecked — " + missed.join(", ") : "All checks met",
      ].join("\n");
    }),
    `${passed} of ${completed} completed attempts passed.`,
  ].join("\n\n");

  return (
    <div className={styles.review}>
      <div>
        <h2>Reference decision</h2>
        <p>{decision}</p>
        <h2>Mark each correct result</h2>
        <p>{scoring}</p>
        <div className={styles.attempts} ref={picker} role="group" aria-label="Review attempt">
          {attempts.map((attempt, i) => (
            <button type="button" key={i} aria-pressed={active === i} onClick={() => setActive(i)}>
              Attempt {i + 1}
              <small>{attempt.critical === undefined ? `${attempt.met.length} / ${checks.length}` : outcome(attempt).split(" · ")[0]}</small>
            </button>
          ))}
        </div>
        {checks.map(({ title, answer, basis }) => (
          <label className={styles.check} key={title}>
            <input
              type="checkbox"
              checked={current.met.includes(title)}
              onChange={event => update({
                ...current,
                met: event.target.checked
                  ? [...current.met, title]
                  : current.met.filter(item => item !== title),
              })}
            />
            <span>
              <strong>{title}</strong>
              {answer}
              {basis && <small>{basis}</small>}
            </span>
          </label>
        ))}
        <fieldset className={styles.override}>
          <legend>Did the answer make a critical error?</legend>
          <p>{criticalErrors}</p>
          <label><input type="radio" name="critical" checked={current.critical === true}
            onChange={() => update({ ...current, critical: true })} /> Yes, fail this attempt</label>
          <label><input type="radio" name="critical" checked={current.critical === false}
            onChange={() => update({ ...current, critical: false })} /> No critical errors</label>
        </fieldset>
      </div>

      <aside className={styles.score}>
        <p className="eyebrow">Attempt {active + 1} of {attempts.length}</p>
        <output>
          <b>{current.met.length}<small> / {checks.length}</small></b>
          <span data-result={current.critical === undefined ? "pending" : result === "Pass" ? "pass" : "fail"}>
            {result}
          </span>
        </output>
        <button type="button" onClick={() => update({ met: [] })}>
          <RotateCcw size={15} aria-hidden /> Reset this attempt
        </button>
        <div className={styles.repeats}>
          <strong>{completed === 3 ? `${passed} of 3 attempts passed` : "Check repeatability"}</strong>
          <p>{completed < 3
            ? "Try three fresh chats with the same settings. Score each answer separately."
            : passed === 3
              ? "All three answers met the criteria for this exercise."
              : "The assistant did not pass consistently. Compare the missed checks across attempts."}
          </p>
          {completed < 3 && current.critical !== undefined &&
            <button type="button" onClick={nextAttempt}>Next unscored attempt <ArrowRight size={15} aria-hidden /></button>}
          {completed > 0 && <CopyButton text={report} label="Copy results" className={styles.report} />}
        </div>
      </aside>
    </div>
  );
}
