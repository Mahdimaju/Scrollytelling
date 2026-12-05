import type { Mountain } from "@/lib/types";

interface PassportOptions {
  mountain: Mountain;
  score: number;
  total: number;
  explorerName?: string;
}

const ACCENT_BY_SEED: Record<
  Mountain["themeSeed"],
  { bg: string; surface: string; accent: string; ink: string; subtle: string }
> = {
  sunrise: {
    bg: "#121512",
    surface: "#1C211D",
    accent: "#E4B06A",
    ink: "#F4F5F0",
    subtle: "#B4BDB7",
  },
  caldera: {
    bg: "#161211",
    surface: "#231B19",
    accent: "#E08163",
    ink: "#F6F2EE",
    subtle: "#C2B4AD",
  },
  moss: {
    bg: "#0F1512",
    surface: "#19241E",
    accent: "#7CC29B",
    ink: "#F2F6F3",
    subtle: "#AFC2B7",
  },
  alpine: {
    bg: "#0F151A",
    surface: "#18232C",
    accent: "#8BB4CC",
    ink: "#F1F5F8",
    subtle: "#AEC0CC",
  },
};

export function renderExpeditionPassportDataUrl({
  mountain,
  score,
  total,
  explorerName,
}: PassportOptions): string {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const palette = ACCENT_BY_SEED[mountain.themeSeed] ?? ACCENT_BY_SEED.sunrise;

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  // Material You rounded expedition card frame.
  const pad = 56;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  roundRect(ctx, pad, pad, cardW, cardH, 48);
  ctx.fillStyle = palette.surface;
  ctx.fill();
  ctx.strokeStyle = "rgba(244,245,240,0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Topographic contour illustration header panel.
  const mapX = pad + 44;
  const mapY = pad + 140;
  const mapW = cardW - 88;
  const mapH = 470;
  roundRect(ctx, mapX, mapY, mapW, mapH, 32);
  ctx.fillStyle = palette.bg;
  ctx.fill();

  ctx.save();
  roundRect(ctx, mapX, mapY, mapW, mapH, 32);
  ctx.clip();

  // Concentric contour ellipses shaped uniquely per mountain orderIndex.
  const cx = mapX + mapW * 0.52;
  const cy = mapY + mapH * 0.58;
  for (let i = 1; i <= 10; i += 1) {
    ctx.beginPath();
    const rx = i * 44;
    const ry = i * 24;
    for (let step = 0; step <= 64; step += 1) {
      const a = (step / 64) * Math.PI * 2;
      const wobble =
        Math.sin(a * 3 + mountain.orderIndex) * (8 + i * 1.6) +
        Math.cos(a * 5 - mountain.orderIndex * 0.7) * (5 + i);
      const px = cx + Math.cos(a) * (rx + wobble);
      const py = cy + Math.sin(a) * (ry + wobble * 0.55);
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle =
      i <= 3 ? palette.accent : "rgba(244, 245, 240, 0.16)";
    ctx.lineWidth = i <= 2 ? 2.5 : 1.4;
    ctx.stroke();
  }

  // Summit elevation profile silhouette across the bottom of the contour box.
  ctx.beginPath();
  ctx.moveTo(mapX, mapY + mapH);
  const ridgePoints = 24;
  for (let i = 0; i <= ridgePoints; i += 1) {
    const t = i / ridgePoints;
    const dist = Math.abs(t - 0.52);
    const heightRatio = Math.max(0.06, Math.exp(-dist * dist * 16));
    const crag = Math.sin(i * 1.9 + mountain.orderIndex) * 14;
    const py = mapY + mapH - heightRatio * 230 - crag;
    ctx.lineTo(mapX + t * mapW, py);
  }
  ctx.lineTo(mapX + mapW, mapY + mapH);
  ctx.closePath();
  ctx.fillStyle = "rgba(244, 245, 240, 0.08)";
  ctx.fill();
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();

  // Header metadata row.
  ctx.fillStyle = palette.accent;
  ctx.font = "600 24px monospace";
  ctx.fillText("PASPOR EKSPEDISI · ATAP NUSANTARA", pad + 48, pad + 88);

  ctx.fillStyle = palette.subtle;
  ctx.font = "500 22px monospace";
  ctx.textAlign = "right";
  ctx.fillText(mountain.coordinates.label, width - pad - 48, pad + 88);
  ctx.textAlign = "left";

  // Summit title & elevation.
  ctx.fillStyle = palette.ink;
  ctx.font = "600 76px Georgia, serif";
  ctx.fillText(mountain.name, pad + 48, mapY + mapH + 104);

  ctx.fillStyle = palette.subtle;
  ctx.font = "500 30px sans-serif";
  ctx.fillText(
    `${mountain.localTitle} · ${mountain.island}`,
    pad + 48,
    mapY + mapH + 154
  );

  // Two tonal metric tiles (real elevation + real user quiz score).
  const tileY = mapY + mapH + 206;
  const tileGap = 24;
  const tileW = (cardW - 88 - tileGap) / 2;
  const tileH = 176;

  drawMetricTile(
    ctx,
    pad + 44,
    tileY,
    tileW,
    tileH,
    palette.bg,
    palette.subtle,
    palette.ink,
    "ELEVASI PUNCAK",
    `${mountain.elevationMeters.toLocaleString("id-ID")} mdpl`,
    mountain.mountainType
  );

  drawMetricTile(
    ctx,
    pad + 44 + tileW + tileGap,
    tileY,
    tileW,
    tileH,
    palette.bg,
    palette.subtle,
    palette.accent,
    "SKOR KUIS EKSPEDISI",
    `${score} / ${total}`,
    score === total ? "Tuntas Sempurna" : "Catatan Pendakian"
  );

  // Explorer name & stamp date footer.
  const footerY = tileY + tileH + 92;
  ctx.strokeStyle = "rgba(244,245,240,0.14)";
  ctx.beginPath();
  ctx.moveTo(pad + 48, footerY - 38);
  ctx.lineTo(width - pad - 48, footerY - 38);
  ctx.stroke();

  const labelName = explorerName?.trim() || "Penjelajah Nusantara";
  ctx.fillStyle = palette.subtle;
  ctx.font = "500 22px monospace";
  ctx.fillText("NAMA PENJELAJAH", pad + 48, footerY);

  ctx.fillStyle = palette.ink;
  ctx.font = "600 34px sans-serif";
  ctx.fillText(labelName, pad + 48, footerY + 46);

  const dateText = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  ctx.textAlign = "right";
  ctx.fillStyle = palette.subtle;
  ctx.font = "500 22px monospace";
  ctx.fillText("TANGGAL CAP", width - pad - 48, footerY);
  ctx.fillStyle = palette.ink;
  ctx.font = "500 28px sans-serif";
  ctx.fillText(dateText, width - pad - 48, footerY + 44);
  ctx.textAlign = "left";

  return canvas.toDataURL("image/png");
}

function drawMetricTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bg: string,
  labelColor: string,
  valueColor: string,
  label: string,
  value: string,
  sub: string
) {
  roundRect(ctx, x, y, w, h, 28);
  ctx.fillStyle = bg;
  ctx.fill();

  ctx.fillStyle = labelColor;
  ctx.font = "500 20px monospace";
  ctx.fillText(label, x + 32, y + 48);

  ctx.fillStyle = valueColor;
  ctx.font = "700 50px sans-serif";
  ctx.fillText(value, x + 32, y + 110);

  ctx.fillStyle = labelColor;
  ctx.font = "500 22px sans-serif";
  ctx.fillText(sub, x + 32, y + 148);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
