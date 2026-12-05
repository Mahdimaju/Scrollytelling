"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ambienceEngine } from "@/lib/audio";

export type ThemeMode = "dark" | "light";

interface AppUiContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
  reducedMotion: boolean;
  motionPaused: boolean;
  toggleMotionPaused: () => void;
}

const AppUiContext = createContext<AppUiContextValue | null>(null);

function subscribeReducedMotion(callback: () => void): () => void {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void): () => void {
  themeListeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  return window.localStorage.getItem("atap-theme") === "light"
    ? "light"
    : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<ThemeMode>(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark"
  );
  const reducedMotion = useSyncExternalStore<boolean>(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("atap-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    themeListeners.forEach((listener) => listener());
  }, [theme]);

  const toggleAudio = useCallback(() => {
    const nowActive = ambienceEngine.toggle();
    setAudioEnabled(nowActive);
  }, []);

  const toggleMotionPaused = useCallback(() => {
    setMotionPaused((prev) => !prev);
  }, []);

  return (
    <AppUiContext.Provider
      value={{
        theme,
        toggleTheme,
        audioEnabled,
        toggleAudio,
        reducedMotion,
        motionPaused,
        toggleMotionPaused,
      }}
    >
      {children}
    </AppUiContext.Provider>
  );
}

export function useAppUi() {
  const ctx = useContext(AppUiContext);
  if (!ctx) {
    throw new Error("useAppUi harus digunakan di dalam ThemeProvider.");
  }
  return ctx;
}
