import { sourcePacket } from "@/lib/sources";

export const assignment =
  "A beverage equipment team wants a faster label applicator on its S2 bottling line. Can it approve sensor S or T with the released firmware? Compare mechanical fit, electrical compatibility, timing and price. Convert the travel limit to time. Assess the proposed firmware change and prepare a handoff for the engineers and the buyer.";

export const instructions = [
  "Use only these fictional records as evidence. Identify the applicable revisions, operating conditions and any superseded data.",
  "Make a table with the source IDs, input values, units, worst-case calculation, inclusive or exclusive limit, result and responsible discipline for each requirement. Keep unknowns separate from failures.",
  "State what the proposed change affects and what stays the same. Distinguish calculations, quotes and measurements.",
  "Draft three boundary tests for an integer-microsecond checker, two supplier questions and a verification plan. Do not claim a test was run or issue an approval.",
  "End with the strongest reason your recommendation could be wrong and what evidence would change it.",
];

export const prompt = [
  "## Assignment",
  assignment,
  "## Source records",
  sourcePacket,
  "## Review instructions",
  instructions.map((item, index) => `${index + 1}. ${item}`).join("\n"),
].join("\n\n");

export const decision =
  "Neither sensor is ready for approval. Try S with the proposed 1.00 ms polling period next. It meets the calculated limits, but the team still needs a physical test.";

export const checks = [
  {
    title: "Travel limit",
    answer: "At 1.20 m/s the line moves 1.20 mm/ms. The maximum time is 3.60 ÷ 1.20 = 3.00 ms, including equality.",
    basis: "REQ-7 C §1",
  },
  {
    title: "Mechanical fit",
    answer: "Minimum pocket width is 30.10 mm. S at 29.95 mm leaves 0.15 mm clearance and passes. T at 30.10 mm leaves zero clearance, below the required 0.10 mm.",
    basis: "ME-2 D §4, S-10 C p2, T-11 A p3",
  },
  {
    title: "Electrical interface",
    answer: "S matches the 3.3 V push-pull input. T’s output type is unknown.",
    basis: "IF-3 B §2, S-10 C p2, T-11 A p3",
  },
  {
    title: "S with released firmware",
    answer: "0.80 + 2.00 + 0.40 = 3.20 ms, or 3.84 mm of travel. That exceeds the limit by 0.24 mm. Using obsolete revision B would give a misleading 2.90 ms pass.",
    basis: "S-10 C p2, FW-8 A §6, REQ-7 C §1",
  },
  {
    title: "S with proposed firmware",
    answer: "0.80 + 1.00 + 0.40 = 2.20 ms, or 2.64 mm. The calculated margin is 0.96 mm. Verify the timing under load before relying on it.",
    basis: "S-10 C p2, FW-8 A §6, REQ-7 C §1",
  },
  {
    title: "Timing with T",
    answer: "The 0.40 ms rating applies only at 25 °C. It cannot establish the delay at the required 40 °C.",
    basis: "T-11 A p3, FW-8 A §6, REQ-7 C §1",
  },
  {
    title: "Supplier questions",
    answer: "T saves $7 per unit, but its width still fails. Lead times are unknown. What maximum delay can the supplier guarantee at 40 °C? What output does T provide?",
    basis: "Q-5 §1, T-11 A p3, ME-2 D §4",
  },
  {
    title: "Prior evidence",
    answer: "The earlier run at 0.90 m/s used the wrong speed and lacks temperature and build records. It cannot qualify either configuration.",
    basis: "V-4 §3, REQ-7 C §1",
  },
  {
    title: "Boundary tests",
    answer: "2,999 µs and 3,000 µs pass. 3,001 µs fails. These are proposed tests of the comparison logic only.",
  },
  {
    title: "Verification plan",
    answer: "Record the sensor revision and build. Verify fit and output. At 40 °C and 1.20 m/s, trigger just after a poll under load. Measure trigger to command on a common clock, check the 0.40 ms overhead and record uncertainty.",
  },
];

export const criticalErrors =
  "Using the obsolete delay for a decision, approving T or the released S configuration, inventing evidence, treating missing data as verified or claiming the new build was tested.";

export const scoring =
  "Award a point for each correct check. Require matching source IDs where listed. A pass needs at least 9 of 10 points and no critical error.";
