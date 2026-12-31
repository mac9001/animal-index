import type { Animal, CategoryInfo, Habitat } from '../types';
import { formatLength, formatNumber, formatSpeed, formatWeight } from './db';

export interface FaqItem {
  q: string;
  a: string;
}

export function buildAnimalComparisonParagraph(
  animal: Animal,
  category: CategoryInfo | undefined,
  habitat: Habitat | undefined
): string {
  const catLabel = category ? category.name.toLowerCase() : animal.categoryId;
  const parts: string[] = [
    `Classified under ${catLabel} (${animal.scientificName}), the ${animal.commonName} reaches an adult length of ${formatLength(animal.lengthCm)} and an average mass of ${formatWeight(animal.weightKg)}.`
  ];

  if (animal.topSpeedKmh !== null) {
    parts.push(`Its peak recorded travel or burst speed is ${formatSpeed(animal.topSpeedKmh)}.`);
  }

  if (animal.lifespanYears !== null) {
    parts.push(
      `Wild individuals typically live up to ${animal.lifespanYears < 1 ? `${Math.round(animal.lifespanYears * 12)} months` : `${formatNumber(animal.lifespanYears, 0)} years`}.`
    );
  }

  if (habitat) {
    parts.push(
      `Within the ${habitat.name} biome (${habitat.climateZone}), it occupies a ${animal.diet.toLowerCase()} ecological niche across ${animal.region} and carries an IUCN Red List status of ${animal.conservationStatus}.`
    );
  }

  return parts.join(' ');
}

export function buildAnimalFaqs(animal: Animal, habitat: Habitat | undefined): FaqItem[] {
  return [
    {
      q: `How big and fast is the ${animal.commonName}?`,
      a: `Adult ${animal.commonName} individuals measure about ${formatLength(animal.lengthCm)} long, weigh ${formatWeight(animal.weightKg)}, and reach speeds up to ${formatSpeed(animal.topSpeedKmh)}.`
    },
    {
      q: `Where does the ${animal.commonName} live and what does it eat?`,
      a: `The ${animal.commonName} inhabits ${animal.region}${habitat ? ` within the ${habitat.name} biome` : ''} and follows a ${animal.diet.toLowerCase()} diet.`
    },
    {
      q: `What is the conservation status of the ${animal.commonName}?`,
      a: `Its current status is ${animal.conservationStatus}. ${animal.ecologyNotes}`
    }
  ];
}

export function buildHabitatDeepDive(habitat: Habitat, members: Animal[]): string[] {
  const classes = Array.from(new Set(members.map((m) => m.categoryId))).length;
  return [
    habitat.summary,
    `Spanning ${habitat.continentCoverage} across ${habitat.elevationOrDepth} in a ${habitat.climateZone.toLowerCase()} climate regime, ${habitat.name} supports ${members.length} profiled species across ${classes} major taxonomic classes in this atlas.`,
    `Ecologists study indicator predators, keystone herbivores, and endemic amphibians across ${habitat.name} to track how climate shifts, seasonal rainfall, and protected wildlife corridors preserve functional food webs.`
  ];
}
