import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { blog, home, example, review, evaluation, about, privacy, terms } from "@/lib/site";
import { posts } from "@/lib/posts";
import { Card } from "./card";

const cards = [
  { id: "home", title: home.title, label: "Hardware Factory" },
  { id: "blog", title: blog.title, label: "Engineering guides" },
  { id: "example", title: example.title, label: "S2 sensor review" },
  { id: "review", title: review.title, label: "Interactive product examples" },
  { id: "evaluation", title: evaluation.title, label: "Evaluation method" },
  { id: "about", title: about.title, label: "Company and team" },
  { id: "privacy", title: privacy.title, label: "Legal" },
  { id: "terms", title: terms.title, label: "Legal" },
  ...posts.map(post => ({ id: post.slug, title: post.title, label: post.category })),
];

export function generateStaticParams() {
  return cards.map(({ id }) => ({ id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const card = cards.find(item => item.id === id);
  if (!card) return new Response(null, { status: 404 });

  const font = await readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Medium.ttf"));
  return new ImageResponse(Card(card), {
    width: 1200, height: 630,
    fonts: [{ name: "Geist", data: font, weight: 500 }],
  });
}
