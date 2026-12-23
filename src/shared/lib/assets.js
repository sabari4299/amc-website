// Finds files you drop into /public. Server components only (uses the file system).
// Put a file at the expected path and it shows up on the page, nothing else to change.
// If the file is missing, the page shows its placeholder instead. See ASSETS.md for every path.
import fs from "node:fs";
import path from "node:path";

export const IMAGE_EXTS = ["jpg", "jpeg", "png", "webp", "avif", "svg"];
export const VIDEO_EXTS = ["mp4", "webm", "mov"];

function findAsset(base, exts) {
  for (const ext of exts) {
    if (fs.existsSync(path.join(process.cwd(), "public", `${base}.${ext}`))) {
      return `/${base}.${ext}`;
    }
  }
  return null;
}

// findImage("blog/my-post") -> "/images/blog/my-post.jpg" (or null)
export const findImage = (name) => findAsset(`images/${name}`, IMAGE_EXTS);
// findVideo("home/showreel") -> "/videos/home/showreel.mp4" (or null)
export const findVideo = (name) => findAsset(`videos/${name}`, VIDEO_EXTS);
