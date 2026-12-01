"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ColorScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";
const CHANGE_EVENT = "color-scheme-change";

function getSystemScheme(): ColorScheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredScheme(): ColorScheme | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function syncMetaTag(value: ColorScheme | null) {
  if (typeof document === "undefined") return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", value ?? "light dark");
  }
}

export function getSnapshot(): ColorScheme {
  return getStoredScheme() ?? getSystemScheme();
}

function getServerSnapshot(): ColorScheme {
  return "dark";
}

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      syncMetaTag(getStoredScheme());
      onStoreChange();
    }
  };

  const handleMediaChange = () => {
    onStoreChange();
  };

  mediaQuery.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onStoreChange);

  return () => {
    mediaQuery.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

export function toggleColorScheme() {
  const system = getSystemScheme();
  const current = getStoredScheme() ?? system;
  const target: ColorScheme = current === "dark" ? "light" : "dark";

  const nextStored: ColorScheme | null = target !== system ? target : null;

  try {
    if (nextStored) {
      window.localStorage.setItem(STORAGE_KEY, nextStored);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors (e.g., private browsing / blocked storage)
  }

  syncMetaTag(nextStored);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useColorScheme() {
  const scheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggle = useCallback(() => {
    toggleColorScheme();
  }, []);

  return { scheme, toggle };
}
