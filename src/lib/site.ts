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
  title: "AI for hardware development, bring-up and validation",
  path: "/",
  description: "Xpectra is building AI tools for board bring-up, engineering change reviews and validation reports. Explore worked examples with revisions, test setups and open checks.",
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
  title: "Test comparison and engineering review examples",
  path: "/review",
  description: "Explore three fictional reviews of test runs, calibration records and design changes. Choose a predefined scenario and download its expected report.",
};
export const evaluation = {
  title: "Evaluating AI test reports and engineering reviews",
  path: "/evaluation",
  description: "How Xpectra plans to check calibration, units, revisions and engineering conclusions, then measure the time spent preparing, correcting and reviewing a report.",
};
export const about = {
  title: "About Xpectra and our hardware engineering tools",
  path: "/about",
  description: "Xpectra is building AI tools for hardware development, from bring-up notes to change reviews and validation reports. Read about our earlier software and product stage.",
};
