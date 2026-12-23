import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { formatDate, delay } from "@/shared/lib/motion";

export default function ArticleHeader({ post }) {
  return (
    <header className="bg-paper pb-10 pt-36 text-ink sm:pt-44">
      <div className="wrap max-w-5xl">
        <Link
          href="/blog"
          className="fade-up inline-flex items-center gap-2 text-sm font-medium text-mute-ink transition hover:text-ink"
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
          Blog
        </Link>
        <p
          style={delay(1, 100)}
          className="fade-up mt-8 text-sm font-medium uppercase tracking-widest text-mute-ink"
        >
          {formatDate(post.date)}
        </p>
        <h1
          style={delay(2, 100)}
          className="fade-up mt-4 text-4xl font-medium leading-[1.02] tracking-tight sm:text-7xl"
        >
          {post.title}
        </h1>
      </div>
    </header>
  );
}
