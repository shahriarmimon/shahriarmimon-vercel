"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/profile";
import { useCommandPalette } from "@/components/MotionProvider";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { openPalette } = useCommandPalette();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleResize() {
      if (window.innerWidth > 820) setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#DFE6E1] bg-[#FAFBF9]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex min-h-[3.75rem] w-full max-w-[900px] items-center justify-between gap-4 px-5 py-2 md:px-6">
        <Link
          href="/"
          className="font-serif text-[1.15rem] font-semibold tracking-[-0.015em] whitespace-nowrap text-[#10211A] transition-colors hover:text-[#166534] hover:no-underline"
        >
          {SITE_CONFIG.shortName}
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 whitespace-nowrap md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-[0.9rem] transition-colors hover:no-underline ${
                  active
                    ? "font-semibold text-[#10211A]"
                    : "font-medium text-[#5C6F66] hover:text-[#10211A]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[#166534]"
                  />
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={openPalette}
            aria-label="Search site (Command+K)"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-white px-2.5 py-1.5 text-[0.8rem] font-medium text-[#5C6F66] shadow-[0_1px_2px_rgba(16,33,26,0.03)] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded bg-[#FAFBF9] px-1 font-mono text-[0.68rem] text-[#5C6F66]">
              ⌘K
            </kbd>
          </button>

          <a
            href={SITE_CONFIG.cvMailto}
            className="rounded-md border border-[#DFE6E1] bg-white px-3 py-1.5 text-[0.84rem] font-semibold text-[#10211A] shadow-[0_1px_2px_rgba(16,33,26,0.04)] transition-all hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:no-underline"
          >
            Request CV
          </a>
        </nav>

        {/* Mobile actions: Search + Menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Search site"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFE6E1] bg-white text-[#34453E] transition-colors hover:bg-[#F1F5F2]"
          >
            <Search className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFE6E1] bg-white text-[#10211A] transition-colors hover:bg-[#F1F5F2]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="flex flex-col overflow-hidden border-t border-[#DFE6E1] bg-white px-5 shadow-lg md:hidden"
          >
            <div className="flex flex-col pt-2 pb-4">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-[#F1F5F2] py-2.5 text-[0.95rem] hover:no-underline ${
                      active
                        ? "font-semibold text-[#166534]"
                        : "font-medium text-[#34453E]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={SITE_CONFIG.cvMailto}
                className="mt-3 flex items-center justify-center rounded-md border border-[#DFE6E1] bg-[#F1F5F2] px-4 py-2.5 text-[0.9rem] font-semibold text-[#10211A] hover:bg-[#E7EEE9] hover:no-underline"
              >
                Request CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
