import type { Metadata } from "next";

// Static generation reads this value at build time. Never infer it from a preview request.
export const origin = new URL(process.env.SITE_URL || "https://xpectraflow.com").origin;
export const absolute = (path: string) => new URL(path, origin).href;
export const founder = {
  name: "Arush Kumar Singh",
  jobTitle: "Founder",
  linkedin: "https://www.linkedin.com/in/arush-kumar-singh/",
};
export const founderPerson = {
  "@type": "Person",
  "@id": absolute("/about#team"),
  name: founder.name,
  jobTitle: founder.jobTitle,
  sameAs: [founder.linkedin],
};
export const organization = {
  "@type": "Organization",
  "@id": absolute("/#organization"),
  name: "Xpectra",
  legalName: "Spandra Labs Private Limited",
  url: absolute("/"),
  logo: absolute("/xpectra-mark.svg"),
  email: "arush@xpectraflow.com",
  founder: founderPerson,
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
  description: "AI review drafts for ECOs, test-run comparisons and recurring issues. Try three worked examples in ChatGPT or Claude, or request a design-partner review.",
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
  description: "Three fictional hardware reviews: a test-run comparison, an ECO and an issue disposition. Change a record, copy the prompt into ChatGPT or Claude, download the draft.",
};
export const evaluation = {
  title: "Evaluating AI test reports and engineering reviews",
  path: "/evaluation",
  description: "How Xpectra scores AI review drafts: calibration, units, revisions and engineering conclusions, plus the time to prepare, correct and review each report.",
};
export const about = {
  title: "About Xpectra and our hardware engineering tools",
  path: "/about",
  description: "Meet the founder of Xpectra, see the hardware review workflows we are building and how we handle data. For US civilian commercial hardware teams.",
};
export const privacy = {
  title: "Privacy policy",
  path: "/privacy",
  description: "How Xpectra handles website visits, early-access requests, assistant prompts and design-partner records. The site has no accounts, uploads, cookies or tracking.",
};
export const terms = {
  title: "Website terms of use",
  path: "/terms",
  description: "Terms for using the Xpectra website, worked examples, downloadable drafts and assistant prompts. The examples are illustrative and are not engineering approvals.",
};
