"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AWARDS } from "@/data/profile";

const AUTOPLAY_MS = 4500;

export function AwardsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + AWARDS.length) % AWARDS.length;
      setDirection(nextIdx >= currentIndex ? 1 : -1);
      setCurrentIndex(wrapped);
    },
    [currentIndex]
  );

  useEffect(() => {
    if (paused) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % AWARDS.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [paused, currentIndex]);

  const award = AWARDS[currentIndex];

  return (
    <div
      className="relative mt-4"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
        if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Awards and Honors"
    >
      <div className="relative overflow-hidden rounded-xl border border-[#DFE6E1] bg-white shadow-[0_4px_18px_rgba(16,33,26,0.05)]">
        {/* Autoplay progress bar */}
        <div className="h-[2.5px] w-full bg-[#F1F5F2]">
          {!paused && (
            <motion.div
              key={`progress-${currentIndex}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              className="h-full origin-left bg-[#166534]"
            />
          )}
        </div>

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article
            key={award.title}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DFE6E1] bg-[#F1F5F2]">
              <Image
                src={award.image}
                alt={award.alt}
                fill
                sizes="(max-width: 820px) 100vw, 760px"
                className="object-cover object-[center_20%]"
              />
            </div>
            <div className="p-5">
              <div className="mb-1 flex items-center justify-between gap-3">
                <h3 className="font-serif text-[1.16rem] font-semibold text-[#10211A]">
                  {award.title}
                </h3>
                <span className="shrink-0 rounded-full border border-[#DFE6E1] bg-[#F1F5F2] px-2.5 py-0.5 font-mono text-[0.75rem] font-medium text-[#166534]">
                  {award.year}
                </span>
              </div>
              <p className="text-[0.92rem] leading-relaxed text-[#5C6F66]">
                {award.description}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => goToSlide(currentIndex - 1)}
          aria-label="Previous award"
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#34453E] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Award slides"
        >
          {AWARDS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}: ${item.title}`}
              aria-selected={currentIndex === idx}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === idx
                  ? "w-6 bg-[#166534]"
                  : "w-2.5 bg-[#CBD5CE] hover:bg-[#9BAEA2]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goToSlide(currentIndex + 1)}
          aria-label="Next award"
          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DFE6E1] bg-white px-3.5 py-1.5 text-[0.84rem] font-medium text-[#34453E] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
