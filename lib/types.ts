export type MountainType = "Vulkanik" | "Non-Vulkanik";

export type MountainThemeSeed = "sunrise" | "caldera" | "moss" | "alpine";

export type TerrainProfileKey =
  | "carstensz"
  | "kerinci"
  | "rinjani"
  | "semeru"
  | "latimojong"
  | "binaiya"
  | "bukit-raya";

export type SpeciesCategory = "Flora" | "Fauna";

export type SpeciesIconMotif =
  | "edelweiss"
  | "fern"
  | "orchid"
  | "pitcher"
  | "moss"
  | "eagle"
  | "tiger"
  | "bird"
  | "cuscus"
  | "deer"
  | "macaque"
  | "hornbill";

export interface FloraFaunaItem {
  id: string;
  name: string;
  scientificName: string;
  type: SpeciesCategory;
  conservationStatus: string;
  elevationBand: string;
  description: string;
  uniqueFact: string;
  motif: SpeciesIconMotif;
  imageUrl?: string;
}

export interface AltitudeZone {
  id: string;
  mountainId: string;
  orderIndex: number;
  title: string;
  elevationRange: string;
  minMeters: number;
  maxMeters: number;
  narrative: string;
  geologyNote: string;
  cultureNote: string;
  floraFauna: FloraFaunaItem[];
  camPosX: number;
  camPosY: number;
  camPosZ: number;
  camTargetX: number;
  camTargetY: number;
  camTargetZ: number;
  fogColor: string;
  fogDensity: number;
  skyTopColor: string;
  skyBottomColor: string;
  sunIntensity: number;
}

export interface QuizQuestion {
  id: string;
  mountainId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Mountain {
  id: string;
  slug: string;
  name: string;
  localTitle: string;
  island: string;
  province: string;
  elevationMeters: number;
  mountainType: MountainType;
  themeSeed: MountainThemeSeed;
  terrainProfile: TerrainProfileKey;
  coordinates: {
    lat: number;
    lng: number;
    label: string;
  };
  mapPosition: [number, number];
  westToEastOrder: number;
  preloaderFact: string;
  summary: string;
  modelUrl: string;
  thumbnailUrl: string;
  scaleFactor: number;
  isPublished: boolean;
  orderIndex: number;
  zones: AltitudeZone[];
  quizzes: QuizQuestion[];
  updatedAt: string;
}

export interface CompareMountainItem {
  id: string;
  slug: string;
  name: string;
  localTitle: string;
  island: string;
  province: string;
  elevationMeters: number;
  mountainType: MountainType;
  themeSeed: MountainThemeSeed;
  terrainProfile: TerrainProfileKey;
  westToEastOrder: number;
  coordinatesLabel: string;
  summary: string;
  modelUrl: string;
  scaleFactor: number;
}
