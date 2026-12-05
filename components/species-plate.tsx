import type { FloraFaunaItem, SpeciesIconMotif } from "@/lib/types";

interface SpeciesPlateProps {
  item: FloraFaunaItem;
}

// Tailored botanical, fauna, and topographic SVG specimen illustration (R-22 & R-23 compliant: zero fake stock photos).
function MotifArtwork({ motif }: { motif: SpeciesIconMotif }) {
  switch (motif) {
    case "edelweiss":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M120 148V82" />
          <path d="M120 124c-18-8-26-22-24-36" />
          <path d="M120 116c18-10 27-22 26-38" />
          <circle cx="120" cy="68" r="9" />
          <circle cx="104" cy="76" r="6" />
          <circle cx="136" cy="76" r="6" />
          <circle cx="111" cy="58" r="5" />
          <circle cx="129" cy="58" r="5" />
          <circle cx="120" cy="68" r="2.5" fill="currentColor" />
        </g>
      );
    case "fern":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M120 150c-2-36 6-72 22-96" />
          <path d="M119 130c-22-6-36-18-42-32" />
          <path d="M120 110c-20-6-32-16-36-28" />
          <path d="M123 92c-16-4-26-12-30-22" />
          <path d="M121 124c22-4 36-14 44-28" />
          <path d="M124 104c18-4 30-12 36-24" />
          <path d="M129 84c14-3 22-9 26-17" />
        </g>
      );
    case "orchid":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M120 148c-4-24 2-44 10-62" />
          <path d="M120 146c-18-10-32-10-44-2" />
          <path d="M122 146c18-10 32-10 42-2" />
          <path d="M130 86c-16-14-32-14-36 0 4 14 20 14 36 0Z" />
          <path d="M130 86c16-14 32-14 36 0-4 14-20 14-36 0Z" />
          <path d="M130 86c-8-20-6-34 0-38 6 4 8 18 0 38Z" />
          <circle cx="130" cy="86" r="4" fill="currentColor" />
        </g>
      );
    case "pitcher":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M92 52c16 0 22 14 22 30v36c0 16 10 26 22 26s22-12 22-30c0-18-6-32-18-36" />
          <ellipse cx="136" cy="78" rx="18" ry="6" />
          <path d="M122 68c8-12 22-14 32-4" />
          <path d="M120 112h32" strokeDasharray="3 4" />
        </g>
      );
    case "moss":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M62 132c14-24 32-34 52-24 14-22 38-24 54-4 10-8 24-4 28 28H62Z" />
          <path d="M84 114v-18M104 104V82M126 98V74M148 104V86M166 116v-16" />
          <circle cx="84" cy="94" r="2.2" fill="currentColor" />
          <circle cx="104" cy="80" r="2.2" fill="currentColor" />
          <circle cx="126" cy="72" r="2.2" fill="currentColor" />
          <circle cx="148" cy="84" r="2.2" fill="currentColor" />
        </g>
      );
    case "eagle":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M44 98c24-26 50-30 76-12 26-18 52-14 76 12-22-4-44 2-62 16l-14 22-14-22c-18-14-40-20-62-16Z" />
          <path d="M120 86v18" />
          <path d="M114 76l6-10 6 10" />
        </g>
      );
    case "tiger":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M68 122c14-28 42-38 72-32 16 3 28 12 34 26l-10 18H74l-6-12Z" />
          <path d="M150 94l12-10 8 12" />
          <path d="M98 94l-4 18M112 91l-3 22M126 91l-2 22M140 94l-1 18" />
          <circle cx="160" cy="104" r="2" fill="currentColor" />
        </g>
      );
    case "hornbill":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M74 134c6-26 20-44 42-48 12-2 22 4 28 14-14 14-24 28-28 44H74Z" />
          <path d="M124 88c22-4 42 2 56 16-18 0-34-2-48-8" />
          <path d="M126 84c6-12 18-14 28-6" />
          <circle cx="114" cy="96" r="2.2" fill="currentColor" />
        </g>
      );
    case "deer":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M76 142l6-34 42-6 18-24 14 4-4 14-12 6-4 40" />
          <path d="M144 76l-4-20M144 70l10-12M148 76l8-18" />
          <path d="M88 108v34M124 104v38" />
        </g>
      );
    case "cuscus":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M58 126c34-6 78-6 124 0" />
          <ellipse cx="116" cy="108" rx="28" ry="18" />
          <circle cx="144" cy="100" r="10" />
          <path d="M88 112c-16 0-24 16-12 24 10 6 22-4 18-12" />
          <circle cx="147" cy="98" r="2" fill="currentColor" />
        </g>
      );
    case "macaque":
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <circle cx="120" cy="84" r="18" />
          <path d="M98 142c4-22 12-34 22-34s18 12 22 34" />
          <circle cx="113" cy="82" r="2" fill="currentColor" />
          <circle cx="127" cy="82" r="2" fill="currentColor" />
          <path d="M114 91c4 3 8 3 12 0" />
        </g>
      );
    default:
      return (
        <g stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M62 124c18-28 46-40 74-30 10 4 18 10 28 10-10 8-20 14-32 16-14 14-36 18-70 4Z" />
          <path d="M94 98c12-16 28-22 46-18" />
          <circle cx="136" cy="98" r="2.2" fill="currentColor" />
        </g>
      );
  }
}

export function SpeciesPlate({ item }: SpeciesPlateProps) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-low">
      <svg
        viewBox="0 0 240 176"
        width={240}
        height={176}
        className="h-44 w-full text-on-surface"
        role="img"
        aria-label={`Ilustrasi kartografi spesimen ${item.name} (${item.scientificName})`}
      >
        <g stroke="currentColor" strokeOpacity="0.12" fill="none" strokeWidth="1">
          <ellipse cx="120" cy="96" rx="108" ry="62" />
          <ellipse cx="120" cy="96" rx="82" ry="46" />
          <ellipse cx="120" cy="96" rx="56" ry="31" />
          <line x1="16" y1="96" x2="224" y2="96" strokeDasharray="3 5" />
          <line x1="120" y1="16" x2="120" y2="164" strokeDasharray="3 5" />
        </g>
        <g className="text-primary">
          <MotifArtwork motif={item.motif} />
        </g>
      </svg>
      <figcaption className="flex items-center justify-between border-t border-outline-variant px-4 py-2.5 text-xs text-on-surface-variant">
        <span className="italic">{item.scientificName}</span>
        <span className="font-mono-tabular">{item.elevationBand}</span>
      </figcaption>
    </figure>
  );
}
