"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { TopAppBar } from "@/components/top-app-bar";
import { useAppUi } from "@/components/theme-provider";
import { SpeciesPlate } from "@/components/species-plate";
import { SummitQuiz } from "@/components/summit-quiz";
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconCompare,
  IconOrbit,
  IconPlus,
  IconQuiz,
} from "@/components/icons";
import { ambienceEngine } from "@/lib/audio";
import type { FloraFaunaItem, Mountain } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const ScrollyScene = dynamic(
  () =>
    import("@/components/three/scrolly-scene").then((m) => m.ScrollyScene),
  { ssr: false }
);

interface ScrollytellingExperienceProps {
  mountain: Mountain;
  prevMountain: { slug: string; name: string } | null;
  nextMountain: { slug: string; name: string } | null;
}

export function ScrollytellingExperience({
  mountain,
  prevMountain,
  nextMountain,
}: ScrollytellingExperienceProps) {
  const { theme, motionPaused, reducedMotion } = useAppUi();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  const minElevation = mountain.zones[0]?.minMeters ?? 1000;
  const maxElevation = mountain.elevationMeters;

  const [liveElevation, setLiveElevation] = useState(minElevation);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [freeExplore, setFreeExplore] = useState(false);
  const [selectedSpecies, setSelectedSpecies] =
    useState<FloraFaunaItem | null>(null);
  const [loaderPercent, setLoaderPercent] = useState(24);
  const [loaderVisible, setLoaderVisible] = useState(true);

  const handleSceneReady = useCallback(() => {
    setLoaderPercent(100);
    window.setTimeout(() => {
      setLoaderVisible(false);
    }, 260);
  }, []);

  // Fallback timer so slow WebGL initialization never traps users behind the preloader.
  useEffect(() => {
    const tick = window.setInterval(() => {
      setLoaderPercent((prev) => (prev < 92 ? prev + 14 : prev));
    }, 110);
    const guard = window.setTimeout(() => {
      setLoaderPercent(100);
      setLoaderVisible(false);
    }, 1500);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(guard);
    };
  }, []);

  // Lenis + GSAP ScrollTrigger + native scroll fallback camera & altimeter choreography.
  useEffect(() => {
    const trackEl = scrollTrackRef.current;
    if (!trackEl) return;

    const applyProgress = (rawProgress: number) => {
      const p = Math.max(0, Math.min(1, rawProgress));
      scrollProgressRef.current = p;
      setProgressPct(Math.round(p * 100));

      const nextAlt = Math.round(
        minElevation + p * (maxElevation - minElevation)
      );
      setLiveElevation(nextAlt);
      ambienceEngine.setAltitudeRatio(p);

      if (mountain.zones.length > 0) {
        const zIdx = Math.min(
          mountain.zones.length - 1,
          Math.floor(p * mountain.zones.length)
        );
        setActiveZoneIdx(zIdx);
      }
    };

    const syncFromWindowScroll = () => {
      const rect = trackEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const traveled = -rect.top;
      applyProgress(traveled / totalScrollable);
    };

    let rafId = 0;
    let lenis: Lenis | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", () => {
        ScrollTrigger.update();
        syncFromWindowScroll();
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    const trigger = ScrollTrigger.create({
      trigger: trackEl,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => applyProgress(self.progress),
    });

    window.addEventListener("scroll", syncFromWindowScroll, { passive: true });
    syncFromWindowScroll();

    return () => {
      window.removeEventListener("scroll", syncFromWindowScroll);
      trigger.kill();
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [maxElevation, minElevation, mountain.zones.length, reducedMotion]);

  // Pause Lenis scroll hijacking while orbiting freely or reading the species side sheet.
  useEffect(() => {
    if (!lenisRef.current) return;
    if (freeExplore || selectedSpecies) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [freeExplore, selectedSpecies]);

  // Close drawer or exit free explore cleanly on Escape (R-26 & R-32).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (selectedSpecies) {
        setSelectedSpecies(null);
      } else if (freeExplore) {
        setFreeExplore(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [freeExplore, selectedSpecies]);

  const jumpToElement = (elementId: string) => {
    setFreeExplore(false);
    const el = document.getElementById(elementId);
    if (!el) return;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(el, { offset: -88 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div
      data-seed={mountain.themeSeed}
      className="relative min-h-[100dvh] bg-surface text-on-surface"
    >
      <TopAppBar
        subtitle={`${mountain.name} · ${mountain.elevationMeters.toLocaleString("id-ID")} mdpl`}
        showMotionToggle
        transparentOverCanvas
      />

      {/* Topographic Contour Preloader (design.md Section 5, zero em dash) */}
      {loaderVisible ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface px-6 text-center transition-opacity duration-300"
        >
          <svg
            viewBox="0 0 220 110"
            width={220}
            height={110}
            className="text-primary"
            aria-hidden="true"
          >
            <path
              d="M14 96 L64 46 L94 64 L126 22 L166 56 L206 96"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M36 96 L82 62 L126 42 L176 74 L196 96"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
          </svg>
          <p className="mt-4 font-mono-tabular text-xs uppercase tracking-[0.08em] text-primary">
            MEMUAT TOPOGRAFI {mountain.name.toUpperCase()} · {loaderPercent}%
          </p>
          <p className="mt-3 max-w-md text-sm text-on-surface-variant">
            {mountain.preloaderFact}
          </p>
        </div>
      ) : null}

      {/* Persistent Sticky 3D Mountain Canvas Layer */}
      <div
        className={`fixed inset-0 z-0 ${
          freeExplore ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        <ScrollyScene
          mountain={mountain}
          scrollProgressRef={scrollProgressRef}
          freeExplore={freeExplore}
          lightTheme={theme === "light"}
          motionPaused={motionPaused}
          reducedMotion={reducedMotion}
          onSceneReady={handleSceneReady}
        />
      </div>

      {/* Desktop Left HUD: Material You Vertical Live Altimeter Rail */}
      <aside
        aria-label="Altimeter langsung dan navigasi zona elevasi"
        className={`fixed left-4 top-24 z-20 hidden w-48 flex-col rounded-[24px] border border-outline-variant bg-surface-container/92 p-4 transition-opacity duration-300 lg:flex ${
          freeExplore ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
          Elevasi Kamera
        </p>
        <p className="mt-1 font-mono-tabular text-2xl font-semibold text-on-surface">
          {liveElevation.toLocaleString("id-ID")}{" "}
          <span className="text-xs font-normal text-on-surface-variant">
            mdpl
          </span>
        </p>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-[4px] bg-surface-highest">
          <div
            className="h-full rounded-[4px] bg-primary transition-[width] duration-150"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>

        <nav aria-label="Daftar zona ketinggian" className="mt-4 flex flex-col gap-1">
          {mountain.zones.map((zone, idx) => {
            const isActive = idx === activeZoneIdx;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => jumpToElement(`zona-${zone.orderIndex}`)}
                aria-current={isActive ? "step" : undefined}
                className={`m3-interactive flex min-h-[44px] flex-col justify-center rounded-2xl px-3 py-1.5 text-left ${
                  isActive
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.08em] opacity-80">
                  0{zone.orderIndex} · {zone.minMeters.toLocaleString("id-ID")}m
                </span>
                <span className="truncate text-xs font-medium">
                  {zone.title}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => jumpToElement("kuis-puncak")}
            className="m3-interactive mt-1 flex min-h-[44px] items-center gap-2 rounded-2xl px-3 text-left text-xs font-medium text-on-surface-variant hover:text-on-surface"
          >
            <IconQuiz size={16} />
            <span>Kuis & Paspor</span>
          </button>
        </nav>
      </aside>

      {/* Mobile Top Slim Altimeter Bar (< 1024px) */}
      <div
        className={`fixed top-16 inset-x-0 z-20 border-b border-outline-variant bg-surface-container/95 px-4 py-2 transition-opacity duration-300 lg:hidden ${
          freeExplore ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-on-surface">
            {liveElevation.toLocaleString("id-ID")} MDPL
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-[4px] bg-surface-highest">
            <div
              className="h-full rounded-[4px] bg-primary"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
          <span className="font-mono-tabular text-[11px] text-on-surface-variant">
            Zona {Math.min(mountain.zones.length, activeZoneIdx + 1)}/
            {mountain.zones.length}
          </span>
        </div>

        <div className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
          {mountain.zones.map((zone, idx) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => jumpToElement(`zona-${zone.orderIndex}`)}
              className={`m3-interactive inline-flex min-h-[36px] shrink-0 items-center rounded-full px-3 text-xs font-medium ${
                idx === activeZoneIdx
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-high text-on-surface-variant"
              }`}
            >
              0{zone.orderIndex}. {zone.minMeters.toLocaleString("id-ID")}m
            </button>
          ))}
        </div>
      </div>

      {/* Main Scrollytelling Narrative Track */}
      <main
        id="konten-utama"
        className={`relative z-10 transition-opacity duration-300 ${
          freeExplore ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {/* Intro Opening Hero Section */}
        <div ref={scrollTrackRef}>
          <section className="mx-auto flex min-h-[92dvh] max-w-[1440px] flex-col justify-end px-4 pt-36 pb-24 md:px-6 lg:justify-center lg:pl-60">
            <div className="max-w-xl rounded-[28px] border border-outline-variant bg-surface-container/92 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                  {mountain.island} · {mountain.province}
                </span>
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor:
                      mountain.mountainType === "Vulkanik"
                        ? "var(--md-caldera-bg)"
                        : "var(--md-moss-bg)",
                    color:
                      mountain.mountainType === "Vulkanik"
                        ? "var(--md-caldera-fg)"
                        : "var(--md-moss-fg)",
                  }}
                >
                  {mountain.mountainType}
                </span>
              </div>

              <h1 className="mt-2 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-on-surface">
                {mountain.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-on-surface-variant">
                {mountain.localTitle} ·{" "}
                <span className="font-mono-tabular">
                  {mountain.elevationMeters.toLocaleString("id-ID")} mdpl
                </span>
              </p>

              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-on-surface-variant">
                {mountain.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpToElement("zona-1")}
                  className="m3-interactive inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
                >
                  Mulai Pendakian Zona 01
                </button>
                <span className="font-mono-tabular text-xs text-on-surface-variant">
                  {mountain.coordinates.label}
                </span>
              </div>
            </div>
          </section>

          {/* Altitude Zones Chapters (asymmetric alternating placement for RHYTHM 3) */}
          {mountain.zones.map((zone, idx) => {
            const alignRight = idx % 2 === 0;
            return (
              <section
                key={zone.id}
                id={`zona-${zone.orderIndex}`}
                aria-labelledby={`judul-zona-${zone.id}`}
                className="mx-auto flex min-h-[88dvh] max-w-[1440px] items-end px-4 py-16 md:px-6 lg:items-center lg:pl-60"
              >
                <article
                  className={`w-full max-w-[460px] rounded-[24px] border border-outline-variant bg-surface-container/92 p-5 sm:p-7 ${
                    alignRight ? "lg:ml-auto" : "lg:mr-auto"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-primary">
                      0{zone.orderIndex} / ZONA ELEVASI
                    </span>
                    <span className="rounded-full bg-surface-high px-3 py-1 font-mono-tabular text-xs text-on-surface">
                      {zone.elevationRange}
                    </span>
                  </div>

                  <h2
                    id={`judul-zona-${zone.id}`}
                    className="mt-3 font-display text-3xl leading-[1.06] text-on-surface sm:text-4xl"
                  >
                    {zone.title}
                  </h2>

                  <p className="mt-3 max-w-[42ch] text-sm leading-[1.68] text-on-surface sm:text-base">
                    {zone.narrative}
                  </p>

                  <dl className="mt-4 grid gap-2.5 border-t border-outline-variant pt-4 text-xs leading-relaxed sm:text-sm">
                    <div className="rounded-2xl bg-surface-low p-3">
                      <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                        Catatan Geologi
                      </dt>
                      <dd className="mt-1 text-on-surface">
                        {zone.geologyNote}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-surface-low p-3">
                      <dt className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                        Budaya & Sejarah Lokal
                      </dt>
                      <dd className="mt-1 text-on-surface">
                        {zone.cultureNote}
                      </dd>
                    </div>
                  </dl>

                  {zone.floraFauna.length > 0 ? (
                    <div className="mt-4 border-t border-outline-variant pt-4">
                      <p className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                        Flora & Fauna Zona Ini (Klik untuk detail)
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {zone.floraFauna.map((species) => (
                          <button
                            key={species.id}
                            type="button"
                            onClick={() => setSelectedSpecies(species)}
                            className="m3-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full border border-outline-variant bg-primary-container px-4 text-xs font-semibold text-on-primary-container sm:text-sm"
                          >
                            <IconPlus size={15} />
                            <span>{species.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </article>
              </section>
            );
          })}
        </div>

        {/* Summit Quiz + Expedition Navigation Footer */}
        <div className="relative z-10 bg-surface/95 border-t border-outline-variant">
          <div className="mx-auto max-w-4xl px-4 py-14 pb-36 md:px-6 lg:pl-60 lg:max-w-[1440px]">
            <div className="max-w-4xl">
              <SummitQuiz mountain={mountain} />

              <nav
                aria-label="Navigasi antar gunung 7 Summits"
                className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {prevMountain ? (
                  <Link
                    href={`/gunung/${prevMountain.slug}`}
                    className="m3-interactive flex min-h-[64px] items-center gap-3 rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-on-surface"
                  >
                    <IconChevronLeft size={20} />
                    <div>
                      <span className="block font-mono-tabular text-[11px] uppercase text-on-surface-variant">
                        Puncak Sebelumnya
                      </span>
                      <span className="text-sm font-semibold">
                        {prevMountain.name}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/"
                    className="m3-interactive flex min-h-[64px] items-center gap-3 rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-on-surface"
                  >
                    <IconChevronLeft size={20} />
                    <div>
                      <span className="block font-mono-tabular text-[11px] uppercase text-on-surface-variant">
                        Kembali
                      </span>
                      <span className="text-sm font-semibold">
                        Peta Nusantara
                      </span>
                    </div>
                  </Link>
                )}

                <Link
                  href="/perbandingan"
                  className="m3-interactive flex min-h-[64px] items-center justify-center gap-2 rounded-2xl border border-outline-variant bg-primary-container px-4 py-3 text-sm font-semibold text-on-primary-container"
                >
                  <IconCompare size={18} />
                  <span>Bandingkan 7 Puncak</span>
                </Link>

                {nextMountain ? (
                  <Link
                    href={`/gunung/${nextMountain.slug}`}
                    className="m3-interactive flex min-h-[64px] items-center justify-end gap-3 rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-right text-on-surface"
                  >
                    <div>
                      <span className="block font-mono-tabular text-[11px] uppercase text-on-surface-variant">
                        Puncak Berikutnya
                      </span>
                      <span className="text-sm font-semibold">
                        {nextMountain.name}
                      </span>
                    </div>
                    <IconChevronRight size={20} />
                  </Link>
                ) : (
                  <Link
                    href="/"
                    className="m3-interactive flex min-h-[64px] items-center justify-end gap-3 rounded-2xl border border-outline-variant bg-surface-container px-4 py-3 text-right text-on-surface"
                  >
                    <div>
                      <span className="block font-mono-tabular text-[11px] uppercase text-on-surface-variant">
                        Selesai
                      </span>
                      <span className="text-sm font-semibold">
                        Peta Nusantara
                      </span>
                    </div>
                    <IconChevronRight size={20} />
                  </Link>
                )}
              </nav>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Floating Material 3 Action Bar: Free Explore 3D Toggle */}
      <div className="fixed bottom-4 left-1/2 z-30 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-2 rounded-full border border-outline-variant bg-surface-container/95 p-1.5 shadow-md">
        <button
          type="button"
          onClick={() => setFreeExplore((prev) => !prev)}
          aria-pressed={freeExplore}
          className={`m3-interactive inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-semibold sm:px-5 sm:text-sm ${
            freeExplore
              ? "bg-primary text-on-primary"
              : "bg-primary-container text-on-primary-container"
          }`}
        >
          <IconOrbit size={18} />
          <span>{freeExplore ? "Kembali ke Cerita" : "Jelajah Bebas 3D"}</span>
        </button>

        {freeExplore ? (
          <span className="hidden pr-3 text-xs text-on-surface-variant sm:inline">
            Seret untuk memutar 360°, gulir untuk zoom
          </span>
        ) : (
          <button
            type="button"
            onClick={() => jumpToElement("kuis-puncak")}
            className="m3-interactive inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-surface-high px-4 text-xs font-medium text-on-surface sm:text-sm"
          >
            <IconQuiz size={16} />
            <span>Kuis</span>
          </button>
        )}
      </div>

      {/* Flora & Fauna Slide-Over Material 3 Side Sheet (does not reset scroll) */}
      {selectedSpecies ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="judul-spesies-drawer"
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
        >
          <div
            className="fixed inset-0 bg-[color:var(--md-surface-scrim)]"
            onClick={() => setSelectedSpecies(null)}
          />
          <div className="relative z-10 flex max-h-[88dvh] w-full flex-col overflow-y-auto rounded-t-[28px] border-t border-outline-variant bg-surface-container p-6 sm:h-full sm:max-h-none sm:max-w-md sm:rounded-t-none sm:rounded-l-[28px] sm:border-t-0 sm:border-l">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex rounded-full bg-primary-container px-3 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-on-primary-container">
                  {selectedSpecies.type} · {selectedSpecies.conservationStatus}
                </span>
                <h3
                  id="judul-spesies-drawer"
                  className="mt-2 font-display text-3xl text-on-surface"
                >
                  {selectedSpecies.name}
                </h3>
                <p className="text-sm italic text-on-surface-variant">
                  {selectedSpecies.scientificName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpecies(null)}
                aria-label="Tutup panel detail flora dan fauna"
                className="m3-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-high text-on-surface"
              >
                <IconClose size={20} />
              </button>
            </div>

            <div className="mt-5">
              <SpeciesPlate item={selectedSpecies} />
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                  Deskripsi Habitat
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-on-surface">
                  {selectedSpecies.description}
                </p>
              </div>

              <div className="rounded-2xl border border-outline-variant bg-surface-low p-4">
                <h4 className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-primary">
                  Fakta Ekologi
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-on-surface">
                  {selectedSpecies.uniqueFact}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <button
                type="button"
                onClick={() => setSelectedSpecies(null)}
                className="m3-interactive min-h-[48px] w-full rounded-full bg-primary text-sm font-semibold text-on-primary"
              >
                Kembali ke Zona Elevasi
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
