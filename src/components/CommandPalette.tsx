"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  FlaskConical,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/profile";

export type SearchItemCategory =
  | "Pages"
  | "Publications"
  | "Projects"
  | "Blog"
  | "Quick Actions";

export interface SearchItem {
  id: string;
  title: string;
  subtitle?: string;
  category: SearchItemCategory;
  href?: string;
  external?: boolean;
  action?: "copy-email";
  keywords?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: SearchItem[];
}

function CategoryIcon({ category }: { category: SearchItemCategory }) {
  const cls = "h-4 w-4 shrink-0 text-[#5C6F66]";
  switch (category) {
    case "Pages":
      return <ArrowRight className={cls} />;
    case "Publications":
      return <BookOpen className="h-4 w-4 shrink-0 text-[#1D4ED8]" />;
    case "Projects":
      return <FlaskConical className="h-4 w-4 shrink-0 text-[#166534]" />;
    case "Blog":
      return <FileText className="h-4 w-4 shrink-0 text-[#166534]" />;
    case "Quick Actions":
      return <Sparkles className="h-4 w-4 shrink-0 text-[#1D4ED8]" />;
  }
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = `${item.title} ${item.subtitle || ""} ${item.category} ${
        item.keywords || ""
      }`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = async (item: SearchItem) => {
    if (item.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        setCopiedNotice(true);
        setTimeout(() => {
          setCopiedNotice(false);
          onClose();
        }, 700);
      } catch {
        onClose();
      }
      return;
    }

    onClose();
    if (!item.href) return;
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.href.startsWith("mailto:")) {
      window.location.href = item.href;
    } else {
      router.push(item.href);
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        executeItem(filtered[selectedIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const order: SearchItemCategory[] = [
      "Pages",
      "Projects",
      "Publications",
      "Blog",
      "Quick Actions",
    ];
    return order
      .map((category) => ({
        category,
        entries: filtered.filter((item) => item.category === category),
      }))
      .filter((g) => g.entries.length > 0);
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[#10211A]/35 px-4 pt-[11vh] backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Site search and quick actions"
        >
          <motion.div
            key="palette-panel"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white shadow-[0_24px_60px_rgba(16,33,26,0.18)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#DFE6E1] px-4 py-3">
              <Search className="h-4.5 w-4.5 shrink-0 text-[#5C6F66]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, papers, projects, or blog posts..."
                className="w-full bg-transparent text-[0.95rem] text-[#10211A] placeholder:text-[#5C6F66] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="rounded p-1 text-[#5C6F66] hover:bg-[#F1F5F2] hover:text-[#10211A]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-[#DFE6E1] bg-[#FAFBF9] px-2 py-0.5 font-mono text-[0.7rem] text-[#5C6F66] hover:text-[#10211A]"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {copiedNotice && (
                <div className="mb-2 flex items-center gap-2 rounded-lg border border-[#BBF7D0] bg-[#ECFDF5] px-3 py-2 text-[0.84rem] font-medium text-[#166534]">
                  <Check className="h-4 w-4" />
                  <span>Copied {SITE_CONFIG.email} to clipboard!</span>
                </div>
              )}

              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-[0.9rem] text-[#5C6F66]">
                  No matching pages, papers, or posts for &quot;{query}&quot;.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.category} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[0.7rem] font-semibold tracking-wider text-[#5C6F66] uppercase">
                      {group.category}
                    </div>
                    <div className="space-y-0.5">
                      {group.entries.map((item) => {
                        const flatIdx = filtered.findIndex(
                          (f) => f.id === item.id
                        );
                        const isSelected = flatIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(flatIdx)}
                            onClick={() => executeItem(item)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "bg-[#F1F5F2] text-[#10211A]"
                                : "text-[#34453E] hover:bg-[#FAFBF9]"
                            }`}
                          >
                            {item.action === "copy-email" ? (
                              <Copy className="h-4 w-4 shrink-0 text-[#166534]" />
                            ) : item.href?.startsWith("mailto:") ? (
                              <Mail className="h-4 w-4 shrink-0 text-[#166534]" />
                            ) : (
                              <CategoryIcon category={item.category} />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[0.9rem] font-medium text-[#10211A]">
                                {item.title}
                              </div>
                              {item.subtitle && (
                                <div className="truncate text-[0.78rem] text-[#5C6F66]">
                                  {item.subtitle}
                                </div>
                              )}
                            </div>
                            {isSelected && (
                              <span className="shrink-0 font-mono text-[0.7rem] text-[#166534]">
                                Enter
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-[#DFE6E1] bg-[#FAFBF9] px-4 py-2 font-mono text-[0.72rem] text-[#5C6F66]">
              <span>Navigate with Arrow keys and Enter</span>
              <span>Cmd+K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
