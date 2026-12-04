"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, ChevronLeft, ChevronRight } from "lucide-react";
import { AWARDS } from "@/data/profile";

const AUTOPLAY_MS = 4800;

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
      className="relative mt-5 overflow-hidden rounded-2xl border border-[#DCE4DF] bg-white shadow-[0_8px_30px_rgba(10,26,20,0.06)]"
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
      {/* Top emerald autoplay bar */}
      <div className="h-[3px] w-full bg-[#E9F0EC]">
        {!paused && (
          <motion.div
            key={`progress-${currentIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
            className="h-full origin-left bg-gradient-to-r from-[#166534] to-[#10B981]"
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 7 cols: Dramatic Gallery Photo Frame */}
        <div className="relative overflow-hidden border-b border-[#DCE4DF] bg-[#091511] lg:col-span-7 lg:border-r lg:border-b-0">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={award.image}
              custom={direction}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[16/10] w-full overflow-hidden lg:h-full lg:min-h-[360px]"
            >
              <Image
                src={award.image}
                alt={award.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#091511]/60 to-transparent"
              />
              <div className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full border border-white/20 bg-[#091511]/75 px-3 py-1 font-mono text-[0.72rem] text-white backdrop-blur-md">
                <Award className="h-3.5 w-3.5 text-[#34D399]" />
                <span>
                  {currentIndex + 1} / {AWARDS.length}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right 5 cols: Editorial Details + Thumbnail Selector */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <span className="inline-flex items-center rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-3 py-0.5 font-mono text-[0.76rem] font-semibold text-[#166534]">
                  Honored {award.year}
                </span>

                <h3 className="mt-3 font-serif text-[1.55rem] leading-[1.2] font-medium text-[#0A1A14]">
                  {award.title}
                </h3>

                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#4B5E56]">
                  {award.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 space-y-4">
            {/* Clickable 4-thumbnail strip */}
            <div className="grid grid-cols-4 gap-2">
              {AWARDS.map((item, idx) => {
                const active = currentIndex === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Select ${item.title}`}
                    aria-current={active ? "true" : undefined}
                    className={`relative aspect-[16/11] overflow-hidden rounded-lg border-2 transition-all ${
                      active
                        ? "border-[#166534] ring-2 ring-[#10B981]/25"
                        : "border-[#DCE4DF] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="120px"
                      className="object-cover object-[center_20%]"
                    />
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E9F0EC] pt-4">
              <button
                type="button"
                onClick={() => goToSlide(currentIndex - 1)}
                aria-label="Previous award"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DCE4DF] bg-[#F4F7F5] px-3.5 py-1.5 text-[0.84rem] font-medium text-[#30433B] transition-colors hover:border-[#166534]/40 hover:bg-[#E9F0EC] hover:text-[#0A1A14]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => goToSlide(currentIndex + 1)}
                aria-label="Next award"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DCE4DF] bg-[#F4F7F5] px-3.5 py-1.5 text-[0.84rem] font-medium text-[#30433B] transition-colors hover:border-[#166534]/40 hover:bg-[#E9F0EC] hover:text-[#0A1A14]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
