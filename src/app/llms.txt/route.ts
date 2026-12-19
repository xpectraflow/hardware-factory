import { absolute, blog, example, home, review, evaluation, about } from "@/lib/site";
import { posts } from "@/lib/posts";

export function GET() {
  const link = (item: typeof home) => `- [${item.title}](${absolute(item.path)}) — ${item.description}`;
  const content = [
    "# Xpectra",
    "",
    "> Xpectra is building AI tools for hardware development: board bring-up summaries, BOM and supplier-change reviews, test run comparisons and validation reports. Spandra Labs Private Limited operates Xpectra from India for US civilian commercial hardware teams.",
    "",
    "The current website has three interactive examples with nine predefined scenarios: test run comparison, engineering change review and recurring issue disposition. The calibration example preserves raw voltage readings and checks which conversion applies. The change review cites a public supplier notice alongside fictional project records. No live model runs, project uploads, published model benchmarks, measured savings or customer outcomes are offered here. Team tools are planned and are not for sale. Delivery through an approved assistant is planned; compatibility still needs testing.",
    "",
    "## Workflows and evaluation",
    link(home),
    link(review),
    link(evaluation),
    link(about),
    link(example),
    `- [S2 sensor review worksheet](${absolute("/example/s2-review.md")}) — Educational exercise with the answer key and three-attempt scorecard.`,
    "",
    "## Engineering guides",
    link(blog),
    ...posts.map(link),
    "",
  ];
  return new Response(content.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
