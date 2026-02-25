import { BlogCard } from "@/components/shared/blog-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { blogPosts } from "@/data/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Resources",
  description: "Buying guides, renting tips, and document prep resources from Apex experts.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="container-tight section-pad space-y-8">
      <SectionHeading
        eyebrow="Resources"
        title="Guides and market insights"
        subtitle="Educational content that helps clients make better real estate decisions with clarity."
      />
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}

