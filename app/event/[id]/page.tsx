"use client";

import React, { useMemo, useState, useCallback } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Share2,
  Bell,
  Users,
  Calendar,
  Clock,
  Tag,
  ChevronRight,
  Eye,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import clsx from "clsx";

import Navbar from "@/components/Navbar";
import VideoPlayer from "@/components/VideoPlayer";
import ChatBox from "@/components/ChatBox";
import EventCard from "@/components/EventCard";
import { events, type Event } from "@/data/events";
import { useLikedEvents } from "@/hooks/useLocalStorage";

// ─── helpers ──────────────────────────────────────────────────────────────────
function formatViewers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}

function formatDate(iso: string): string {
  try {
    return format(parseISO(iso), "EEEE, MMMM d · h:mm a");
  } catch {
    return iso;
  }
}

const CATEGORY_COLORS: Record<string, string> = {
  Tech: "text-brand-accent bg-brand-accent/10 border-brand-accent/20",
  Music: "text-teal-400 bg-teal-400/10 border-teal-400/20",
  Gaming: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  Education: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Sports: "text-green-400 bg-green-400/10 border-green-400/20",
  Art: "text-orange-400 bg-orange-400/10 border-orange-400/20",
};

// ─── main page ────────────────────────────────────────────────────────────────
export default function EventPage() {
  const params = useParams();
  const id = params?.id as string;

  const event = useMemo(() => events.find((e) => e.id === id), [id]);
  const liveCount = useMemo(() => events.filter((e) => e.isLive).length, []);

  const { isLiked, toggleLike } = useLikedEvents();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const relatedEvents = useMemo(() => {
    if (!event) return [];
    return events
      .filter((e) => e.category === event.category && e.id !== event.id)
      .slice(0, 4);
  }, [event]);

  const handleShare = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/event/${id}`;
    if (navigator.share) {
      navigator.share({ title: event?.title ?? "Event", url });
    } else {
      navigator.clipboard.writeText(url);
    }
  }, [id, event?.title]);

  // 404 if event doesn't exist
  if (!event) {
    notFound();
  }

  const liked = isLiked(event.id);

  return (
    <>
      {/* Ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.12) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Navbar liveCount={liveCount} />

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="pt-20 pb-2 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto"
        >
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link
              href="/"
              className="flex items-center gap-1.5 hover:text-white transition-colors group"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-0.5 transition-transform"
              />
              <span>All Events</span>
            </Link>
            <ChevronRight size={12} />
            <span
              className={clsx(
                "px-2 py-0.5 rounded-full text-xs font-semibold border",
                CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Tech
              )}
            >
              {event.category}
            </span>
            <ChevronRight size={12} />
            <span className="text-gray-400 truncate max-w-[200px]">
              {event.title}
            </span>
          </div>
        </motion.div>

        {/* Main content */}
        <main className="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto pb-16">
          <div className="flex flex-col lg:flex-row gap-5">
            {/* ─── Left: Video + Description ────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex-1 min-w-0"
            >
              {/* Video Player */}
              <VideoPlayer
                videoUrl={event.videoUrl}
                title={event.title}
                isLive={event.isLive}
                initialViewers={event.viewers}
              />

              {/* Title + Actions Row */}
              <div className="mt-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  {/* Title Block */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      {event.isLive && (
                        <span className="live-badge text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
                          LIVE
                        </span>
                      )}
                      <span
                        className={clsx(
                          "text-xs font-semibold px-2.5 py-1 rounded-full border",
                          CATEGORY_COLORS[event.category]
                        )}
                      >
                        {event.category}
                      </span>
                    </div>

                    <h1
                      className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {event.title}
                    </h1>

                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <div className="w-7 h-7 rounded-full bg-accent-gradient flex items-center justify-center text-white text-xs font-bold">
                          {event.host.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-300">
                          {event.host}
                        </span>
                      </div>
                      <span className="text-gray-600">·</span>
                      <div className="flex items-center gap-1">
                        <Users size={13} className="text-brand-accent" />
                        <span className="font-mono tabular-nums">
                          {formatViewers(event.viewers)}
                        </span>
                      </div>
                      <span className="text-gray-600">·</span>
                      <div className="flex items-center gap-1">
                        <Clock size={13} />
                        <span>{event.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Like */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => toggleLike(event.id)}
                      className={clsx(
                        "flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border",
                        liked
                          ? "text-pink-400 bg-pink-400/10 border-pink-400/25"
                          : "text-gray-400 bg-white/5 border-white/10 hover:text-pink-400 hover:bg-pink-400/10"
                      )}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={liked ? "liked" : "unliked"}
                          initial={{ scale: 0.5 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0.5 }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 20,
                          }}
                        >
                          <Heart
                            size={15}
                            className={liked ? "fill-pink-400" : ""}
                          />
                        </motion.span>
                      </AnimatePresence>
                      {liked ? "Liked" : "Like"}
                    </motion.button>

                    {/* Share */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={handleShare}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 bg-white/5 border border-white/10 hover:text-white hover:bg-white/10 transition-all duration-200"
                    >
                      <Share2 size={15} />
                      Share
                    </motion.button>

                    {/* Subscribe */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setIsSubscribed((v) => !v)}
                      className={clsx(
                        "flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                        isSubscribed
                          ? "text-brand-accent bg-brand-accent/10 border border-brand-accent/25"
                          : "btn-primary"
                      )}
                    >
                      <Bell size={15} />
                      {isSubscribed ? "Subscribed" : "Subscribe"}
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* ─ Description Section ─────────────────────────────────── */}
              <motion.section
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 p-5 rounded-2xl bg-brand-card border border-brand-border"
              >
                <h2
                  className="text-base font-semibold text-white mb-3 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <Eye size={16} className="text-brand-accent" />
                  About this event
                </h2>

                <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">
                  {event.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-brand-border">
                  <Tag size={13} className="text-gray-600 mt-0.5" />
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-gray-400 border border-white/5 hover:border-brand-accent/20 hover:text-brand-accent-light transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Event info grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5 pt-4 border-t border-brand-border">
                  <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/3 border border-white/5">
                    <span className="text-xs text-gray-600 font-medium">
                      Date
                    </span>
                    <span className="text-sm text-gray-300 font-medium flex items-center gap-1.5">
                      <Calendar size={13} className="text-brand-accent" />
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/3 border border-white/5">
                    <span className="text-xs text-gray-600 font-medium">
                      Duration
                    </span>
                    <span className="text-sm text-gray-300 font-medium flex items-center gap-1.5">
                      <Clock size={13} className="text-brand-accent" />
                      {event.duration}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/3 border border-white/5">
                    <span className="text-xs text-gray-600 font-medium">
                      Viewers
                    </span>
                    <span className="text-sm text-gray-300 font-medium flex items-center gap-1.5">
                      <Users size={13} className="text-brand-accent" />
                      {formatViewers(event.viewers)} watching
                    </span>
                  </div>
                </div>
              </motion.section>
            </motion.div>

            {/* ─── Right: Live Chat ─────────────────────────────────────── */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 lg:sticky lg:top-20 lg:self-start"
              style={{ height: "calc(100vh - 6rem)" }}
            >
              <ChatBox />
            </motion.aside>
          </div>

          {/* ─── Related Events ─────────────────────────────────────────── */}
          {relatedEvents.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12"
            >
              <div className="flex items-center justify-between mb-5">
                <h2
                  className="text-xl font-bold text-white flex items-center gap-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="text-gradient">More in {event.category}</span>
                </h2>
                <Link
                  href="/"
                  className="text-sm text-gray-500 hover:text-brand-accent-light transition-colors flex items-center gap-1"
                >
                  View all
                  <ChevronRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedEvents.map((relEvent, i) => (
                  <EventCard
                    key={relEvent.id}
                    event={relEvent}
                    isLiked={isLiked(relEvent.id)}
                    onLike={toggleLike}
                    index={i}
                  />
                ))}
              </div>
            </motion.section>
          )}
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
