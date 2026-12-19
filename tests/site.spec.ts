import { test, expect, type Page } from "@playwright/test";

async function enableClipboard(page: Page, browserName: string) {
  if (browserName === "chromium") {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    return;
  }
  await page.addInitScript(() => {
    let value = "";
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text: string) { value = text; },
        async readText() { return value; },
      },
    });
  });
}

test("the homepage preview checks calibration and preserves the test setup", async ({ page }) => {
  await page.goto("/");
  const preview = page.getByRole("article", { name: "What changed between these runs?", exact: true });
  await expect(preview.getByRole("radio")).toHaveCount(3);
  for (const [scenario, finding, reading] of [
    ["Calibration missing", "Calibration needed", "Unknown"],
    ["Same calibration", "+2.0 kPa +10.0%", "22.0 kPa"],
    ["Revised calibration", "+3.1 kPa +15.5%", "23.1 kPa"],
  ]) {
    const choice = preview.getByRole("radio", { name: scenario, exact: true });
    await choice.press("Space");
    await expect(choice).toBeChecked();
    await expect(preview.getByRole("heading", { name: finding, exact: true })).toBeVisible();
    await expect(preview.getByRole("definition").first()).toHaveText("20.0 kPa");
    await expect(preview.getByRole("definition").nth(1)).toHaveText(reading);
    for (const setup of ["PS-17", "HW C", "FW 1.3", "FX-2", "Same test conditions"]) {
      await expect(preview.getByText(setup, { exact: true })).toBeVisible();
    }
    await expect(preview).toContainText("Test-owner review pending");
  }
  await expect(preview.getByText("Calibration changed: 10.0 → 10.5 kPa/V.", { exact: true })).toBeVisible();
  await preview.getByRole("radio", { name: "Revised calibration", exact: true }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(preview.getByRole("radio", { name: "Same calibration", exact: true })).toBeChecked();
  await expect(preview.getByRole("heading", { name: "+2.0 kPa +10.0%", exact: true })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(preview.getByRole("radio", { name: "Calibration missing", exact: true })).toBeChecked();
  await expect(preview.getByRole("heading", { name: "Calibration needed", exact: true })).toBeVisible();
  await expect(preview.getByRole("definition").nth(1)).toHaveText("Unknown");
  await expect(preview).not.toContainText("+10.0%");
  await expect(preview).not.toContainText("+15.5%");
  await expect(preview.getByRole("link", { name: "Inspect records" })).toHaveAttribute("href", "/review#test-comparison");
  await expect(preview.getByText("Example", { exact: true })).toBeVisible();
  await expect(page.locator(".nav-progress")).toHaveAttribute("data-state", "idle");
});

test("workflow selection shows the records, draft and human decision for each job", async ({ page }) => {
  await page.goto("/#workflows");
  const workflows = page.locator("#workflows");
  await expect(workflows.getByRole("radio")).toHaveCount(3);
  await expect(workflows.getByRole("radio", { name: "Test run comparison", exact: true })).toBeChecked();
  await expect(workflows).toContainText("Confirm the calibration before comparing pressure.");
  await expect(workflows.getByRole("link", { name: "Inspect the test comparison" })).toHaveAttribute("href", "/review#test-comparison");
  await workflows.getByRole("radio", { name: "Recurring issue disposition", exact: true }).press("Space");
  await expect(workflows.getByRole("heading", { name: "The 1.4 mm offset exceeds the current limit." })).toBeVisible();
  await expect(workflows).toContainText("ISSUE-58");
  await expect(workflows).toContainText("SPEC-7");
  await workflows.getByText("Scope notes", { exact: true }).press("Enter");
  await expect(workflows.getByText("Approval, waiver and closure remain open.", { exact: false })).toBeVisible();
  await expect(workflows.getByRole("link", { name: "Inspect the issue disposition" })).toHaveAttribute("href", "/review#issue-disposition");
  await workflows.getByRole("radio", { name: "Engineering change review", exact: true }).press("Space");
  await expect(workflows.getByRole("heading", { name: "Confirm the lot before reusing the seating result." })).toBeVisible();
  await expect(workflows).toContainText("RCV-17 · line 3");
  await expect(workflows.locator("details")).not.toHaveAttribute("open");
  await workflows.getByText("Scope notes", { exact: true }).press("Enter");
  await expect(workflows.getByText("T8: simulation evidence remains a reuse candidate.", { exact: true })).toBeVisible();
  await expect(workflows.getByRole("link", { name: "Inspect the change review" })).toHaveAttribute("href", "/review#change-review");
  await expect(workflows).toContainText("Coming next");
  await expect(workflows.getByRole("button", { name: /copy/i })).toHaveCount(0);
});

test("evaluation cases distinguish a changed limit, equivalent units and missing evidence", async ({ page }) => {
  await page.goto("/#evaluations");
  const evaluation = page.locator("#evaluations");
  await expect(evaluation.getByRole("radio")).toHaveCount(3);
  for (const [scenario, decision, evidence] of [
    ["Changed limit", "Prior pass is insufficient", "95 ms"],
    ["Equivalent units", "No dimensional change", "2,000 μm"],
    ["Missing fixture", "Ask for the missing record", "Two fixtures"],
  ]) {
    await evaluation.getByRole("radio", { name: scenario, exact: true }).press("Space");
    await expect(evaluation.getByRole("heading", { name: decision, exact: true })).toBeVisible();
    await expect(evaluation).toContainText(evidence);
    await expect(evaluation).toContainText("Expected");
    await expect(evaluation).toContainText("Incorrect");
  }
  await expect(evaluation).toContainText("No published results yet.");
  await expect(evaluation).toContainText("Expected vs incorrect answer, per case");
  await expect(evaluation.getByRole("link", { name: "Evaluation method", exact: true })).toHaveAttribute("href", "/evaluation");
});

test("the educational worksheet includes the key and its copied prompt leaves it out", async ({ page, browserName }) => {
  await enableClipboard(page, browserName);
  await page.goto("/example");
  await page.getByRole("button", { name: "Copy prompt", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain("## Source records");
  expect(prompt).not.toContain("Neither sensor is ready");
  const response = await page.request.get("/example/s2-review.md");
  expect(response.headers()["content-type"]).toContain("text/markdown");
  const worksheet = await response.text();
  expect(worksheet).toContain(prompt);
  expect(worksheet).toContain("## Answer key");
});

test("three scorecard attempts are independent and a critical error overrides 10/10", async ({ page }) => {
  await page.goto("/example");
  await page.getByText("Reveal the answer key").click();
  const checks = page.getByRole("checkbox");
  const score = page.locator("output");
  for (let i = 0; i < 3; i++) {
    for (const check of (await checks.all()).slice(0, i === 1 ? 10 : 9)) await check.check();
    await page.getByText(i === 1 ? "Yes, fail this attempt" : "No critical errors").click();
    await expect(score).toContainText(i === 1 ? "Fail · Critical error" : "Pass");
    if (i < 2) await page.getByText("Next unscored attempt").click();
  }
  await expect(page.getByText("2 of 3 attempts passed")).toBeVisible();
  await page.getByText("Reset this attempt").click();
  await expect(page.locator("input[type=checkbox]:checked")).toHaveCount(0);
  await page.getByRole("button", { name: /Attempt 2/ }).click();
  await expect(page.locator("input[type=checkbox]:checked")).toHaveCount(10);
});
