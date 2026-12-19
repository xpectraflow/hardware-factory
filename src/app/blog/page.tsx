import { Guides } from "@/components/guides";
import { StructuredData } from "@/components/structured-data";
import { absolute, blog, pageMetadata, organization } from "@/lib/site";
import { posts } from "@/lib/posts";

export const metadata = pageMetadata(blog);

export default function EngineeringBlog() {
  return (
    <main id="main-content">
      <StructuredData nodes={[{
        "@type": "Blog", name: "Xpectra engineering blog", url: absolute(blog.path),
        description: blog.description, publisher: { "@id": organization["@id"] },
        blogPost: posts.map(post => ({
          "@id": absolute(post.path + "#article"),
        })),
      }]} />
      <Guides index />
    </main>
  );
}
