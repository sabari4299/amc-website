import Media from "@/shared/ui/Media";

// Cover image: public/images/blog/<slug>.jpg (or .png, .webp). Until it exists, a placeholder is shown.
function Placeholder({ variant }) {
  if (variant === "brand") {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#f5f5f5] text-ink"
        aria-hidden="true"
      >
        <span className="text-6xl font-bold tracking-tight sm:text-8xl">
          B<span className="text-transparent [-webkit-text-stroke:2px_#0d0d0d]">R</span>AND
        </span>
      </div>
    );
  }
  if (variant === "photo") {
    return <div className="photo-ph absolute inset-0" aria-hidden="true" />;
  }
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#2a2a2a,#111)] text-5xl font-bold text-white/25"
      aria-hidden="true"
    >
      AMC
    </div>
  );
}

export default function BlogCover({ post, className = "" }) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${className}`}>
      <Media
        name={`blog/${post.slug}`}
        alt={post.title}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        fallback={<Placeholder variant={post.cover} />}
      />
    </div>
  );
}
