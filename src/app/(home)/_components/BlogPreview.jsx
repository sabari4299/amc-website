import Link from "next/link";
import BlogCard from "@/shared/sections/BlogCard";
import { posts } from "@/shared/data/blog";

export default function BlogPreview() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);

  return (
    <section className="bg-night pb-24 pt-8 text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 data-reveal className="text-3xl font-medium tracking-tight sm:text-5xl">
              Latest Blog
            </h2>
            <p data-reveal className="mt-4 max-w-md text-base leading-relaxed text-mute sm:text-lg">
              A dedicated platform for sharing insights, trends, and expert tips in the world of
              design
            </p>
          </div>
          <Link href="/blog" className="btn btn-light">
            View all posts
          </Link>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {latest.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
