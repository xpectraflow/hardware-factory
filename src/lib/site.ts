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
  title: "AI for hardware development: design, simulation, test and build",
  path: "/",
  description: "AI workflows for hardware teams: trade studies, FEA reviews, DVT test plans, ECO impact and MRB dispositions. Run them in the ChatGPT or Claude you already use.",
};
export const example = {
  title: "Sensor trade study: test ChatGPT or Claude on a hardware design decision",
  path: "/example",
  description: "A sensor trade study across systems, mechanical, electrical, firmware and sourcing. Score three AI answers against nine source records with a free ten-check scorecard.",
};
export const blog = {
  title: "Hardware engineering blog and AI workflow guides",
  path: "/blog",
  description: "Work through an AI hardware design review and a worst-case tolerance stack-up. Check revisions, engineering calculations and the evidence behind each decision.",
};

export const review = {
  title: "FEA, DVT, ECO and NCR review examples for hardware teams",
  path: "/review",
  description: "Four fictional hardware reviews: an FEA margin check, a DVT test-coverage check, an ECO with a supplier PCN and an NCR for MRB. Change a record, copy the prompt, download the draft.",
};
export const evaluation = {
  title: "How we evaluate AI hardware engineering workflows",
  path: "/evaluation",
  description: "How Xpectra scores AI hardware workflows: revisions, units, load cases, limits and sources, plus the time to prepare, correct and review each result.",
};
export const about = {
  title: "About Xpectra and our hardware engineering tools",
  path: "/about",
  description: "Meet the founder of Xpectra, see the design, simulation, test and build workflows we are building, and how we handle data. For US civilian commercial hardware teams.",
};
export const privacy = {
  title: "Privacy policy",
  path: "/privacy",
  description: "How Xpectra handles website visits, early-access requests and assistant prompts, and why we never accept engineering files. No accounts, uploads, cookies or tracking.",
};
export const terms = {
  title: "Website terms of use",
  path: "/terms",
  description: "Terms for using the Xpectra website, worked examples, draft scripts, downloads and assistant prompts. The examples are illustrative and are not engineering approvals.",
};
