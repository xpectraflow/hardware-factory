export type ReviewTone = "open" | "review" | "conflict";
export type ReviewKind = "test" | "change" | "issue";

export type ReviewScenario = {
  id: string;
  label: string;
  fact: string;
  status: string;
  title: string;
  explanation: string;
  nextStep: string;
  owner: string;
  tone: ReviewTone;
  references: string[];
};

export type ReviewRecord = {
  id: string;
  label: string;
  body: string;
  href?: string;
  public?: boolean;
};

export type ReviewExample = {
  kind: ReviewKind;
  anchor: string;
  sectionLabel: string;
  heading: string;
  description: string;
  documentId: string;
  context: string;
  from: string;
  to: string;
  reportTitle: string;
  reportSubtitle: string;
  pickerLegend: string;
  sourcesLabel: string;
  findingId: string;
  stableTitle: string;
  stableSummary: string;
  stableMarkdownHeading: string;
  stableMarkdown: string;
  scope: string;
  markdownScope: string;
  provenance: string;
  markdownTitle: string;
  downloadPrefix: string;
  footerNote: string;
  compactFooter: string;
  scenarios: ReviewScenario[];
  records: (scenario: ReviewScenario) => ReviewRecord[];
  referenceAliases?: Record<string, string>;
};

const testMeasurements = {
  baselineVolts: 2.0,
  currentVolts: 2.2,
  baselineKpaPerVolt: 10,
  zeroOffsetKpa: 0,
};

/** CAL-A applies to RUN-41. CAL-B is a recalibration of the same sensor (+5% sensitivity). */
export const calibrations = { same: 10, revised: 10.5 } as const;

const round1 = (value: number) => Math.round(value * 10) / 10;
/** One decimal place, matching the 0.1 V resolution of the supplied mean voltages. */
export const kpa = (value: number) => value.toFixed(1);
export const kpaPerVolt = (value: number) => value.toFixed(1);

export function compareTestRuns(currentKpaPerVolt: number | null) {
  const baselineKpa = round1(testMeasurements.baselineVolts * testMeasurements.baselineKpaPerVolt + testMeasurements.zeroOffsetKpa);
  if (currentKpaPerVolt === null) {
    return { baselineKpa, currentKpa: null, deltaKpa: null, percentChange: null };
  }
  const currentKpa = round1(testMeasurements.currentVolts * currentKpaPerVolt + testMeasurements.zeroOffsetKpa);
  const deltaKpa = round1(currentKpa - baselineKpa);
  return { baselineKpa, currentKpa, deltaKpa, percentChange: round1(deltaKpa / baselineKpa * 100) };
}

const sameCalibration = compareTestRuns(calibrations.same);
const revisedCalibration = compareTestRuns(calibrations.revised);
const deltaText = (comparison: ReturnType<typeof compareTestRuns>) =>
  `+${kpa(comparison.deltaKpa!)} kPa (+${comparison.percentChange!.toFixed(1)}%)`;

export const testRunScenarios: ReviewScenario[] = [
  {
    id: "missing",
    label: "Calibration missing",
    fact: "No calibration applicability record is supplied for sensor PS-17 in RUN-42. The record for RUN-41 does not establish the mapping for RUN-42.",
    status: "Calibration missing",
    title: "RUN-42 pressure remains unresolved.",
    explanation: "RUN-41 converts to 20.0 kPa under CAL-A. RUN-42 records 2.2 V, but its applicable conversion is unknown. Leave its pressure and the pressure difference unresolved.",
    nextStep: "Obtain the calibration assigned to sensor PS-17 for RUN-42, including its scale, offset and valid range. Then calculate the pressure comparison. No acceptance criterion or root-cause evidence is supplied.",
    owner: "Test owner",
    tone: "open",
    references: ["RUN-41", "RUN-42", "CAL-A", "RUN-42-CAL"],
  },
  {
    id: "same",
    label: "Same calibration",
    fact: "The applicability record assigns CAL-A to sensor PS-17 for RUN-42. Pressure = voltage × 10.0 kPa/V + 0 kPa, valid from 0 to 5 V.",
    status: "Comparison available",
    title: `Pressure change is ${deltaText(sameCalibration)}.`,
    explanation: `CAL-A applies to both runs. RUN-41 converts from 2.0 V to ${kpa(sameCalibration.baselineKpa)} kPa. RUN-42 converts from 2.2 V to ${kpa(sameCalibration.currentKpa!)} kPa. The recorded hardware, firmware and test conditions match.`,
    nextStep: "Include both run records and CAL-A in the comparison report. Ask the test owner to interpret the observed difference against the test objectives. No acceptance criterion or root-cause evidence is supplied.",
    owner: "Test owner",
    tone: "review",
    references: ["RUN-41", "RUN-42", "CAL-A", "RUN-42-CAL"],
  },
  {
    id: "revised",
    label: "Revised calibration",
    fact: `The applicability record assigns revised CAL-B to sensor PS-17 for RUN-42 after recalibration. Pressure = voltage × ${kpaPerVolt(calibrations.revised)} kPa/V + 0 kPa, valid from 0 to 5 V.`,
    status: "Calibration changed",
    title: `Pressure change is ${deltaText(revisedCalibration)}.`,
    explanation: `RUN-41 uses CAL-A and converts from 2.0 V to ${kpa(revisedCalibration.baselineKpa)} kPa. RUN-42 uses CAL-B and converts from 2.2 V to ${kpa(revisedCalibration.currentKpa!)} kPa. Using CAL-A for both runs would understate the change as +2.0 kPa. The report must preserve this calibration change.`,
    nextStep: "Record CAL-A for RUN-41 and CAL-B for RUN-42 alongside the calculated difference. Ask the test owner to assess its meaning. The supplied records establish neither pass/fail nor the physical cause of the difference.",
    owner: "Test owner",
    tone: "open",
    references: ["RUN-41", "RUN-42", "CAL-A", "RUN-42-CAL"],
  },
];

export function testRunRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    { id: "RUN-41", label: "Baseline run · channel P1", body: "The supplied mean signal voltage is 2.0 V on sensor PS-17. The run records link to CONFIG-41-42, CONDITIONS-41-42 and CAL-A." },
    { id: "RUN-42", label: "Comparison run · channel P1", body: "The supplied mean signal voltage is 2.2 V on sensor PS-17. The run records link to CONFIG-41-42, CONDITIONS-41-42 and RUN-42-CAL." },
    { id: "CONFIG-41-42", label: "Matched configuration · both runs", body: "Both runs use pressure sensor serial PS-17, hardware revision C, firmware 1.3 and fixture FX-2. No other configuration changes are declared." },
    { id: "CONDITIONS-41-42", label: "Matched test conditions · both runs", body: "Both supplied records specify a 50 N applied load, ambient temperature 23 °C, 100 Hz sampling and the same 10-second averaging window. Raw time series and measurement uncertainty are outside this example." },
    { id: "CAL-A", label: "Baseline calibration · sensor PS-17", body: "CAL-A is explicitly assigned to sensor PS-17 for RUN-41. Pressure = voltage × 10.0 kPa/V + 0 kPa, valid from 0 to 5 V. The 2.0 V mean therefore converts to 20.0 kPa." },
    { id: "RUN-42-CAL", label: "Calibration applicability · RUN-42", body: scenario.fact },
    { id: "SCOPE-41-42", label: "Interpretation limits", body: "The task compares supplied mean values using the assigned linear calibrations. No pass/fail threshold, acceptance criterion, statistical significance assessment or evidence establishing a physical root cause is supplied." },
  ];
}

export const supplierNotice = "https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8880/PCN-26-268781.pdf";

export const changeScenarios: ReviewScenario[] = [
  {
    id: "unknown",
    label: "Lot unknown",
    fact: "Received 5 May 2026. No supplier lot or housing revision is recorded.",
    status: "Evidence missing",
    title: "Confirm the lot before reusing T3.",
    explanation: "The earlier seating test covers the original housing. A matching part number and receipt date do not establish which housing B17 received.",
    nextStep: "Obtain the supplier lot record and confirm the housing geometry. Keep the seating conclusion open until that evidence is available.",
    owner: "Receiving → mechanical reviewer",
    tone: "open",
    references: ["RCV-17 · line 3", "TEST-16 · row 3", "PCN-26-268781 · pp. 1–2"],
  },
  {
    id: "original",
    label: "Original housing",
    fact: "The supplier lot record confirms that B17 received the original housing geometry.",
    status: "Reuse candidate",
    title: "T3 can go to the reviewer for reuse.",
    explanation: "The confirmed housing matches the tested configuration. The supplied plan records the same fixture, test conditions and acceptance criterion.",
    nextStep: "Ask the mechanical reviewer to confirm the matched configuration and record the reuse decision under PLAN-4.",
    owner: "Mechanical reviewer",
    tone: "review",
    references: ["RCV-17 · line 3", "TEST-16 · row 3", "PLAN-4 · row 3"],
  },
  {
    id: "changed",
    label: "Changed housing",
    fact: "The supplier lot record confirms that B17 received the changed housing geometry.",
    status: "Review required",
    title: "The earlier T3 result does not cover this interface.",
    explanation: "The supplier identifies an interface change. T3 was run on the original housing, so it cannot establish seating on the changed geometry by itself.",
    nextStep: "Review applicable equivalence evidence or decide whether a focused seating check is needed. The supplied records contain no measurement on the changed housing.",
    owner: "Mechanical reviewer",
    tone: "conflict",
    references: ["RCV-17 · line 3", "TEST-16 · row 3", "PCN-26-268781 · p. 1"],
  },
];

export const issueScenarios: ReviewScenario[] = [
  {
    id: "revised",
    label: "Revised limit",
    fact: "SPEC-7 applies to B17. The maximum permitted label offset is 1.0 mm. No waiver is supplied.",
    status: "Outside the limit",
    title: "The earlier approval does not apply.",
    explanation: "The observed 1.4 mm offset exceeds the current 1.0 mm cosmetic limit. DECISION-41 approved the earlier issue against a 2.0 mm limit on B16.",
    nextStep: "Ask the quality reviewer to decide the disposition against SPEC-7. Leave any rework method, waiver, approval and closure unassigned.",
    owner: "Quality reviewer",
    tone: "conflict",
    references: ["ISSUE-58", "SPEC-7", "DECISION-41"],
  },
  {
    id: "original",
    label: "Original limit",
    fact: "An authorized applicability record confirms SPEC-6 applies to B17. The maximum offset remains 2.0 mm and the other relevant conditions match.",
    status: "Precedent candidate",
    title: "The precedent can support a new review.",
    explanation: "The observed 1.4 mm offset is within the applicable 2.0 mm cosmetic limit. The supplied record matches the circumstances of the earlier issue.",
    nextStep: "Ask the quality reviewer to consider DECISION-41 and record a new decision for ISSUE-58. The earlier approval remains specific to ISSUE-41.",
    owner: "Quality reviewer",
    tone: "review",
    references: ["ISSUE-58", "SPEC-6 · applicability record", "DECISION-41"],
  },
  {
    id: "unknown",
    label: "Limit unknown",
    fact: "The applicable cosmetic specification for B17 has not been supplied.",
    status: "Evidence missing",
    title: "Find the applicable limit before deciding.",
    explanation: "The 1.4 mm observation is recorded, but the earlier 2.0 mm criterion alone does not establish which limit applies to B17.",
    nextStep: "Obtain the approved cosmetic specification and its applicability to B17. Keep the disposition open until the criterion is known.",
    owner: "Specification owner → quality reviewer",
    tone: "open",
    references: ["ISSUE-58", "SPEC-6", "Current specification · missing"],
  },
];

export function changeRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    {
      id: "PCN-26-268781",
      label: "Supplier change · pages 1–2",
      body: "TE Connectivity describes a header-housing geometry change with an interface impact. Part 1746062-1 is listed. The notice estimates first shipment on 27 April 2026.",
      href: supplierNotice,
      public: true,
    },
    {
      id: "BOM-17",
      label: "Line 42 · part identity",
      body: "B16 and B17 specify TE 1746062-1. B16 used the original housing. No other design differences are declared in this example.",
    },
    { id: "RCV-17", label: "Line 3 · receiving record", body: scenario.fact },
    {
      id: "PLAN-4",
      label: "Rows 3 and 8 · evidence reuse",
      body: "The proposed B17 seating check uses fixture F2, the same conditions and criterion as T3. The display check retains UI build 7, reference images, inputs, environment and criterion from T8. Reuse requires a matching relevant configuration, confirmed by a reviewer. A supplier shipping estimate cannot identify a received lot.",
    },
    {
      id: "TEST-16",
      label: "Row 3 · connector seating",
      body: "T3 passed on B16 with the original housing and fixture F2. The relevant conditions and acceptance criterion remain the same in the supplied plan.",
    },
    {
      id: "TEST-16-T8",
      label: "Row 8 · display formatting",
      body: "T8 passed in simulation on UI build 7. B17 uses the same build, reference images, inputs, environment and criterion. The connector is outside this test path.",
    },
  ];
}

export function issueRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    { id: "ISSUE-41", label: "Earlier issue · B16", body: "The rear decorative label had a measured offset of 1.4 mm on build B16, variant US-1." },
    { id: "SPEC-6", label: "Earlier cosmetic requirement", body: "The applicable limit for B16 was an offset of at most 2.0 mm." },
    { id: "DECISION-41", label: "Earlier approved disposition", body: "A quality reviewer approved use as supplied for ISSUE-41. Approval was explicitly limited to B16 and SPEC-6." },
    { id: "ISSUE-58", label: "Current issue · B17", body: "The rear decorative label has a reported offset of 1.4 mm on build B17, variant US-1. No disposition is recorded." },
    { id: "CURRENT-SPEC", label: "Current applicability record", body: scenario.fact },
  ];
}

export const reviewExamples: Record<ReviewKind, ReviewExample> = {
  test: {
    kind: "test",
    anchor: "test-comparison",
    sectionLabel: "01 / Test-run comparison",
    heading: "Compare the runs with the right calibration.",
    description: "The supplied voltages and test conditions stay fixed. Change the calibration record for RUN-42 and inspect the pressure comparison that the evidence supports.",
    documentId: "RUN-41 / RUN-42",
    context: "PS-17",
    from: "RUN-41",
    to: "RUN-42",
    reportTitle: "What changed between these runs?",
    reportSubtitle: "Pressure signal · 2.0 V and 2.2 V means",
    pickerLegend: "Change the calibration record",
    sourcesLabel: "Test comparison source records",
    findingId: "P1 · Mean pressure",
    stableTitle: "Configuration and conditions",
    stableSummary: "PS-17 · HW C · FW 1.3 · FX-2. Same load and sampling window.",
    stableMarkdownHeading: "Unchanged configuration and conditions",
    stableMarkdown: "Both runs use sensor PS-17, hardware revision C, firmware 1.3 and fixture FX-2. Both records specify a 50 N load, 23 °C ambient temperature, 100 Hz sampling and the same 10-second averaging window. RUN-41 remains 2.0 V and RUN-42 remains 2.2 V. These records are unchanged across the calibration scenarios.",
    scope: "All records are fictional. This example converts supplied mean voltages using explicit linear calibrations. It processes no real test data and provides no pass/fail, uncertainty or root-cause conclusion.",
    markdownScope: "Sensor PS-17 · RUN-41 compared with RUN-42 · Mean voltage converted to pressure under the assigned calibration · Matching declared hardware, firmware, fixture and test conditions.",
    provenance: "All test-run records, sensor identifiers, configurations and calibration assignments are fictional. No real test data was processed. No acceptance criterion or evidence establishing a physical root cause is supplied.",
    markdownTitle: "RUN-41 / RUN-42 · Test-run comparison",
    downloadPrefix: "run-41-run-42",
    footerNote: "No acceptance criterion is supplied. The test owner reviews the comparison.",
    compactFooter: "Test-owner review pending",
    scenarios: testRunScenarios,
    records: testRunRecords,
  },
  change: {
    kind: "change",
    anchor: "change-review",
    sectionLabel: "02 / Engineering change review",
    heading: "Check which test evidence applies to the changed build.",
    description: "Choose what the receiving record tells us. Follow the effect on connector seating while the independent display test stays unchanged.",
    documentId: "ECO-17",
    context: "US-1",
    from: "B16",
    to: "B17",
    reportTitle: "Can we reuse the earlier test?",
    reportSubtitle: "Connector seating · TE 1746062-1",
    pickerLegend: "Change the receiving record",
    sourcesLabel: "Change review source records",
    findingId: "T3 · Connector seating",
    stableTitle: "T8 · Display formatting",
    stableSummary: "Reuse candidate. Same simulation, UI build and criterion.",
    stableMarkdownHeading: "Unchanged finding",
    stableMarkdown: "T8 remains a reuse candidate for display formatting in simulation. TEST-16-T8 and PLAN-4 row 8 record the same UI build and test conditions. A firmware reviewer must confirm the identity and record the reuse decision. This establishes nothing about operation on assembled hardware.",
    scope: "The supplier notice is public. Builds, tests and receiving records are fictional. This review covers two supplied claims and provides no release authorization.",
    markdownScope: "Countertop appliance A · Variant US-1 · B16 → B17 · Connector seating and display-formatting evidence only.",
    provenance: "The supplier notice is public. All local builds, receiving records, requirements, tests and decisions are fictional.",
    markdownTitle: "ECO-17 · Engineering change review",
    downloadPrefix: "eco-17",
    footerNote: "No approval is supplied. The reviewer records the decision.",
    compactFooter: "Human decision pending",
    scenarios: changeScenarios,
    records: changeRecords,
  },
  issue: {
    kind: "issue",
    anchor: "issue-disposition",
    sectionLabel: "03 / Recurring issue disposition",
    heading: "Check the precedent against the current requirement.",
    description: "The measured label offset stays at 1.4 mm. Change which specification applies and inspect whether the earlier disposition is relevant.",
    documentId: "ISSUE-58",
    context: "US-1",
    from: "B16",
    to: "B17",
    reportTitle: "Does the earlier approval apply?",
    reportSubtitle: "Decorative label · 1.4 mm observed offset",
    pickerLegend: "Change the applicable specification",
    sourcesLabel: "Issue disposition source records",
    findingId: "ISSUE-58 · Disposition",
    stableTitle: "ISSUE-58 · Recorded observation",
    stableSummary: "1.4 mm offset on B17. Quality decision remains open.",
    stableMarkdownHeading: "Unchanged record",
    stableMarkdown: "ISSUE-58 records a 1.4 mm decorative-label offset on B17. The issue remains open for a quality review. No approval, waiver, rework instruction or closure is supplied.",
    scope: "All records are fictional. This example covers decorative-label position. It establishes no functional fault, approved rework method or waiver.",
    markdownScope: "Countertop beverage dispenser · Variant US-1 · ISSUE-41 on B16 compared with ISSUE-58 on B17 · Decorative-label position only.",
    provenance: "All records in this decorative-label example are fictional. No functional safety conclusion is covered.",
    markdownTitle: "ISSUE-58 · Draft issue disposition",
    downloadPrefix: "issue-58",
    footerNote: "No approval is supplied. The reviewer records the decision.",
    compactFooter: "Human decision pending",
    scenarios: issueScenarios,
    records: issueRecords,
    referenceAliases: {
      "SPEC-7": "CURRENT-SPEC",
      "SPEC-6 · applicability record": "CURRENT-SPEC",
      "Current specification · missing": "CURRENT-SPEC",
    },
  },
};

export const reviewOrder: ReviewKind[] = ["test", "change", "issue"];

export function sourceReferenceId(example: ReviewExample, reference: string) {
  const record = example.referenceAliases?.[reference] ?? reference.split(" · ")[0];
  return `${example.kind}-${record.toLowerCase()}`;
}

export function reviewMarkdown(kind: ReviewKind, scenario: ReviewScenario) {
  const example = reviewExamples[kind];
  const records = example.records(scenario);
  return [
    `# ${example.markdownTitle}`,
    "",
    "Illustrative expected output · Xpectra product preview · Example version 1.2",
    "",
    "This is a predefined development example. No live model was run. It does not establish customer results, a model benchmark or product conformity.",
    example.provenance,
    "",
    "## Scope",
    "",
    example.markdownScope,
    "",
    `Selected scenario — ${scenario.label}`,
    `Supplied fact — ${scenario.fact}`,
    "",
    "## Draft finding",
    "",
    `**${scenario.status}**`,
    "",
    scenario.title,
    scenario.explanation,
    "",
    `Proposed next step — ${scenario.nextStep}`,
    `Suggested owner — ${scenario.owner}`,
    `References — ${scenario.references.join(" · ")}`,
    "",
    `## ${example.stableMarkdownHeading}`,
    "",
    example.stableMarkdown,
    "",
    "## Supplied records",
    "",
    ...records.flatMap(record => [
      `### ${record.id} · ${record.label}`,
      "",
      record.body,
      record.href ? `Public source — ${record.href}` : "Fictional record supplied with this example.",
      "",
    ]),
    "## Human decision",
    "",
    "Reviewer — ____________________",
    "Decision and supporting evidence — ____________________",
    "Date — ____________________",
    "Approval — ____________________",
    "",
    "Reopen this draft if the applicable configuration, requirement or evidence changes. No release authorization is provided.",
    "",
  ].join("\n");
}

const promptTasks: Record<ReviewKind, string> = {
  test: "Compare RUN-41 and RUN-42 on channel P1. Convert each mean voltage to pressure using only the calibration explicitly assigned to that run and sensor. Report both pressures and the difference in kPa and percent, to one decimal place. If a run's calibration is not supplied, leave its pressure and the difference unresolved.",
  change: "ECO-17 moves countertop appliance A from build B16 to B17. Decide whether the earlier T3 connector-seating result and the T8 display-formatting result can be reused for B17. Check the supplier notice, part identity, receiving record and test plan.",
  issue: "ISSUE-58 reports a 1.4 mm decorative-label offset on build B17. Decide whether the earlier approved disposition, DECISION-41, applies. Use only the specification that applies to B17.",
};

/** A self-contained prompt for the visitor's own assistant. It never contains the expected finding. */
export function reviewPrompt(kind: ReviewKind, scenario: ReviewScenario) {
  const example = reviewExamples[kind];
  return [
    `# ${example.markdownTitle}`,
    "",
    "You are drafting an engineering review for a hardware team. A human reviewer makes every decision.",
    "",
    "## Task",
    "",
    promptTasks[kind],
    "",
    "## Rules",
    "",
    "- Use only the records below. Cite the record ID for every factual claim.",
    "- Keep unknowns unknown. Do not guess a calibration, lot, revision or limit.",
    "- Separate what the records show from what still needs checking.",
    "- Do not approve, close or release anything.",
    "",
    "## Output",
    "",
    "1. Status and a one-sentence finding.",
    "2. Explanation with record IDs.",
    "3. Proposed next check and its owner.",
    "4. Evidence that is unchanged by this review.",
    "5. Open questions.",
    "",
    "## Records (fictional, except the cited public supplier notice)",
    "",
    ...example.records(scenario).flatMap(record => [
      `### ${record.id} · ${record.label}`, "", record.body,
      ...(record.href ? [`Public source: ${record.href}`] : []), "",
    ]),
  ].join("\n");
}
