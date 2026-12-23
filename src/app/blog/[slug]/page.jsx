import { notFound } from "next/navigation";
import Cta from "@/shared/sections/Cta";
import { posts } from "@/shared/data/blog";
import ArticleHeader from "../_components/ArticleHeader";
import PostContent from "../_components/PostContent";
import MorePosts from "../_components/MorePosts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: `${post.title}. Read more on the Arion Media Corp blog.`,
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <ArticleHeader post={post} />
      <PostContent post={post} />
      <MorePosts slug={slug} />
      <Cta />
    </>
  );
}
