import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock3, UserRound } from "lucide-react";
import { getBlogBySlug, blogPosts } from "@/data/blog";
import { createMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogBySlug(params.slug);
  if (!post) {
    return createMetadata({
      title: "Article not found",
      description: "This article is unavailable.",
      path: "/blog",
    });
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="container-tight section-pad">
      <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border bg-white p-8 premium-shadow">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">{post.category}</p>
        <h1 className="font-heading text-4xl text-slate-900">{post.title}</h1>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {new Date(post.publishedAt).toLocaleDateString()}</span>
          <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {post.readTime}</span>
          <span className="inline-flex items-center gap-1"><UserRound className="h-3.5 w-3.5" /> {post.author}</span>
        </div>
        <p className="text-lg text-slate-600">{post.excerpt}</p>
        <div className="space-y-4 text-slate-700">
          {post.content.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">{paragraph}</p>
          ))}
        </div>
        <Button variant="outline" asChild>
          <Link href="/blog">Back to resources</Link>
        </Button>
      </div>
    </article>
  );
}

