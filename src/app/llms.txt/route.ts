import { absolute, blog, example, home, review, evaluation, about } from "@/lib/site";
import { posts } from "@/lib/posts";

export function GET() {
  const link = (item: typeof home) => `- [${item.title}](${absolute(item.path)}) — ${item.description}`;
  const content = [
    "# Xpectra",
    "",
    "> Xpectra is developing maintained AI workflow packages for US civilian commercial hardware teams. Spandra Labs Private Limited operates Xpectra from India.",
    "",
    "The current website is a product preview with interactive, illustrative expected outputs. The change review cites a public supplier notice alongside fictional project records. No live model runs, project uploads, published model benchmarks, measured savings or customer outcomes are offered here. Team packages are planned and are not for sale. Claude is the first planned host. ChatGPT compatibility has not been established.",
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
