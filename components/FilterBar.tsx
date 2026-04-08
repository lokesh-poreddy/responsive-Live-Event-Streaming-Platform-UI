"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { type Category, CATEGORIES } from "@/data/events";
import clsx from "clsx";

interface FilterBarProps {
  active: Category | "All";
  onChange: (category: Category | "All") => void;
  counts: Record<string, number>;
}

const CATEGORY_ICONS: Record<string, string> = {
  All: "🔥",
  Tech: "💻",
  Music: "🎵",
  Gaming: "🎮",
  Education: "📚",
  Sports: "⚽",
  Art: "🎨",
};

const FilterBar = memo(function FilterBar({
  active,
  onChange,
  counts,
}: FilterBarProps) {
  const all: (Category | "All")[] = ["All", ...CATEGORIES];

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
      <div className="flex items-center gap-1.5 text-gray-500 mr-1 flex-shrink-0">
        <Layers size={14} />
        <span className="text-xs font-medium hidden sm:block">Filter</span>
      </div>

      <div className="flex items-center gap-2 flex-nowrap">
        {all.map((cat) => {
          const isActive = active === cat;
          const count = cat === "All"
            ? Object.values(counts).reduce((a, b) => a + b, 0)
            : counts[cat] ?? 0;

          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.93 }}
              onClick={() => onChange(cat)}
              className={clsx(
                "relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex-shrink-0 border",
                isActive
                  ? "text-white border-brand-accent/40 shadow-accent"
                  : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-white/5"
              )}
              aria-pressed={isActive}
              aria-label={`Filter by ${cat}`}
            >
              {/* Active background */}
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.15) 100%)",
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}

              <span className="relative z-10 text-base leading-none">
                {CATEGORY_ICONS[cat]}
              </span>
              <span className="relative z-10" style={{ fontFamily: "var(--font-display)" }}>
                {cat}
              </span>
              {count > 0 && (
                <span
                  className={clsx(
                    "relative z-10 text-xs px-1.5 py-0.5 rounded-full font-mono tabular-nums",
                    isActive
                      ? "bg-brand-accent/30 text-brand-accent-light"
                      : "bg-white/5 text-gray-500"
                  )}
                >
                  {count}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
});

export default FilterBar;
