export type ReviewTone = "open" | "review" | "conflict";
export type ReviewKind = "sim" | "dvt" | "change" | "ncr";

export type LoadResult = { id: string; label: string; stressMpa: number | null };
export type SimReadout = { geometry: string; mesh: string; source: string; loads: LoadResult[] };
export type CoverageStatus = "covered" | "partial" | "none";
export type CoverageRow = { req: string; requirement: string; tests: string | null; status: CoverageStatus };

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
  sim?: SimReadout;
  coverage?: CoverageRow[];
};

export type ReviewRecord = {
  id: string;
  label: string;
  body: string;
  href?: string;
  public?: boolean;
};

export type ReviewArtifact = { label: string; language: string; code: string };

export type ReviewExample = {
  kind: ReviewKind;
  anchor: string;
  stage: "Simulate" | "Test" | "Build";
  sectionLabel: string;
  toolbarLabel: string;
  from: string;
  to: string;
  reportTitle: string;
  reportSubtitle: string;
  pickerLegend: string;
  shortLabels?: Record<string, string>;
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
  pending: string;
  promptTask: string;
  scenarios: ReviewScenario[];
  records: (scenario: ReviewScenario) => ReviewRecord[];
  artifact?: (scenario: ReviewScenario) => ReviewArtifact;
  referenceAliases?: Record<string, string>;
};

/* ---------- Simulate · BRK-4 bracket FEA review ---------- */

/** MAT-3 design yield allowable and the REQ-12 factor of safety. */
export const bracket = { allowableMpa: 240, factorOfSafety: 1.5 } as const;

/** Margin of safety on yield: MS = allowable / (FS × peak stress) − 1, to two decimals. */
export function marginOfSafety(stressMpa: number) {
  return Math.round((bracket.allowableMpa / (bracket.factorOfSafety * stressMpa) - 1) * 100) / 100;
}

export const formatMargin = (ms: number) => `${ms < 0 ? "−" : "+"}${Math.abs(ms).toFixed(2)}`;

const loads = (lc1: number | null, lc2: number | null): LoadResult[] => [
  { id: "LC1", label: "Belt tension · 40 N", stressMpa: lc1 },
  { id: "LC2", label: "Drop shock · 3 g", stressMpa: lc2 },
];

export const simScenarios: ReviewScenario[] = [
  {
    id: "rev-b",
    label: "Rev B · LC1 only",
    fact: "SIM-7 · Linear static on rev B geometry, 3.0 mm plate. LC1 only: peak von Mises 118 MPa at the bolt-hole fillet. 1.0 mm tet10 mesh, no convergence study.",
    status: "Wrong revision",
    title: "SIM-7 doesn’t cover rev C.",
    explanation: "SIM-7 shows MS +0.36 for LC1, but on rev B. ECO-22 thinned the plate to 2.5 mm for rev C. LC2 is not analyzed and there is no mesh study. A hand bending estimate for rev C, 118 × (3.0/2.5)² ≈ 170 MPa, gives MS ≈ −0.06. That is an estimate, not a result.",
    nextStep: "Re-solve on rev C with LC1 and LC2, plus a mesh convergence check. Hold the design review until the new result is in.",
    owner: "Analyst → mechanical RE",
    tone: "conflict",
    references: ["SIM-REPORT", "CAD-4", "REQ-12"],
    sim: { geometry: "Rev B · 3.0 mm", mesh: "No convergence study", source: "SIM-7", loads: loads(118, null) },
  },
  {
    id: "rev-c",
    label: "Rev C · LC1 + LC2",
    fact: "SIM-8 · Linear static on rev C geometry, 2.5 mm plate. Peak von Mises 171 MPa for LC1 and 152 MPa for LC2, both at the bolt-hole fillet. Converged: peak stress changed 1.6% between the 1.0 and 0.5 mm meshes.",
    status: "Negative margin",
    title: "LC1 margin is −0.06 on rev C.",
    explanation: "With FS 1.5 on the 240 MPa allowable, LC1 at 171 MPa gives MS −0.06 and LC2 at 152 MPa gives MS +0.05. Rev C does not meet REQ-12 under LC1.",
    nextStep: "Mechanical RE chooses the fix before DVT: reverse ECO-22, or adopt the proposed rib in ECO-23 and re-solve.",
    owner: "Mechanical RE",
    tone: "conflict",
    references: ["SIM-REPORT", "REQ-12", "MAT-3"],
    sim: { geometry: "Rev C · 2.5 mm", mesh: "Converged · 1.6%", source: "SIM-8", loads: loads(171, 152) },
  },
  {
    id: "rev-d",
    label: "Rev D · rib added",
    fact: "SIM-9 · Linear static on proposed rev D geometry: 2.5 mm plate with a 2 mm rib per ECO-23. Peak von Mises 132 MPa for LC1 and 118 MPa for LC2. Converged: 1.2% between the 1.0 and 0.5 mm meshes.",
    status: "Ready for RE review",
    title: "Both margins are positive on rev D.",
    explanation: "LC1 at 132 MPa gives MS +0.21 and LC2 at 118 MPa gives MS +0.36, against the 240 MPa allowable with FS 1.5. Rev D is proposed in ECO-23 and not yet released.",
    nextStep: "Take SIM-9 and ECO-23 to the design review. The margins hold only if ECO-23 is approved and rev D is released.",
    owner: "Mechanical RE",
    tone: "review",
    references: ["SIM-REPORT", "CAD-4", "REQ-12"],
    sim: { geometry: "Rev D · rib", mesh: "Converged · 1.2%", source: "SIM-9", loads: loads(132, 118) },
  },
];

export function simRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    { id: "REQ-12", label: "Requirement · rev C", body: "The BRK-4 motor mount shall carry LC1, 40 N belt tension at the pulley axis, and LC2, a 3 g drop shock on the 1.2 kg motor (35.3 N), with a factor of safety of at least 1.5 on yield." },
    { id: "MAT-3", label: "Material allowable", body: "6061-T6 aluminum plate. Design yield allowable 240 MPa, as supplied for this example." },
    { id: "CAD-4", label: "BRK-4 revision history", body: "Rev B: 3.0 mm plate. Rev C: 2.5 mm plate per ECO-22, the current design for DVT. Rev D: adds a 2 mm stiffening rib per ECO-23, proposed and not released." },
    { id: "FEA-SETUP", label: "Analysis setup", body: "Linear static, linear-elastic material. Bolt holes fixed. LC1 is applied at the pulley axis and LC2 at the motor center of gravity. Fixed bolt holes are an assumption for the RE to accept or reject." },
    { id: "SIM-REPORT", label: "Submitted analysis", body: scenario.fact },
    { id: "SCOPE-12", label: "Review limits", body: "Margins compare peak von Mises stress with the yield allowable. Fatigue, buckling, bolt, weld and modal checks are outside this example." },
  ];
}

function simScript(sim: SimReadout) {
  const solved = sim.loads.filter(load => load.stressMpa !== null);
  const missing = sim.loads.filter(load => load.stressMpa === null).map(load => load.id);
  return [
    "# BRK-4 margin check · draft, not executed",
    "ALLOWABLE_MPA, FS = 240, 1.5  # MAT-3, REQ-12 rev C",
    `peaks = {${solved.map(load => `"${load.id}": ${load.stressMpa}`).join(", ")}}  # ${sim.source} peak von Mises, MPa`,
    ...(missing.length ? [`missing = ${JSON.stringify(missing)}  # no result, so REQ-12 is not covered`] : []),
    "for case, stress in peaks.items():",
    "    ms = ALLOWABLE_MPA / (FS * stress) - 1",
    "    print(f\"{case}: MS = {ms:+.2f}\")",
  ].join("\n");
}

/* ---------- Test · DVT coverage check ---------- */

const ersRequirements: [string, string][] = [
  ["REQ-3", "Dispense 250 mL ± 2%"],
  ["REQ-5", "Noise ≤ 55 dBA at 1 m"],
  ["REQ-8", "Survive a 0.9 m carton drop"],
  ["REQ-11", "Operate at 10–40 °C ambient"],
  ["REQ-14", "OTA rolls back after a failed boot"],
  ["REQ-16", "Door interlock stops the pump ≤ 100 ms"],
];

function coverage(map: Record<string, [string | null, CoverageStatus]>): CoverageRow[] {
  return ersRequirements.map(([req, requirement]) => ({ req, requirement, tests: map[req][0], status: map[req][1] }));
}

export function coverageCounts(rows: CoverageRow[]) {
  return {
    covered: rows.filter(row => row.status === "covered").length,
    partial: rows.filter(row => row.status === "partial").length,
    none: rows.filter(row => row.status === "none").length,
  };
}

export const dvtScenarios: ReviewScenario[] = [
  {
    id: "rev-a",
    label: "Rev A · EVT plan",
    fact: "DVP&R rev A maps T-01 dispense accuracy at 25 °C only, T-02 noise and T-03 drop. No test covers REQ-11, REQ-14 or REQ-16.",
    status: "3 untested · 1 partial",
    title: "Three requirements have no test.",
    explanation: "REQ-11 thermal range, REQ-14 OTA rollback and REQ-16 door interlock have no mapped test. T-01 checks dispense accuracy at 25 °C only, so REQ-3 is not covered across the REQ-11 range.",
    nextStep: "Draft T-06 door interlock, T-07 thermal soak at 10 °C and 40 °C, and T-08 OTA rollback, each with an acceptance criterion. Add 10 °C and 40 °C points to the dispense check.",
    owner: "Test lead → RE",
    tone: "conflict",
    references: ["DVPR-12", "ERS-D"],
    coverage: coverage({
      "REQ-3": ["T-01 · 25 °C only", "partial"], "REQ-5": ["T-02", "covered"], "REQ-8": ["T-03", "covered"],
      "REQ-11": [null, "none"], "REQ-14": [null, "none"], "REQ-16": [null, "none"],
    }),
  },
  {
    id: "rev-b",
    label: "Rev B · DVT draft",
    fact: "DVP&R rev B adds T-06 door interlock, pump stop within 100 ms. T-01 still runs at 25 °C only. No test covers REQ-11 or REQ-14.",
    status: "2 untested · 1 partial",
    title: "REQ-11 and REQ-14 have no test.",
    explanation: "T-06 now covers REQ-16. REQ-11 thermal range and REQ-14 OTA rollback still have no mapped test, and T-01 checks dispense accuracy at 25 °C only.",
    nextStep: "Draft T-07 thermal soak at 10 °C and 40 °C, including dispense accuracy, and T-08 OTA rollback, each with an acceptance criterion.",
    owner: "Test lead → RE",
    tone: "conflict",
    references: ["DVPR-12", "ERS-D"],
    coverage: coverage({
      "REQ-3": ["T-01 · 25 °C only", "partial"], "REQ-5": ["T-02", "covered"], "REQ-8": ["T-03", "covered"],
      "REQ-11": [null, "none"], "REQ-14": [null, "none"], "REQ-16": ["T-06", "covered"],
    }),
  },
  {
    id: "rev-c",
    label: "Rev C · gaps closed",
    fact: "DVP&R rev C adds T-07 thermal soak at 10 °C and 40 °C, including dispense accuracy, and T-08 OTA rollback after a failed boot.",
    status: "Ready for RE review",
    title: "Every requirement maps to a test.",
    explanation: "T-07 covers REQ-11 and extends REQ-3 across the temperature range. T-08 covers REQ-14. Mapped means planned with an acceptance criterion. It does not mean run or passed.",
    nextStep: "RE reviews DVP&R rev C. Schedule T-03 again on DVT units before DVT exit.",
    owner: "RE",
    tone: "review",
    references: ["DVPR-12", "ERS-D", "ECO-31"],
    coverage: coverage({
      "REQ-3": ["T-01 · T-07", "covered"], "REQ-5": ["T-02", "covered"], "REQ-8": ["T-03", "covered"],
      "REQ-11": ["T-07", "covered"], "REQ-14": ["T-08", "covered"], "REQ-16": ["T-06", "covered"],
    }),
  },
];

export function dvtRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    { id: "ERS-D", label: "Engineering requirements · rev D", body: "REQ-3 dispense 250 mL ± 2%. REQ-5 noise ≤ 55 dBA at 1 m. REQ-8 survive a 0.9 m carton drop. REQ-11 operate at 10–40 °C ambient. REQ-14 OTA rolls back after a failed boot. REQ-16 door interlock stops the pump within 100 ms." },
    { id: "DVPR-12", label: "DVP&R · submitted revision", body: scenario.fact },
    { id: "TR-EVT", label: "EVT test report", body: "T-01 passed at 25 °C. T-02 passed at 52 dBA. T-03 passed the 0.9 m carton drop on EVT units." },
    { id: "ECO-31", label: "Housing change", body: "ECO-31 thins the enclosure wall from 2.0 to 1.6 mm for the DVT build." },
    { id: "BENCH-2", label: "DVT test bench", body: "HIL bench with a programmable supply, door-switch relay and serial console. The dut fixture in the draft test stands for this bench." },
    { id: "SCOPE-D", label: "Review limits", body: "Coverage means a test is planned with an acceptance criterion. It does not mean the test has run or passed. All values are fictional." },
  ];
}

const dvtScript = [
  "# T-08 · REQ-14 OTA rollback · draft test, not executed",
  "# dut: your HIL bench fixture (BENCH-2)",
  "import pytest",
  "",
  "@pytest.mark.dvt",
  "def test_ota_rolls_back_after_failed_boot(dut):",
  "    last_good = dut.firmware_version()",
  "    dut.ota_install(\"app-corrupt-crc.bin\")  # app image fails its CRC at boot",
  "    dut.reboot()",
  "    assert dut.wait_for_boot(timeout_s=60)",
  "    assert dut.firmware_version() == last_good  # REQ-14",
].join("\n");

/* ---------- Build · ECO impact and NCR disposition ---------- */

export const supplierNotice = "https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8880/PCN-26-268781.pdf";

export const changeScenarios: ReviewScenario[] = [
  {
    id: "unknown",
    label: "Lot unknown",
    fact: "Received 5 May 2026 for the DVT build. No supplier lot or housing revision is recorded.",
    status: "Evidence missing",
    title: "Confirm the lot before reusing T3.",
    explanation: "T3 seating passed on EVT units with the original housing. A matching part number and receipt date don’t show which housing the DVT parts have.",
    nextStep: "Get the supplier lot record and confirm the housing geometry. Keep the seating conclusion open until then.",
    owner: "Receiving → mechanical RE",
    tone: "open",
    references: ["RCV-17 · line 3", "TR-16 · row 3", "PCN-26-268781 · pp. 1–2"],
  },
  {
    id: "original",
    label: "Original housing",
    fact: "The supplier lot record confirms the DVT parts have the original housing geometry.",
    status: "Reuse candidate",
    title: "T3 can go to the RE for reuse.",
    explanation: "The confirmed housing matches the tested configuration. DVPR-4 records the same fixture, test conditions and acceptance criterion.",
    nextStep: "Mechanical RE confirms the matched configuration and records the reuse decision under DVPR-4.",
    owner: "Mechanical RE",
    tone: "review",
    references: ["RCV-17 · line 3", "TR-16 · row 3", "DVPR-4 · row 3"],
  },
  {
    id: "changed",
    label: "Changed housing",
    fact: "The supplier lot record confirms the DVT parts have the changed housing geometry.",
    status: "Review required",
    title: "The EVT seating test doesn’t cover this housing.",
    explanation: "TE identifies an interface change. T3 ran on the original housing, so it can’t show seating on the changed geometry by itself.",
    nextStep: "Review equivalence evidence or scope a focused seating test on DVT units. The records hold no measurement on the changed housing.",
    owner: "Mechanical RE",
    tone: "conflict",
    references: ["RCV-17 · line 3", "TR-16 · row 3", "PCN-26-268781 · p. 1"],
  },
];

export function changeRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    {
      id: "PCN-26-268781",
      label: "Supplier PCN · pages 1–2",
      body: "TE Connectivity describes a header-housing geometry change with an interface impact. Part 1746062-1 is listed. The notice estimates first shipment on 27 April 2026.",
      href: supplierNotice,
      public: true,
    },
    { id: "BOM-17", label: "BOM · line 42", body: "EVT and DVT BOMs both call TE 1746062-1. EVT units used the original housing. No other design differences are declared in this example." },
    { id: "RCV-17", label: "Receiving record · line 3", body: scenario.fact },
    {
      id: "DVPR-4",
      label: "DVP&R · rows 3 and 8",
      body: "The DVT seating check uses fixture F2 with the same conditions and criterion as T3. The display check keeps UI build 7, reference images, inputs, SIL environment and criterion from T8. Reuse needs a matching configuration confirmed by the RE. A supplier shipping estimate can’t identify a received lot.",
    },
    { id: "TR-16", label: "EVT test report · row 3", body: "T3 connector seating passed on EVT units with the original housing and fixture F2. Conditions and acceptance criterion match DVPR-4." },
    { id: "TR-16-T8", label: "EVT test report · row 8", body: "T8 display formatting passed in SIL on UI build 7. DVT uses the same build, reference images, inputs, environment and criterion. The connector is outside this test path." },
  ];
}

export const ncrScenarios: ReviewScenario[] = [
  {
    id: "revised",
    label: "Revised limit",
    fact: "SPEC-7 rev D applies to DVT. The maximum label offset is 1.0 mm. No deviation is supplied.",
    status: "Outside the limit",
    title: "The EVT use-as-is doesn’t carry over.",
    explanation: "The 1.4 mm offset exceeds the current 1.0 mm limit. MRB-41 accepted NCR-41 use-as-is against the 2.0 mm limit on EVT.",
    nextStep: "MRB dispositions NCR-58 against SPEC-7: rework, scrap or a deviation request. Leave the decision blank.",
    owner: "MRB · quality engineer",
    tone: "conflict",
    references: ["NCR-58", "SPEC-7", "MRB-41"],
  },
  {
    id: "original",
    label: "Original limit",
    fact: "An authorized applicability record confirms SPEC-6 applies to DVT. The maximum offset stays 2.0 mm and the other conditions match.",
    status: "Precedent candidate",
    title: "MRB-41 is a valid precedent.",
    explanation: "The 1.4 mm offset is within the 2.0 mm limit, and the conditions match NCR-41.",
    nextStep: "MRB considers MRB-41 and records a new disposition for NCR-58. The earlier use-as-is stays specific to NCR-41.",
    owner: "MRB · quality engineer",
    tone: "review",
    references: ["NCR-58", "SPEC-6 · applicability record", "MRB-41"],
  },
  {
    id: "unknown",
    label: "Limit unknown",
    fact: "The cosmetic spec that applies to DVT has not been supplied.",
    status: "Evidence missing",
    title: "Find the applicable spec before MRB.",
    explanation: "The 1.4 mm offset is recorded, but the EVT 2.0 mm limit alone doesn’t show which limit applies to DVT.",
    nextStep: "Get the approved cosmetic spec and its applicability to DVT. Keep the disposition open until the limit is known.",
    owner: "Spec owner → MRB",
    tone: "open",
    references: ["NCR-58", "SPEC-6", "Current spec · missing"],
  },
];

export function ncrRecords(scenario: ReviewScenario): ReviewRecord[] {
  return [
    { id: "NCR-41", label: "Earlier NCR · EVT", body: "Rear decorative label offset measured at 1.4 mm on EVT units, variant US-1." },
    { id: "SPEC-6", label: "Cosmetic spec · rev C", body: "Limit for EVT: label offset at most 2.0 mm." },
    { id: "MRB-41", label: "Earlier MRB disposition", body: "MRB dispositioned NCR-41 use-as-is. The disposition is limited to EVT and SPEC-6." },
    { id: "NCR-58", label: "Current NCR · DVT", body: "Rear decorative label offset reported at 1.4 mm on DVT units, variant US-1. No disposition recorded." },
    { id: "SPEC-APPL", label: "Current applicability record", body: scenario.fact },
  ];
}

export const reviewExamples: Record<ReviewKind, ReviewExample> = {
  sim: {
    kind: "sim",
    anchor: "sim-review",
    stage: "Simulate",
    sectionLabel: "01 / Simulate · FEA review",
    toolbarLabel: "BRK-4 / FEA",
    from: "Rev B",
    to: "Rev C",
    reportTitle: "Is this FEA ready for design review?",
    reportSubtitle: "BRK-4 motor mount · 6061-T6 · FS 1.5",
    pickerLegend: "Submitted analysis",
    shortLabels: { "rev-b": "Rev B", "rev-c": "Rev C", "rev-d": "Rev D" },
    sourcesLabel: "FEA review source records",
    findingId: "REQ-12 · Bracket strength",
    stableTitle: "REQ-12 rev C",
    stableSummary: "LC1 40 N belt · LC2 3 g drop · FS 1.5 on a 240 MPa allowable.",
    stableMarkdownHeading: "Unchanged requirement",
    stableMarkdown: "REQ-12 rev C, the 240 MPa allowable in MAT-3 and the analysis setup are the same in every scenario. Only the submitted analysis changes.",
    scope: "All records are fictional. This example checks margins from supplied peak stresses. It runs no solver and makes no fatigue, buckling or joint assessment.",
    markdownScope: "BRK-4 motor-mount bracket · REQ-12 rev C · LC1 and LC2 · Margin of safety on yield from the submitted linear static analysis.",
    provenance: "All requirements, materials, CAD revisions and analysis results are fictional. No solver was run for this example.",
    markdownTitle: "BRK-4 · FEA review",
    downloadPrefix: "brk-4-fea",
    pending: "RE review pending",
    promptTask: "Check whether the submitted analysis supports REQ-12 for the BRK-4 design going into DVT. For each load case, compute MS = allowable / (FS × peak stress) − 1 to two decimals. Confirm the analyzed geometry revision matches the current design. Report missing load cases, mesh convergence and setup assumptions. Do not run or invent results.",
    scenarios: simScenarios,
    records: simRecords,
    artifact: scenario => ({ label: "Margin check · draft Python", language: "python", code: simScript(scenario.sim!) }),
  },
  dvt: {
    kind: "dvt",
    anchor: "dvt-coverage",
    stage: "Test",
    sectionLabel: "02 / Test · DVT coverage",
    toolbarLabel: "DVP&R / DVT",
    from: "EVT",
    to: "DVT",
    reportTitle: "Does every requirement have a test?",
    reportSubtitle: "Countertop beverage dispenser · ERS rev D",
    pickerLegend: "DVP&R revision",
    shortLabels: { "rev-a": "Rev A", "rev-b": "Rev B", "rev-c": "Rev C" },
    sourcesLabel: "DVT coverage source records",
    findingId: "ERS rev D · Coverage",
    stableTitle: "T-03 · Drop test",
    stableSummary: "EVT housing result. Repeat on DVT units (ECO-31).",
    stableMarkdownHeading: "Unchanged finding",
    stableMarkdown: "T-03 passed the drop test on EVT units. ECO-31 thins the DVT housing wall, so that result does not cover DVT. Repeat T-03 on DVT units before DVT exit. This holds for every DVP&R revision.",
    scope: "All records are fictional. This example maps requirements to planned tests. It runs no tests and claims no results.",
    markdownScope: "Countertop beverage dispenser · ERS rev D · DVP&R coverage for the DVT build.",
    provenance: "All requirements, test plans, results and bench details are fictional. No test was run for this example.",
    markdownTitle: "DVP&R · DVT coverage check",
    downloadPrefix: "dvt-coverage",
    pending: "Test-lead review pending",
    promptTask: "Map each ERS rev D requirement to the tests in the submitted DVP&R. Mark each one covered, partial or no test. Draft a test procedure with an acceptance criterion for every gap, and a pytest outline for the OTA rollback test. Flag any result from a superseded build. Do not claim a test ran.",
    scenarios: dvtScenarios,
    records: dvtRecords,
    artifact: () => ({ label: "T-08 · draft pytest", language: "python", code: dvtScript }),
  },
  change: {
    kind: "change",
    anchor: "eco-impact",
    stage: "Build",
    sectionLabel: "03 / Build · ECO impact",
    toolbarLabel: "ECO-17",
    from: "EVT",
    to: "DVT",
    reportTitle: "Can we reuse the EVT test?",
    reportSubtitle: "Connector seating · TE 1746062-1",
    pickerLegend: "Received housing",
    sourcesLabel: "ECO impact source records",
    findingId: "T3 · Connector seating",
    stableTitle: "T8 · Display formatting",
    stableSummary: "Reuse candidate. Same SIL setup, UI build and criterion.",
    stableMarkdownHeading: "Unchanged finding",
    stableMarkdown: "T8 remains a reuse candidate for display formatting in SIL. TR-16-T8 and DVPR-4 row 8 record the same UI build and test conditions. The firmware RE confirms the build identity and records the reuse decision. This says nothing about operation on assembled hardware.",
    scope: "The supplier notice is public. Builds, tests and receiving records are fictional. This review covers two test results and gives no release authorization.",
    markdownScope: "Countertop appliance A · Variant US-1 · EVT → DVT · Connector seating and display-formatting evidence only.",
    provenance: "The supplier notice is public. All local builds, receiving records, requirements, tests and decisions are fictional.",
    markdownTitle: "ECO-17 · ECO impact assessment",
    downloadPrefix: "eco-17",
    pending: "RE decision pending",
    promptTask: "ECO-17 moves countertop appliance A from the EVT build to DVT. Decide whether the EVT results for T3 connector seating and T8 display formatting can be reused for DVT. Check the supplier PCN, part identity, receiving record and DVP&R.",
    scenarios: changeScenarios,
    records: changeRecords,
  },
  ncr: {
    kind: "ncr",
    anchor: "ncr-disposition",
    stage: "Build",
    sectionLabel: "04 / Build · NCR disposition",
    toolbarLabel: "NCR-58",
    from: "EVT",
    to: "DVT",
    reportTitle: "Does the EVT disposition apply?",
    reportSubtitle: "Decorative label · 1.4 mm offset",
    pickerLegend: "Applicable spec",
    sourcesLabel: "NCR disposition source records",
    findingId: "NCR-58 · Disposition",
    stableTitle: "NCR-58 · Recorded defect",
    stableSummary: "1.4 mm offset on DVT units. MRB decision open.",
    stableMarkdownHeading: "Unchanged record",
    stableMarkdown: "NCR-58 records a 1.4 mm decorative-label offset on DVT units. The MRB decision is open. No disposition, deviation, rework instruction or closure is supplied.",
    scope: "All records are fictional. This example covers decorative-label position only. It sets no rework method, deviation or functional conclusion.",
    markdownScope: "Countertop beverage dispenser · Variant US-1 · NCR-41 on EVT compared with NCR-58 on DVT · Decorative-label position only.",
    provenance: "All records in this decorative-label example are fictional. No functional safety conclusion is covered.",
    markdownTitle: "NCR-58 · Draft MRB disposition",
    downloadPrefix: "ncr-58",
    pending: "MRB decision pending",
    promptTask: "NCR-58 reports a 1.4 mm decorative-label offset on DVT units. Decide whether MRB-41, the earlier use-as-is disposition, applies. Use only the spec that applies to DVT.",
    scenarios: ncrScenarios,
    records: ncrRecords,
    referenceAliases: {
      "SPEC-7": "SPEC-APPL",
      "SPEC-6 · applicability record": "SPEC-APPL",
      "Current spec · missing": "SPEC-APPL",
    },
  },
};

export const reviewOrder: ReviewKind[] = ["sim", "dvt", "change", "ncr"];

export function sourceReferenceId(example: ReviewExample, reference: string) {
  const record = example.referenceAliases?.[reference] ?? reference.split(" · ")[0];
  return `${example.kind}-${record.toLowerCase()}`;
}

function readoutMarkdown(scenario: ReviewScenario) {
  if (scenario.sim) {
    return [
      "## Margins",
      "",
      `Geometry — ${scenario.sim.geometry} · Mesh — ${scenario.sim.mesh}`,
      "",
      "| Load case | Peak stress | MS |",
      "| --- | --- | --- |",
      ...scenario.sim.loads.map(load => `| ${load.id} · ${load.label} | ${load.stressMpa === null ? "Not analyzed" : `${load.stressMpa} MPa`} | ${load.stressMpa === null ? "—" : formatMargin(marginOfSafety(load.stressMpa))} |`),
      "",
    ];
  }
  if (scenario.coverage) {
    const label = { covered: "Covered", partial: "Partial", none: "No test" } as const;
    return [
      "## Coverage",
      "",
      "| Requirement | Tests | Status |",
      "| --- | --- | --- |",
      ...scenario.coverage.map(row => `| ${row.req} · ${row.requirement} | ${row.tests ?? "—"} | ${label[row.status]} |`),
      "",
    ];
  }
  return [];
}

export function reviewMarkdown(kind: ReviewKind, scenario: ReviewScenario) {
  const example = reviewExamples[kind];
  const records = example.records(scenario);
  const artifact = example.artifact?.(scenario);
  return [
    `# ${example.markdownTitle}`,
    "",
    "Illustrative expected output · Xpectra product preview · Example version 2.0",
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
    ...readoutMarkdown(scenario),
    "## Draft finding",
    "",
    `**${scenario.status}**`,
    "",
    scenario.title,
    scenario.explanation,
    "",
    `Action item — ${scenario.nextStep}`,
    `Suggested owner — ${scenario.owner}`,
    `References — ${scenario.references.join(" · ")}`,
    "",
    `## ${example.stableMarkdownHeading}`,
    "",
    example.stableMarkdown,
    "",
    ...(artifact ? [`## ${artifact.label}`, "", `\`\`\`${artifact.language}`, artifact.code, "```", ""] : []),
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
    "Responsible engineer — ____________________",
    "Decision and supporting evidence — ____________________",
    "Date — ____________________",
    "Approval — ____________________",
    "",
    "Reopen this draft if the applicable revision, requirement or evidence changes. No release authorization is provided.",
    "",
  ].join("\n");
}

/** A self-contained prompt for the visitor's own assistant. It never contains the expected finding. */
export function reviewPrompt(kind: ReviewKind, scenario: ReviewScenario) {
  const example = reviewExamples[kind];
  return [
    `# ${example.markdownTitle}`,
    "",
    "You are drafting an engineering review for a hardware team. The responsible engineer makes every decision.",
    "",
    "## Task",
    "",
    example.promptTask,
    "",
    "## Rules",
    "",
    "- Use only the records below. Cite the record ID for every factual claim.",
    "- Keep unknowns unknown. Do not guess a revision, load case, lot, limit or result.",
    "- Separate what the records show from what still needs checking.",
    "- Do not approve, close or release anything.",
    "",
    "## Output",
    "",
    "1. Status and a one-sentence finding.",
    "2. Explanation with record IDs.",
    "3. Action item and its owner.",
    "4. Evidence that is unchanged by this review.",
    "5. Open questions.",
    "",
    "## Records (fictional, except any cited public supplier notice)",
    "",
    ...example.records(scenario).flatMap(record => [
      `### ${record.id} · ${record.label}`, "", record.body,
      ...(record.href ? [`Public source: ${record.href}`] : []), "",
    ]),
  ].join("\n");
}
