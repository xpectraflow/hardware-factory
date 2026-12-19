import { designReview } from "./design-review";
import type { Post } from "./types";
import { tolerance } from "./tolerance";

function article(post: Post & { date: string; shortTitle: string; cover: string; caption: string }) {
  return { ...post, path: `/blog/${post.slug}` };
}

export const designReviewGuide = article({
  ...designReview,
  date: "2026-12-19",
  shortTitle: "AI hardware design review",
  cover: "/blog/timing.svg",
  caption: "The revised sensor delay moves the command from 2.90 ms to 3.20 ms, beyond the 3.00 ms limit.",
});

export const toleranceGuide = article({
  ...tolerance,
  date: "2026-12-19",
  shortTitle: "Worst-case tolerance stack-up",
  cover: "/blog/slider.svg",
  caption: "Gap G is the free travel between the slider and the right stop. The spacer and gap are enlarged for clarity.",
});

export const posts = [designReviewGuide, toleranceGuide];
export type Article = (typeof posts)[number];

export function displayDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
