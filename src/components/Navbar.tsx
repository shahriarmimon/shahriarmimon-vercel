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
      className="sticky top-0 z-50 border-b border-white/10 bg-[#091511]/92 text-white backdrop-blur-xl"
    >
      <div className="mx-auto flex min-h-[4.25rem] w-full max-w-[1160px] items-center justify-between gap-4 px-5 py-2 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-serif text-[1.22rem] font-medium tracking-[-0.015em] whitespace-nowrap text-white transition-colors hover:text-[#34D399] hover:no-underline"
        >
          <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_10px_#34D399]" />
          <span>{SITE_CONFIG.shortName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 whitespace-nowrap md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[0.9rem] transition-colors hover:no-underline ${
                  active
                    ? "font-semibold text-white"
                    : "font-medium text-[#A4BDB3] hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.65)]"
                  />
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={openPalette}
            aria-label="Search site (Command+K)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[0.8rem] font-medium text-[#CBE0D7] transition-colors hover:border-[#34D399]/50 hover:bg-white/10 hover:text-white"
          >
            <Search className="h-3.5 w-3.5 text-[#34D399]" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.68rem] text-[#A4BDB3]">
              ⌘K
            </kbd>
          </button>

          <a
            href={SITE_CONFIG.cvMailto}
            className="rounded-lg bg-[#10B981] px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#052016] shadow-[0_0_20px_rgba(16,185,129,0.28)] transition-all hover:bg-[#34D399] hover:no-underline"
          >
            Request CV
          </a>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Search site"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <Search className="h-4.5 w-4.5 text-[#34D399]" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated dark-glass mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="flex flex-col overflow-hidden border-t border-white/10 bg-[#091511] px-5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col pt-2 pb-4">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-white/10 py-2.5 text-[0.95rem] hover:no-underline ${
                      active
                        ? "font-semibold text-[#34D399]"
                        : "font-medium text-[#CBE0D7]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={SITE_CONFIG.cvMailto}
                className="mt-3 flex items-center justify-center rounded-lg bg-[#10B981] px-4 py-2.5 text-[0.9rem] font-semibold text-[#052016] hover:bg-[#34D399] hover:no-underline"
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
