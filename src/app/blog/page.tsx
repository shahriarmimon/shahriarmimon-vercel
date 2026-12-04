import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllPosts, getCategories } from "@/lib/blog";
import { BlogList } from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles, essays, and research notes on plant stress biophysics, biomolecular condensates, and crop genetics by Shahriar Mannan Imon Talukder.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();

  return (
    <div>
      <h1 className="mb-8 border-b border-[#DFE6E1] pb-4 font-serif text-[2rem] font-semibold tracking-[-0.02em] text-[#10211A]">
        Blog
      </h1>

      <Suspense
        fallback={
          <div className="rounded-xl border border-[#DFE6E1] bg-white p-6 text-sm text-[#5C6F66]">
            Loading posts...
          </div>
        }
      >
        <BlogList posts={posts} categories={categories} />
      </Suspense>
    </div>
  );
}
