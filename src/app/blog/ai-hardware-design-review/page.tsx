import { designReviewGuide as post } from "@/lib/posts";
import { pageMetadata } from "@/lib/site";
import { BlogPost } from "../blog-post";

export const metadata = pageMetadata(post);

export default function Page() {
  return <BlogPost post={post} />;
}
