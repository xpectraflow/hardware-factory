import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { absolute, home, blog, example, review, evaluation, about, privacy, terms } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[home, review, evaluation, about, example, blog, privacy, terms].map(page => ({ url: absolute(page.path) })),
    ...posts.map(post => ({ url: absolute(post.path), lastModified: post.date })),
  ];
}
