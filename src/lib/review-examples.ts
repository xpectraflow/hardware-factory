export type ReviewTone = "open" | "review" | "conflict";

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

export function reviewMarkdown(kind: "change" | "issue", scenario: ReviewScenario) {
  const change = kind === "change";
  const records = change ? changeRecords(scenario) : issueRecords(scenario);
  return [
    `# ${change ? "ECO-17 · Engineering change review" : "ISSUE-58 · Draft issue disposition"}`,
    "",
    "Illustrative expected output · Xpectra product preview · Example version 1.0",
    "",
    "This is a predefined development example. No live model was run. It does not establish customer results, a model benchmark or product conformity.",
    change
      ? "The supplier notice is public. All local builds, receiving records, requirements, tests and decisions are fictional."
      : "All records in this decorative-label example are fictional. No functional safety conclusion is covered.",
    "",
    "## Scope",
    "",
    change
      ? "Countertop appliance A · Variant US-1 · B16 → B17 · Connector seating and display-formatting evidence only."
      : "Countertop beverage dispenser · Variant US-1 · ISSUE-41 on B16 compared with ISSUE-58 on B17 · Decorative-label position only.",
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
    change ? "## Unchanged finding" : "## Unchanged record",
    "",
    change
      ? "T8 remains a reuse candidate for display formatting in simulation. TEST-16-T8 and PLAN-4 row 8 record the same UI build and test conditions. A firmware reviewer must confirm the identity and record the reuse decision. This establishes nothing about operation on assembled hardware."
      : "ISSUE-58 records a 1.4 mm decorative-label offset on B17. The issue remains open for a quality review. No approval, waiver, rework instruction or closure is supplied.",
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
