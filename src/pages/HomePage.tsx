import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAllAnimals,
  getAllCategories,
  getAllHabitats,
  getAllLists
} from '../data/db';
import { AnimalCard } from '../components/AnimalCard';
import { BiomeDistributionChart } from '../components/BiomeDistributionChart';

export function HomePage() {
  const categories = getAllCategories();
  const habitats = getAllHabitats();
  const animals = getAllAnimals();
  const lists = getAllLists();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animals.filter((a) => {
      if (selectedCategory !== 'all' && a.categoryId !== selectedCategory) return false;
      if (!q) return true;
      return (
        a.commonName.toLowerCase().includes(q) ||
        a.scientificName.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q) ||
        a.region.toLowerCase().includes(q)
      );
    });
  }, [animals, query, selectedCategory]);

  const featuredIds = [
    'african-bush-elephant',
    'blue-whale',
    'cheetah',
    'peregrine-falcon',
    'komodo-dragon',
    'axolotl',
    'great-white-shark',
    'giant-pacific-octopus',
    'snow-leopard'
  ];
  const featured = featuredIds
    .map((id) => animals.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const displayList = query || selectedCategory !== 'all' ? filtered.slice(0, 12) : featured;

  return (
    <div>
      <section className="hero">
        <div className="hero-eyebrow">Animal Index Atlas · Global Wildlife &amp; Biomes</div>
        <h1>Explore Mammals, Birds, Reptiles, Amphibians, Fish &amp; Invertebrates</h1>
        <p className="hero-lead">
          A structured natural-history reference covering {animals.length} iconic wildlife species across Earth&apos;s{' '}
          {habitats.length} major biomes—complete with physical measurements, IUCN conservation statuses, anatomy
          notes, and side-by-side size comparisons.
        </p>

        <div className="stat-strip">
          <div className="stat-pill">
            <span className="stat-val">{animals.length}</span>
            <span className="stat-lbl">Species Profiled</span>
          </div>
          <div className="stat-pill">
            <span className="stat-val">{habitats.length}</span>
            <span className="stat-lbl">Earth Biomes</span>
          </div>
          <div className="stat-pill">
            <span className="stat-val">{categories.length}</span>
            <span className="stat-lbl">Animal Classes</span>
          </div>
          <div className="stat-pill">
            <span className="stat-val">{lists.length}</span>
            <span className="stat-lbl">Ranked Record Lists</span>
          </div>
        </div>
      </section>

      <BiomeDistributionChart habitats={habitats} animals={animals} />

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Browse by Animal Class</h2>
            <p className="section-subtitle">
              Jump directly to mammals, birds, reptiles, amphibians, fish, or invertebrates.
            </p>
          </div>
          <Link to="/animals/">View full directory →</Link>
        </div>
        <div className="grid-cards">
          {categories.map((cat) => {
            const count = animals.filter((a) => a.categoryId === cat.id).length;
            return (
              <Link key={cat.id} to={`/categories/${cat.id}/`} className="card-link">
                <article className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>{cat.name}</h3>
                    <span className="badge">{count}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{cat.description}</p>
                </article>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Quick Search &amp; Featured Species</h2>
            <p className="section-subtitle">
              Filter by common name, scientific name, or region, or open a flagship profile below.
            </p>
          </div>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            className="input"
            placeholder="Search elephants, sharks, frogs, octopuses..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search animal species"
          />
          <select
            className="select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by animal class"
          >
            <option value="all">All Classes</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid-cards">
          {displayList.map((a) => (
            <AnimalCard key={a.id} animal={a} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Major Biomes &amp; Habitats</h2>
            <p className="section-subtitle">
              Explore dedicated habitat pages linking climate, geography, and resident wildlife.
            </p>
          </div>
          <Link to="/habitats/">All {habitats.length} biomes →</Link>
        </div>
        <div className="grid-cards">
          {habitats.slice(0, 6).map((hab) => (
            <Link key={hab.id} to={`/habitats/${hab.id}/`} className="card-link">
              <article className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>{hab.name}</h3>
                  <span className="badge badge-violet">{hab.climateZone}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{hab.continentCoverage}</div>
                <p style={{ margin: 0, fontSize: '0.89rem', color: '#cbd5e1' }}>{hab.tagline}</p>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
