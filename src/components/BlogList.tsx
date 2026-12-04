"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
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
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get("category");
      setActiveSlug(slug);
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const configuredOrder = categories.map((c) => c.name);
  const usedCategories = [...new Set(posts.map((p) => p.category))];
  const orderedCategories = [
    ...configuredOrder.filter((c) => usedCategories.includes(c)),
    ...usedCategories.filter((c) => !configuredOrder.includes(c)),
  ];

  const currentCategory =
    orderedCategories.find((c) => slugifyCategory(c) === activeSlug) ?? null;

  const q = query.trim().toLowerCase();

  const filteredPosts = posts.filter((p) => {
    const matchesCat = !currentCategory || p.category === currentCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.summary} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const selectCategory = (slug: string | null) => {
    setActiveSlug(slug);
    const nextUrl = slug ? `/blog?category=${slug}` : "/blog";
    window.history.replaceState(null, "", nextUrl);
  };

  return (
    <>
      <div className="mb-7 space-y-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C6F66]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts by title, tag, or topic..."
            aria-label="Search blog posts"
            className="w-full rounded-xl border border-[#DFE6E1] bg-white py-2.5 pr-9 pl-10 text-[0.92rem] text-[#10211A] placeholder:text-[#5C6F66] focus:border-[#166534] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear blog search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5C6F66] hover:bg-[#F1F5F2] hover:text-[#10211A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {orderedCategories.length >= 2 && (
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter posts by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!currentCategory}
              onClick={() => selectCategory(null)}
              className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
                !currentCategory
                  ? "border-[#10211A] text-white"
                  : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
              }`}
            >
              {!currentCategory && (
                <motion.span
                  layoutId="blog-cat"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#10211A]"
                />
              )}
              <span className="relative z-10">All</span>
              <span className="relative z-10 font-mono text-[0.74rem] opacity-75">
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
                  className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
                    active
                      ? "border-[#10211A] text-white"
                      : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-cat"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#10211A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span className="relative z-10 font-mono text-[0.74rem] opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-[#DFE6E1] bg-white p-8 text-center text-[#5C6F66]">
          {query
            ? `No posts match "${query}".`
            : "No posts in this category yet. Check back soon."}
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filteredPosts.map((post) => {
            const postUrl = `/blog/${encodeURIComponent(post.slug)}`;
            const catSlug = slugifyCategory(post.category);
            return (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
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
              </motion.article>
            );
          })}
        </div>
      )}
    </>
  );
}
