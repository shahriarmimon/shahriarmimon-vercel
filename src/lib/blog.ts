import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const CATEGORIES_FILE = path.join(process.cwd(), "content", "categories.json");

export interface CategoryItem {
  name: string;
  description?: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  cover: string;
  readingTime: number;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
}

export function slugifyCategory(name: string): string {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatDate(iso: string): string {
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

function toIsoDate(value: unknown): string {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const d = new Date(String(value));
  return Number.isNaN(d.getTime()) ? String(value) : d.toISOString().slice(0, 10);
}

export function getCategories(): CategoryItem[] {
  if (!fs.existsSync(CATEGORIES_FILE)) return [];
  const raw = fs.readFileSync(CATEGORIES_FILE, "utf8");
  const parsed = JSON.parse(raw) as { categories?: CategoryItem[] };
  return Array.isArray(parsed.categories) ? parsed.categories : [];
}

function parseMarkdownFile(fileName: string): {
  meta: BlogPostMeta;
  draft: boolean;
  body: string;
} {
  const fullPath = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, "");
  const { data, content } = matter(raw);

  const words = content
    .replace(/[#>*_`[\]()!-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  const slug = fileName.replace(/\.md$/, "");

  return {
    meta: {
      slug,
      title: typeof data.title === "string" && data.title ? data.title : slug,
      date: toIsoDate(data.date),
      category:
        typeof data.category === "string" && data.category
          ? data.category
          : "Uncategorized",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      summary: typeof data.summary === "string" ? data.summary : "",
      cover: typeof data.cover === "string" ? data.cover : "",
      readingTime: Math.max(1, Math.round(words / 200)),
    },
    draft: data.draft === true || data.draft === "true",
    body: content,
  };
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(parseMarkdownFile)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.meta)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slug || slug.includes("..") || slug.includes("/")) return null;
  const fileName = `${slug}.md`;
  const fullPath = path.join(POSTS_DIR, fileName);
  if (!fs.existsSync(fullPath)) return null;

  const parsed = parseMarkdownFile(fileName);
  if (parsed.draft) return null;

  const html = await marked.parse(parsed.body);
  return {
    ...parsed.meta,
    html,
  };
}
