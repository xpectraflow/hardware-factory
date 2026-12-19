import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { compareTestRuns, reviewExamples, sourceReferenceId } from "../src/lib/review-examples";

test("test-run conversion preserves an unknown calibration and computes both explicit mappings", () => {
  expect(compareTestRuns(null)).toEqual({ baselineKpa: 20, currentKpa: null, deltaKpa: null, percentChange: null });
  expect(compareTestRuns(10)).toEqual({ baselineKpa: 20, currentKpa: 22, deltaKpa: 2, percentChange: 10 });
  expect(compareTestRuns(20)).toEqual({ baselineKpa: 20, currentKpa: 44, deltaKpa: 24, percentChange: 120 });

  const example = reviewExamples.test;
  const initialRecords = example.records(example.scenarios[0]);
  for (const scenario of example.scenarios) {
    const records = example.records(scenario);
    expect(records.filter(record => record.id !== "RUN-42-CAL")).toEqual(initialRecords.filter(record => record.id !== "RUN-42-CAL"));
    const anchors = records.map(record => `test-${record.id.toLowerCase()}`);
    for (const reference of scenario.references) expect(anchors).toContain(sourceReferenceId(example, reference));
  }
});

test("the first review compares test runs without guessing a missing calibration", async ({ page }) => {
  await page.goto("/review");
  const navigation = page.getByRole("navigation", { name: "Example reviews", exact: true });
  await expect(navigation.getByRole("link").first()).toHaveAttribute("href", "#test-comparison");
  await expect(page.locator("main section[id]").first()).toHaveAttribute("id", "test-comparison");
  await expect(page.getByRole("main")).toContainText("three examples with nine scenarios");

  const section = page.locator("#test-comparison");
  const report = section.getByRole("article", { name: "What changed between these runs?", exact: true });
  await expect(section.getByRole("radio")).toHaveCount(3);
  await expect(section.getByRole("complementary").locator("ol > li")).toHaveCount(7);
  const missing = section.getByRole("radio", { name: "Calibration missing", exact: true });
  await expect(missing).toBeChecked();
  await expect(report.getByRole("heading", { name: "RUN-42 pressure remains unresolved.", exact: true })).toBeVisible();
  await expect(report).toContainText("RUN-41 converts to 20 kPa under CAL-A.");
  await expect(report).toContainText("Leave its pressure and the pressure difference unresolved.");
  await expect(report).not.toContainText("22 kPa");
  await expect(report).not.toContainText("44 kPa");
  await expect(report).not.toContainText("+10%");
  await expect(report).not.toContainText("+120%");

  // Native radio navigation changes the supplied calibration while retaining the run conditions.
  await missing.focus();
  await page.keyboard.press("ArrowRight");
  await expect(section.getByRole("radio", { name: "Same calibration", exact: true })).toBeChecked();
  await expect(report.getByRole("heading", { name: "Pressure change is +2 kPa (+10%).", exact: true })).toBeVisible();
  await expect(report).toContainText("RUN-42 converts from 2.2 V to 22 kPa.");
  await page.keyboard.press("ArrowRight");
  await expect(section.getByRole("radio", { name: "Revised calibration", exact: true })).toBeChecked();
  await expect(report.getByRole("heading", { name: "Pressure change is +24 kPa (+120%).", exact: true })).toBeVisible();
  await expect(report).toContainText("RUN-42 uses CAL-B and converts from 2.2 V to 44 kPa.");
  await expect(report).toContainText("neither pass/fail nor the physical cause");
  await expect(report).toContainText("PS-17 · HW C · FW 1.3 · FX-2. Same load and sampling window.");
  await expect(section.getByRole("complementary")).toContainText("100 Hz sampling and the same 10-second averaging window");

  for (const link of await report.locator('a[href^="#test-"]').all()) {
    const href = await link.getAttribute("href");
    await expect(page.locator(href!)).toHaveCount(1);
  }
  await report.getByRole("link", { name: "RUN-42-CAL", exact: true }).click();
  await expect(page).toHaveURL(/#test-run-42-cal$/);
  await expect(page.locator("#test-run-42-cal")).toContainText("revised CAL-B");

  // Selecting the new example never changes either existing example's state.
  await expect(page.locator("#change-review").getByRole("radio", { name: "Lot unknown", exact: true })).toBeChecked();
  await expect(page.locator("#issue-disposition").getByRole("radio", { name: "Revised limit", exact: true })).toBeChecked();
});

test("test-run downloads contain the chosen calibration and every supplied record", async ({ page }) => {
  await page.goto("/review#test-comparison");
  const section = page.locator("#test-comparison");
  const cases = [
    { label: "Calibration missing", id: "missing", fact: "No calibration applicability record is supplied for sensor PS-17 in RUN-42.", finding: "RUN-42 pressure remains unresolved." },
    { label: "Same calibration", id: "same", fact: "The applicability record assigns CAL-A to sensor PS-17 for RUN-42.", finding: "Pressure change is +2 kPa (+10%)." },
    { label: "Revised calibration", id: "revised", fact: "The applicability record assigns revised CAL-B to sensor PS-17 for RUN-42.", finding: "Pressure change is +24 kPa (+120%)." },
  ];
  for (const scenario of cases) {
    await section.getByRole("radio", { name: scenario.label, exact: true }).press("Space");
    const downloadEvent = page.waitForEvent("download");
    await section.getByRole("button", { name: "Download this draft", exact: true }).click();
    const download = await downloadEvent;
    expect(download.suggestedFilename()).toBe(`xpectra-run-41-run-42-${scenario.id}.md`);
    const contents = await readFile(await download.path(), "utf8");
    expect(contents).toContain(`Selected scenario — ${scenario.label}`);
    expect(contents).toContain(scenario.fact);
    expect(contents).toContain(scenario.finding);
    expect(contents).toContain("No real test data was processed.");
    expect(contents).toContain("No live model was run.");
    expect(contents).toContain("No acceptance criterion or evidence establishing a physical root cause is supplied.");
    expect(contents).toContain("Reviewer — ____________________");
    expect(contents).toContain("Approval — ____________________");
    expect((contents.match(/^### /gm) || []).length).toBe(7);
    for (const record of ["RUN-41", "RUN-42", "CONFIG-41-42", "CONDITIONS-41-42", "CAL-A", "RUN-42-CAL", "SCOPE-41-42"]) {
      expect(contents).toContain(`### ${record} ·`);
    }
    if (scenario.id === "missing") {
      expect(contents).not.toMatch(/(?:22|44) kPa|\+(?:2|24) kPa|\+(?:10|120)%/);
    }
    await expect(section.getByRole("button", { name: "Downloaded .md", exact: true })).toBeVisible();
  }
});
