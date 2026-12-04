import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  formatDate,
  getAllPosts,
  getPostBySlug,
  slugifyCategory,
} from "@/lib/blog";
import { SharePostButton } from "@/components/SharePostButton";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date || undefined,
      images: post.cover ? [{ url: post.cover }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#5C6F66] transition-colors hover:text-[#10211A] hover:no-underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all posts</span>
        </Link>

        <SharePostButton />
      </div>

      <header className="mb-8 border-b border-[#DFE6E1] pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-[0.82rem] text-[#5C6F66]">
          <Link
            href={`/blog?category=${encodeURIComponent(
              slugifyCategory(post.category)
            )}`}
            className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[0.74rem] font-semibold tracking-wider text-[#166534] uppercase transition-colors hover:bg-[#D1FAE5] hover:no-underline"
          >
            {post.category}
          </Link>
          <span className="font-mono text-[0.8rem]">
            {formatDate(post.date)}
          </span>
          <span>&middot;</span>
          <span className="font-mono text-[0.8rem]">
            {post.readingTime} min read
          </span>
        </div>

        <h1 className="font-serif text-[2rem] leading-[1.2] font-semibold tracking-[-0.02em] text-[#10211A] sm:text-[2.35rem]">
          {post.title}
        </h1>

        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.78rem] text-[#5C6F66]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {post.cover && (
        <img
          src={post.cover}
          alt={post.title}
          className="mb-8 max-h-[420px] w-full rounded-xl border border-[#DFE6E1] object-cover"
        />
      )}

      <div
        className="markdown-body"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
