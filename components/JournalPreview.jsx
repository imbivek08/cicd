import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import BlogCard from "./BlogCard";

export default function JournalPreview() {
  const posts = getAllPosts().slice(0, 2);

  if (posts.length === 0) return null;

  return (
    <section className="shell py-20 lg:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Journal</p>
          <h2 className="display mt-5 text-[clamp(2.9rem,5.5vw,5rem)]">
            Notes from the{" "}
            <span className="italic text-accent">build.</span>
          </h2>
        </div>
        <Link href="/blog" className="text-link flex-none self-start sm:self-auto">
          Read all notes
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
