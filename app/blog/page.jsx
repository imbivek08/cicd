import BlogCard from "@/components/BlogCard";
import PageIntro from "@/components/PageIntro";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Journal | Bivek Yadav",
  description: "Weekly notes on software development, DevOps, and technology.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <PageIntro
        index="04"
        label="Journal"
        title={
          <>
            Notes from the
            <span className="block italic text-accent">build.</span>
          </>
        }
        description="Practical lessons, experiments, and things I learn while building software and infrastructure."
      />

      <section className="shell pb-20 lg:pb-28">
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-ink/10 bg-white/45 p-10 text-center">
            <p className="font-display text-3xl">The first note is on its way.</p>
            <p className="mt-3 text-sm text-muted">
              Check back soon for lessons from building software and
              infrastructure.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
