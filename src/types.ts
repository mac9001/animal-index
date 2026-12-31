export type CategoryId =
  | 'mammal'
  | 'bird'
  | 'reptile'
  | 'amphibian'
  | 'fish'
  | 'invertebrate';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  sortOrder: number;
  description: string;
}

export interface Habitat {
  id: string;
  name: string;
  climateZone: string;
  continentCoverage: string;
  elevationOrDepth: string;
  tagline: string;
  summary: string;
  highlights: string[];
}

export interface Animal {
  id: string;
  commonName: string;
  scientificName: string;
  categoryId: CategoryId;
  habitatId: string;
  conservationStatus: string;
  lengthCm: number | null;
  weightKg: number | null;
  topSpeedKmh: number | null;
  lifespanYears: number | null;
  diet: string;
  region: string;
  colorHex: string;
  tagline: string;
  overview: string;
  anatomyNotes: string;
  ecologyNotes: string;
  keyFacts: string[];
  sources: string[];
}

export interface AnimalList {
  id: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  items: { id: string; valueDisplay: string }[];
}

export interface AnimalDatabase {
  categories: CategoryInfo[];
  habitats: Habitat[];
  animals: Animal[];
  lists: AnimalList[];
  images?: {
    animals: Record<string, string>;
    habitats: Record<string, string>;
  };
}
