import data from './animals.json';
import type { Animal, AnimalDatabase, AnimalList, CategoryId, CategoryInfo, Habitat } from '../types';

const db = data as AnimalDatabase;

export function getAllCategories(): CategoryInfo[] {
  return db.categories;
}

export function getCategoryById(id: string): CategoryInfo | undefined {
  return db.categories.find((c) => c.id === id);
}

export function getAllHabitats(): Habitat[] {
  return db.habitats;
}

export function getHabitatById(id: string): Habitat | undefined {
  return db.habitats.find((h) => h.id === id);
}

export function getAllAnimals(): Animal[] {
  return db.animals;
}

export function getAnimalById(id: string): Animal | undefined {
  return db.animals.find((a) => a.id === id);
}

export function getAnimalsByCategory(categoryId: CategoryId): Animal[] {
  return db.animals.filter((a) => a.categoryId === categoryId);
}

export function getAnimalsByHabitat(habitatId: string): Animal[] {
  return db.animals.filter((a) => a.habitatId === habitatId);
}

export function getAllLists(): AnimalList[] {
  return db.lists;
}

export function getListById(id: string): AnimalList | undefined {
  return db.lists.find((l) => l.id === id);
}

export function getAnimalImageUrl(id: string): string | undefined {
  return db.images?.animals?.[id];
}

export function getHabitatImageUrl(id: string): string | undefined {
  return db.images?.habitats?.[id];
}

export function formatNumber(value: number | null, decimals = 0): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

export function formatLength(cm: number | null): string {
  if (cm === null) return '—';
  if (cm >= 100) return `${formatNumber(cm / 100, 1)} m`;
  if (cm >= 10) return `${formatNumber(cm, 0)} cm`;
  return `${formatNumber(cm, 1)} cm`;
}

export function formatWeight(kg: number | null): string {
  if (kg === null) return '—';
  if (kg >= 1000) return `${formatNumber(kg / 1000, 1)} t (${formatNumber(kg, 0)} kg)`;
  if (kg >= 1) return `${formatNumber(kg, 1)} kg`;
  return `${formatNumber(kg * 1000, 0)} g`;
}

export function formatSpeed(kmh: number | null): string {
  if (kmh === null) return '—';
  if (kmh < 1) return `${formatNumber(kmh, 2)} km/h`;
  return `${formatNumber(kmh, 0)} km/h`;
}
