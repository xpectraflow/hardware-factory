import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import {
  coverageCounts, dvtScenarios, formatMargin, marginOfSafety, reviewExamples, reviewOrder, reviewPrompt, sourceReferenceId,
} from "../src/lib/review-examples";

test("margins, coverage counts and source anchors are consistent", () => {
  expect([118, 171, 152, 132].map(marginOfSafety)).toEqual([0.36, -0.06, 0.05, 0.21]);
  expect(formatMargin(-0.06)).toBe("−0.06");
  expect(formatMargin(0.36)).toBe("+0.36");
  expect(dvtScenarios.map(scenario => coverageCounts(scenario.coverage!))).toEqual([
    { covered: 2, partial: 1, none: 3 },
    { covered: 3, partial: 1, none: 2 },
    { covered: 6, partial: 0, none: 0 },
  ]);
  for (const kind of reviewOrder) {
    const example = reviewExamples[kind];
    const initial = example.records(example.scenarios[0]);
    for (const scenario of example.scenarios) {
      const records = example.records(scenario);
      // One supplied record changes per scenario; every other record stays fixed.
      expect(records.filter((record, index) => record.body !== initial[index].body).length).toBeLessThanOrEqual(1);
      const anchors = records.map(record => `${kind}-${record.id.toLowerCase()}`);
      for (const reference of scenario.references) expect(anchors).toContain(sourceReferenceId(example, reference));
    }
  }
});

test("the FEA review flags the wrong revision, recomputes margins and links every source", async ({ page }) => {
  await page.goto("/review");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Simulate. Test. Build.");
  const navigation = page.getByRole("navigation", { name: "Example reviews", exact: true });
  await expect(navigation.getByRole("link")).toHaveCount(4);
  await expect(navigation.getByRole("link").first()).toHaveAttribute("href", "#sim-review");
  await expect(page.locator("main section[id]").first()).toHaveAttribute("id", "sim-review");
  await expect(page.getByRole("link", { name: "sensor trade study", exact: true })).toHaveAttribute("href", "/example");
  await expect(page.locator("main details")).toHaveCount(8);
  for (const disclosure of await page.locator("main details").all()) await expect(disclosure).not.toHaveAttribute("open");

  const section = page.locator("#sim-review");
  const report = section.getByRole("article", { name: "Is this FEA ready for design review?", exact: true });
  await expect(report.getByRole("radio", { name: "Rev B · LC1 only", exact: true })).toBeChecked();
  await expect(report.getByRole("heading", { name: "SIM-7 doesn’t cover rev C.", exact: true })).toBeVisible();
  await expect(report.getByText("Re-solve on rev C with LC1, LC2 and a mesh study.", { exact: true })).toBeVisible();
  const details = report.locator("details");
  await details.locator("summary").press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await expect(report).toContainText("118 × (3.0/2.5)² ≈ 170 MPa");
  await expect(report).toContainText("That is an estimate, not a result.");
  const script = report.locator("figure").filter({ hasText: "Margin check · draft Python" });
  await expect(script).toContainText('peaks = {"LC1": 118}');
  await expect(script).toContainText('missing = ["LC2"]');

  await section.getByRole("radio", { name: "Rev C · LC1 + LC2", exact: true }).press("Space");
  await expect(report.getByRole("heading", { name: "LC1 margin is −0.06 on rev C.", exact: true })).toBeVisible();
  await expect(report.getByRole("table").getByRole("row", { name: /LC2/ })).toContainText("+0.05");
  await expect(script).toContainText('peaks = {"LC1": 171, "LC2": 152}');
  await expect(script).not.toContainText("missing");
  await expect(report).toContainText("Rev C does not meet REQ-12 under LC1.");

  const sources = section.locator("details").filter({ has: page.locator("summary", { hasText: "Source records" }) });
  const reference = report.getByRole("link", { name: "SIM-REPORT", exact: true });
  const record = page.locator("#sim-sim-report");
  await reference.click();
  await expect(page).toHaveURL(/#sim-sim-report$/);
  await expect(sources).toHaveAttribute("open", "");
  await expect(record).toContainText("Peak von Mises 171 MPa for LC1");
  await expect(record).toBeInViewport();
  await expect(record).toBeFocused();
  await expect(section.getByRole("complementary").locator("ol > li")).toHaveCount(6);

  // A repeated reference click must reopen the sources even when the hash does not change.
  await sources.locator("summary").press("Enter");
  await expect(sources).not.toHaveAttribute("open");
  await reference.click();
  await expect(sources).toHaveAttribute("open", "");
  await expect(record).toBeInViewport();
  await expect(record).toBeFocused();

  await expect(page.locator("#dvt-coverage").getByRole("radio", { name: "Rev A · EVT plan", exact: true })).toBeChecked();
  await expect(page.locator("#eco-impact").getByRole("radio", { name: "Lot unknown", exact: true })).toBeChecked();
  await expect(page.locator("#ncr-disposition").getByRole("radio", { name: "Revised limit", exact: true })).toBeChecked();
});

test("the DVT check counts coverage gaps per DVP&R revision and drafts the missing test", async ({ page }) => {
  await page.goto("/review#dvt-coverage");
  const section = page.locator("#dvt-coverage");
  const report = section.getByRole("article", { name: "Does every requirement have a test?", exact: true });
  const coverage = report.getByRole("list", { name: "Requirement coverage" });
  await expect(coverage.getByRole("listitem")).toHaveCount(6);
  for (const [label, title, summary, req14] of [
    ["Rev A · EVT plan", "Three requirements have no test.", "Covered 2 · Partial 1 · No test 3", "No test"],
    ["Rev B · DVT draft", "REQ-11 and REQ-14 have no test.", "Covered 3 · Partial 1 · No test 2", "No test"],
    ["Rev C · gaps closed", "Every requirement maps to a test.", "Covered 6 · Partial 0 · No test 0", "T-08"],
  ]) {
    await section.getByRole("radio", { name: label, exact: true }).press("Space");
    await expect(report.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(report).toContainText(summary);
    await expect(coverage.getByRole("listitem").filter({ hasText: "REQ-14" })).toContainText(req14);
    await expect(report.getByText("EVT housing result. Repeat on DVT units (ECO-31).", { exact: true })).toBeVisible();
  }
  await expect(coverage.getByRole("listitem").filter({ hasText: "REQ-3" })).toContainText("T-01 · T-07");
  await report.locator("details summary").press("Enter");
  const script = report.locator("figure").filter({ hasText: "T-08 · draft pytest" });
  await expect(script).toContainText("def test_ota_rolls_back_after_failed_boot(dut):");
  await expect(script).toContainText("draft test, not executed");
  await expect(report).toContainText("Mapped means planned with an acceptance criterion.");
});

for (const [sectionId, recordId, fact] of [
  ["sim-review", "sim-mat-3", "Design yield allowable 240 MPa"],
  ["dvt-coverage", "dvt-ers-d", "REQ-14 OTA rolls back after a failed boot."],
  ["eco-impact", "change-pcn-26-268781", "Part 1746062-1 is listed."],
  ["ncr-disposition", "ncr-spec-appl", "The maximum label offset is 1.0 mm."],
]) {
  test(`a direct ${sectionId} source fragment reveals only its evidence`, async ({ page }) => {
    await page.goto(`/review#${recordId}`);
    const section = page.locator(`#${sectionId}`);
    const sources = section.locator("details").filter({ has: page.locator("summary", { hasText: "Source records" }) });
    const record = page.locator(`#${recordId}`);
    await expect(sources).toHaveAttribute("open", "");
    await expect(record).toContainText(fact);
    await expect(record).toBeInViewport();
    await expect(page.locator("main details[open]")).toHaveCount(1);
  });
}

test("FEA and DVT downloads carry the scenario, the readout and the draft script", async ({ page }) => {
  await page.goto("/review");
  const groups = [
    {
      section: "#sim-review", prefix: "xpectra-brk-4-fea", records: ["REQ-12", "MAT-3", "CAD-4", "FEA-SETUP", "SIM-REPORT", "SCOPE-12"],
      cases: [
        ["Rev B · LC1 only", "rev-b", "SIM-7 doesn’t cover rev C.", "| LC2 · Drop shock · 3 g | Not analyzed | — |", 'missing = ["LC2"]'],
        ["Rev C · LC1 + LC2", "rev-c", "LC1 margin is −0.06 on rev C.", "| LC1 · Belt tension · 40 N | 171 MPa | −0.06 |", 'peaks = {"LC1": 171, "LC2": 152}'],
        ["Rev D · rib added", "rev-d", "Both margins are positive on rev D.", "| LC1 · Belt tension · 40 N | 132 MPa | +0.21 |", 'peaks = {"LC1": 132, "LC2": 118}'],
      ],
    },
    {
      section: "#dvt-coverage", prefix: "xpectra-dvt-coverage", records: ["ERS-D", "DVPR-12", "TR-EVT", "ECO-31", "BENCH-2", "SCOPE-D"],
      cases: [
        ["Rev A · EVT plan", "rev-a", "Three requirements have no test.", "| REQ-16 · Door interlock stops the pump ≤ 100 ms | — | No test |", "def test_ota_rolls_back_after_failed_boot(dut):"],
        ["Rev B · DVT draft", "rev-b", "REQ-11 and REQ-14 have no test.", "| REQ-16 · Door interlock stops the pump ≤ 100 ms | T-06 | Covered |", "def test_ota_rolls_back_after_failed_boot(dut):"],
        ["Rev C · gaps closed", "rev-c", "Every requirement maps to a test.", "| REQ-14 · OTA rolls back after a failed boot | T-08 | Covered |", "def test_ota_rolls_back_after_failed_boot(dut):"],
      ],
    },
  ];
  for (const group of groups) {
    const section = page.locator(group.section);
    for (const [label, id, finding, row, script] of group.cases) {
      await section.getByRole("radio", { name: label, exact: true }).press("Space");
      const event = page.waitForEvent("download");
      await section.getByRole("button", { name: "Download this draft", exact: true }).click();
      const download = await event;
      expect(download.suggestedFilename()).toBe(`${group.prefix}-${id}.md`);
      const contents = await readFile(await download.path(), "utf8");
      expect(contents).toContain(`Selected scenario — ${label}`);
      expect(contents).toContain(finding);
      expect(contents).toContain(row);
      expect(contents).toContain(script);
      expect(contents).toContain("No live model was run.");
      expect(contents).toContain("Responsible engineer — ____________________");
      expect(contents).toContain("Approval — ____________________");
      expect((contents.match(/^### /gm) || []).length).toBe(group.records.length);
      for (const record of group.records) expect(contents).toContain(`### ${record} ·`);
      await expect(section.getByRole("button", { name: "Downloaded .md", exact: true })).toBeVisible();
    }
  }
});

test("assistant prompts carry the selected records but never the expected finding", async ({ page, browserName }) => {
  for (const kind of reviewOrder) {
    for (const scenario of reviewExamples[kind].scenarios) {
      const prompt = reviewPrompt(kind, scenario);
      expect(prompt).toContain(scenario.fact);
      expect(prompt).not.toContain(scenario.title);
      expect(prompt).not.toContain(scenario.nextStep);
      expect(prompt).toContain("Do not approve, close or release anything.");
    }
  }
  if (browserName === "chromium") await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  else await page.addInitScript(() => {
    let value = "";
    Object.defineProperty(navigator, "clipboard", { value: { async writeText(text: string) { value = text; }, async readText() { return value; } } });
  });
  await page.goto("/review#eco-impact");
  const section = page.locator("#eco-impact");
  await section.getByRole("radio", { name: "Changed housing", exact: true }).press("Space");
  await section.getByRole("button", { name: "Copy prompt", exact: true }).click();
  await expect(section.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("### PCN-26-268781");
  expect(copied).toContain("The supplier lot record confirms the DVT parts have the changed housing geometry.");
  expect(copied).not.toContain("The EVT seating test doesn’t cover this housing.");
  const hint = section.getByText("Run it yourself", { exact: false });
  await expect(hint.getByRole("link", { name: "ChatGPT", exact: true })).toHaveAttribute("rel", /\bnoreferrer\b/);
  await expect(hint.getByRole("link", { name: "Claude", exact: true })).toHaveAttribute("target", "_blank");
});
