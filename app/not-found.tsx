"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Radio, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(99,102,241,0.1) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 text-center flex flex-col items-center gap-6 max-w-sm"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-20 h-20 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-center shadow-card"
        >
          <Radio size={36} className="text-brand-accent opacity-50" />
        </motion.div>

        {/* 404 */}
        <div>
          <p
            className="text-8xl font-bold text-gradient leading-none mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            404
          </p>
          <p
            className="text-xl text-white font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Event not found
          </p>
          <p className="text-gray-500 text-sm mt-2">
            This event may have ended or the link is incorrect.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link
            href="/"
            className="btn-primary flex items-center justify-center gap-2 flex-1"
          >
            <Home size={15} />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-ghost flex items-center justify-center gap-2 flex-1 border border-brand-border"
          >
            <ArrowLeft size={15} />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}
