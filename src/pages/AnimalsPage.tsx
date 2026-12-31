import { useMemo, useState } from 'react';
import { getAllAnimals, getAllCategories, getAllHabitats } from '../data/db';
import { AnimalCard } from '../components/AnimalCard';

export function AnimalsPage() {
  const animals = getAllAnimals();
  const categories = getAllCategories();
  const habitats = getAllHabitats();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [habitatFilter, setHabitatFilter] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animals.filter((a) => {
      if (categoryFilter !== 'all' && a.categoryId !== categoryFilter) return false;
      if (habitatFilter !== 'all' && a.habitatId !== habitatFilter) return false;
      if (dietFilter !== 'all' && a.diet !== dietFilter) return false;
      if (!q) return true;
      return (
        a.commonName.toLowerCase().includes(q) ||
        a.scientificName.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q) ||
        a.region.toLowerCase().includes(q)
      );
    });
  }, [animals, query, categoryFilter, habitatFilter, dietFilter]);

  return (
    <div>
      <h1>All Wildlife Species</h1>
      <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
        Browse all {animals.length} profiled mammals, birds, reptiles, amphibians, fish, and invertebrates.
      </p>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          placeholder="Filter by common name, Latin name, or region..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Filter animals by text"
        />
        <select
          className="select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by animal class"
        >
          <option value="all">All Classes ({animals.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={habitatFilter}
          onChange={(e) => setHabitatFilter(e.target.value)}
          aria-label="Filter by biome"
        >
          <option value="all">All Biomes</option>
          {habitats.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={dietFilter}
          onChange={(e) => setDietFilter(e.target.value)}
          aria-label="Filter by diet"
        >
          <option value="all">All Diets</option>
          <option value="Carnivore">Carnivore</option>
          <option value="Herbivore">Herbivore</option>
          <option value="Omnivore">Omnivore</option>
        </select>
      </div>

      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Showing {filtered.length} of {animals.length} species.
      </p>

      <div className="grid-cards">
        {filtered.map((a) => (
          <AnimalCard key={a.id} animal={a} />
        ))}
      </div>
    </div>
  );
}
