"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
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

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("atap-theme");
    const initial: ThemeMode = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      window.localStorage.setItem("atap-theme", next);
      return next;
    });
  }, []);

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
