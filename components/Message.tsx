"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export interface MessageData {
  id: string;
  username: string;
  text: string;
  timestamp: Date;
  type: "user" | "other" | "system";
  avatar?: string;
}

interface MessageProps {
  message: MessageData;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

const AVATAR_COLORS = [
  "bg-brand-accent",
  "bg-teal-500",
  "bg-pink-500",
  "bg-amber-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-purple-500",
  "bg-cyan-500",
];

function getAvatarColor(username: string): string {
  const index =
    username.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) %
    AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

const Message = memo(function Message({ message }: MessageProps) {
  const { username, text, timestamp, type } = message;
  const isUser = type === "user";
  const isSystem = type === "system";

  if (isSystem) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center"
      >
        <span className="text-xs text-gray-600 px-3 py-1 rounded-full bg-white/5 border border-white/5">
          {text}
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={clsx(
        "flex items-end gap-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      {!isUser && (
        <div
          className={clsx(
            "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold mb-0.5",
            getAvatarColor(username)
          )}
          aria-hidden="true"
        >
          {username.charAt(0).toUpperCase()}
        </div>
      )}

      {/* Bubble */}
      <div
        className={clsx(
          "flex flex-col gap-0.5 max-w-[78%]",
          isUser ? "items-end" : "items-start"
        )}
      >
        {/* Username (for others) */}
        {!isUser && (
          <span className="text-xs font-semibold text-gray-400 px-1">
            {username}
          </span>
        )}

        <div
          className={clsx(
            "px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
            isUser
              ? "rounded-br-sm text-white"
              : "rounded-bl-sm text-gray-200 bg-white/8 border border-white/5"
          )}
          style={
            isUser
              ? {
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  boxShadow: "0 2px 12px rgba(99,102,241,0.3)",
                }
              : { background: "rgba(255,255,255,0.05)" }
          }
        >
          {text}
        </div>

        <span className="text-xs text-gray-600 px-1 font-mono">
          {formatTime(timestamp)}
        </span>
      </div>
    </motion.div>
  );
});

export default Message;
