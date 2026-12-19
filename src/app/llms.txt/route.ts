import { absolute, blog, example, home, review, evaluation, about, privacy, terms } from "@/lib/site";
import { posts } from "@/lib/posts";

export function GET() {
  const link = (item: typeof home) => `- [${item.title}](${absolute(item.path)}) — ${item.description}`;
  const content = [
    "# Xpectra",
    "",
    "> Xpectra builds AI workflows for hardware development: design, simulation, test and build. Teams run them in the ChatGPT or Claude they already approved, and a responsible engineer signs every result. Spandra Labs Private Limited, founded by Arush Kumar Singh, operates Xpectra from India for US civilian commercial hardware teams.",
    "",
    "The website is a product preview with five worked examples: an S2 sensor trade study (design), a BRK-4 bracket FEA margin review (simulation), a DVT test-coverage check with a draft pytest (test), an ECO with a public TE Connectivity supplier notice, and an NCR disposition for MRB (build). Each example has fictional records, a downloadable expected draft and a prompt visitors can paste into ChatGPT or Claude. The site runs no model, solver or test itself and publishes no benchmarks, measured savings or customer outcomes. Xpectra does not accept customer engineering files; early-access teams receive workflows and run them in their own approved assistant.",
    "",
    "## Workflows and evaluation",
    link(home),
    link(review),
    link(evaluation),
    link(about),
    link(example),
    link(privacy),
    link(terms),
    `- [S2 sensor trade study worksheet](${absolute("/example/s2-review.md")}) — Educational exercise with the answer key and three-attempt scorecard.`,
    "",
    "## Engineering guides",
    link(blog),
    ...posts.map(link),
    "",
  ];
  return new Response(content.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
