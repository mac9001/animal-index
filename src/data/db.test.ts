import { describe, expect, it } from 'vitest';
import {
  getAllAnimals,
  getAllCategories,
  getAllHabitats,
  getAllLists,
  getAnimalsByHabitat,
  getCategoryById,
  getHabitatById
} from './db';
import { buildAnimalComparisonParagraph, buildHabitatDeepDive } from './prose';

describe('Animal Index database integrity', () => {
  it('contains all expected categories, habitats, animals, and lists', () => {
    expect(getAllCategories().length).toBe(6);
    expect(getAllHabitats().length).toBe(8);
    expect(getAllAnimals().length).toBe(500);
    expect(getAllLists().length).toBe(5);
  });

  it('has unique IDs and valid foreign keys across all animals', () => {
    const animals = getAllAnimals();
    const ids = new Set(animals.map((a) => a.id));
    expect(ids.size).toBe(animals.length);

    for (const a of animals) {
      expect(getCategoryById(a.categoryId)).toBeDefined();
      expect(getHabitatById(a.habitatId)).toBeDefined();
    }
  });

  it('produces rich prose for every animal and habitat page', () => {
    for (const a of getAllAnimals()) {
      const cat = getCategoryById(a.categoryId);
      const hab = getHabitatById(a.habitatId);
      const comp = buildAnimalComparisonParagraph(a, cat, hab);
      const words = [a.tagline, a.overview, a.anatomyNotes, a.ecologyNotes, comp, ...a.keyFacts]
        .join(' ')
        .trim()
        .split(/\s+/).length;
      expect(words, `Word count for animal ${a.id}`).toBeGreaterThanOrEqual(110);
    }

    for (const h of getAllHabitats()) {
      const paras = buildHabitatDeepDive(h, getAnimalsByHabitat(h.id));
      const words = [h.tagline, ...paras, ...h.highlights].join(' ').trim().split(/\s+/).length;
      expect(words, `Word count for habitat ${h.id}`).toBeGreaterThanOrEqual(110);
    }
  });
});
