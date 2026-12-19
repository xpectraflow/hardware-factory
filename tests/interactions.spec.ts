import { readFile } from "node:fs/promises";
import { test, expect, type Page } from "@playwright/test";

// Keep simulated clipboard writes in the browser tab, including when running in parallel.
async function simulateClipboard(page: Page, denied = false) {
  await page.addInitScript(reject => {
    let value = "";
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text: string) {
          if (reject) throw new DOMException("Permission denied", "NotAllowedError");
          value = text;
        },
        async readText() { return value; },
      },
    });
  }, denied);
}

test("manual clipboard fallback selects the exercise and restores focus on close", async ({ page }) => {
  await simulateClipboard(page, true);
  await page.goto("/example");
  const copy = page.getByRole("button", { name: "Copy prompt", exact: true }).first();
  for (const closeWith of ["button", "escape"]) {
    await copy.press("Enter");
    const manual = page.getByRole("dialog", { name: "Copy manually" });
    const text = manual.getByRole("textbox", { name: "Copy prompt" });
    await expect(text).toBeFocused();
    const selected = await text.evaluate((el: HTMLTextAreaElement) =>
      el.value.slice(el.selectionStart, el.selectionEnd));
    expect(selected).toContain("## Source records");
    expect(selected).toContain("S-10 C p2");
    expect(selected).not.toContain("## Answer key");
    if (closeWith === "button") await manual.getByRole("button", { name: "Close", exact: true }).click();
    else await page.keyboard.press("Escape");
    await expect(manual).toBeHidden();
    await expect(copy).toBeFocused();
  }
});

test("workflow and evaluation controls retain their selection after resizing", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/#workflows");
  const workflows = page.locator("#workflows");
  await workflows.getByRole("radio", { name: "Build", exact: true }).press("Space");
  await expect(workflows).toContainText("Confirm the housing lot before reusing the EVT seating test.");
  const evaluation = page.locator("#evaluations");
  await evaluation.getByRole("radio", { name: "Equivalent units", exact: true }).press("Space");
  await expect(evaluation).toContainText("No dimensional change");
  await page.setViewportSize({ width: 1024, height: 740 });
  await expect(workflows.getByRole("radio", { name: "Build", exact: true })).toBeChecked();
  await expect(evaluation.getByRole("radio", { name: "Equivalent units", exact: true })).toBeChecked();
  await expect(workflows.getByRole("heading", { name: "Confirm the housing lot before reusing the EVT seating test." })).toBeVisible();
});

test("full review downloads reflect all six scenarios and preserve open human decisions", async ({ page }) => {
  await page.goto("/review");
  const groups = [
    {
      section: "#eco-impact", prefix: "xpectra-eco-17", records: 6,
      unchanged: "T8 remains a reuse candidate for display formatting in SIL.",
      visibleUnchanged: "Reuse candidate. Same SIL setup, UI build and criterion.",
      cases: [
        ["Lot unknown", "unknown", "Confirm the lot before reusing T3.", "No supplier lot or housing revision is recorded."],
        ["Original housing", "original", "T3 can go to the RE for reuse.", "the DVT parts have the original housing geometry."],
        ["Changed housing", "changed", "The EVT seating test doesn’t cover this housing.", "the DVT parts have the changed housing geometry."],
      ],
    },
    {
      section: "#ncr-disposition", prefix: "xpectra-ncr-58", records: 5,
      unchanged: "NCR-58 records a 1.4 mm decorative-label offset on DVT units.",
      visibleUnchanged: "1.4 mm offset on DVT units. MRB decision open.",
      cases: [
        ["Revised limit", "revised", "The EVT use-as-is doesn’t carry over.", "The maximum label offset is 1.0 mm."],
        ["Original limit", "original", "MRB-41 is a valid precedent.", "The maximum offset stays 2.0 mm"],
        ["Limit unknown", "unknown", "Find the applicable spec before MRB.", "The cosmetic spec that applies to DVT has not been supplied."],
      ],
    },
  ];
  for (const group of groups) {
    const section = page.locator(group.section);
    await expect(section.getByRole("radio")).toHaveCount(3);
    const sources = section.locator("details").filter({ has: page.locator("summary", { hasText: "Source records" }) });
    await expect(sources).not.toHaveAttribute("open");
    await sources.locator("summary").press("Enter");
    await expect(sources).toHaveAttribute("open", "");
    await expect(section.getByRole("complementary").locator("ol > li")).toHaveCount(group.records);
    for (const [label, id, finding, fact] of group.cases) {
      await section.getByRole("radio", { name: label, exact: true }).press("Space");
      await expect(section.getByRole("heading", { name: finding, exact: true })).toBeVisible();
      await expect(section.getByRole("complementary")).toContainText(fact);
      await expect(section.getByText(group.visibleUnchanged, { exact: true })).toBeVisible();
      const event = page.waitForEvent("download");
      await section.getByRole("button", { name: "Download this draft", exact: true }).click();
      const download = await event;
      expect(download.suggestedFilename()).toBe(`${group.prefix}-${id}.md`);
      const contents = await readFile(await download.path(), "utf8");
      expect(contents).toContain(`Selected scenario — ${label}`);
      expect(contents).toContain(finding);
      expect(contents).toContain(fact);
      expect(contents).toContain(group.unchanged);
      expect(contents).toContain("Illustrative expected output");
      expect(contents).toContain("No live model was run.");
      expect(contents).toContain("Responsible engineer — ____________________");
      expect(contents).toContain("Approval — ____________________");
      expect(contents).toContain("No release authorization is provided.");
      expect((contents.match(/^### /gm) || []).length).toBe(group.records);
      await expect(section.getByRole("button", { name: "Downloaded .md", exact: true })).toBeVisible();
    }
  }
  await expect(page.locator("#eco-impact").getByRole("radio", { name: "Changed housing", exact: true })).toBeChecked();
  await expect(page.locator("#ncr-disposition").getByRole("radio", { name: "Limit unknown", exact: true })).toBeChecked();
  const source = page.getByRole("link", { name: "Open supplier notice", exact: true });
  await expect(source).toHaveAttribute("href", /PCN-26-268781\.pdf$/);
  await expect(source).toHaveAttribute("rel", /\bnoreferrer\b/);
  await expect(page).toHaveURL(/\/review$/);
});

test("the mobile menu is reachable in landscape and dismisses on Escape or outside press", async ({ page }) => {
  await page.setViewportSize({ width: 668, height: 320 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await open.press("Enter");
  const lastLink = nav.getByRole("link").last();
  await lastLink.focus();
  await lastLink.evaluate(link => link.scrollIntoView({ block: "nearest" }));
  await expect(lastLink).toBeInViewport({ ratio: 0.98 });
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(open).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await open.click();
  await expect(nav).toBeVisible();
  await page.mouse.click(5, 820);
  await expect(nav).toBeHidden();
  await expect(open).toHaveAttribute("aria-expanded", "false");
});

test("skip navigation and expand each FAQ using the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Skip to content" }).press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus")).toBeVisible();
  const questions = page.locator("#faq details");
  await expect(questions.first()).toBeVisible();
  for (const question of await questions.all()) {
    const summary = question.locator("summary");
    await summary.press("Enter");
    const answer = question.locator("p");
    await expect(answer).toBeVisible();
    await expect(answer).not.toBeEmpty();
    await summary.press("Space");
    await expect(answer).toBeHidden();
    await expect(summary).toBeFocused();
  }
});

test("early access builds an email request on the device and never posts data", async ({ page }) => {
  await page.goto("/");
  const access = page.locator("#access");
  await expect(access.getByRole("heading", { name: "Pick the job your team repeats." })).toBeVisible();
  await expect(access).toContainText("Never send them to us.");
  await expect(access).toContainText("Don’t include engineering details.");
  await expect(access).not.toContainText(/NDA|2 business days|design partner/i);
  await expect(access.locator("textarea")).toHaveCount(0);
  await expect(access.getByRole("link", { name: /Meet the founder/ })).toHaveAttribute("href", "/about#team");
  const sent: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (request.method() !== "GET" || url.origin !== new URL(page.url()).origin) sent.push(`${request.method()} ${url.href}`);
  });
  const submit = access.getByRole("button", { name: "Continue to email" });
  await submit.click();
  await expect(access.getByRole("heading", { name: "Your request is ready." })).toHaveCount(0);
  await access.getByLabel("Name").fill("Jordan Reyes");
  await access.getByLabel("Work email").fill("jordan@example.com");
  await access.getByLabel("Company").fill("Acme Devices");
  await access.getByLabel("Role").fill("Sustaining engineer");
  await access.getByLabel("Job you repeat").selectOption("FEA or simulation review");
  await access.getByLabel("Assistant").selectOption("Claude");
  await access.getByLabel("How often").selectOption("Every build");
  await submit.click();
  const ready = access.getByRole("heading", { name: "Your request is ready." });
  await expect(ready).toBeFocused();
  const subject = "Early access: FEA or simulation review — Acme Devices";
  const gmail = new URL((await access.getByRole("link", { name: "Gmail" }).getAttribute("href"))!);
  expect(gmail.origin).toBe("https://mail.google.com");
  expect(gmail.searchParams.get("to")).toBe("arush@xpectraflow.com");
  expect(gmail.searchParams.get("su")).toBe(subject);
  const body = gmail.searchParams.get("body")!;
  for (const line of ["Name: Jordan Reyes", "Work email: jordan@example.com", "Role: Sustaining engineer", "Job we repeat: FEA or simulation review", "Assistant: Claude", "How often: Every build", "No engineering files or project details included."]) {
    expect(body).toContain(line);
  }
  const outlook = new URL((await access.getByRole("link", { name: "Outlook" }).getAttribute("href"))!);
  expect(outlook.origin).toBe("https://outlook.office.com");
  expect(outlook.searchParams.get("subject")).toBe(subject);
  expect(outlook.searchParams.get("body")).toBe(body);
  for (const name of ["Gmail", "Outlook"]) {
    const link = access.getByRole("link", { name });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /\bnoreferrer\b/);
  }
  const mail = new URL((await access.getByRole("link", { name: "Mail app" }).getAttribute("href"))!);
  expect(mail.protocol).toBe("mailto:");
  expect(mail.pathname).toBe("arush@xpectraflow.com");
  expect(mail.searchParams.get("subject")).toBe(subject);
  expect(mail.searchParams.get("body")).toBe(body);
  await expect(access.getByLabel("Email preview")).toContainText(subject);
  await access.getByRole("button", { name: "Edit details" }).click();
  await expect(access.getByLabel("Name")).toBeFocused();
  await expect(access.getByLabel("Company")).toHaveValue("Acme Devices");
  expect(sent).toEqual([]);
  await expect(page.locator('footer a[href^="mailto:arush@xpectraflow.com"]')).toBeVisible();
  await expect(page.locator('footer a[href="/privacy"]')).toBeVisible();
  await expect(page.locator('footer a[href="/terms"]')).toBeVisible();
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
});

test("about introduces the founder, company and US-hours coverage", async ({ page }) => {
  await page.goto("/about#team");
  const team = page.locator("#team");
  await expect(team.getByRole("heading", { name: "Arush Kumar Singh" })).toBeVisible();
  await expect(team.getByRole("img", { name: /Arush Kumar Singh/ })).toBeVisible();
  const linkedin = team.getByRole("link", { name: /LinkedIn/ });
  await expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/arush-kumar-singh/");
  await expect(linkedin).toHaveAttribute("rel", /\bnoreferrer\b/);
  await expect(page.getByRole("main")).toContainText("Spandra Labs Private Limited");
  await expect(page.getByRole("main")).toContainText("US Eastern and Pacific hours");
  await expect(page.getByRole("main")).toContainText("early access open");
  await expect(page.getByRole("main")).toContainText("Your engineering files never come to us.");
});

test("slow navigations show a progress bar that clears on arrival", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const bar = page.locator(".nav-progress");
  await expect(bar).toHaveAttribute("data-state", "idle");
  // Footer links start outside the viewport, so this route has not been prefetched yet.
  await page.route(/\/privacy(\?|$)/, async route => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    await route.continue().catch(() => {});
  });
  await page.locator("footer").getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(bar).toHaveAttribute("data-state", "loading");
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy policy");
  await expect(bar).toHaveAttribute("data-state", "idle");
});

test("external links have safe targets", async ({ page }) => {
  await page.goto("/example");
  for (const [name, url] of [["ChatGPT", "https://chatgpt.com/"], ["Claude", "https://claude.ai/new"]]) {
    const link = page.getByRole("main").getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", url);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /\bnoreferrer\b/);
  }
});

test("downloading the worksheet saves the nine displayed records and repeatability table", async ({ page }) => {
  await page.goto("/example");
  await page.getByText("Inspect the prompt", { exact: false }).click();
  const records = page.getByRole("main").locator("dt");
  await expect(records).toHaveCount(9);
  const event = page.waitForEvent("download");
  await page.locator('main a[download][href="/example/s2-review.md"]').click();
  const download = await event;
  expect(download.suggestedFilename()).toBe("xpectra-s2-review.md");
  const contents = await readFile(await download.path(), "utf8");
  for (const id of await records.allTextContents()) expect(contents).toContain(id);
  expect(contents).toContain("## Answer key");
  expect(contents).toContain("| Attempt | Points / 10 |");
  await expect(page).toHaveURL(/\/example$/);
});

test("the score threshold, pending attempts, copied report and reset stay consistent", async ({ page }) => {
  await simulateClipboard(page);
  await page.goto("/example");
  await page.getByText("Reveal the answer key").click();
  const checks = page.getByRole("checkbox");
  const score = page.locator("output");
  const report = page.getByRole("button", { name: "Copy results" });
  for (const check of (await checks.all()).slice(0, 8)) await check.check();
  await expect(score).toContainText("Pending review");
  await expect(report).toBeHidden();
  await page.getByRole("radio", { name: "No critical errors" }).check();
  await expect(score).toContainText("Fail · Below 9");
  await checks.nth(8).check();
  await expect(score).toContainText("Pass");
  await page.getByRole("button", { name: "Next unscored attempt" }).click();
  await expect(page.getByRole("button", { name: /Attempt 2/ })).toBeFocused();
  await checks.first().check();
  await report.click();
  await expect(page.getByText("Copied", { exact: true })).toBeVisible();
  const summary = await page.evaluate(() => navigator.clipboard.readText());
  expect(summary).toContain("Attempt 1 · Pass\n9/10 checks met\nUnchecked — Verification plan");
  expect(summary).toContain("Attempt 2 · Pending review\n1/10 checks met");
  expect(summary).toContain("1 of 1 completed attempts passed.");
  await page.getByRole("button", { name: /Attempt 1/ }).click();
  await page.getByRole("button", { name: "Reset this attempt" }).click();
  await expect(page.locator("input:checked")).toHaveCount(0);
  await expect(report).toBeHidden();
  await page.getByRole("button", { name: /Attempt 2/ }).click();
  await expect(checks.first()).toBeChecked();
  await page.reload();
  await page.getByText("Reveal the answer key").click();
  await expect(page.getByRole("button", { name: /Attempt 2/ })).toContainText("0 / 10");
  await expect(score).toContainText("Pending review");
});

const publicPages = ["/", "/review", "/evaluation", "/about", "/privacy", "/terms", "/example", "/blog", "/blog/ai-hardware-design-review", "/blog/worst-case-tolerance-stack-up"];

for (const path of publicPages) {
  test(`content and header controls fit all target widths on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const summary of await page.locator("main details:not(dialog *) > summary").all()) {
      await summary.click();
    }
    for (const width of [320, 375, 768, 980, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => page.evaluate(() => {
        const blocked = Array.from(document.querySelectorAll(".site-header a, .site-header button")).filter(control => {
          const { x, y, width, height } = control.getBoundingClientRect();
          return width && height && !control.contains(document.elementFromPoint(x + width / 2, y + height / 2));
        });
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          blocked: blocked.map(control => control.getAttribute("aria-label") || control.textContent),
        };
      }), { message: `${path} at ${width}px` }).toEqual({ overflow: 0, blocked: [] });
    }
  });
}
