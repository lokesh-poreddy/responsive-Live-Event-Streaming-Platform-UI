"use client";

import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, TrendingUp, Clock, Search as SearchIcon } from "lucide-react";
import dynamic from "next/dynamic";

import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import EventCard from "@/components/EventCard";
import SkeletonCard from "@/components/SkeletonCard";
import { events, type Category } from "@/data/events";
import { useLikedEvents, useDebounce } from "@/hooks/useLocalStorage";

const ParticleBackground = dynamic(
  () => import("@/components/ParticleBackground"),
  { ssr: false }
);

// ─── Hero section ──────────────────────────────────────────────────────────────
const Hero = memo(function Hero({ liveCount }: { liveCount: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto"
    >
      <div className="flex flex-col items-center text-center gap-5">
        {/* Live events chip */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-live/25 bg-brand-live/8"
        >
          <span className="w-2 h-2 rounded-full bg-brand-live animate-pulse-dot" />
          <span className="text-sm font-medium text-brand-live font-mono">
            {liveCount} events streaming now
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-3xl tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Your front row seat
          <br />
          to{" "}
          <span className="text-gradient">every live event</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl leading-relaxed"
        >
          Tech talks, live music, gaming championships, masterclasses — stream
          them all in one place, completely free.
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-6 mt-2"
        >
          {[
            { label: "Events", value: "15+", icon: Flame },
            { label: "Live Now", value: `${liveCount}`, icon: TrendingUp },
            { label: "Upcoming", value: "12", icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 text-white font-bold text-xl">
                <Icon size={16} className="text-brand-accent" />
                <span style={{ fontFamily: "var(--font-display)" }}>{value}</span>
              </div>
              <span className="text-xs text-gray-500">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
});

// ─── Empty state ───────────────────────────────────────────────────────────────
const EmptyState = memo(function EmptyState({ query }: { query: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="col-span-full flex flex-col items-center justify-center py-24 gap-4"
    >
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
        <SearchIcon size={28} className="text-gray-600" />
      </div>
      <div className="text-center">
        <p
          className="text-white font-semibold text-lg"
          style={{ fontFamily: "var(--font-display)" }}
        >
          No results for &ldquo;{query}&rdquo;
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Try a different keyword or filter category
        </p>
      </div>
    </motion.div>
  );
});

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [loading] = useState(false);
  const [showLiveOnly, setShowLiveOnly] = useState(false);

  const debouncedSearch = useDebounce(search, 250);
  const { isLiked, toggleLike } = useLikedEvents();

  const liveCount = useMemo(
    () => events.filter((e) => e.isLive).length,
    []
  );

  // Category counts for filter bar
  const counts = useMemo<Record<string, number>>(() => {
    const result: Record<string, number> = {};
    events.forEach((e) => {
      result[e.category] = (result[e.category] || 0) + 1;
    });
    return result;
  }, []);

  // Filtered + searched events
  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    return events.filter((e) => {
      const matchesCategory =
        activeCategory === "All" || e.category === activeCategory;
      const matchesSearch =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.host.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q));
      const matchesLive = !showLiveOnly || e.isLive;
      return matchesCategory && matchesSearch && matchesLive;
    });
  }, [debouncedSearch, activeCategory, showLiveOnly]);

  return (
    <>
      <ParticleBackground />

      {/* Hero radial glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% -5%, rgba(99,102,241,0.15) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Navbar liveCount={liveCount} />

        <Hero liveCount={liveCount} />

        {/* Controls bar */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <SearchBar value={search} onChange={setSearch} />
            </div>

            {/* Filters */}
            <div className="overflow-x-auto">
              <FilterBar
                active={activeCategory}
                onChange={setActiveCategory}
                counts={counts}
              />
            </div>
          </div>

          {/* Results count */}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-gray-500 font-mono">
              <span className="text-white font-semibold">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "event" : "events"} found
              {debouncedSearch && (
                <span className="text-gray-600">
                  {" "}for &ldquo;{debouncedSearch}&rdquo;
                </span>
              )}
            </p>

            {/* Live filter shortcut */}
            <button
              className={`flex items-center gap-1.5 text-xs transition-colors ${showLiveOnly ? 'text-brand-live font-semibold' : 'text-gray-500 hover:text-brand-live'}`}
              onClick={() => setShowLiveOnly((v) => !v)}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-live animate-pulse-dot" />
              {showLiveOnly ? '● Live Only' : 'Show Live Only'}  
            </button>
          </div>
        </motion.section>

        {/* Event grid */}
        <main className="px-4 sm:px-6 lg:px-8 max-w-screen-xl mx-auto pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <SkeletonCard key={`skeleton-${i}`} />
                  ))
                : filtered.length === 0
                ? [
                    <EmptyState
                      key="empty"
                      query={debouncedSearch || activeCategory}
                    />,
                  ]
                : filtered.map((event, i) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      isLiked={isLiked(event.id)}
                      onLike={toggleLike}
                      index={i}
                    />
                  ))}
            </AnimatePresence>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-brand-border py-8 text-center">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-gradient font-semibold">StreamVault</span>.
            Built with Next.js & Tailwind CSS.
          </p>
        </footer>
      </div>
    </>
  );
}
