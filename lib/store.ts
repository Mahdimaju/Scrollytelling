import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SEED_MOUNTAINS } from "@/data/seed-mountains";
import type {
  AltitudeZone,
  CompareMountainItem,
  Mountain,
  QuizQuestion,
} from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "mountains.json");

// shortcut: file-backed JSON store for local zero-config MVP, swap to Prisma client when DATABASE_URL is configured.
let writeQueue: Promise<void> = Promise.resolve();

function cloneSeed(): Mountain[] {
  return structuredClone(SEED_MOUNTAINS);
}

async function ensureDataFile(): Promise<Mountain[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Mountain[];
    }
  } catch {
    // Missing or unreadable JSON triggers fresh seed initialization.
  }

  const seeded = cloneSeed();
  await persistMountains(seeded);
  return seeded;
}

async function persistMountains(mountains: Mountain[]): Promise<void> {
  const task = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${DATA_FILE}.${crypto.randomBytes(6).toString("hex")}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(mountains, null, 2), "utf8");
    await fs.rename(tmpFile, DATA_FILE);
  });
  writeQueue = task.catch(() => {});
  await task;
}

export async function getAllMountains(includeDrafts = false): Promise<Mountain[]> {
  const mountains = await ensureDataFile();
  const filtered = includeDrafts
    ? mountains
    : mountains.filter((m) => m.isPublished);
  return filtered
    .map((m) => ({
      ...m,
      zones: [...m.zones].sort((a, b) => a.orderIndex - b.orderIndex),
    }))
    .sort((a, b) => a.orderIndex - b.orderIndex);
}

export async function getMountainBySlug(
  slug: string,
  includeDrafts = false
): Promise<Mountain | null> {
  const mountains = await getAllMountains(includeDrafts);
  return mountains.find((m) => m.slug === slug) ?? null;
}

export async function getCompareMountains(): Promise<CompareMountainItem[]> {
  const mountains = await getAllMountains(false);
  return mountains.map((m) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    localTitle: m.localTitle,
    island: m.island,
    province: m.province,
    elevationMeters: m.elevationMeters,
    mountainType: m.mountainType,
    themeSeed: m.themeSeed,
    terrainProfile: m.terrainProfile,
    westToEastOrder: m.westToEastOrder,
    coordinatesLabel: m.coordinates.label,
    summary: m.summary,
    modelUrl: m.modelUrl,
    scaleFactor: Number((m.elevationMeters / 4884).toFixed(4)),
  }));
}

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function asFiniteNumber(value: unknown, fallback: number): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export async function createMountain(
  input: Partial<Mountain>
): Promise<Mountain> {
  const mountains = await ensureDataFile();
  const name = String(input.name ?? "").trim();
  const slug = sanitizeSlug(String(input.slug || name));
  if (!name || !slug) {
    throw new Error("Nama gunung dan slug wajib diisi.");
  }
  if (mountains.some((m) => m.slug === slug)) {
    throw new Error(`Slug "${slug}" sudah digunakan.`);
  }

  const elevationMeters = Math.max(
    100,
    Math.min(9000, Math.round(asFiniteNumber(input.elevationMeters, 3000)))
  );
  const mountainType =
    input.mountainType === "Vulkanik" ? "Vulkanik" : "Non-Vulkanik";

  const created: Mountain = {
    id: `mnt-${crypto.randomBytes(4).toString("hex")}`,
    slug,
    name,
    localTitle: String(input.localTitle ?? name).trim(),
    island: String(input.island ?? "Nusantara").trim(),
    province: String(input.province ?? "Indonesia").trim(),
    elevationMeters,
    mountainType,
    themeSeed:
      input.themeSeed ??
      (mountainType === "Vulkanik" ? "caldera" : "moss"),
    terrainProfile: input.terrainProfile ?? "rinjani",
    coordinates: input.coordinates ?? {
      lat: -2.5,
      lng: 118.0,
      label: "2°30' LS, 118°00' BT",
    },
    mapPosition: input.mapPosition ?? [0, 0],
    westToEastOrder: asFiniteNumber(input.westToEastOrder, mountains.length + 1),
    preloaderFact:
      String(input.preloaderFact ?? "").trim() ||
      `${name} menjulang hingga ${elevationMeters.toLocaleString("id-ID")} mdpl.`,
    summary: String(input.summary ?? "").trim(),
    modelUrl: String(input.modelUrl ?? "").trim(),
    thumbnailUrl: String(input.thumbnailUrl ?? "").trim(),
    scaleFactor: Number((elevationMeters / 4884).toFixed(4)),
    isPublished: Boolean(input.isPublished ?? true),
    orderIndex: asFiniteNumber(input.orderIndex, mountains.length + 1),
    zones: Array.isArray(input.zones) ? input.zones : [],
    quizzes: Array.isArray(input.quizzes) ? input.quizzes : [],
    updatedAt: new Date().toISOString(),
  };

  mountains.push(created);
  await persistMountains(mountains);
  return created;
}

export async function updateMountain(
  id: string,
  patch: Partial<Mountain>
): Promise<Mountain> {
  const mountains = await ensureDataFile();
  const idx = mountains.findIndex((m) => m.id === id);
  if (idx === -1) {
    throw new Error("Data gunung tidak ditemukan.");
  }

  const current = mountains[idx];
  const nextSlug =
    patch.slug !== undefined ? sanitizeSlug(patch.slug) : current.slug;
  if (!nextSlug) {
    throw new Error("Slug tidak valid.");
  }
  if (
    nextSlug !== current.slug &&
    mountains.some((m) => m.slug === nextSlug && m.id !== id)
  ) {
    throw new Error(`Slug "${nextSlug}" sudah digunakan.`);
  }

  const elevationMeters =
    patch.elevationMeters !== undefined
      ? Math.max(
          100,
          Math.min(9000, Math.round(asFiniteNumber(patch.elevationMeters, current.elevationMeters)))
        )
      : current.elevationMeters;

  const updated: Mountain = {
    ...current,
    slug: nextSlug,
    name: patch.name !== undefined ? String(patch.name).trim() || current.name : current.name,
    localTitle:
      patch.localTitle !== undefined
        ? String(patch.localTitle).trim()
        : current.localTitle,
    island: patch.island !== undefined ? String(patch.island).trim() : current.island,
    province:
      patch.province !== undefined ? String(patch.province).trim() : current.province,
    elevationMeters,
    mountainType:
      patch.mountainType === "Vulkanik" || patch.mountainType === "Non-Vulkanik"
        ? patch.mountainType
        : current.mountainType,
    themeSeed: patch.themeSeed ?? current.themeSeed,
    preloaderFact:
      patch.preloaderFact !== undefined
        ? String(patch.preloaderFact).trim()
        : current.preloaderFact,
    summary: patch.summary !== undefined ? String(patch.summary).trim() : current.summary,
    modelUrl:
      patch.modelUrl !== undefined ? String(patch.modelUrl).trim() : current.modelUrl,
    scaleFactor: Number((elevationMeters / 4884).toFixed(4)),
    isPublished:
      patch.isPublished !== undefined ? Boolean(patch.isPublished) : current.isPublished,
    orderIndex:
      patch.orderIndex !== undefined
        ? asFiniteNumber(patch.orderIndex, current.orderIndex)
        : current.orderIndex,
    updatedAt: new Date().toISOString(),
  };

  mountains[idx] = updated;
  await persistMountains(mountains);
  return updated;
}

export async function deleteMountain(id: string): Promise<void> {
  const mountains = await ensureDataFile();
  const next = mountains.filter((m) => m.id !== id);
  if (next.length === mountains.length) {
    throw new Error("Data gunung tidak ditemukan.");
  }
  await persistMountains(next);
}

export async function createZone(
  mountainId: string,
  input: Partial<AltitudeZone>
): Promise<AltitudeZone> {
  const mountains = await ensureDataFile();
  const mountain = mountains.find((m) => m.id === mountainId);
  if (!mountain) {
    throw new Error("Gunung tujuan tidak ditemukan.");
  }

  const title = String(input.title ?? "").trim();
  if (!title) {
    throw new Error("Judul zona wajib diisi.");
  }

  const zone: AltitudeZone = {
    id: `zone-${crypto.randomBytes(4).toString("hex")}`,
    mountainId,
    orderIndex: asFiniteNumber(input.orderIndex, mountain.zones.length + 1),
    title,
    elevationRange: String(input.elevationRange ?? "1.500 - 2.500 mdpl").trim(),
    minMeters: asFiniteNumber(input.minMeters, 1500),
    maxMeters: asFiniteNumber(input.maxMeters, 2500),
    narrative: String(input.narrative ?? "").trim(),
    geologyNote: String(input.geologyNote ?? "").trim(),
    cultureNote: String(input.cultureNote ?? "").trim(),
    floraFauna: Array.isArray(input.floraFauna) ? input.floraFauna : [],
    camPosX: asFiniteNumber(input.camPosX, 5.5),
    camPosY: asFiniteNumber(input.camPosY, 3.2),
    camPosZ: asFiniteNumber(input.camPosZ, 5.5),
    camTargetX: asFiniteNumber(input.camTargetX, 0),
    camTargetY: asFiniteNumber(input.camTargetY, 1.8),
    camTargetZ: asFiniteNumber(input.camTargetZ, 0),
    fogColor: String(input.fogColor ?? "#1d2c28").trim(),
    fogDensity: asFiniteNumber(input.fogDensity, 0.022),
    skyTopColor: String(input.skyTopColor ?? "#162830").trim(),
    skyBottomColor: String(input.skyBottomColor ?? "#3a5450").trim(),
    sunIntensity: asFiniteNumber(input.sunIntensity, 1.2),
  };

  mountain.zones.push(zone);
  mountain.updatedAt = new Date().toISOString();
  await persistMountains(mountains);
  return zone;
}

export async function updateZone(
  zoneId: string,
  patch: Partial<AltitudeZone>
): Promise<AltitudeZone> {
  const mountains = await ensureDataFile();
  for (const mountain of mountains) {
    const idx = mountain.zones.findIndex((z) => z.id === zoneId);
    if (idx !== -1) {
      const current = mountain.zones[idx];
      const updated: AltitudeZone = {
        ...current,
        orderIndex:
          patch.orderIndex !== undefined
            ? asFiniteNumber(patch.orderIndex, current.orderIndex)
            : current.orderIndex,
        title:
          patch.title !== undefined
            ? String(patch.title).trim() || current.title
            : current.title,
        elevationRange:
          patch.elevationRange !== undefined
            ? String(patch.elevationRange).trim()
            : current.elevationRange,
        minMeters:
          patch.minMeters !== undefined
            ? asFiniteNumber(patch.minMeters, current.minMeters)
            : current.minMeters,
        maxMeters:
          patch.maxMeters !== undefined
            ? asFiniteNumber(patch.maxMeters, current.maxMeters)
            : current.maxMeters,
        narrative:
          patch.narrative !== undefined
            ? String(patch.narrative).trim()
            : current.narrative,
        geologyNote:
          patch.geologyNote !== undefined
            ? String(patch.geologyNote).trim()
            : current.geologyNote,
        cultureNote:
          patch.cultureNote !== undefined
            ? String(patch.cultureNote).trim()
            : current.cultureNote,
        floraFauna: Array.isArray(patch.floraFauna)
          ? patch.floraFauna
          : current.floraFauna,
        camPosX: asFiniteNumber(patch.camPosX, current.camPosX),
        camPosY: asFiniteNumber(patch.camPosY, current.camPosY),
        camPosZ: asFiniteNumber(patch.camPosZ, current.camPosZ),
        camTargetX: asFiniteNumber(patch.camTargetX, current.camTargetX),
        camTargetY: asFiniteNumber(patch.camTargetY, current.camTargetY),
        camTargetZ: asFiniteNumber(patch.camTargetZ, current.camTargetZ),
        fogColor:
          patch.fogColor !== undefined
            ? String(patch.fogColor).trim()
            : current.fogColor,
        fogDensity: asFiniteNumber(patch.fogDensity, current.fogDensity),
        skyTopColor:
          patch.skyTopColor !== undefined
            ? String(patch.skyTopColor).trim()
            : current.skyTopColor,
        skyBottomColor:
          patch.skyBottomColor !== undefined
            ? String(patch.skyBottomColor).trim()
            : current.skyBottomColor,
        sunIntensity: asFiniteNumber(patch.sunIntensity, current.sunIntensity),
      };
      mountain.zones[idx] = updated;
      mountain.updatedAt = new Date().toISOString();
      await persistMountains(mountains);
      return updated;
    }
  }
  throw new Error("Zona elevasi tidak ditemukan.");
}

export async function deleteZone(zoneId: string): Promise<void> {
  const mountains = await ensureDataFile();
  for (const mountain of mountains) {
    const next = mountain.zones.filter((z) => z.id !== zoneId);
    if (next.length !== mountain.zones.length) {
      mountain.zones = next;
      mountain.updatedAt = new Date().toISOString();
      await persistMountains(mountains);
      return;
    }
  }
  throw new Error("Zona elevasi tidak ditemukan.");
}

export async function createQuiz(
  mountainId: string,
  input: Partial<QuizQuestion>
): Promise<QuizQuestion> {
  const mountains = await ensureDataFile();
  const mountain = mountains.find((m) => m.id === mountainId);
  if (!mountain) {
    throw new Error("Gunung tujuan tidak ditemukan.");
  }

  const question = String(input.question ?? "").trim();
  const options = Array.isArray(input.options)
    ? input.options.map((o) => String(o).trim()).filter(Boolean)
    : [];
  if (!question || options.length < 2) {
    throw new Error("Pertanyaan dan minimal dua pilihan jawaban wajib diisi.");
  }

  const correctIndex = Math.max(
    0,
    Math.min(options.length - 1, Math.round(asFiniteNumber(input.correctIndex, 0)))
  );

  const created: QuizQuestion = {
    id: `quiz-${crypto.randomBytes(4).toString("hex")}`,
    mountainId,
    question,
    options,
    correctIndex,
    explanation: String(input.explanation ?? "").trim(),
  };

  mountain.quizzes.push(created);
  mountain.updatedAt = new Date().toISOString();
  await persistMountains(mountains);
  return created;
}

export async function updateQuiz(
  quizId: string,
  patch: Partial<QuizQuestion>
): Promise<QuizQuestion> {
  const mountains = await ensureDataFile();
  for (const mountain of mountains) {
    const idx = mountain.quizzes.findIndex((q) => q.id === quizId);
    if (idx !== -1) {
      const current = mountain.quizzes[idx];
      const options = Array.isArray(patch.options)
        ? patch.options.map((o) => String(o).trim()).filter(Boolean)
        : current.options;
      if (options.length < 2) {
        throw new Error("Minimal dua pilihan jawaban diperlukan.");
      }
      const correctIndex = Math.max(
        0,
        Math.min(
          options.length - 1,
          Math.round(asFiniteNumber(patch.correctIndex, current.correctIndex))
        )
      );
      const updated: QuizQuestion = {
        ...current,
        question:
          patch.question !== undefined
            ? String(patch.question).trim() || current.question
            : current.question,
        options,
        correctIndex,
        explanation:
          patch.explanation !== undefined
            ? String(patch.explanation).trim()
            : current.explanation,
      };
      mountain.quizzes[idx] = updated;
      mountain.updatedAt = new Date().toISOString();
      await persistMountains(mountains);
      return updated;
    }
  }
  throw new Error("Soal kuis tidak ditemukan.");
}

export async function deleteQuiz(quizId: string): Promise<void> {
  const mountains = await ensureDataFile();
  for (const mountain of mountains) {
    const next = mountain.quizzes.filter((q) => q.id !== quizId);
    if (next.length !== mountain.quizzes.length) {
      mountain.quizzes = next;
      mountain.updatedAt = new Date().toISOString();
      await persistMountains(mountains);
      return;
    }
  }
  throw new Error("Soal kuis tidak ditemukan.");
}

export async function resetSeedData(): Promise<Mountain[]> {
  const fresh = cloneSeed();
  await persistMountains(fresh);
  return fresh;
}
