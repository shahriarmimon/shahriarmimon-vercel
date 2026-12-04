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
import { SpotlightCard } from "@/components/SpotlightCard";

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
    <SpotlightCard
      accent={isOngoing ? "emerald" : "cobalt"}
      className="flex h-full flex-col justify-between p-6"
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <h3 className="text-[1.12rem] leading-snug font-semibold text-[#0A1A14]">
              <RichText runs={project.titleRuns} />
            </h3>
            {isOngoing ? (
              <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[0.74rem] font-medium text-[#166534]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                {project.period}
              </span>
            ) : (
              <span className="shrink-0 rounded-full border border-[#DCE4DF] bg-[#F4F7F5] px-2.5 py-0.5 font-mono text-[0.76rem] text-[#4B5E56]">
                {project.period}
              </span>
            )}
          </div>

          <div className="mb-3 text-[0.9rem] font-medium text-[#4B5E56]">
            {project.subtitle}
          </div>

          <p className="text-[0.94rem] leading-relaxed text-[#30433B]">
            <RichText runs={project.descriptionRuns} />
          </p>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E9F0EC] pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {project.methods.map((method) => (
                <span
                  key={method}
                  className="rounded-md border border-[#DCE4DF] bg-[#F4F7F5] px-2 py-0.5 font-mono text-[0.72rem] text-[#30433B]"
                >
                  {method}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[0.82rem] font-semibold text-[#166534] transition-colors hover:bg-[#ECFDF5]"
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
                <div className="mt-3 rounded-xl border border-[#DCE4DF] bg-[#F4F7F5] p-4">
                  <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#4B5E56] uppercase">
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
                  <ul className="list-disc space-y-1 pl-4 text-[0.88rem] text-[#30433B]">
                    {project.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SpotlightCard>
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
    <SpotlightCard accent="cobalt" className="p-6 sm:p-7">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#EFF6FF] px-3 py-0.5 font-mono text-[0.75rem] font-semibold tracking-wider text-[#1D4ED8] uppercase">
          {pub.venue} &middot; {pub.year}
        </span>
        <span className="font-mono text-[0.75rem] text-[#4B5E56]">
          DOI: {pub.doiLabel}
        </span>
      </div>

      <h3 className="mb-2.5 font-serif text-[1.28rem] leading-snug font-medium text-[#0A1A14]">
        <RichText runs={pub.titleRuns} />
      </h3>

      <div className="mb-4 text-[0.92rem] leading-relaxed text-[#4B5E56]">
        <RichText runs={pub.authors} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={pub.doiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#091511] px-4 py-2 text-[0.84rem] font-semibold text-white transition-colors hover:bg-[#1D4ED8] hover:no-underline"
        >
          <span>Read Article</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={() => setCiteOpen((prev) => !prev)}
          aria-expanded={citeOpen}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[0.84rem] font-semibold transition-colors ${
            citeOpen
              ? "border-[#166534] bg-[#ECFDF5] text-[#166534]"
              : "border-[#DCE4DF] bg-[#F4F7F5] text-[#30433B] hover:border-[#166534]/40 hover:bg-[#E9F0EC] hover:text-[#0A1A14]"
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
            <div className="mt-4 rounded-xl border border-[#DCE4DF] bg-[#F4F7F5] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="inline-flex rounded-lg border border-[#DCE4DF] bg-white p-0.5">
                  {(["apa", "bibtex"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCiteFormat(fmt)}
                      className={`rounded-md px-3 py-1 font-mono text-[0.72rem] font-semibold uppercase transition-colors ${
                        citeFormat === fmt
                          ? "bg-[#091511] text-white"
                          : "text-[#4B5E56] hover:text-[#0A1A14]"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4DF] bg-white px-3 py-1 font-mono text-[0.74rem] font-medium text-[#0A1A14] transition-colors hover:border-[#166534]/40 hover:bg-[#ECFDF5]"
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

              <pre className="overflow-x-auto rounded-lg border border-[#DCE4DF] bg-white p-3.5 font-mono text-[0.76rem] leading-relaxed whitespace-pre-wrap text-[#30433B]">
                {activeText}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SpotlightCard>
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
      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-[#DCE4DF] bg-white p-4 shadow-[0_2px_10px_rgba(10,26,20,0.03)] sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4B5E56]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword, species (e.g. Oryza, Adenium), or method..."
            aria-label="Filter research projects and publications"
            className="w-full rounded-xl border border-[#DCE4DF] bg-[#F4F7F5] py-2.5 pr-9 pl-10 text-[0.9rem] text-[#0A1A14] placeholder:text-[#4B5E56] focus:border-[#166534] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#4B5E56] hover:bg-[#E9F0EC] hover:text-[#0A1A14]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-wrap [&::-webkit-scrollbar]:hidden"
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
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.83rem] font-medium transition-colors ${
                  active
                    ? "border-[#091511] text-white"
                    : "border-[#DCE4DF] bg-[#F4F7F5] text-[#30433B] hover:border-[#166534]/40 hover:text-[#0A1A14]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="research-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#091511]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <span
                  className={`relative z-10 font-mono text-[0.72rem] ${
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
        <div className="rounded-2xl border border-[#DCE4DF] bg-white p-10 text-center text-[#4B5E56]">
          No projects or publications match &quot;{query}&quot;.
        </div>
      ) : (
        <div className="space-y-14">
          {showActive && (
            <section>
              <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#166534] uppercase">
                Current Focus
              </div>
              <h2 className="mb-5 font-serif text-[1.6rem] font-medium text-[#0A1A14]">
                Active Projects
              </h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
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
              <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#1D4ED8] uppercase">
                Journal Articles
              </div>
              <h2 className="mb-5 font-serif text-[1.6rem] font-medium text-[#0A1A14]">
                Peer-Reviewed Publications
              </h2>
              <div className="space-y-5">
                {filteredPubs.map((pub) => (
                  <PublicationCard key={pub.id} pub={pub} />
                ))}
              </div>
            </section>
          )}

          {showPrev && (
            <section>
              <div className="mb-1 font-mono text-[0.7rem] font-semibold tracking-wider text-[#4B5E56] uppercase">
                Archive
              </div>
              <h2 className="mb-5 font-serif text-[1.6rem] font-medium text-[#0A1A14]">
                Previous Projects
              </h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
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
