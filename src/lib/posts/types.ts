export type Post = {
  slug: string;
  title: string;
  category: string;
  description: string;
  answer: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    steps?: string[];
    prompt?: string;
    table?: { headers: string[]; rows: string[][] };
  }[];
  sources: { label: string; url: string }[];
};
