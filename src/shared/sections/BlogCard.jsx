import Link from "next/link";
import BlogCover from "@/shared/sections/BlogCover";
import { formatDate } from "@/shared/lib/motion";

export default function BlogCard({ post, tone = "dark" }) {
  return (
    <article data-reveal>
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl">
          <BlogCover
            post={post}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3
          className={`mt-5 text-xl font-medium leading-snug sm:text-2xl ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          {post.title}
        </h3>
        <p className={`mt-2 text-base ${tone === "dark" ? "text-mute" : "text-mute-ink"}`}>
          {formatDate(post.date)}
        </p>
      </Link>
    </article>
  );
}
