import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

// Material Symbols Rounded geometry crafted directly for cartography and expedition controls (R-04).
function BaseIcon({
  size = 20,
  children,
  ...props
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconPeak(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 19L9.8 6.8a1 1 0 0 1 1.74 0L14.5 12l2.1-3.1a1 1 0 0 1 1.68.04L21 19H3Z" />
      <path d="M8.4 11.2L10.7 13l2.2-1.8" />
    </BaseIcon>
  );
}

export function IconCompare(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 19h18" />
      <path d="M5 19v-7l3-3 3 3v7" />
      <path d="M13 19V7l3-3 3 3v12" />
    </BaseIcon>
  );
}

export function IconCompass(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.6 8.4l-2.3 5.5-5.5 2.3 2.3-5.5 5.5-2.3Z" />
    </BaseIcon>
  );
}

export function IconOrbit(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-24 12 12)" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <path d="M18.6 7.4l1.5 1.8-2.3.4" />
    </BaseIcon>
  );
}

export function IconVolumeOn(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 9.5H8l4.5-3.8v12.6L8 14.5H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" />
      <path d="M16 9.2a4.5 4.5 0 0 1 0 5.6" />
      <path d="M18.6 6.8a8 8 0 0 1 0 10.4" />
    </BaseIcon>
  );
}

export function IconVolumeOff(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 9.5H8l4.5-3.8v12.6L8 14.5H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z" />
      <path d="M16.5 9.5l4 5" />
      <path d="M20.5 9.5l-4 5" />
    </BaseIcon>
  );
}

export function IconSun(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </BaseIcon>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7Z" />
    </BaseIcon>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16M4 12h16M4 17h12" />
    </BaseIcon>
  );
}

export function IconClose(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </BaseIcon>
  );
}

export function IconPause(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="6.5" y="5" width="3.5" height="14" rx="1.2" />
      <rect x="14" y="5" width="3.5" height="14" rx="1.2" />
    </BaseIcon>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7 5.5l11.5 6.5L7 18.5V5.5Z" />
    </BaseIcon>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v11" />
      <path d="M7.5 11.5L12 16l4.5-4.5" />
      <path d="M5 19.5h14" />
    </BaseIcon>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.4-1.8h4.2L15.5 6h2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9Z" />
      <circle cx="12" cy="12.8" r="3.2" />
    </BaseIcon>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </BaseIcon>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M14.5 6.5L9 12l5.5 5.5" />
    </BaseIcon>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M9.5 6.5L15 12l-5.5 5.5" />
    </BaseIcon>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  );
}

export function IconLayers(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4L3.5 8.8 12 13.6l8.5-4.8L12 4Z" />
      <path d="M3.5 13.2L12 18l8.5-4.8" />
    </BaseIcon>
  );
}

export function IconQuiz(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="3.5" width="16" height="17" rx="3" />
      <path d="M8.5 9h7M8.5 13h5M8.5 16.5h3" />
    </BaseIcon>
  );
}

export function IconSettings(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </BaseIcon>
  );
}
