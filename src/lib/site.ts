import type { Metadata } from "next";

// Static generation reads this value at build time. Never infer it from a preview request.
export const origin = new URL(process.env.SITE_URL || "https://xpectraflow.com").origin;
export const absolute = (path: string) => new URL(path, origin).href;
export const organization = {
  "@type": "Organization",
  "@id": absolute("/#organization"),
  name: "Xpectra",
  legalName: "Spandra Labs Private Limited",
  url: absolute("/"),
  logo: absolute("/xpectra-mark.svg"),
  sameAs: ["https://github.com/xpectraflow"],
};
export const website = {
  "@type": "WebSite",
  "@id": absolute("/#website"),
  name: "Xpectra",
  url: absolute("/"),
  inLanguage: "en-US",
  publisher: { "@id": organization["@id"] },
};

type PageInfo = {
  path: string;
  title: string;
  description: string;
  date?: string;
};

export function pageMetadata({ path, title, description, date }: PageInfo): Metadata {
  const fullTitle = `${title} | Xpectra`;
  const image = {
    url: absolute(`/cards/${path.split("/").pop() || "home"}`),
    width: 1200, height: 630, alt: fullTitle,
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: absolute(path),
      types: { "application/rss+xml": absolute("/feed.xml") },
    },
    openGraph: {
      ...(date ? { type: "article", publishedTime: date, authors: [absolute("/")] } : { type: "website" }),
      url: absolute(path),
      locale: "en_US",
      siteName: "Xpectra",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export const home = {
  title: "AI workflows for hardware engineering teams",
  path: "/",
  description: "Explore AI workflows for hardware teams. Inspect change reviews and issue dispositions with source records, explicit checks and downloadable example reports.",
};
export const example = {
  title: "AI engineering evaluation with a sensor review scorecard",
  path: "/example",
  description: "Test ChatGPT or Claude on a sensor selection problem. Compare three answers against nine source records and ten checks with a free engineering scorecard.",
};
export const blog = {
  title: "Hardware engineering blog and AI workflow guides",
  path: "/blog",
  description: "Work through an AI hardware design review and a worst-case tolerance stack-up. Check revisions, engineering calculations and the evidence behind each decision.",
};

export const review = {
  title: "Engineering change review and issue disposition examples",
  path: "/review",
  description: "Inspect two worked engineering reviews. Change a source fact, examine the affected conclusion and download a Markdown report with evidence and open decisions.",
};
export const evaluation = {
  title: "How we plan to evaluate engineering AI workflows",
  path: "/evaluation",
  description: "Read the evaluation method for Xpectra workflows, including source checks, critical errors, comparison baselines and total engineering review effort.",
};
export const about = {
  title: "About Xpectra and our hardware workflow approach",
  path: "/about",
  description: "Learn about Xpectra, our engineering-data background and our planned AI workflows for US commercial hardware teams. See product status and data-handling boundaries.",
};
