"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { TopAppBar } from "@/components/top-app-bar";
import { useAppUi } from "@/components/theme-provider";
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconLayers,
  IconPeak,
} from "@/components/icons";
import type { CompareMountainItem } from "@/lib/types";

const ComparisonScene = dynamic(
  () =>
    import("@/components/three/comparison-scene").then(
      (m) => m.ComparisonScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface text-sm text-on-surface-variant">
        <span className="font-mono-tabular uppercase tracking-[0.08em]">
          Menyusun skala 3D 7 Summits Indonesia...
        </span>
      </div>
    ),
  }
);

type SortMode = "elevation" | "west-east" | "type";
type TypeFilter = "Semua" | "Vulkanik" | "Non-Vulkanik";

interface ComparisonExperienceProps {
  mountains: CompareMountainItem[];
}

export function ComparisonExperience({ mountains }: ComparisonExperienceProps) {
  const { theme, reducedMotion } = useAppUi();
  const [sortMode, setSortMode] = useState<SortMode>("elevation");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("Semua");
  const [showElevationLines, setShowElevationLines] = useState(true);
  const [showPeakLabels, setShowPeakLabels] = useState(true);
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);

  const visibleMountains = useMemo(() => {
    const filtered =
      typeFilter === "Semua"
        ? [...mountains]
        : mountains.filter((m) => m.mountainType === typeFilter);

    filtered.sort((a, b) => {
      if (sortMode === "elevation") return b.elevationMeters - a.elevationMeters;
      if (sortMode === "west-east") return a.westToEastOrder - b.westToEastOrder;
      if (a.mountainType !== b.mountainType) {
        return a.mountainType === "Vulkanik" ? -1 : 1;
      }
      return b.elevationMeters - a.elevationMeters;
    });

    return filtered;
  }, [mountains, sortMode, typeFilter]);

  const focusedMountain =
    visibleMountains.find((m) => m.slug === focusedSlug) ?? null;

  const highestElevation = useMemo(
    () => Math.max(...mountains.map((m) => m.elevationMeters), 4884),
    [mountains]
  );

  const cycleFocus = (direction: -1 | 1) => {
    if (visibleMountains.length === 0) return;
    if (!focusedSlug) {
      setFocusedSlug(visibleMountains[0].slug);
      return;
    }
    const idx = visibleMountains.findIndex((m) => m.slug === focusedSlug);
    const nextIdx =
      (idx + direction + visibleMountains.length) % visibleMountains.length;
    setFocusedSlug(visibleMountains[nextIdx].slug);
  };

  return (
    <div
      data-seed={focusedMountain?.themeSeed ?? "sunrise"}
      className="relative flex min-h-[100dvh] flex-col bg-surface text-on-surface"
    >
      <TopAppBar subtitle="Perbandingan Skala 3D" transparentOverCanvas />

      {/* 3D Scale Comparison Viewport */}
      <div className="fixed inset-0 z-0">
        {visibleMountains.length > 0 ? (
          <ComparisonScene
            mountains={visibleMountains}
            focusedSlug={focusedSlug}
            onSelectMountain={(slug) =>
              setFocusedSlug((prev) => (prev === slug ? null : slug))
            }
            showElevationLines={showElevationLines}
            showPeakLabels={showPeakLabels}
            lightTheme={theme === "light"}
            reducedMotion={reducedMotion}
          />
        ) : null}
      </div>

      <main
        id="konten-utama"
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-20 pb-5 md:px-6 md:pt-24"
      >
        {/* Top Floating Material 3 Control Bar */}
        <section className="pointer-events-auto flex flex-col gap-3 rounded-[24px] border border-outline-variant bg-surface-container/94 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-3xl leading-none text-on-surface sm:text-4xl">
              Perbandingan Skala 7 Puncak
            </h1>
            <p className="mt-1 text-xs text-on-surface-variant sm:text-sm">
              Skala ketinggian vertikal akurat (1.000 hingga 5.000 mdpl). Klik puncak untuk memfokuskan kamera.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Material 3 Segmented Control: Sort */}
            <div
              role="group"
              aria-label="Urutkan 7 puncak"
              className="inline-flex flex-wrap rounded-full border border-outline-variant bg-surface-low p-1"
            >
              {(
                [
                  { id: "elevation", label: "Tertinggi" },
                  { id: "west-east", label: "Barat ke Timur" },
                  { id: "type", label: "Tipe Geologi" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortMode(opt.id)}
                  aria-pressed={sortMode === opt.id}
                  className={`m3-interactive min-h-[38px] rounded-full px-3.5 text-xs font-semibold ${
                    sortMode === opt.id
                      ? "bg-primary-container text-on-primary-container"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Type filter chips */}
            <div
              role="group"
              aria-label="Filter tipe gunung"
              className="inline-flex gap-1.5"
            >
              {(["Semua", "Vulkanik", "Non-Vulkanik"] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setTypeFilter(filter);
                    setFocusedSlug(null);
                  }}
                  aria-pressed={typeFilter === filter}
                  className={`m3-interactive min-h-[44px] rounded-full border px-3.5 text-xs font-medium ${
                    typeFilter === filter
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant bg-surface-high text-on-surface"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Visual guide toggle chips */}
            <button
              type="button"
              onClick={() => setShowElevationLines((prev) => !prev)}
              aria-pressed={showElevationLines}
              className={`m3-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium ${
                showElevationLines
                  ? "border-primary bg-primary-container text-on-primary-container"
                  : "border-outline-variant bg-surface-high text-on-surface"
              }`}
            >
              <IconLayers size={15} />
              <span>Garis Elevasi</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPeakLabels((prev) => !prev)}
              aria-pressed={showPeakLabels}
              className={`m3-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium ${
                showPeakLabels
                  ? "border-primary bg-primary-container text-on-primary-container"
                  : "border-outline-variant bg-surface-high text-on-surface"
              }`}
            >
              <IconPeak size={15} />
              <span>Label Puncak</span>
            </button>
          </div>
        </section>

        {visibleMountains.length === 0 ? (
          <div className="pointer-events-auto mx-auto my-auto max-w-md rounded-3xl border border-outline-variant bg-surface-container p-6 text-center">
            <p className="font-display text-2xl text-on-surface">
              Tidak ada gunung pada filter ini
            </p>
            <p className="mt-2 text-sm text-on-surface-variant">
              Reset filter tipe geologi untuk menampilkan seluruh 7 puncak kembali.
            </p>
            <button
              type="button"
              onClick={() => setTypeFilter("Semua")}
              className="m3-interactive mt-4 inline-flex min-h-[44px] items-center rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
            >
              Tampilkan Semua Puncak
            </button>
          </div>
        ) : null}

        {/* Bottom Dock: Focused Mountain Summary + Quick Switcher */}
        <div className="pointer-events-auto mt-auto flex flex-col gap-3">
          {focusedMountain ? (
            <aside
              aria-label={`Detail perbandingan ${focusedMountain.name}`}
              className="ml-auto w-full max-w-md rounded-[24px] border border-outline-variant bg-surface-container p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                    {focusedMountain.island} · {focusedMountain.coordinatesLabel}
                  </p>
                  <h2 className="mt-1 font-display text-3xl text-on-surface">
                    {focusedMountain.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setFocusedSlug(null)}
                  aria-label="Kembali ke tampilan 7 gunung penuh"
                  className="m3-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-high text-on-surface"
                >
                  <IconClose size={18} />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-surface-low p-3">
                  <span className="block font-mono-tabular text-[11px] text-on-surface-variant">
                    KETINGGIAN
                  </span>
                  <span className="mt-0.5 block font-mono-tabular text-lg font-semibold text-on-surface">
                    {focusedMountain.elevationMeters.toLocaleString("id-ID")} mdpl
                  </span>
                </div>
                <div className="rounded-2xl bg-surface-low p-3">
                  <span className="block font-mono-tabular text-[11px] text-on-surface-variant">
                    SELISIH DARI TERTINGGI
                  </span>
                  <span className="mt-0.5 block font-mono-tabular text-lg font-semibold text-on-surface">
                    {focusedMountain.elevationMeters === highestElevation
                      ? "Puncak Tertinggi"
                      : `-${(
                          highestElevation - focusedMountain.elevationMeters
                        ).toLocaleString("id-ID")} m`}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                {focusedMountain.summary}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span
                  className="inline-flex rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor:
                      focusedMountain.mountainType === "Vulkanik"
                        ? "var(--md-caldera-bg)"
                        : "var(--md-moss-bg)",
                    color:
                      focusedMountain.mountainType === "Vulkanik"
                        ? "var(--md-caldera-fg)"
                        : "var(--md-moss-fg)",
                  }}
                >
                  {focusedMountain.mountainType}
                </span>

                <Link
                  href={`/gunung/${focusedMountain.slug}`}
                  className="m3-interactive inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
                >
                  <span>Masuk ke Ekspedisi 3D</span>
                  <IconChevronRight size={16} />
                </Link>
              </div>
            </aside>
          ) : null}

          <div className="flex items-center gap-2 rounded-[24px] border border-outline-variant bg-surface-container/95 p-2.5">
            <button
              type="button"
              onClick={() => cycleFocus(-1)}
              aria-label="Fokus gunung sebelumnya"
              className="m3-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-high text-on-surface"
            >
              <IconChevronLeft size={18} />
            </button>

            <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setFocusedSlug(null)}
                aria-pressed={focusedSlug === null}
                className={`m3-interactive min-h-[44px] shrink-0 rounded-full px-4 text-xs font-semibold ${
                  focusedSlug === null
                    ? "bg-primary text-on-primary"
                    : "bg-surface-low text-on-surface"
                }`}
              >
                Lihat Semua ({visibleMountains.length})
              </button>

              {visibleMountains.map((m) => {
                const active = focusedSlug === m.slug;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFocusedSlug(m.slug)}
                    aria-pressed={active}
                    className={`m3-interactive inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-medium ${
                      active
                        ? "border-primary bg-primary-container text-on-primary-container font-semibold"
                        : "border-outline-variant bg-surface-low text-on-surface"
                    }`}
                  >
                    <span>{m.name.replace("Gunung ", "")}</span>
                    <span className="font-mono-tabular opacity-80">
                      {m.elevationMeters.toLocaleString("id-ID")}m
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => cycleFocus(1)}
              aria-label="Fokus gunung berikutnya"
              className="m3-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-high text-on-surface"
            >
              <IconChevronRight size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
