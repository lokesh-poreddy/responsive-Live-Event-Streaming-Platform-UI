"use client";

import React, { useState, useEffect, memo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radio,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { useTheme } from "@/hooks/useLocalStorage";
import clsx from "clsx";

interface NavbarProps {
  liveCount?: number;
}

const Navbar = memo(function Navbar({ liveCount = 3 }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass-strong shadow-[0_1px_0_rgba(255,255,255,0.05)]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-xl p-1">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="relative w-8 h-8 rounded-lg bg-accent-gradient flex items-center justify-center shadow-accent"
              >
                <Radio size={16} className="text-white" />
                {/* live dot */}
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-live animate-pulse-dot border border-brand-bg" />
              </motion.div>
              <span
                className="text-xl font-display font-bold text-white tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Stream
                <span className="text-gradient">Vault</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {["Discover", "Schedule", "Categories"].map((item) => (
                <Link
                  key={item}
                  href="/"
                  className="btn-ghost text-sm font-medium"
                >
                  {item}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Live count badge */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-live/10 border border-brand-live/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-live animate-pulse-dot" />
                <span className="text-xs text-brand-live font-mono font-medium">
                  {liveCount} LIVE
                </span>
              </div>

              {/* Theme toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ scale: 0.5, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0.5, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Notifications */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="relative w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent" />
              </motion.button>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex btn-primary items-center gap-1.5"
              >
                <Zap size={14} />
                Go Live
              </motion.button>

              {/* Mobile menu toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 glass-strong border-b border-white/5 md:hidden"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {["Discover", "Schedule", "Categories"].map((item) => (
                <Link
                  key={item}
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors font-medium"
                >
                  {item}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-white/5">
                <button className="btn-primary w-full flex items-center justify-center gap-2">
                  <Zap size={14} />
                  Go Live
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

export default Navbar;
