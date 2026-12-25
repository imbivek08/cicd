import Link from "next/link";
import { formatPostDate } from "@/lib/posts";

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      aria-label={`Read ${post.title}`}
      className="group flex h-full flex-col rounded-[28px] border border-ink/10 bg-white/45 p-6 shadow-[0_18px_50px_-38px_rgba(20,20,18,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-lift sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">
          {post.category}
        </span>
        <time
          dateTime={post.date}
          className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted"
        >
          {formatPostDate(post.date)}
        </time>
      </div>

      <div className="mt-9 flex items-start justify-between gap-6">
        <h2 className="display text-[2.35rem] leading-[1.02] transition-colors duration-300 group-hover:text-accent sm:text-[2.7rem]">
          {post.title}
        </h2>
        <span className="arrow-chip mt-1 hidden text-ink sm:inline-flex" aria-hidden="true">
          →
        </span>
      </div>

      <p className="mt-5 text-sm leading-7 text-muted">{post.excerpt}</p>

      <div className="min-h-8 flex-1" aria-hidden="true" />

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink/10 pt-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {post.tags?.map((tag) => (
            <span key={tag} className="text-[10px] font-bold text-muted">
              #{tag}
            </span>
          ))}
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">
          {post.readTime || "Read article"} <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
