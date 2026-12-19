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

test("the homepage FEA preview flags the wrong revision and computes each margin", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI for hardware development.");
  await expect(page.locator("main")).toContainText("Design · Simulation · Test · Build");
  const preview = page.getByRole("article", { name: "Is this FEA ready for design review?", exact: true });
  await expect(preview.getByRole("radio")).toHaveCount(3);
  const margins = preview.getByRole("table");
  for (const [scenario, finding, status, lc1, lc2, geometry] of [
    ["Rev B · LC1 only", "SIM-7 doesn’t cover rev C.", "Wrong revision", "+0.36", "Not analyzed", "Rev B · 3.0 mm"],
    ["Rev C · LC1 + LC2", "LC1 margin is −0.06 on rev C.", "Negative margin", "−0.06", "+0.05", "Rev C · 2.5 mm"],
    ["Rev D · rib added", "Both margins are positive on rev D.", "Ready for RE review", "+0.21", "+0.36", "Rev D · rib"],
  ]) {
    const choice = preview.getByRole("radio", { name: scenario, exact: true });
    await choice.press("Space");
    await expect(choice).toBeChecked();
    await expect(preview.getByRole("heading", { name: finding, exact: true })).toBeVisible();
    await expect(preview).toContainText(status);
    await expect(preview).toContainText(geometry);
    await expect(margins.getByRole("row", { name: /LC1/ })).toContainText(lc1);
    await expect(margins.getByRole("row", { name: /LC2/ })).toContainText(lc2);
    await expect(preview.getByText("LC1 40 N belt · LC2 3 g drop · FS 1.5 on a 240 MPa allowable.", { exact: true })).toBeVisible();
    await expect(preview).toContainText("RE review pending");
  }
  await preview.getByRole("radio", { name: "Rev D · rib added", exact: true }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(preview.getByRole("radio", { name: "Rev C · LC1 + LC2", exact: true })).toBeChecked();
  await expect(margins.getByRole("row", { name: /LC1/ })).toContainText("171 MPa");
  await page.keyboard.press("ArrowLeft");
  await expect(preview.getByRole("radio", { name: "Rev B · LC1 only", exact: true })).toBeChecked();
  await expect(margins.getByRole("row", { name: /LC2/ })).toContainText("Not analyzed");
  await expect(preview).not.toContainText("−0.06");
  await expect(preview.getByRole("link", { name: "Inspect the analysis" })).toHaveAttribute("href", "/review#sim-review");
  await expect(preview.getByText("Example", { exact: true })).toBeVisible();
  await expect(page.locator(".nav-progress")).toHaveAttribute("data-state", "idle");
  await expect(page.locator("main")).not.toContainText(/RUN-4\d|calibration|kPa/i);
});

test("lifecycle tabs cover design, simulation, test and build", async ({ page }) => {
  await page.goto("/#workflows");
  const workflows = page.locator("#workflows");
  await expect(workflows.getByRole("heading", { level: 2 })).toHaveText(/From requirements\s*to first article\./);
  await expect(workflows.getByRole("radio")).toHaveCount(4);
  await expect(workflows.getByRole("radio", { name: "Design", exact: true })).toBeChecked();
  for (const [stage, finding, job, link, href] of [
    ["Design", "Rev C flips the decision: 3.20 ms against a 3.00 ms budget.", "Drawing and BOM checks", "Open the trade study", "/example"],
    ["Simulate", "SIM-7 ran on rev B. Rev C is 0.5 mm thinner.", "Margin-of-safety tables", "Open the FEA review", "/review#sim-review"],
    ["Test", "REQ-11 and REQ-14 have no test.", "Test automation", "Open the DVT check", "/review#dvt-coverage"],
    ["Build", "Confirm the housing lot before reusing the EVT seating test.", "NCR dispositions", "Open the ECO", "/review#eco-impact"],
  ]) {
    await workflows.getByRole("radio", { name: stage, exact: true }).press("Space");
    await expect(workflows.getByRole("radio", { name: stage, exact: true })).toBeChecked();
    await expect(workflows.getByRole("heading", { name: finding, exact: true })).toBeVisible();
    await expect(workflows.getByText(job, { exact: true })).toBeVisible();
    await expect(workflows.getByRole("link", { name: link })).toHaveAttribute("href", href);
    await expect(workflows).toContainText("Action item");
  }
  await expect(workflows.getByRole("button", { name: /copy/i })).toHaveCount(0);
});

test("evaluation cases catch a superseded rev, a missing load case and equivalent units", async ({ page }) => {
  await page.goto("/#evaluations");
  const evaluation = page.locator("#evaluations");
  await expect(evaluation.getByRole("radio")).toHaveCount(3);
  for (const [scenario, decision, evidence] of [
    ["Superseded rev", "The wrong rev flips the answer", "2.90 ms"],
    ["Missing load case", "A positive margin isn’t coverage", "3 g drop shock"],
    ["Equivalent units", "No dimensional change", "2,000 μm"],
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
