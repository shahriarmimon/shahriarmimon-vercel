"use client";

import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "emerald" | "cobalt";
}

export function SpotlightCard({
  children,
  className = "",
  accent = "emerald",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const glowColor =
    accent === "cobalt"
      ? "rgba(37, 99, 235, 0.10)"
      : "rgba(16, 185, 129, 0.11)";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, visible: false }))}
      className={`group relative overflow-hidden rounded-2xl border border-[#DCE4DF] bg-white shadow-[0_2px_12px_rgba(10,26,20,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/45 hover:shadow-[0_14px_34px_rgba(10,26,20,0.08)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: pos.visible ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
