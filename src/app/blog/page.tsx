import type { Metadata } from "next";
import { getAllPosts, getCategories } from "@/lib/blog";
import { BlogList } from "@/components/BlogList";
import { PageBanner } from "@/components/PageBanner";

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
      <PageBanner
        eyebrow="Writing & Lab Notes"
        title="Blog"
        subtitle="Essays on plant stress biophysics, biomolecular condensates, and crop genetics."
      />

      <div className="mx-auto w-full max-w-[1160px] px-5 py-12 sm:py-14 md:px-8">
        <BlogList posts={posts} categories={categories} />
      </div>
    </div>
  );
}
