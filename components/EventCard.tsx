"use client";

import React, { memo, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Share2,
  Eye,
  Users,
  Clock,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import { type Event } from "@/data/events";
import clsx from "clsx";

interface EventCardProps {
  event: Event;
  isLiked: boolean;
  onLike: (id: string) => void;
  index?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Tech: "text-brand-accent bg-brand-accent/10 border-brand-accent/20",
  Music: "text-teal-400 bg-teal-400/10 border-teal-400/20",
  Gaming: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  Education: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Sports: "text-green-400 bg-green-400/10 border-green-400/20",
  Art: "text-orange-400 bg-orange-400/10 border-orange-400/20",
};

function formatViewers(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

function formatDate(iso: string): string {
  try {
    return format(parseISO(iso), "MMM d · h:mm a");
  } catch {
    return iso;
  }
}

const EventCard = memo(function EventCard({
  event,
  isLiked,
  onLike,
  index = 0,
}: EventCardProps) {
  const handleLike = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      onLike(event.id);
    },
    [event.id, onLike]
  );

  const handleShare = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (navigator.share) {
        navigator.share({ title: event.title, url: `/event/${event.id}` });
      } else {
        navigator.clipboard.writeText(`${window.location.origin}/event/${event.id}`);
      }
    },
    [event.id, event.title]
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group card-base flex flex-col cursor-pointer h-full"
      role="article"
      aria-label={event.title}
    >
      <Link href={`/event/${event.id}`} className="flex flex-col h-full focus:outline-none">
        {/* Thumbnail */}
        <div className="relative overflow-hidden aspect-video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#131d2e] via-[#131d2e]/20 to-transparent" />

          {/* Top badges row */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            {/* Category pill */}
            <span
              className={clsx(
                "text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md",
                CATEGORY_COLORS[event.category] || CATEGORY_COLORS.Tech
              )}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {event.category}
            </span>

            {/* Live badge or duration */}
            {event.isLive ? (
              <span className="live-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
                LIVE
              </span>
            ) : (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono text-gray-300 bg-black/50 backdrop-blur-md border border-white/10">
                <Clock size={11} />
                {event.duration}
              </span>
            )}
          </div>

          {/* Viewer count overlay at bottom */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-xs text-gray-300 font-mono">
            <Users size={12} />
            <span>{formatViewers(event.viewers)} watching</span>
          </div>

          {/* Play icon on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1 }}
                className="w-0 h-0 border-t-[8px] border-b-[8px] border-l-[14px] border-t-transparent border-b-transparent border-l-white ml-1"
              />
            </div>
          </div>
        </div>

        {/* Card content */}
        <div className="flex flex-col flex-1 p-4 gap-3">
          {/* Title */}
          <h3
            className="text-white font-semibold text-sm leading-snug line-clamp-2 group-hover:text-brand-accent-light transition-colors duration-200"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {event.title}
          </h3>

          {/* Host + date row */}
          <div className="flex flex-col gap-1">
            <p className="text-xs text-gray-400 font-medium">
              by{" "}
              <span className="text-gray-300">{event.host}</span>
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar size={11} />
              <span>{formatDate(event.date)}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {event.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card footer — actions */}
        <div className="flex items-center justify-between px-4 pb-4 pt-0">
          <div className="flex items-center gap-2">
            {/* Like */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleLike}
              className={clsx(
                "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 border",
                isLiked
                  ? "text-pink-400 bg-pink-400/10 border-pink-400/20"
                  : "text-gray-500 bg-white/5 border-white/5 hover:text-pink-400 hover:bg-pink-400/10"
              )}
              aria-label={isLiked ? "Unlike event" : "Like event"}
              aria-pressed={isLiked}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isLiked ? "liked" : "unliked"}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  <Heart
                    size={13}
                    className={isLiked ? "fill-pink-400" : ""}
                  />
                </motion.span>
              </AnimatePresence>
              <span>Like</span>
            </motion.button>

            {/* Share */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-gray-500 bg-white/5 border border-white/5 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Share event"
            >
              <Share2 size={13} />
              <span>Share</span>
            </motion.button>
          </div>

          {/* View */}
          <motion.span
            whileHover={{ x: 3 }}
            className="flex items-center gap-1 text-xs font-semibold text-brand-accent-light hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <Eye size={13} />
            Watch
            <ArrowRight size={11} />
          </motion.span>
        </div>
      </Link>
    </motion.article>
  );
});

export default EventCard;
