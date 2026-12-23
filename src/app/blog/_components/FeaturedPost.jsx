import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import BlogCover from "@/shared/sections/BlogCover";
import { formatDate } from "@/shared/lib/motion";

// The newest article, shown large.
export default function FeaturedPost({ post }) {
  return (
    <section className="bg-paper pb-16 pt-10 text-ink sm:pb-24">
      <div className="wrap">
        <Link
          href={`/blog/${post.slug}`}
          data-reveal
          className="group grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-14"
        >
          <div className="overflow-hidden rounded-3xl">
            <BlogCover
              post={post}
              className="transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-mute-ink">
              Latest · {formatDate(post.date)}
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
              {post.title}
            </h2>
            <span className="mt-8 inline-flex items-center gap-2 font-medium">
              Read article
              <ArrowRightIcon
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
