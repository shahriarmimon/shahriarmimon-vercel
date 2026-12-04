"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta, CategoryItem } from "@/lib/blog";

function slugifyCategory(name: string): string {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return iso || "";
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
}

interface BlogListProps {
  posts: BlogPostMeta[];
  categories: CategoryItem[];
}

export function BlogList({ posts, categories }: BlogListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeSlug = searchParams.get("category");

  const configuredOrder = categories.map((c) => c.name);
  const usedCategories = [...new Set(posts.map((p) => p.category))];
  const orderedCategories = [
    ...configuredOrder.filter((c) => usedCategories.includes(c)),
    ...usedCategories.filter((c) => !configuredOrder.includes(c)),
  ];

  const currentCategory =
    orderedCategories.find((c) => slugifyCategory(c) === activeSlug) ?? null;

  const filteredPosts = currentCategory
    ? posts.filter((p) => p.category === currentCategory)
    : posts;

  const selectCategory = (slug: string | null) => {
    router.replace(slug ? `/blog?category=${slug}` : "/blog", {
      scroll: false,
    });
  };

  return (
    <>
      {orderedCategories.length >= 2 && (
        <div
          className="-mx-5 mb-7 flex gap-2 overflow-x-auto px-5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Filter posts by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!currentCategory}
            onClick={() => selectCategory(null)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
              !currentCategory
                ? "border-[#10211A] bg-[#10211A] text-white"
                : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
            }`}
          >
            <span>All</span>
            <span className="font-mono text-[0.74rem] opacity-70">
              {posts.length}
            </span>
          </button>

          {orderedCategories.map((cat) => {
            const catSlug = slugifyCategory(cat);
            const active = currentCategory === cat;
            const count = posts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(catSlug)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
                  active
                    ? "border-[#10211A] bg-[#10211A] text-white"
                    : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono text-[0.74rem] opacity-70">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-[#DFE6E1] bg-white p-8 text-center text-[#5C6F66]">
          No posts in this category yet. Check back soon.
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filteredPosts.map((post) => {
            const postUrl = `/blog/${encodeURIComponent(post.slug)}`;
            const catSlug = slugifyCategory(post.category);
            return (
              <article
                key={post.slug}
                className={`rounded-xl border border-[#DFE6E1] bg-white p-5 transition-all hover:border-[#166534]/35 hover:shadow-[0_4px_16px_rgba(16,33,26,0.05)] sm:p-6 ${
                  post.cover
                    ? "grid grid-cols-1 items-start gap-5 sm:grid-cols-[190px_1fr]"
                    : ""
                }`}
              >
                {post.cover && (
                  <Link
                    href={postUrl}
                    className="block aspect-video overflow-hidden rounded-lg border border-[#DFE6E1] bg-[#F1F5F2] sm:aspect-[4/3]"
                  >
                    <img
                      src={post.cover}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                )}

                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-[0.82rem] text-[#5C6F66]">
                    <button
                      type="button"
                      onClick={() => selectCategory(catSlug)}
                      className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[0.74rem] font-semibold tracking-wider text-[#166534] uppercase transition-colors hover:bg-[#D1FAE5]"
                    >
                      {post.category}
                    </button>
                    <span className="font-mono text-[0.78rem]">
                      {formatDate(post.date)}
                    </span>
                    <span>&middot;</span>
                    <span className="font-mono text-[0.78rem]">
                      {post.readingTime} min read
                    </span>
                  </div>

                  <h2 className="mb-2 font-serif text-[1.32rem] leading-snug font-semibold text-[#10211A]">
                    <Link
                      href={postUrl}
                      className="text-inherit transition-colors hover:text-[#166534] hover:no-underline"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mb-4 text-[0.94rem] leading-relaxed text-[#34453E]">
                    {post.summary}
                  </p>

                  <Link
                    href={postUrl}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#10211A] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:no-underline"
                  >
                    <span>Read Post</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
