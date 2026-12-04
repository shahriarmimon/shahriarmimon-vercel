"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AWARDS } from "@/data/profile";

export function AwardsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goToSlide = useCallback((index: number) => {
    const wrapped = (index + AWARDS.length) % AWARDS.length;
    setCurrentIndex(wrapped);
    const track = trackRef.current;
    if (!track) return;
    const slides = track.querySelectorAll<HTMLElement>("[data-slide]");
    const target = slides[wrapped];
    if (target) {
      track.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [currentIndex, paused, goToSlide]);

  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current;
      if (!track) return;
      const slides = track.querySelectorAll<HTMLElement>("[data-slide]");
      const target = slides[currentIndex];
      if (target) {
        track.scrollTo({ left: target.offsetLeft, behavior: "auto" });
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== currentIndex && idx >= 0 && idx < AWARDS.length) {
      setCurrentIndex(idx);
    }
  };

  return (
    <div
      className="relative mt-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {AWARDS.map((award) => (
          <article
            key={award.title}
            data-slide
            className="w-full shrink-0 snap-start overflow-hidden rounded-xl border border-[#DFE6E1] bg-white shadow-[0_2px_10px_rgba(16,33,26,0.04)]"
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
                <h3 className="font-serif text-[1.15rem] font-semibold text-[#10211A]">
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
          </article>
        ))}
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

        <div className="flex items-center gap-2" role="tablist" aria-label="Award slides">
          {AWARDS.map((award, idx) => (
            <button
              key={award.title}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}: ${award.title}`}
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
