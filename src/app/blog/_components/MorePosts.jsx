import BlogCard from "@/shared/sections/BlogCard";
import { posts } from "@/shared/data/blog";

export default function MorePosts({ slug }) {
  const more = [...posts]
    .filter((p) => p.slug !== slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <section className="bg-sand py-16 text-ink sm:py-24">
      <div className="wrap">
        <h2 data-reveal className="text-3xl font-medium tracking-tight sm:text-5xl">
          Keep reading
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <BlogCard key={p.slug} post={p} tone="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
