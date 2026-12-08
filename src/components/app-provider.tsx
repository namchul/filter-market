"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useStoredState } from "@/lib/use-stored-state";
import { todayISO } from "@/lib/shop";

export interface TrackedFilter {
  id: string;
  label: string;
  emoji: string;
  months: number;
  /** 마지막 교체일 (YYYY-MM-DD) */
  last: string;
}

export const WISH_KEY = "filter-market:wishlist:v1";
export const TRACKER_KEY = "filter-market:tracker:v1";

interface AppState {
  ready: boolean;
  query: string;
  setQuery: (q: string) => void;

  wishlist: string[];
  isWished: (id: string) => boolean;
  toggleWish: (id: string) => void;

  tracked: TrackedFilter[];
  addTracked: (item: Omit<TrackedFilter, "id" | "last"> & { last?: string }) => void;
  resetTracked: (id: string) => void;
  removeTracked: (id: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [wishlist, setWishlist, wishReady] = useStoredState<string[]>(WISH_KEY, []);
  const [tracked, setTracked, trackReady] = useStoredState<TrackedFilter[]>(TRACKER_KEY, []);

  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const toggleWish = useCallback(
    (id: string) => {
      setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]));
    },
    [setWishlist],
  );

  const addTracked = useCallback(
    (item: Omit<TrackedFilter, "id" | "last"> & { last?: string }) => {
      setTracked((prev) => {
        const last = item.last ?? todayISO();
        const existing = prev.find((p) => p.label === item.label);
        if (existing) {
          return prev.map((p) =>
            p.id === existing.id ? { ...p, months: item.months, last, emoji: item.emoji } : p,
          );
        }
        const id =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        return [{ id, label: item.label, emoji: item.emoji, months: item.months, last }, ...prev];
      });
    },
    [setTracked],
  );

  const resetTracked = useCallback(
    (id: string) => {
      setTracked((prev) => prev.map((p) => (p.id === id ? { ...p, last: todayISO() } : p)));
    },
    [setTracked],
  );

  const removeTracked = useCallback(
    (id: string) => {
      setTracked((prev) => prev.filter((p) => p.id !== id));
    },
    [setTracked],
  );

  const value = useMemo<AppState>(
    () => ({
      ready: wishReady && trackReady,
      query,
      setQuery,
      wishlist,
      isWished,
      toggleWish,
      tracked,
      addTracked,
      resetTracked,
      removeTracked,
    }),
    [
      wishReady,
      trackReady,
      query,
      wishlist,
      isWished,
      toggleWish,
      tracked,
      addTracked,
      resetTracked,
      removeTracked,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
