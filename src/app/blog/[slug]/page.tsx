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
      {/* Dark Botanical Article Banner */}
      <header className="hero-mesh relative overflow-hidden border-b border-white/10 text-white">
        <div
          aria-hidden="true"
          className="microscopy-grid pointer-events-none absolute inset-0 opacity-55"
        />
        <div className="relative z-10 mx-auto w-full max-w-[840px] px-5 py-12 sm:py-14 md:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#B8CEC4] transition-colors hover:text-white hover:no-underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all posts</span>
            </Link>

            <SharePostButton />
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2.5 text-[0.82rem] text-[#B8CEC4]">
            <Link
              href={`/blog?category=${encodeURIComponent(
                slugifyCategory(post.category)
              )}`}
              className="rounded-full border border-[#34D399]/30 bg-[#10B981]/15 px-3 py-0.5 font-mono text-[0.74rem] font-semibold tracking-wider text-[#34D399] uppercase transition-colors hover:bg-[#10B981]/25 hover:no-underline"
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

          <h1 className="font-serif text-[2.2rem] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[2.85rem]">
            {post.title}
          </h1>

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.78rem] text-[#8FA89E]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Crisp Elevated Reading Sheet */}
      <div className="mx-auto w-full max-w-[840px] px-5 py-10 sm:py-12 md:px-8">
        <div className="rounded-2xl border border-[#DCE4DF] bg-white p-6 shadow-[0_6px_24px_rgba(10,26,20,0.04)] sm:p-10">
          {post.cover && (
            <img
              src={post.cover}
              alt={post.title}
              className="mb-8 max-h-[420px] w-full rounded-xl border border-[#DCE4DF] object-cover"
            />
          )}

          <div
            className="markdown-body"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </div>
      </div>
    </article>
  );
}
