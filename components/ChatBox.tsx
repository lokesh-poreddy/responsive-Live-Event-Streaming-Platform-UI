"use client";

import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
  memo,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageSquare, Smile } from "lucide-react";
import Message, { type MessageData } from "./Message";
import { useAutoScroll } from "@/hooks/useLocalStorage";
import clsx from "clsx";

// ─── Bot simulation data ───────────────────────────────────────────────────────
const BOT_USERNAMES = [
  "TechWatcher42",
  "NeonLurker",
  "CodeBreaker",
  "StreamFan_99",
  "CoolViewer",
  "ReactNerd",
  "LightweightMax",
  "DevDave",
  "LoopQueen",
  "BinaryBee",
  "NullPointer",
  "SyntaxStar",
  "VoidCrafter",
  "AsyncAlex",
];

const BOT_MESSAGES = [
  "this is insane quality 🔥",
  "been waiting for this stream all week!",
  "can you repeat that last part?",
  "🙌🙌🙌",
  "best stream of the year no cap",
  "Love the content as always!",
  "this is making me want to build something rn",
  "audio sounds crystal clear today",
  "finally answered my question, thanks!",
  "Anyone else get chills at that part?",
  "LFG!!!",
  "share your setup pls",
  "10/10 would recommend this stream",
  "just joined, what did I miss?",
  "this collab is 🔥🔥",
  "can we get a timestamp?",
  "absolute banger of a session",
  "subscribed immediately",
];

function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Initial messages ──────────────────────────────────────────────────────────
const SEED_MESSAGES: MessageData[] = [
  {
    id: uid(),
    username: "StreamFan_99",
    text: "Just joined! The stream quality is 🔥",
    timestamp: new Date(Date.now() - 120_000),
    type: "other",
  },
  {
    id: uid(),
    username: "TechWatcher42",
    text: "been waiting for this one all week!!",
    timestamp: new Date(Date.now() - 90_000),
    type: "other",
  },
  {
    id: uid(),
    username: "CodeBreaker",
    text: "amazing content, already learning so much",
    timestamp: new Date(Date.now() - 60_000),
    type: "other",
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
const ChatBox = memo(function ChatBox() {
  const [messages, setMessages] = useState<MessageData[]>(SEED_MESSAGES);
  const [input, setInput] = useState("");
  const [username] = useState("You");
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useAutoScroll<HTMLDivElement>([messages]);
  const inputRef = useRef<HTMLInputElement>(null);

  // ── Bot interval ──────────────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: uid(),
          username: randomFrom(BOT_USERNAMES),
          text: randomFrom(BOT_MESSAGES),
          timestamp: new Date(),
          type: "other",
        },
      ]);
    }, Math.random() * 4000 + 3000);

    return () => clearInterval(interval);
  }, []);

  // ── Send message ──────────────────────────────────────────────────────────
  const sendMessage = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        username,
        text: trimmed,
        timestamp: new Date(),
        type: "user",
      },
    ]);
    setInput("");
    inputRef.current?.focus();
  }, [input, username]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-brand-border bg-brand-card shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-brand-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <MessageSquare size={15} className="text-brand-accent" />
          <span
            className="text-sm font-semibold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Live Chat
          </span>
          <span className="text-xs font-mono text-brand-live bg-brand-live/10 border border-brand-live/20 px-1.5 py-0.5 rounded-full">
            LIVE
          </span>
        </div>

        {/* typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-xs text-gray-500"
            >
              <span className="w-1 h-1 rounded-full bg-gray-500 animate-bounce [animation-delay:0ms]" />
              <span className="w-1 h-1 rounded-full bg-gray-500 animate-bounce [animation-delay:100ms]" />
              <span className="w-1 h-1 rounded-full bg-gray-500 animate-bounce [animation-delay:200ms]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-3 scrollbar-thin min-h-0"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
      </div>

      {/* Input */}
      <div className="px-3 py-3 border-t border-brand-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            className="w-9 h-9 flex items-center justify-center rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-colors flex-shrink-0"
            aria-label="Emoji picker"
          >
            <Smile size={17} />
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setIsTyping(e.target.value.length > 0);
            }}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsTyping(false)}
            placeholder="Say something…"
            maxLength={200}
            className={clsx(
              "flex-1 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-600 transition-all duration-200 bg-brand-surface border",
              input.length > 0
                ? "border-brand-accent/40 shadow-[0_0_0_3px_rgba(99,102,241,0.1)]"
                : "border-brand-border"
            )}
            aria-label="Chat message input"
          />

          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={sendMessage}
            disabled={!input.trim()}
            className={clsx(
              "w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 flex-shrink-0",
              input.trim()
                ? "bg-accent-gradient text-white shadow-accent"
                : "bg-white/5 text-gray-600 cursor-not-allowed"
            )}
            aria-label="Send message"
          >
            <Send size={15} className={input.trim() ? "translate-x-0.5 -translate-y-0.5" : ""} />
          </motion.button>
        </div>

        {/* Character count */}
        {input.length > 150 && (
          <div className="mt-1.5 flex justify-end">
            <span
              className={clsx(
                "text-xs font-mono",
                input.length > 180 ? "text-brand-live" : "text-gray-600"
              )}
            >
              {200 - input.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
});

export default ChatBox;
