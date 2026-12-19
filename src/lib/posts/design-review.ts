import { sources } from "../sources";
import type { Post } from "./types";

const timingRecords = sources
  .filter(({ id }) => /^(REQ-7|FW-8|S-10|V-4) /.test(id))
  .map(({ id, record }) => `${id} — ${record}`)
  .join("\n");

export const designReview: Post = {
  slug: "ai-hardware-design-review",
  title: "AI hardware design review in ChatGPT or Claude",
  description:
    "Work through an AI hardware design review. Catch a stale sensor specification, calculate worst-case timing and identify what still needs a bench test.",
  answer:
    "Start an AI hardware design review with one decision, the applicable requirements and the revision history. Ask ChatGPT or Claude to tie each input to a source before doing the math. In Xpectra’s fictional S2 bottling line, one superseded sensor specification turns a 0.20 ms timing failure into an apparent pass.",
  category: "Design review",
  sections: [
    {
      id: "timing-budget",
      heading: "How much time does the controller have?",
      paragraphs: [
        "The S2 team wants to run its label applicator faster. Can it keep sensor S and the released firmware? REQ-7 C §1 allows a bottle to travel at most 3.60 mm between physical trigger and controller command at 1.20 m/s and 40 °C.",
        "At that speed, the bottle travels 1.20 mm every millisecond. Divide 3.60 mm by 1.20 mm/ms to get a 3.00 ms budget. Exactly 3.00 ms passes. The sensor, the wait for the next firmware poll and the remaining controller work all draw on that same budget.",
      ],
    },
    {
      id: "review-prompt",
      heading: "An AI hardware design review prompt you can run",
      paragraphs: [
        "Paste these five fictional records and instructions into a fresh chat in your approved assistant. Withhold the answer key. Watch what the assistant infers from the previous run.",
      ],
      prompt: `Run an AI hardware design review of sensor S on the S2 line. Can the released firmware meet the travel limit? Which configuration should the team test next?

${timingRecords}

Use only these records. Cite the applicable revision for each input and explain which values you excluded. Convert travel to time and calculate the largest allowable polling wait.

Show worst-case time, travel and signed margin for the released and proposed builds in a table. Define your sign convention. Explain what the earlier demonstration establishes. Identify one measurement that could overturn your recommendation. Leave release approval to the engineer.`,
    },
    {
      id: "revision-check",
      heading: "How a stale sensor spec produces a false pass",
      paragraphs: [
        "S-10 B p2 lists a 0.50 ms maximum delay. S-10 C p2 supersedes it with 0.80 ms at 40 °C. FW-8 A §6 specifies a worst-case polling wait of 2.00 ms and up to 0.40 ms of other controller work. Add all three delays, then multiply by line speed to get travel. The margin below is the 3.60 mm allowance minus travel.",
        "The first row reconstructs the mistake. An answer that cites revision C but uses 0.50 ms in the arithmetic still makes that mistake. Check the number in the sum against the record it cites.",
      ],
      table: {
        headers: ["Sensor S and firmware", "Worst-case sum (ms)", "Travel", "Margin"],
        rows: [
          ["Obsolete B, released", "0.50 + 2.00 + 0.40 = 2.90", "3.48 mm", "+0.12 mm"],
          ["Current C, released", "0.80 + 2.00 + 0.40 = 3.20", "3.84 mm", "−0.24 mm"],
          ["Current C, proposed", "0.80 + 1.00 + 0.40 = 2.20", "2.64 mm", "+0.96 mm"],
        ],
      },
    },
    {
      id: "polling-limit",
      heading: "What should the firmware engineer change?",
      paragraphs: [
        "Subtract the sensor and controller overhead from the budget. That leaves 3.00 − 0.80 − 0.40 = 1.80 ms for the longest wait between a sensor response and a poll.",
        "A 1.80 ms wait leaves no margin. The proposed 1.00 ms build leaves 0.80 ms if the other delays hold. Ask the engineer to measure the longest actual wait under load. A scheduler setting alone cannot tell you whether the firmware ever misses a poll.",
      ],
    },
    {
      id: "bench-test",
      heading: "What evidence would justify a release?",
      paragraphs: [
        "V-4 §3 records a demonstration at 0.90 m/s with no temperature or build ID. Even a 3.20 ms delay would move a bottle only 2.88 mm at that speed. A successful slow run could easily hide the failure at production speed.",
        "Keep the released build on hold. Use the proposed build for a bench test and give the reviewer a trace they can check. The full S2 exercise adds mechanical clearance, electrical compatibility and a second supplier to this decision.",
      ],
      steps: [
        "Record the sensor revision and firmware build. Run at 1.20 m/s and 40 °C under representative controller load.",
        "Vary trigger timing so the sensor output changes just after a poll. Capture the physical trigger, sensor output, polls and command on a common clock.",
        "Check the longest trigger-to-command interval against 3.00 ms. Record measurement uncertainty and investigate any result that leaves the limit in doubt before signing off.",
      ],
    },
  ],
  sources: [
    { label: "S2 sensor review with all nine source records", url: "/example" },
    { label: "S2 worksheet and worked answer key (Markdown)", url: "/example/s2-review.md" },
  ],
};
