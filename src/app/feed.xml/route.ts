import { absolute, blog } from "@/lib/site";
import { posts } from "@/lib/posts";

function xml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = posts.map(post => `
    <item>
      <title>${xml(post.title)}</title>
      <link>${absolute(post.path)}</link>
      <guid>${absolute(post.path)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${xml(post.answer)}</description>
    </item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Xpectra engineering blog</title>
    <link>${absolute(blog.path)}</link>
    <description>${xml(blog.description)}</description>
    <language>en-US</language>
    <atom:link href="${absolute("/feed.xml")}" rel="self" type="application/rss+xml"/>${items}
  </channel>
</rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
