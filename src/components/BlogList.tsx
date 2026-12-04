"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import type { BlogPostMeta, CategoryItem } from "@/lib/blog";
import { SpotlightCard } from "@/components/SpotlightCard";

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
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#DCE4DF] bg-white p-4 shadow-[0_2px_10px_rgba(10,26,20,0.03)] sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B5E56]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts by title, tag, or topic..."
            aria-label="Search blog posts"
            className="w-full rounded-xl border border-[#DCE4DF] bg-[#F4F7F5] py-2.5 pr-9 pl-10 text-[0.9rem] text-[#0A1A14] placeholder:text-[#4B5E56] focus:border-[#166534] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear blog search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#4B5E56] hover:bg-[#E9F0EC] hover:text-[#0A1A14]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {orderedCategories.length >= 2 && (
          <div
            className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-wrap [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter posts by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!currentCategory}
              onClick={() => selectCategory(null)}
              className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.83rem] font-medium transition-colors ${
                !currentCategory
                  ? "border-[#091511] text-white"
                  : "border-[#DCE4DF] bg-[#F4F7F5] text-[#30433B] hover:border-[#166534]/40 hover:text-[#0A1A14]"
              }`}
            >
              {!currentCategory && (
                <motion.span
                  layoutId="blog-cat"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#091511]"
                />
              )}
              <span className="relative z-10">All</span>
              <span className="relative z-10 font-mono text-[0.72rem] opacity-75">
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
                  className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.83rem] font-medium transition-colors ${
                    active
                      ? "border-[#091511] text-white"
                      : "border-[#DCE4DF] bg-[#F4F7F5] text-[#30433B] hover:border-[#166534]/40 hover:text-[#0A1A14]"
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
                      className="absolute inset-0 rounded-full bg-[#091511]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span className="relative z-10 font-mono text-[0.72rem] opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE4DF] bg-white p-10 text-center text-[#4B5E56]">
          {query
            ? `No posts match "${query}".`
            : "No posts in this category yet. Check back soon."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredPosts.map((post) => {
            const postUrl = `/blog/${encodeURIComponent(post.slug)}`;
            const catSlug = slugifyCategory(post.category);
            return (
              <SpotlightCard key={post.slug} accent="emerald" className="p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {post.cover && (
                      <Link
                        href={postUrl}
                        className="mb-4 block aspect-video overflow-hidden rounded-xl border border-[#DCE4DF] bg-[#F4F7F5]"
                      >
                        <img
                          src={post.cover}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    )}

                    <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[0.82rem] text-[#4B5E56]">
                      <button
                        type="button"
                        onClick={() => selectCategory(catSlug)}
                        className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold tracking-wider text-[#166534] uppercase transition-colors hover:bg-[#D1FAE5]"
                      >
                        {post.category}
                      </button>
                      <span className="font-mono text-[0.76rem]">
                        {formatDate(post.date)}
                      </span>
                      <span>&middot;</span>
                      <span className="font-mono text-[0.76rem]">
                        {post.readingTime} min read
                      </span>
                    </div>

                    <h2 className="mb-2.5 font-serif text-[1.42rem] leading-snug font-medium text-[#0A1A14]">
                      <Link
                        href={postUrl}
                        className="text-inherit transition-colors hover:text-[#166534] hover:no-underline"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mb-5 text-[0.94rem] leading-relaxed text-[#4B5E56]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="border-t border-[#E9F0EC] pt-4">
                    <Link
                      href={postUrl}
                      className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#166534] hover:underline"
                    >
                      <span>Read Post</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </>
  );
}
