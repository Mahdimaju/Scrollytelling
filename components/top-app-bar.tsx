"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppUi } from "@/components/theme-provider";
import {
  IconClose,
  IconCompare,
  IconCompass,
  IconMenu,
  IconMoon,
  IconPause,
  IconPlay,
  IconSettings,
  IconSun,
  IconVolumeOff,
  IconVolumeOn,
} from "@/components/icons";

interface TopAppBarProps {
  subtitle?: string;
  showMotionToggle?: boolean;
  transparentOverCanvas?: boolean;
}

const NAV_LINKS = [
  { href: "/", label: "Peta Nusantara", icon: IconCompass },
  { href: "/perbandingan", label: "Bandingkan 7 Puncak", icon: IconCompare },
  { href: "/admin", label: "Admin CMS", icon: IconSettings },
];

export function TopAppBar({
  subtitle,
  showMotionToggle = false,
  transparentOverCanvas = false,
}: TopAppBarProps) {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    audioEnabled,
    toggleAudio,
    motionPaused,
    toggleMotionPaused,
  } = useAppUi();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-30 transition-colors ${
          transparentOverCanvas
            ? "bg-[color:var(--md-surface-hud)] backdrop-blur-md border-b border-outline-variant"
            : "bg-surface-container border-b border-outline-variant"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="group flex items-baseline gap-2.5 rounded-xl px-1 py-1 text-on-surface"
            >
              <span className="whitespace-nowrap font-display text-[1.4rem] leading-none tracking-tight sm:text-[1.7rem]">
                Atap Nusantara
              </span>
              {subtitle ? (
                <span className="hidden truncate font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant lg:inline">
                  {subtitle}
                </span>
              ) : null}
            </Link>
          </div>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1.5 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`m3-interactive inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium ${
                    active
                      ? "bg-primary-container text-on-primary-container font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {showMotionToggle ? (
              <button
                type="button"
                onClick={toggleMotionPaused}
                aria-pressed={motionPaused}
                aria-label={
                  motionPaused
                    ? "Lanjutkan gerakan latar 3D"
                    : "Jeda gerakan latar 3D"
                }
                title={
                  motionPaused ? "Lanjutkan gerak 3D" : "Jeda gerak 3D"
                }
                className="m3-interactive hidden h-11 items-center gap-1.5 rounded-full border border-outline-variant bg-surface-high px-3.5 text-xs font-medium text-on-surface sm:inline-flex"
              >
                {motionPaused ? <IconPlay size={16} /> : <IconPause size={16} />}
                <span className="hidden xl:inline">
                  {motionPaused ? "Lanjutkan 3D" : "Jeda 3D"}
                </span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={audioEnabled}
              aria-label={
                audioEnabled ? "Matikan audio alam" : "Nyalakan audio alam"
              }
              className={`m3-interactive inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border px-2.5 text-xs font-medium sm:px-3.5 ${
                audioEnabled
                  ? "border-primary bg-primary-container text-on-primary-container"
                  : "border-outline-variant bg-surface-high text-on-surface"
              }`}
            >
              {audioEnabled ? (
                <IconVolumeOn size={18} />
              ) : (
                <IconVolumeOff size={18} />
              )}
              <span className="hidden sm:inline font-mono-tabular uppercase tracking-[0.06em]">
                {audioEnabled ? "Audio ON" : "Audio OFF"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Ubah ke tema terang Material You"
                  : "Ubah ke tema gelap Material You"
              }
              className="m3-interactive inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-high text-on-surface"
            >
              {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="menu-navigasi-mobile"
              aria-label="Buka menu navigasi"
              className="m3-interactive inline-flex h-11 items-center gap-1.5 rounded-full border border-outline-variant bg-surface-high px-3.5 text-sm font-medium text-on-surface md:hidden"
            >
              <IconMenu size={18} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen ? (
        <div
          id="menu-navigasi-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi Atap Nusantara"
          className="fixed inset-0 z-50 flex justify-end md:hidden"
        >
          <div
            className="fixed inset-0 bg-[color:var(--md-surface-scrim)]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-surface-container p-5 border-l border-outline-variant">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <span className="font-display text-2xl text-on-surface">
                Atap Nusantara
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu navigasi"
                className="m3-interactive inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-high text-on-surface"
              >
                <IconClose size={20} />
              </button>
            </div>

            <nav
              aria-label="Navigasi seluler"
              className="mt-4 flex flex-col gap-2"
            >
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`m3-interactive flex min-h-[48px] items-center gap-3 rounded-2xl px-4 text-sm font-medium ${
                      active
                        ? "bg-primary-container text-on-primary-container font-semibold"
                        : "bg-surface-low text-on-surface"
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-4 border-t border-outline-variant text-xs text-on-surface-variant">
              {showMotionToggle ? (
                <button
                  type="button"
                  onClick={toggleMotionPaused}
                  aria-pressed={motionPaused}
                  className="m3-interactive flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-high text-xs font-medium text-on-surface"
                >
                  {motionPaused ? <IconPlay size={16} /> : <IconPause size={16} />}
                  <span>
                    {motionPaused ? "Lanjutkan Gerak 3D" : "Jeda Gerak 3D"}
                  </span>
                </button>
              ) : null}
              <p>7 Puncak Tertinggi Indonesia</p>
              <p className="font-mono-tabular">
                4.884 mdpl hingga 2.278 mdpl
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
