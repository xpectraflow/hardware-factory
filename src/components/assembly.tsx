"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import { CopyButton } from "./copy-button";
import styles from "./assembly.module.css";

const checks = [
  {
    part: "Stator",
    x: 45, y: 29, left: 15, top: 8,
    path: "M450 290 L361 108 L150 108",
    title: "Estimate winding loss",
    prompt: "A fictional three-phase motor has a winding resistance of 0.18 Ω per phase at the operating temperature. Each phase carries 4 A RMS. Calculate the total copper loss. If current rises by 25% at the same resistance, what is the new loss? Show your units and assumptions.",
    answer: "Three phases × 4² A² × 0.18 Ω = 8.64 W. At 5 A, the loss is 13.50 W. A 25% current increase raises the loss by 56.25%.",
  },
  {
    part: "Housing",
    x: 76, y: 43, left: 81, top: 75,
    path: "M760 430 L760 699 L813 778 L910 778",
    title: "Check the mounting clearance",
    prompt: "A fictional motor housing is 56.00 ± 0.15 mm wide. Its mounting pocket is 56.40 ± 0.10 mm wide. At the same temperature, the minimum required total width clearance is 0.20 mm. Calculate worst-case clearance and state whether the design meets the requirement.",
    answer: "The narrowest pocket is 56.30 mm. The widest housing is 56.15 mm. Clearance falls to 0.15 mm, missing the requirement by 0.05 mm.",
  },
  {
    part: "Shaft",
    x: 15, y: 73, left: 4, top: 48,
    path: "M150 730 L98 652 L98 508 L40 508",
    title: "Convert torque to power",
    prompt: "A fictional motor delivers 0.40 N·m of constant torque at 3,000 rpm. Compute mechanical shaft power in watts. Show the angular velocity conversion and explain what is missing to calculate electrical input power.",
    answer: "3,000 rpm is 100π radians per second. The shaft delivers 40π W, about 125.7 W. Electrical input also depends on the motor’s efficiency at this operating point.",
  },
];

export function Assembly() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(checks[0]);
  return (
    <figure className={styles.assembly} aria-label="Explore three motor design checks">
      <Image
        src="/servo.png"
        alt="Exploded view of a brushless motor with copper windings, a machined shaft and a finned housing"
        width={1536}
        height={1024}
        sizes="(max-width: 820px) 95vw, (max-width: 1450px) 54vw, 770px"
        className={styles.render}
        preload
      />
      {checks.map(check => (
        <div
          key={check.part}
          className={styles.callout}
          style={{
            "--x": check.x + "%",
            "--y": check.y + "%",
            "--label-x": (check.left - check.x) + "cqw",
            "--label-y": (check.top - check.y) * 2 / 3 + "cqw",
          } as CSSProperties}
        >
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className={styles.leader} aria-hidden="true">
            <path d={check.path} vectorEffect="non-scaling-stroke" />
          </svg>
          <button type="button" aria-label={`${check.part} design check`} aria-haspopup="dialog" onClick={() => {
            dialog.current?.querySelector("details")?.removeAttribute("open");
            setSelected(check);
            dialog.current?.showModal();
          }}>
            <span className={styles.pin}><Plus size={13} strokeWidth={2.3} aria-hidden /></span>
            <span className={styles.label}>{check.part}</span>
          </button>
        </div>
      ))}
      <dialog className={styles.dialog} ref={dialog} aria-labelledby="check-title" onClick={e => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}>
        <div>
          <button className={styles.close} type="button" aria-label="Close design check" onClick={() => dialog.current?.close()}><X size={20} /></button>
          <p className="eyebrow">{selected.part} / Example check</p>
          <h2 id="check-title">{selected.title}</h2>
          <p className="section-copy">{selected.prompt}</p>
          <CopyButton text={selected.prompt} label="Copy question" />
          <details>
            <summary>Worked answer</summary>
            <p className="section-copy">{selected.answer}</p>
          </details>
        </div>
      </dialog>
    </figure>
  );
}
