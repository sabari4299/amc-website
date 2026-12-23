import Image from "next/image";
import { findImage, findVideo } from "@/shared/lib/assets";

// Shows the video or image you put in /public for `name`, or `fallback` when there is none.
//   name="services/branding"  ->  public/videos/services/branding.mp4  (first choice)
//                                 public/images/services/branding.jpg  (also png, webp, avif, svg)
// The parent element must be `relative` and have a size (for example an aspect ratio).
export default function Media({
  name,
  alt = "",
  sizes = "100vw",
  priority = false,
  fallback = null,
}) {
  const video = findVideo(name);
  const image = findImage(name);

  if (video) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={video}
        poster={image ?? undefined}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      />
    );
  }

  if (image) {
    return (
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={image.endsWith(".svg")}
        className="object-cover"
      />
    );
  }

  return fallback;
}
