"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// ─── useLocalStorage ───────────────────────────────────────────────────────────
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(value));
        }
      } catch (error) {
        console.error("useLocalStorage error:", error);
      }
    },
    [key]
  );

  return [storedValue, setValue];
}

// ─── useTheme ──────────────────────────────────────────────────────────────────
export function useTheme() {
  const [theme, setTheme] = useLocalStorage<"dark" | "light">("theme", "dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, toggleTheme };
}

// ─── useLikedEvents ────────────────────────────────────────────────────────────
export function useLikedEvents() {
  const [liked, setLiked] = useLocalStorage<string[]>("liked-events", []);

  const toggleLike = useCallback(
    (id: string) => {
      setLiked(
        liked.includes(id) ? liked.filter((l) => l !== id) : [...liked, id]
      );
    },
    [liked, setLiked]
  );

  const isLiked = useCallback((id: string) => liked.includes(id), [liked]);

  return { liked, toggleLike, isLiked };
}

// ─── useDebounce ───────────────────────────────────────────────────────────────
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// ─── useAutoScroll ─────────────────────────────────────────────────────────────
export function useAutoScroll<T extends HTMLElement>(deps: unknown[]) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

// ─── useViewerCount ────────────────────────────────────────────────────────────
export function useViewerCount(initial: number) {
  const [count, setCount] = useState(initial);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 21) - 10);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return count;
}
