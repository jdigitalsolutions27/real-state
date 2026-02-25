import { SmoothImage } from "@/components/shared/smooth-image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { BlogPost } from "@/lib/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group overflow-hidden rounded-2xl border bg-white premium-shadow smooth-lift">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <SmoothImage
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 30vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">{post.category}</p>
        <h3 className="text-xl font-semibold text-slate-900">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-sm text-slate-600">{post.excerpt}</p>
        <p className="inline-flex items-center gap-1 text-xs text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" /> {new Date(post.publishedAt).toLocaleDateString()} | {post.readTime}
        </p>
      </div>
    </article>
  );
}

