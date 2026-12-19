import { test, expect } from "@playwright/test";

const guides = ["/blog/ai-hardware-design-review", "/blog/worst-case-tolerance-stack-up"];
const pages = ["/", "/review", "/evaluation", "/about", "/privacy", "/terms", "/example", "/blog", ...guides];
const origin = new URL(process.env.SITE_URL || "https://xpectraflow.com").origin;
const canonical = (path: string) => new URL(path, origin).href;

test("every page has server-rendered answers, unique metadata and working social cards", async ({ browser, baseURL }) => {
  test.setTimeout(60000);
  const tab = await browser.newPage({ baseURL, javaScriptEnabled: false });
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of pages) {
    expect((await tab.goto(path))?.status()).toBe(200);
    const title = await tab.title();
    const description = await tab.locator('meta[name="description"]').getAttribute("content");
    expect(title).toMatch(/\| Xpectra$/);
    expect(description?.length).toBeGreaterThan(70);
    titles.add(title);
    descriptions.add(description!);
    await expect(tab.locator("main h1")).toHaveCount(1);
    await expect(tab.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    const url = await tab.locator('link[rel="canonical"]').getAttribute("href");
    const social = await tab.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(url!).href).toBe(canonical(path));
    expect(new URL(social!).href).toBe(canonical(path));
    await expect(tab.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(tab.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(tab.locator('link[type="application/rss+xml"]')).toHaveAttribute("href", canonical("/feed.xml"));
    const image = new URL((await tab.locator('meta[property="og:image"]').getAttribute("content"))!);
    expect(image.origin).toBe(origin);
    const card = await tab.request.get(image.pathname);
    expect(card.status()).toBe(200);
    expect(card.headers()["content-type"]).toContain("image/png");
    const png = await card.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    const schema = JSON.parse((await tab.locator('script[type="application/ld+json"]').textContent())!);
    const graph = schema["@graph"] as Record<string, unknown>[];
    expect(graph).toContainEqual(expect.objectContaining({ "@type": "Organization", name: "Xpectra" }));
    expect(graph).toContainEqual(expect.objectContaining({ "@type": "WebSite", url: canonical("/") }));
    if (guides.includes(path)) {
      const heading = await tab.locator("h1").innerText();
      expect(graph).toContainEqual(expect.objectContaining({
        "@type": "BlogPosting", headline: heading, mainEntityOfPage: canonical(path),
        datePublished: await tab.locator("time").getAttribute("datetime"),
      }));
      expect(graph).toContainEqual(expect.objectContaining({ "@type": "BreadcrumbList" }));
      await expect(tab.locator("main pre")).toBeVisible();
      await expect(tab.locator("table").first()).toBeVisible();
      await expect(tab.locator("#references a")).toHaveCount(2);
      await expect(tab.locator("article")).toContainText(path === guides[0] ? "3.20 ms" : "0.18 mm");
    }
  }
  expect(titles.size).toBe(pages.length);
  expect(descriptions.size).toBe(pages.length);
  await tab.close();
});

test("search crawlers, sitemap, RSS and the public text index agree", async ({ page, request }) => {
  test.setTimeout(60000);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*\s+Allow: \//i);
  expect(robots).toMatch(/User-Agent: OAI-SearchBot\s+Allow: \//i);
  expect(robots).toContain("Sitemap: " + canonical("/sitemap.xml"));
  const text = await (await request.get("/llms.txt")).text();
  expect(text).not.toMatch(/localhost|github.com|\/docs\//);
  for (const path of pages) expect(text).toContain("(" + canonical(path) + ")");
  for (const [route, selector, expected] of [
    ["/sitemap.xml", "url > loc", pages],
    ["/feed.xml", "item > guid", guides],
  ] as const) {
    const response = await request.get(route);
    expect(response.headers()["content-type"]).toContain("xml");
    const urls = await page.evaluate(({ xml, selector }) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      if (doc.querySelector("parsererror")) throw Error("Invalid XML");
      return Array.from(doc.querySelectorAll(selector), node => node.textContent);
    }, { xml: await response.text(), selector });
    expect(urls.sort()).toEqual(expected.map(canonical).sort());
  }
  for (const userAgent of ["Googlebot", "OAI-SearchBot", "ChatGPT-User"]) {
    for (const path of pages) {
      const response = await request.get(path, { headers: { "User-Agent": userAgent } });
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain("<main");
      expect(html).toContain("<h1");
      if (guides.includes(path)) {
        expect(html).toContain("<article");
        expect(html).toContain('id="references"');
      }
      expect(html).toContain(canonical(path));
    }
  }
});

test("all page links, footer destinations, fragments and illustrations resolve", async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const targets = new Map<string, string[]>();
  const destinations = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    for (const guide of guides) await expect(page.locator(`footer a[href="${guide}"]`)).toHaveCount(1);
    targets.set(path, await page.locator("[id]").evaluateAll(els => els.map(el => el.id)));
    const links = await page.locator("a").evaluateAll(nodes => nodes.map(node => ({
      href: (node as HTMLAnchorElement).href,
      download: node.hasAttribute("download"),
    })));
    for (const link of links) {
      const url = new URL(link.href);
      // Blob URLs belong to browser downloads, not the application's routes.
      if (url.protocol === "blob:" || !["http:", "https:"].includes(url.protocol)) continue;
      if (url.origin !== new URL(page.url()).origin) continue;
      if (link.download) {
        const response = await page.request.get(url.pathname);
        expect(response.status(), url.pathname).toBe(200);
        expect(response.headers()["content-type"], url.pathname).toContain("text/markdown");
      } else destinations.add(url.pathname + url.hash);
    }
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    // Scrolling brings more links into view. Let their prefetches finish so the next page load does not cancel them.
    await page.waitForLoadState("networkidle");
  }
  for (const destination of destinations) {
    const [path, fragment] = destination.split("#");
    if (path === "/example/s2-review.md" || path === "/feed.xml") continue;
    expect(targets.has(path), destination).toBe(true);
    if (fragment) expect(targets.get(path), destination).toContain(fragment);
  }
  expect(errors).toEqual([]);
});

test("read both guides on a phone, jump to sections, copy manually and try the evaluation", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 750 });
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#main-nav").getByText("Guides", { exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  const articles = page.getByRole("main").getByRole("article");
  await expect(articles).toHaveCount(2);
  await articles.first().getByRole("link").click();
  for (const [i, path] of guides.entries()) {
    await expect(page).toHaveURL(new RegExp(path + "$"));
    const toc = page.getByRole("navigation", { name: "On this page" });
    for (const link of await toc.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      await link.click();
      const heading = page.getByRole("main").locator(href! + " h2");
      await expect(heading).toBeInViewport();
      await expect.poll(async () => (await heading.boundingBox())!.y).toBeGreaterThanOrEqual(64);
    }
    const copy = page.getByRole("button", { name: "Copy prompt" });
    await copy.click();
    await expect(page.getByRole("textbox")).toHaveValue(await page.getByRole("main").locator("pre").innerText());
    await page.keyboard.press("Escape");
    await expect(copy).toBeFocused();
    await page.getByRole("link", { name: i ? /Try the free scorecard/ : /Read next/ }).click();
  }
  await expect(page).toHaveURL(/\/example$/);
  await page.locator("footer").getByRole("link", { name: "Evaluations", exact: true }).click();
  await expect(page).toHaveURL(/\/evaluation$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Measure the complete engineering task.");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("unknown guides return HTTP 404 and offer a recovery link", async ({ page }) => {
  for (const path of ["/blog/unknown-guide", "/review/unknown", "/missing-page"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
    await expect(page.locator("main h1")).toHaveText("Page not found");
    await page.locator("main").getByText("Engineering blog").click();
    await expect(page).toHaveURL(/\/blog$/);
  }
});
