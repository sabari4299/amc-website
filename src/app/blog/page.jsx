import Cta from "@/shared/sections/Cta";
import { posts } from "@/shared/data/blog";
import BlogHero from "./_components/BlogHero";
import FeaturedPost from "./_components/FeaturedPost";
import PostIndex from "./_components/PostIndex";

export const metadata = {
  title: "Blog",
  description:
    "Insights, trends, and expert tips in the world of design, branding and digital marketing from Arion Media Corp.",
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;

  return (
    <>
      <BlogHero />
      <FeaturedPost post={featured} />
      <PostIndex posts={rest} />
      <Cta />
    </>
  );
}
