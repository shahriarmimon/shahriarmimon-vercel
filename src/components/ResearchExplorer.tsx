"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Quote,
  Search,
  X,
} from "lucide-react";
import type { ProjectItem, PublicationItem } from "@/data/profile";
import { RichText } from "@/components/RichText";

type ResearchTab = "all" | "active" | "publications" | "previous";

function projectMatches(item: ProjectItem, q: string): boolean {
  if (!q) return true;
  const hay = [
    item.titleRuns.map((r) => r.text).join(""),
    item.subtitle,
    item.period,
    item.descriptionRuns.map((r) => r.text).join(""),
    ...item.methods,
    ...item.organisms,
    ...item.highlights,
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function pubMatches(item: PublicationItem, q: string): boolean {
  if (!q) return true;
  const hay = [
    item.venue,
    item.year,
    item.doiLabel,
    item.titleRuns.map((r) => r.text).join(""),
    item.authors.map((r) => r.text).join(""),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function ProjectCard({
  project,
  expanded,
  onToggle,
}: {
  project: ProjectItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const isOngoing = project.status === "active";

  return (
    <motion.div
      layout
      className="rounded-xl border border-[#DFE6E1] bg-white p-5 transition-colors hover:border-[#166534]/35 sm:p-6"
    >
      <div className="mb-1.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <h3 className="text-[1.08rem] leading-snug font-semibold text-[#10211A]">
          <RichText runs={project.titleRuns} />
        </h3>
        {isOngoing ? (
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.74rem] font-medium text-[#166534]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            {project.period}
          </span>
        ) : (
          <span className="shrink-0 font-mono text-[0.82rem] text-[#5C6F66]">
            {project.period}
          </span>
        )}
      </div>

      <div className="mb-3 text-[0.92rem] font-medium text-[#5C6F66]">
        {project.subtitle}
      </div>

      <p className="text-[0.95rem] leading-relaxed text-[#34453E]">
        <RichText runs={project.descriptionRuns} />
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F5F2] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.methods.map((method) => (
            <span
              key={method}
              className="rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-2 py-0.5 font-mono text-[0.72rem] text-[#34453E]"
            >
              {method}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.82rem] font-semibold text-[#166534] transition-colors hover:bg-[#ECFDF5]"
        >
          <span>{expanded ? "Hide details" : "Focus & organisms"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-lg border border-[#DFE6E1] bg-[#FAFBF9] p-4">
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#5C6F66] uppercase">
                  Systems:
                </span>
                {project.organisms.map((org) => (
                  <span
                    key={org}
                    className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[0.76rem] font-medium text-[#166534]"
                  >
                    <em>{org}</em>
                  </span>
                ))}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-[0.88rem] text-[#34453E]">
                {project.highlights.map((hl, idx) => (
                  <li key={idx}>{hl}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PublicationCard({ pub }: { pub: PublicationItem }) {
  const [citeOpen, setCiteOpen] = useState(false);
  const [citeFormat, setCiteFormat] = useState<"apa" | "bibtex">("apa");
  const [copied, setCopied] = useState(false);

  const activeText = citeFormat === "apa" ? pub.apaCitation : pub.bibtex;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard refusal */
    }
  };

  return (
    <motion.article
      layout
      className="rounded-xl border border-[#DFE6E1] bg-white p-5 transition-colors hover:border-[#1D4ED8]/35 sm:p-6"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[0.78rem] font-semibold tracking-wider text-[#1D4ED8] uppercase">
          {pub.venue} &middot; {pub.year}
        </span>
        <span className="font-mono text-[0.74rem] text-[#5C6F66]">
          DOI: {pub.doiLabel}
        </span>
      </div>

      <h3 className="mb-2.5 font-serif text-[1.18rem] leading-snug font-semibold text-[#10211A]">
        <RichText runs={pub.titleRuns} />
      </h3>

      <div className="mb-4 text-[0.92rem] leading-relaxed text-[#5C6F66]">
        <RichText runs={pub.authors} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={pub.doiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#10211A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8] hover:no-underline"
        >
          <span>Read Article</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={() => setCiteOpen((prev) => !prev)}
          aria-expanded={citeOpen}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-[0.84rem] font-semibold transition-colors ${
            citeOpen
              ? "border-[#166534] bg-[#ECFDF5] text-[#166534]"
              : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
          }`}
        >
          <Quote className="h-3.5 w-3.5" />
          <span>{citeOpen ? "Close Cite" : "Cite"}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {citeOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-lg border border-[#DFE6E1] bg-[#FAFBF9] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="inline-flex rounded-md border border-[#DFE6E1] bg-white p-0.5">
                  {(["apa", "bibtex"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCiteFormat(fmt)}
                      className={`rounded px-2.5 py-1 font-mono text-[0.72rem] font-semibold uppercase transition-colors ${
                        citeFormat === fmt
                          ? "bg-[#10211A] text-white"
                          : "text-[#5C6F66] hover:text-[#10211A]"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-white px-2.5 py-1 font-mono text-[0.74rem] font-medium text-[#10211A] transition-colors hover:border-[#166534]/40 hover:bg-[#ECFDF5]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#166534]" />
                      <span className="text-[#166534]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto rounded border border-[#DFE6E1] bg-white p-3 font-mono text-[0.76rem] leading-relaxed whitespace-pre-wrap text-[#34453E]">
                {activeText}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

interface ResearchExplorerProps {
  activeProjects: ProjectItem[];
  publications: PublicationItem[];
  previousProjects: ProjectItem[];
}

export function ResearchExplorer({
  activeProjects,
  publications,
  previousProjects,
}: ResearchExplorerProps) {
  const [tab, setTab] = useState<ResearchTab>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(
    activeProjects[0]?.id ?? null
  );

  const q = query.trim().toLowerCase();

  const filteredActive = useMemo(
    () => activeProjects.filter((p) => projectMatches(p, q)),
    [activeProjects, q]
  );
  const filteredPubs = useMemo(
    () => publications.filter((p) => pubMatches(p, q)),
    [publications, q]
  );
  const filteredPrev = useMemo(
    () => previousProjects.filter((p) => projectMatches(p, q)),
    [previousProjects, q]
  );

  const tabs: { id: ResearchTab; label: string; count: number }[] = [
    {
      id: "all",
      label: "All",
      count: filteredActive.length + filteredPubs.length + filteredPrev.length,
    },
    { id: "active", label: "Active Projects", count: filteredActive.length },
    { id: "publications", label: "Publications", count: filteredPubs.length },
    {
      id: "previous",
      label: "Previous Projects",
      count: filteredPrev.length,
    },
  ];

  const showActive =
    (tab === "all" || tab === "active") && filteredActive.length > 0;
  const showPubs =
    (tab === "all" || tab === "publications") && filteredPubs.length > 0;
  const showPrev =
    (tab === "all" || tab === "previous") && filteredPrev.length > 0;

  return (
    <div>
      {/* Interactive Filter & Search Controls */}
      <div className="mb-8 space-y-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C6F66]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword, species (e.g. Oryza, Adenium), or method..."
            aria-label="Filter research projects and publications"
            className="w-full rounded-xl border border-[#DFE6E1] bg-white py-2.5 pr-9 pl-10 text-[0.92rem] text-[#10211A] placeholder:text-[#5C6F66] focus:border-[#166534] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5C6F66] hover:bg-[#F1F5F2] hover:text-[#10211A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Research categories"
        >
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
                  active
                    ? "border-[#10211A] text-white"
                    : "border-[#DFE6E1] bg-white text-[#34453E] hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="research-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#10211A]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <span
                  className={`relative z-10 font-mono text-[0.74rem] ${
                    active ? "opacity-80" : "opacity-65"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {!showActive && !showPubs && !showPrev ? (
        <div className="rounded-xl border border-[#DFE6E1] bg-white p-8 text-center text-[#5C6F66]">
          No projects or publications match &quot;{query}&quot;.
        </div>
      ) : (
        <div className="space-y-12">
          {showActive && (
            <section>
              <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
                Active Projects
              </h2>
              <div className="space-y-4">
                {filteredActive.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    expanded={expandedId === proj.id}
                    onToggle={() =>
                      setExpandedId((prev) =>
                        prev === proj.id ? null : proj.id
                      )
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {showPubs && (
            <section>
              <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
                Peer-Reviewed Publications
              </h2>
              <div className="space-y-4">
                {filteredPubs.map((pub) => (
                  <PublicationCard key={pub.id} pub={pub} />
                ))}
              </div>
            </section>
          )}

          {showPrev && (
            <section>
              <h2 className="mb-4 font-serif text-[1.38rem] font-semibold text-[#10211A]">
                Previous Projects
              </h2>
              <div className="space-y-4">
                {filteredPrev.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    expanded={expandedId === proj.id}
                    onToggle={() =>
                      setExpandedId((prev) =>
                        prev === proj.id ? null : proj.id
                      )
                    }
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
