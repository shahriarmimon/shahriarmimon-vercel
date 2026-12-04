"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import { ScrollProgress } from "@/components/ScrollProgress";
import {
  CommandPalette,
  type SearchItem,
} from "@/components/CommandPalette";

interface PaletteContextValue {
  openPalette: () => void;
}

const PaletteContext = createContext<PaletteContextValue>({
  openPalette: () => {},
});

export function useCommandPalette() {
  return useContext(PaletteContext);
}

export function MotionProvider({
  children,
  searchItems,
}: {
  children: ReactNode;
  searchItems: SearchItem[];
}) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PaletteContext.Provider value={{ openPalette }}>
        <ScrollProgress />
        {children}
        <CommandPalette
          open={paletteOpen}
          onClose={closePalette}
          items={searchItems}
        />
      </PaletteContext.Provider>
    </MotionConfig>
  );
}
