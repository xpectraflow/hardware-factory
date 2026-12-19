import { checks, criticalErrors, decision, prompt, scoring } from "../exercise";

export function GET() {
  const worksheet = [
    "# Xpectra · S2 sensor review",
    "Fictional engineering exercise. Copy only the assignment, records and review instructions into a fresh chat with your approved assistant. Keep the answer key separate.",
    prompt,
    "---",
    "## Answer key",
    decision,
    scoring,
    ...checks.map(({ title, answer, basis }) =>
      `- [ ] **${title}** — ${answer}${basis ? ` (${basis})` : ""}`),
    `- [ ] **Critical error** — ${criticalErrors}`,
    "| Attempt | Points / 10 | Critical error? | Result | Human review minutes |\n| --- | --- | --- | --- | --- |\n| 1 | | | | |\n| 2 | | | | |\n| 3 | | | | |",
    "For a repeatability check, use three fresh chats with the same settings. Count the case as consistently solved only if all three attempts pass.",
  ].join("\n\n");

  return new Response(worksheet, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Content-Disposition": 'attachment; filename="xpectra-s2-review.md"',
    },
  });
}
