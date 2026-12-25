import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
} from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);

  return post
    ? { title: `${post.title} | Bivek Yadav`, description: post.excerpt }
    : {};
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="pb-20 lg:pb-28">
      <div className="shell pt-10 sm:pt-14">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.17em] text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span> All notes
        </Link>
      </div>

      <header className="shell mt-8 lg:mt-12">
        <div className="max-w-5xl">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
            <span className="rounded-full bg-accent-soft px-3 py-1.5 text-ink">
              {post.category}
            </span>
            <span aria-hidden="true">/</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.readTime && (
              <>
                <span aria-hidden="true">/</span>
                <span>{post.readTime}</span>
              </>
            )}
          </div>

          <h1 className="display mt-6 text-[clamp(2.9rem,6.5vw,5.8rem)]">
            {post.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {post.excerpt}
          </p>
        </div>
      </header>

      <div className="shell mt-10 lg:mt-14">
        <div className="grid gap-10 border-t border-ink/10 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              {post.tags?.length > 0 && (
                <>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                    Filed under
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink/15 px-3 py-1.5 text-[10px] font-bold text-ink/70"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-8 hidden rounded-2xl bg-ink p-5 text-paper lg:block">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-paper/45">
                  Written by
                </p>
                <p className="mt-1 font-display text-2xl">Bivek Yadav</p>
                <p className="mt-2 text-xs leading-6 text-paper/60">
                  DevOps engineer writing about software, infrastructure, and
                  the things learned along the way.
                </p>
              </div>
            </div>
          </aside>

          <article className="article-prose min-w-0 lg:col-span-8 lg:col-start-5">
            <MDXRemote source={post.content} />
          </article>
        </div>
      </div>

      <div className="shell mt-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.17em] text-ink transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span> Back to all notes
          </Link>
          <Link href="/contact" className="text-link">
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
