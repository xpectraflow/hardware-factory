import { absolute, blog, example, home, review, evaluation, about, privacy, terms } from "@/lib/site";
import { posts } from "@/lib/posts";

export function GET() {
  const link = (item: typeof home) => `- [${item.title}](${absolute(item.path)}) — ${item.description}`;
  const content = [
    "# Xpectra",
    "",
    "> Xpectra drafts the engineering reviews hardware teams repeat: ECOs, test-run comparisons and recurring-issue dispositions. Spandra Labs Private Limited, founded by Arush Kumar Singh, operates Xpectra from India for US civilian commercial hardware teams.",
    "",
    "The website is a product preview with three worked examples and nine scenarios: test-run comparison, engineering change review and recurring issue disposition. Each example has fictional records, a downloadable expected draft and a prompt visitors can paste into ChatGPT or Claude. The change review cites a public TE Connectivity supplier notice. The site runs no model itself and publishes no benchmarks, measured savings or customer outcomes. Design partners can request one review drafted from records they are cleared to share, under NDA.",
    "",
    "## Workflows and evaluation",
    link(home),
    link(review),
    link(evaluation),
    link(about),
    link(example),
    link(privacy),
    link(terms),
    `- [S2 sensor review worksheet](${absolute("/example/s2-review.md")}) — Educational exercise with the answer key and three-attempt scorecard.`,
    "",
    "## Engineering guides",
    link(blog),
    ...posts.map(link),
    "",
  ];
  return new Response(content.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
