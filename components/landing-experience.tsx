"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { TopAppBar } from "@/components/top-app-bar";
import { useAppUi } from "@/components/theme-provider";
import {
  IconChevronRight,
  IconClose,
  IconCompare,
  IconPeak,
} from "@/components/icons";
import type { Mountain } from "@/lib/types";

const NusantaraScene = dynamic(
  () =>
    import("@/components/three/nusantara-scene").then((m) => m.NusantaraScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface text-sm text-on-surface-variant">
        <span className="font-mono-tabular uppercase tracking-[0.08em]">
          Memuat peta topografi 3D Nusantara...
        </span>
      </div>
    ),
  }
);

interface LandingExperienceProps {
  mountains: Mountain[];
}

export function LandingExperience({ mountains }: LandingExperienceProps) {
  const { theme, motionPaused, reducedMotion } = useAppUi();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    mountains[0]?.slug ?? null
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const focusedSlug = hoveredSlug ?? selectedSlug;
  const focusedMountain =
    mountains.find((m) => m.slug === focusedSlug) ?? mountains[0] ?? null;

  const activeSeed = focusedMountain?.themeSeed ?? "sunrise";

  if (mountains.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-surface text-on-surface">
        <TopAppBar />
        <main
          id="konten-utama"
          className="mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-center justify-center px-6 pt-20 text-center"
        >
          <h1 className="font-display text-4xl">Belum ada gunung yang dipublikasikan</h1>
          <p className="mt-3 text-base text-on-surface-variant">
            Semua data 7 Summits sedang dalam status draf. Buka Admin CMS untuk memublikasikan atau memulihkan data bawaan.
          </p>
          <Link
            href="/admin"
            className="m3-interactive mt-6 inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
          >
            Buka Admin CMS
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div
      data-seed={activeSeed}
      className="relative flex min-h-[100dvh] flex-col bg-surface text-on-surface"
    >
      <TopAppBar
        subtitle="7 Summits Indonesia"
        showMotionToggle
        transparentOverCanvas
      />

      {/* Full-viewport 3D Archipelago Canvas Stage (Canvas-First principle) */}
      <div className="fixed inset-0 z-0">
        <NusantaraScene
          mountains={mountains}
          activeSlug={focusedSlug}
          onSelectMountain={(slug) => setSelectedSlug(slug)}
          lightTheme={theme === "light"}
          motionPaused={motionPaused}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Subtle directional edge gradient so editorial copy meets >= 4.5:1 over the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-[color:var(--md-surface)]/80 via-transparent to-[color:var(--md-surface)]/90"
      />

      <main
        id="konten-utama"
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-20 pb-5 md:px-6 md:pt-24 md:pb-6"
      >
        {/* Top Asymmetric Split: Editorial Title (Left) + Dynamic Mountain Tonal Card (Right on desktop) */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
          <section className="pointer-events-auto lg:col-span-6 xl:col-span-5">
            <div className="rounded-[28px] border border-outline-variant bg-surface-container/92 p-5 sm:p-6">
              <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.96] tracking-[-0.02em] text-on-surface">
                Menjelajah Atap Nusantara
              </h1>
              <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-on-surface-variant sm:text-base">
                Susuri kontur 3D tujuh puncak tertinggi di tujuh gugusan pulau Indonesia, dari dinding gamping bersalju Puncak Jaya hingga rimba purba Bukit Raya.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {focusedMountain ? (
                  <Link
                    href={`/gunung/${focusedMountain.slug}`}
                    className="m3-interactive inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
                  >
                    <IconPeak size={18} />
                    <span>Jelajahi {focusedMountain.name}</span>
                  </Link>
                ) : null}

                <Link
                  href="/perbandingan"
                  className="m3-interactive inline-flex min-h-[48px] items-center gap-2 rounded-full border border-outline-variant bg-surface-high px-5 text-sm font-medium text-on-surface"
                >
                  <IconCompare size={18} />
                  <span>Bandingkan Skala 3D</span>
                </Link>
              </div>
            </div>
          </section>

          {focusedMountain ? (
            <aside
              aria-label={`Ringkasan ${focusedMountain.name}`}
              className="pointer-events-auto lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9"
            >
              <div className="rounded-[24px] border border-outline-variant bg-surface-container p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                      {focusedMountain.island} · {focusedMountain.coordinates.label}
                    </p>
                    <h2 className="mt-1 font-display text-3xl leading-tight text-on-surface">
                      {focusedMountain.name}
                    </h2>
                    <p className="text-xs text-on-surface-variant">
                      {focusedMountain.localTitle}
                    </p>
                  </div>

                  {selectedSlug ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSlug(null);
                        setHoveredSlug(null);
                      }}
                      aria-label="Reset sorotan peta ke seluruh Nusantara"
                      title="Lihat seluruh Nusantara"
                      className="m3-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-high text-on-surface"
                    >
                      <IconClose size={18} />
                    </button>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary-container px-3 py-1 font-mono-tabular text-xs font-semibold text-on-primary-container">
                    {focusedMountain.elevationMeters.toLocaleString("id-ID")} mdpl
                  </span>
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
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
                  <span className="inline-flex items-center rounded-full bg-surface-high px-3 py-1 text-xs text-on-surface-variant">
                    {focusedMountain.zones.length} zona elevasi
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                  {focusedMountain.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-outline-variant pt-4">
                  <span className="text-xs text-on-surface-variant">
                    {focusedMountain.province}
                  </span>
                  <Link
                    href={`/gunung/${focusedMountain.slug}`}
                    className="m3-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary-container px-4 text-sm font-semibold text-on-primary-container"
                  >
                    <span>Masuk Ekspedisi</span>
                    <IconChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>
          ) : null}
        </div>

        {/* Bottom Material 3 Interactive 7 Summits Strip */}
        <section
          aria-label="Daftar 7 Puncak Tertinggi Indonesia"
          className="pointer-events-auto mt-6"
        >
          <div className="rounded-[24px] border border-outline-variant bg-surface-container/95 p-2.5 sm:p-3">
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                Pilih Puncak Ekspedisi (Urutan Elevasi)
              </p>
              <p className="hidden font-mono-tabular text-[11px] text-on-surface-variant sm:block">
                Klik kartu untuk menyorot pulau, lalu buka ekspedisi 3D
              </p>
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {mountains.map((mountain) => {
                const isSelected = focusedMountain?.slug === mountain.slug;
                return (
                  <button
                    key={mountain.id}
                    type="button"
                    onClick={() => setSelectedSlug(mountain.slug)}
                    onMouseEnter={() => setHoveredSlug(mountain.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    aria-pressed={isSelected}
                    className={`m3-interactive flex min-h-[64px] min-w-[168px] flex-1 flex-col justify-between rounded-2xl border px-3.5 py-2.5 text-left ${
                      isSelected
                        ? "border-primary bg-primary-container text-on-primary-container"
                        : "border-outline-variant bg-surface-low text-on-surface"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] opacity-80">
                        0{mountain.orderIndex} · {mountain.island}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold">
                        {mountain.elevationMeters.toLocaleString("id-ID")}m
                      </span>
                    </div>
                    <span className="mt-1 truncate text-sm font-semibold">
                      {mountain.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
