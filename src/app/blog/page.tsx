import { BlogListing } from "@/components/blog/BlogListing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Read the latest fashion trends, shopping tips, home decor ideas, and lifestyle guides from the Shopify team.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogListing />;
}
