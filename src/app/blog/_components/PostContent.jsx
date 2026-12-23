import BlogCover from "@/shared/sections/BlogCover";

// Cover on top, then a narrow reading column with a drop cap on the first paragraph.
export default function PostContent({ post }) {
  return (
    <article className="bg-paper pb-20 text-ink">
      <div className="wrap max-w-5xl">
        <BlogCover post={post} className="rounded-3xl" />
      </div>
      <div className="wrap max-w-2xl pt-14">
        {post.body.length > 0 ? (
          <div className="space-y-7 text-lg leading-8 text-ink/85 sm:text-xl sm:leading-9">
            {post.body.map((para, i) => (
              <p
                key={para}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-logo"
                    : undefined
                }
              >
                {para}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-lg text-mute-ink">
            This article is being prepared. Please check back soon.
          </p>
        )}
      </div>
    </article>
  );
}
