import { absolute, organization, website } from "@/lib/site";

export function StructuredData({ nodes }: { nodes: object[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [organization, website, ...nodes],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumbs(items: { path: string; title: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ path, title }, index) => ({
      "@type": "ListItem", position: index + 1, name: title, item: absolute(path),
    })),
  };
}
