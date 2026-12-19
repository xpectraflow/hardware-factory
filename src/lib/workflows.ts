import { sourcePacket } from "./sources";

type Row = [string, string, string];

type Workflow = {
  discipline: string;
  task: string;
  title: string;
  columns: Row;
  rows: Row[];
  finding: string;
  instruction: string;
};

export const workflows: Workflow[] = [
  {
    discipline: "Mechanical & electrical",
    task: "Compare design options",
    title: "Which sensor fits the mount?",
    columns: ["Dimension", "Worst case", "Source"],
    rows: [
      ["Pocket width", "30.10 mm", "ME-2 D §4"],
      ["Sensor S width", "29.95 mm", "S-10 C p2"],
      ["Sensor T width", "30.10 mm", "T-11 A p3"],
    ],
    finding:
      "S leaves 0.15 mm of clearance, above the 0.10 mm minimum. It matches the 3.3 V input (IF-3 B §2). T leaves no clearance.",
    instruction:
      "Compare the candidate sensors against the physical and electrical interfaces. Calculate the minimum pocket width, maximum part widths and worst-case total clearances. Check output compatibility independently. Flag any missing specification and explain exactly which requirements each option meets.",
  },
  {
    discipline: "Systems",
    task: "Set a timing budget",
    title: "How much time does the controller have?",
    columns: ["Constraint", "Value", "Source"],
    rows: [
      ["Line speed", "1.20 mm/ms", "REQ-7 C §1"],
      ["Travel limit", "3.60 mm", "REQ-7 C §1"],
      ["Sensor S delay", "0.80 ms", "S-10 C p2"],
    ],
    finding:
      "At 40 °C, the line travels 3.60 mm in 3.00 ms. After sensor S responds, the controller has at most 2.20 ms in the worst case.",
    instruction:
      "Translate the travel limit into a trigger-to-command deadline. Convert speed to mm/ms and calculate the time left for the controller after each sensor's worst-case delay. Only use bounds valid at the specified temperature. Report a measurable requirement and identify an owner to verify each unknown.",
  },
  {
    discipline: "Firmware",
    task: "Draft boundary tests",
    title: "Does the exact deadline pass?",
    columns: ["Test case", "Elapsed", "Expected"],
    rows: [
      ["Below limit", "2,999 µs", "Pass"],
      ["At limit", "3,000 µs", "Pass"],
      ["Above limit", "3,001 µs", "Fail"],
    ],
    finding:
      "REQ-7 C §1 allows equality. These draft tests check the comparison logic. Measuring physical delay still requires a run on the line.",
    instruction:
      "Derive the trigger-to-command deadline from the motion requirement and express it in integer microseconds. State whether the limit includes equality. Draft tests one unit below, at and one unit above the boundary with expected results. Explain the limits of what these unexecuted tests could establish.",
  },
  {
    discipline: "Sourcing",
    task: "Compare supplier quotes",
    title: "Can we switch to the cheaper part?",
    columns: ["Quote item", "Value", "Source"],
    rows: [
      ["Sensor S", "$28 per unit", "Q-5 §1"],
      ["Sensor T", "$21 per unit", "Q-5 §1"],
      ["T delay rating", "0.40 ms at 25 °C", "T-11 A p3"],
    ],
    finding:
      "T saves $7 per unit but fails the clearance check. Ask for its 40 °C delay guarantee and output type before considering a redesign.",
    instruction:
      "Compare the quotes at the stated quantity. Calculate unit savings and separate quoted terms from missing guarantees. Check the cheaper option against mounting, output and operating conditions. Identify blockers and draft specific questions to the supplier. Do not send a message or place an order.",
  },
  {
    discipline: "Verification",
    task: "Review test evidence",
    title: "Does the earlier trial count?",
    columns: ["Condition", "Trial V-4 §3", "Next test"],
    rows: [
      ["Line speed", "0.90 m/s", "1.20 m/s"],
      ["Temperature", "Unknown", "40 °C"],
      ["Build", "Unknown", "1 ms poll"],
    ],
    finding:
      "The earlier run was too slow to qualify the proposal. Record the new build and measure sensor S under load, including a trigger just after a poll.",
    instruction:
      "Compare the prior trial with the required operating point and the proposed firmware configuration. Distinguish missing evidence from failed checks. Draft a verification plan with revision IDs, environmental conditions, worst-case poll timing, measurement endpoints and acceptance limits. Do not claim any proposed run occurred.",
  },
];

export function workflowText(workflow: Workflow) {
  return [
    `# ${workflow.discipline} — ${workflow.task}`,
    workflow.instruction,
    "Use only the supplied records. Identify the applicable revision for each decision and flag superseded records. Show the inputs, units, source IDs and calculations in a compact table. Separate unknowns from failures. End with a recommended next step for the responsible engineer. Do not issue approval.",
    "## Fictional source packet — S2 bottling line",
    sourcePacket,
  ].join("\n\n");
}
