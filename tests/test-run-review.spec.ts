import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { calibrations, compareTestRuns, reviewExamples, reviewPrompt, sourceReferenceId } from "../src/lib/review-examples";

test("test-run conversion preserves an unknown calibration and computes both explicit mappings", () => {
  expect(compareTestRuns(null)).toEqual({ baselineKpa: 20, currentKpa: null, deltaKpa: null, percentChange: null });
  expect(compareTestRuns(calibrations.same)).toEqual({ baselineKpa: 20, currentKpa: 22, deltaKpa: 2, percentChange: 10 });
  expect(compareTestRuns(calibrations.revised)).toEqual({ baselineKpa: 20, currentKpa: 23.1, deltaKpa: 3.1, percentChange: 15.5 });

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
  await expect(page.getByText("Fictional records · Copy any example into ChatGPT or Claude", { exact: true })).toBeVisible();

  const section = page.locator("#test-comparison");
  const report = section.getByRole("article", { name: "What changed between these runs?", exact: true });
  const details = report.locator("details");
  const sources = section.locator("details").filter({ has: page.locator("summary", { hasText: "Source records" }) });
  await expect(page.locator("main details")).toHaveCount(6);
  for (const disclosure of await page.locator("main details").all()) {
    await expect(disclosure).not.toHaveAttribute("open");
  }
  await expect(section.getByRole("radio")).toHaveCount(3);
  const missing = section.getByRole("radio", { name: "Calibration missing", exact: true });
  await expect(missing).toBeChecked();
  await expect(report.getByRole("heading", { name: "Calibration needed", exact: true })).toBeVisible();
  await expect(report.getByRole("definition").first()).toHaveText("20.0 kPa");
  await expect(report.getByRole("definition").nth(1)).toHaveText("Unknown");
  await expect(report.getByText("Confirm the calibration assigned to RUN-42.", { exact: true })).toBeVisible();
  await expect(report.getByText("RUN-41 converts to 20.0 kPa under CAL-A.", { exact: false })).toBeHidden();
  await details.locator("summary").press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await expect(report.getByText("RUN-41 converts to 20.0 kPa under CAL-A.", { exact: false })).toBeVisible();
  await expect(report).toContainText("RUN-41 converts to 20.0 kPa under CAL-A.");
  await expect(report).toContainText("Leave its pressure and the pressure difference unresolved.");
  await expect(report).not.toContainText("22.0 kPa");
  await expect(report).not.toContainText("23.1 kPa");
  await expect(report).not.toContainText("+10.0%");
  await expect(report).not.toContainText("+15.5%");
  await details.locator("summary").press("Space");
  await expect(details).not.toHaveAttribute("open");
  await details.locator("summary").press("Enter");
  await sources.locator("summary").press("Space");
  await expect(sources).toHaveAttribute("open", "");
  await expect(section.getByRole("complementary").locator("ol > li")).toHaveCount(7);
  await expect(section.getByRole("complementary")).toContainText("100 Hz sampling and the same 10-second averaging window");
  await sources.locator("summary").press("Enter");
  await expect(sources).not.toHaveAttribute("open");

  // Native radio navigation changes the supplied calibration while retaining the run conditions.
  await missing.focus();
  await page.keyboard.press("ArrowRight");
  await expect(section.getByRole("radio", { name: "Same calibration", exact: true })).toBeChecked();
  await expect(report.getByRole("heading", { name: "+2.0 kPa +10.0%", exact: true })).toBeVisible();
  await expect(report.getByRole("definition").nth(1)).toHaveText("22.0 kPa");
  await expect(report).toContainText("RUN-42 converts from 2.2 V to 22.0 kPa.");
  await page.keyboard.press("ArrowRight");
  await expect(section.getByRole("radio", { name: "Revised calibration", exact: true })).toBeChecked();
  await expect(report.getByRole("heading", { name: "+3.1 kPa +15.5%", exact: true })).toBeVisible();
  await expect(report.getByRole("definition").nth(1)).toHaveText("23.1 kPa");
  await expect(report.getByText("Calibration changed: 10.0 → 10.5 kPa/V.", { exact: true })).toBeVisible();
  await expect(report).toContainText("RUN-42 uses CAL-B and converts from 2.2 V to 23.1 kPa.");
  await expect(report).toContainText("would understate the change as +2.0 kPa");
  await expect(report).toContainText("neither pass/fail nor the physical cause");
  for (const setup of ["PS-17", "HW C", "FW 1.3", "FX-2", "Same test conditions"]) {
    await expect(report.getByText(setup, { exact: true })).toBeVisible();
  }

  for (const link of await report.locator('a[href^="#test-"]').all()) {
    const href = await link.getAttribute("href");
    await expect(page.locator(href!)).toHaveCount(1);
  }
  const reference = report.getByRole("link", { name: "RUN-42-CAL", exact: true });
  const calibrationRecord = page.locator("#test-run-42-cal");
  await reference.click();
  await expect(page).toHaveURL(/#test-run-42-cal$/);
  await expect(sources).toHaveAttribute("open", "");
  await expect(calibrationRecord).toContainText("revised CAL-B");
  await expect(calibrationRecord).toBeInViewport();
  await expect(calibrationRecord).toBeFocused();

  // A repeated reference click must reopen a source even when the hash does not change.
  await sources.locator("summary").press("Enter");
  await expect(sources).not.toHaveAttribute("open");
  await expect(calibrationRecord).toBeHidden();
  await reference.click();
  await expect(page).toHaveURL(/#test-run-42-cal$/);
  await expect(sources).toHaveAttribute("open", "");
  await expect(calibrationRecord).toBeInViewport();
  await expect(calibrationRecord).toBeFocused();

  // Selecting the new example never changes either existing example's state.
  await expect(page.locator("#change-review").getByRole("radio", { name: "Lot unknown", exact: true })).toBeChecked();
  await expect(page.locator("#issue-disposition").getByRole("radio", { name: "Revised limit", exact: true })).toBeChecked();
});

for (const [sectionId, recordId, fact] of [
  ["test-comparison", "test-cal-a", "The 2.0 V mean therefore converts to 20.0 kPa."],
  ["change-review", "change-pcn-26-268781", "Part 1746062-1 is listed."],
  ["issue-disposition", "issue-current-spec", "The maximum permitted label offset is 1.0 mm."],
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

test("test-run downloads contain the chosen calibration and every supplied record", async ({ page }) => {
  await page.goto("/review#test-comparison");
  const section = page.locator("#test-comparison");
  const cases = [
    { label: "Calibration missing", id: "missing", fact: "No calibration applicability record is supplied for sensor PS-17 in RUN-42.", finding: "RUN-42 pressure remains unresolved." },
    { label: "Same calibration", id: "same", fact: "The applicability record assigns CAL-A to sensor PS-17 for RUN-42.", finding: "Pressure change is +2.0 kPa (+10.0%)." },
    { label: "Revised calibration", id: "revised", fact: "The applicability record assigns revised CAL-B to sensor PS-17 for RUN-42", finding: "Pressure change is +3.1 kPa (+15.5%)." },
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
      expect(contents).not.toMatch(/(?:22\.0|23\.1) kPa|\+(?:2\.0|3\.1) kPa|\+(?:10\.0|15\.5)%/);
    }
    await expect(section.getByRole("button", { name: "Downloaded .md", exact: true })).toBeVisible();
  }
});

test("assistant prompts carry the selected records but never the expected finding", async ({ page, browserName }) => {
  for (const kind of ["test", "change", "issue"] as const) {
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
  await page.goto("/review#change-review");
  const section = page.locator("#change-review");
  await section.getByRole("radio", { name: "Changed housing", exact: true }).press("Space");
  await section.getByRole("button", { name: "Copy prompt", exact: true }).click();
  await expect(section.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("### PCN-26-268781");
  expect(copied).toContain("B17 received the changed housing geometry.");
  expect(copied).not.toContain("The earlier T3 result does not cover this interface.");
  const hint = section.getByText("Run it yourself", { exact: false });
  await expect(hint.getByRole("link", { name: "ChatGPT", exact: true })).toHaveAttribute("rel", /\bnoreferrer\b/);
  await expect(hint.getByRole("link", { name: "Claude", exact: true })).toHaveAttribute("target", "_blank");
});
