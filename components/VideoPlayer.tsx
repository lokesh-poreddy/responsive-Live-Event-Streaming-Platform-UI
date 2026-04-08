"use client";

import React, { useState, memo } from "react";
import { motion } from "framer-motion";
import { Users, Maximize2, Volume2 } from "lucide-react";
import { useViewerCount } from "@/hooks/useLocalStorage";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  isLive: boolean;
  initialViewers: number;
}

function formatViewers(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

const VideoPlayer = memo(function VideoPlayer({
  videoUrl,
  title,
  isLive,
  initialViewers,
}: VideoPlayerProps) {
  const [loaded, setLoaded] = useState(false);
  const viewers = useViewerCount(initialViewers);

  // Convert watch URL to embed URL if needed
  const embedUrl = videoUrl.includes("embed")
    ? videoUrl
    : videoUrl.replace("watch?v=", "embed/");

  return (
    <div className="flex flex-col gap-3">
      {/* Player container */}
      <div className="relative rounded-2xl overflow-hidden bg-black shadow-[0_8px_40px_rgba(0,0,0,0.8)] border border-white/5">
        {/* Skeleton loader */}
        {!loaded && (
          <div className="absolute inset-0 skeleton z-10" />
        )}

        {/* Iframe */}
        <div className="aspect-video">
          <iframe
            src={`${embedUrl}?autoplay=1&mute=1&modestbranding=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
            onLoad={() => setLoaded(true)}
          />
        </div>

        {/* Live indicator overlay (top-left) */}
        {isLive && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-3 left-3 flex items-center gap-2"
          >
            <span className="live-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
              LIVE
            </span>
          </motion.div>
        )}
      </div>

      {/* Under-player stats bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm text-gray-400">
            <Users size={14} className="text-brand-accent" />
            <span className="font-mono tabular-nums">
              <motion.span
                key={viewers}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
              >
                {formatViewers(viewers)}
              </motion.span>
            </span>
            <span className="text-gray-600">watching</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-400">
            <Volume2 size={14} className="text-gray-500" />
            <span className="text-gray-500 text-xs">HD · 4K</span>
          </div>
        </div>

        <button
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors py-1 px-2 rounded-lg hover:bg-white/5"
          aria-label="Fullscreen"
        >
          <Maximize2 size={13} />
          <span>Theater</span>
        </button>
      </div>
    </div>
  );
});

export default VideoPlayer;
