import * as THREE from "three";
import type { TerrainProfileKey } from "@/lib/types";

function hash2D(ix: number, iz: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, z: number, seed: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);

  const a = hash2D(ix, iz, seed);
  const b = hash2D(ix + 1, iz, seed);
  const c = hash2D(ix, iz + 1, seed);
  const d = hash2D(ix + 1, iz + 1, seed);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm2D(
  x: number,
  z: number,
  seed: number,
  octaves = 5
): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i += 1) {
    value += amp * (valueNoise2D(x * freq, z * freq, seed + i * 19) * 2 - 1);
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

export function ridgedFbm2D(
  x: number,
  z: number,
  seed: number,
  octaves = 4
): number {
  let value = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < octaves; i += 1) {
    const n = valueNoise2D(x * freq, z * freq, seed + i * 31) * 2 - 1;
    value += amp * (1 - Math.abs(n));
    freq *= 2.1;
    amp *= 0.48;
  }
  return value;
}

const PROFILE_SEEDS: Record<TerrainProfileKey, number> = {
  carstensz: 11,
  kerinci: 23,
  rinjani: 37,
  semeru: 53,
  latimojong: 67,
  binaiya: 83,
  "bukit-raya": 97,
};

export interface HeightSample {
  height: number; // Normalized 0..1
  isWater: boolean;
  isCrater: boolean;
}

// Sculpt distinct topographic silhouettes matching each of Indonesia's 7 Summits.
export function sampleMountainProfile(
  profile: TerrainProfileKey,
  nx: number,
  nz: number
): HeightSample {
  const seed = PROFILE_SEEDS[profile];
  const r = Math.sqrt(nx * nx + nz * nz);
  const radialFade = Math.max(0, 1 - Math.pow(Math.min(1, r / 0.98), 2.3));
  if (radialFade <= 0.001) {
    return { height: 0, isWater: false, isCrater: false };
  }

  const ridge = ridgedFbm2D(nx * 2.8, nz * 2.8, seed, 4);
  const detail = fbm2D(nx * 5.2, nz * 5.2, seed + 5, 4) * 0.14;

  let h = 0;
  let isWater = false;
  let isCrater = false;

  switch (profile) {
    case "carstensz": {
      // Sharp east-west glacial limestone serrated ridge (Sudirman Range).
      const ridgeLine = Math.exp(-Math.pow((nz - nx * 0.18) * 3.1, 2));
      const massif = Math.exp(-r * r * 2.4);
      const pinnacle = Math.exp(-((nx - 0.08) ** 2 * 14 + (nz + 0.02) ** 2 * 22));
      const secondaryPeak =
        0.72 * Math.exp(-((nx + 0.34) ** 2 * 12 + (nz - 0.08) ** 2 * 16));
      h =
        (massif * 0.45 +
          ridgeLine * 0.38 * ridge +
          pinnacle * 0.56 +
          secondaryPeak * 0.32 +
          detail * 0.9) *
        radialFade;
      break;
    }

    case "rinjani": {
      // Samalas caldera bowl + turquoise Segara Anak lake + Barujari inner cone + sharp eastern summit rim.
      const calderaDist = Math.sqrt((nx + 0.14) ** 2 + (nz + 0.04) ** 2);
      const baseDome = Math.exp(-r * r * 2.2) * 0.42;
      const summitPeak =
        Math.exp(-((nx - 0.24) ** 2 * 11 + (nz - 0.04) ** 2 * 13)) * 0.68;
      const rim = Math.exp(-Math.pow((calderaDist - 0.3) * 8.0, 2)) * 0.36;
      const barujari = Math.exp(
        -((nx + 0.08) ** 2 * 48 + (nz + 0.02) ** 2 * 48)
      );
      h =
        (baseDome + rim + summitPeak + ridge * 0.14 + detail * 0.55) *
        radialFade;

      if (calderaDist < 0.25) {
        const carve = (1 - calderaDist / 0.25) * 0.34;
        h = Math.max(0.2, h - carve) + barujari * 0.24;
        if (calderaDist < 0.2 && barujari < 0.36 && h < 0.31) {
          h = 0.23;
          isWater = true;
        }
        if (barujari >= 0.42) {
          isCrater = true;
        }
      }
      break;
    }

    case "semeru": {
      // Symmetrical steep volcanic cone (Mahameru) + Jonggring Saloko southeast vent + radial erosion gullies.
      const angle = Math.atan2(nz, nx);
      const gullies = Math.sin(angle * 11 + fbm2D(nx * 3, nz * 3, seed, 2) * 2) * 0.032;
      const cone = Math.exp(-r * 2.15) * 1.06;
      const ventDist = Math.sqrt((nx - 0.08) ** 2 + (nz - 0.1) ** 2);
      const ventCarve = ventDist < 0.11 ? (1 - ventDist / 0.11) * 0.14 : 0;
      const northernValley =
        0.16 * Math.exp(-((nx + 0.32) ** 2 * 7 + (nz + 0.32) ** 2 * 7));
      h = (cone - ventCarve + gullies * r + northernValley + detail * 0.45) * radialFade;
      if (ventDist < 0.08) isCrater = true;
      break;
    }

    case "kerinci": {
      // Massive stratovolcano rising from broad Bukit Barisan flanks with deep central crater.
      const broadBase = Math.exp(-r * r * 1.85) * 0.52;
      const cone = Math.exp(-r * 2.45) * 0.75;
      const craterCarve = r < 0.13 ? (1 - r / 0.13) * 0.22 : 0;
      const flanks = ridge * 0.18 * (1 - Math.exp(-r * 4));
      h = (broadBase + cone - craterCarve + flanks + detail * 0.45) * radialFade;
      if (r < 0.095) isCrater = true;
      break;
    }

    case "latimojong": {
      // Multi-peak non-volcanic range (Rantemario + Nenemori + Sikolong) running north-south.
      const spine = Math.exp(-Math.pow((nx - nz * 0.25) * 2.7, 2));
      const rantemario = Math.exp(-((nx - 0.04) ** 2 * 10 + (nz + 0.05) ** 2 * 10));
      const nenemori =
        0.74 * Math.exp(-((nx + 0.12) ** 2 * 14 + (nz - 0.32) ** 2 * 14));
      const sikolong =
        0.62 * Math.exp(-((nx - 0.14) ** 2 * 15 + (nz + 0.35) ** 2 * 15));
      h =
        (spine * 0.34 +
          rantemario * 0.56 +
          nenemori * 0.34 +
          sikolong * 0.26 +
          ridge * 0.22 +
          detail * 0.55) *
        radialFade;
      break;
    }

    case "binaiya": {
      // Uplifted karst island massif with stepped terraces and jagged summit crest.
      const massif = Math.exp(-r * r * 2.2) * 0.62;
      const crest = Math.exp(-((nx) ** 2 * 9 + (nz) ** 2 * 13)) * 0.45;
      const raw = (massif + crest + ridge * 0.24 + detail * 0.5) * radialFade;
      // Subtle limestone karst terracing.
      const terrace = Math.sin(raw * Math.PI * 10) * 0.012;
      h = raw + terrace;
      break;
    }

    case "bukit-raya": {
      // Broad, ancient deeply eroded Schwaner rainforest dome.
      const dome = Math.exp(-r * r * 2.35) * 0.78;
      const shoulders =
        0.24 * Math.exp(-((nx + 0.28) ** 2 * 5 + (nz - 0.18) ** 2 * 5)) +
        0.22 * Math.exp(-((nx - 0.3) ** 2 * 6 + (nz + 0.22) ** 2 * 6));
      h = (dome + shoulders + ridge * 0.14 + detail * 0.4) * radialFade;
      break;
    }
  }

  // Smooth peak compression prevents flat-topped plateaus while preserving sharp summits.
  const positive = Math.max(0, h);
  const compressed = positive / (1 + Math.max(0, positive - 0.72) * 0.55);

  return {
    height: Math.min(1.08, compressed),
    isWater,
    isCrater,
  };
}

export function buildMountainGeometry(
  profile: TerrainProfileKey,
  peakHeight: number,
  radius: number,
  segments: number,
  lightTheme = false
): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(
    radius * 2,
    radius * 2,
    segments,
    segments
  );
  geometry.rotateX(-Math.PI / 2);

  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const cForest = new THREE.Color(lightTheme ? "#2f5741" : "#1c3829");
  const cMontane = new THREE.Color(lightTheme ? "#4d6e4c" : "#2f503a");
  const cSavanna = new THREE.Color(lightTheme ? "#998253" : "#6e5c3b");
  const cRock = new THREE.Color(lightTheme ? "#6f6860" : "#4a4642");
  const cCaldera = new THREE.Color(lightTheme ? "#8c4a32" : "#6b3322");
  const cSnow = new THREE.Color(lightTheme ? "#e3edf2" : "#cfe0ea");
  const cLake = new THREE.Color(lightTheme ? "#2c738a" : "#29697d");
  const cContour = new THREE.Color(lightTheme ? "#2b2418" : "#d9a05b");

  const temp = new THREE.Color();

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const nx = x / radius;
    const nz = z / radius;

    const sample = sampleMountainProfile(profile, nx, nz);
    const y = sample.height * peakHeight;
    pos.setY(i, y);

    const hNorm = Math.min(1, sample.height);

    if (sample.isWater) {
      temp.copy(cLake);
    } else if (sample.isCrater) {
      temp.copy(cCaldera);
    } else if (profile === "carstensz") {
      if (hNorm < 0.28) temp.copy(cForest).lerp(cMontane, hNorm / 0.28);
      else if (hNorm < 0.62)
        temp.copy(cMontane).lerp(cRock, (hNorm - 0.28) / 0.34);
      else temp.copy(cRock).lerp(cSnow, (hNorm - 0.62) / 0.34);
    } else if (profile === "rinjani" || profile === "semeru" || profile === "kerinci") {
      if (hNorm < 0.26) temp.copy(cForest).lerp(cMontane, hNorm / 0.26);
      else if (hNorm < 0.54)
        temp.copy(cMontane).lerp(cSavanna, (hNorm - 0.26) / 0.28);
      else if (hNorm < 0.8)
        temp.copy(cSavanna).lerp(cRock, (hNorm - 0.54) / 0.26);
      else temp.copy(cRock).lerp(cCaldera, (hNorm - 0.8) / 0.2);
    } else {
      // Non-volcanic lush peaks (Latimojong, Binaiya, Bukit Raya).
      if (hNorm < 0.35) temp.copy(cForest).lerp(cMontane, hNorm / 0.35);
      else if (hNorm < 0.78)
        temp.copy(cMontane).lerp(cSavanna, ((hNorm - 0.35) / 0.43) * 0.55);
      else temp.copy(cMontane).lerp(cRock, (hNorm - 0.78) / 0.22);
    }

    // Subtle cartographic topographic contour bands every ~12% elevation.
    const bandPhase = (hNorm * 9.5) % 1;
    if (hNorm > 0.08 && !sample.isWater && bandPhase < 0.045) {
      temp.lerp(cContour, lightTheme ? 0.16 : 0.22);
    }

    colors[i * 3] = temp.r;
    colors[i * 3 + 1] = temp.g;
    colors[i * 3 + 2] = temp.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
