import { Link, useParams } from 'react-router-dom';
import {
  getAllAnimals,
  getAllHabitats,
  getAnimalsByHabitat,
  getHabitatById,
  getHabitatImageUrl
} from '../data/db';
import { buildHabitatDeepDive } from '../data/prose';
import { AnimalCard } from '../components/AnimalCard';
import { BiomeDistributionChart } from '../components/BiomeDistributionChart';

export function HabitatsPage() {
  const { id } = useParams();
  const habitats = getAllHabitats();
  const animals = getAllAnimals();

  if (id) {
    const habitat = getHabitatById(id);
    if (!habitat) {
      return (
        <div className="panel">
          <h1>Biome Not Found</h1>
          <Link to="/habitats/">View all biomes →</Link>
        </div>
      );
    }

    const members = getAnimalsByHabitat(habitat.id);
    const proseParagraphs = buildHabitatDeepDive(habitat, members);
    const imageUrl = getHabitatImageUrl(habitat.id);

    return (
      <div>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Atlas</Link>
          <span>/</span>
          <Link to="/habitats/">Habitats</Link>
          <span>/</span>
          <span>{habitat.name}</span>
        </nav>

        <header className="hero" style={{ padding: '1.75rem' }}>
          <div className="hero-eyebrow">
            {habitat.climateZone} · {habitat.continentCoverage}
          </div>
          <h1>{habitat.name}</h1>
          <p className="hero-lead">{habitat.tagline}</p>
          <div className="stat-strip">
            <div className="stat-pill">
              <span className="stat-val">{members.length}</span>
              <span className="stat-lbl">Profiled Species</span>
            </div>
            <div className="stat-pill">
              <span className="stat-val">{habitat.climateZone}</span>
              <span className="stat-lbl">Climate Regime</span>
            </div>
            <div className="stat-pill">
              <span className="stat-val">{habitat.elevationOrDepth}</span>
              <span className="stat-lbl">Elevation / Depth</span>
            </div>
          </div>
        </header>

        {imageUrl && (
          <figure className="panel" style={{ margin: '0 0 1.5rem', padding: '0.75rem', overflow: 'hidden' }}>
            <img
              src={imageUrl}
              alt={habitat.name}
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                objectFit: 'cover',
                borderRadius: '10px',
                display: 'block'
              }}
            />
          </figure>
        )}

        <section className="panel prose-block" style={{ marginBottom: '1.5rem' }}>
          <h2>Biome Ecology &amp; Food Webs</h2>
          {proseParagraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
          {habitat.highlights.length > 0 && (
            <>
              <h3>Key Ecological Highlights</h3>
              <ul className="fact-list">
                {habitat.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="section">
          <h2>Species Living in {habitat.name} ({members.length})</h2>
          <div className="grid-cards">
            {members.map((a) => (
              <AnimalCard key={a.id} animal={a} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <h1>Earth&apos;s Biomes &amp; Wildlife Habitats</h1>
      <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
        Explore {habitats.length} major terrestrial, freshwater, and marine habitats and the wildlife adapted to each.
      </p>

      <BiomeDistributionChart habitats={habitats} animals={animals} />

      <section className="section">
        <div className="grid-cards">
          {habitats.map((hab) => {
            const count = getAnimalsByHabitat(hab.id).length;
            return (
              <Link key={hab.id} to={`/habitats/${hab.id}/`} className="card-link">
                <article className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{hab.name}</h2>
                    <span className="badge badge-violet">{count} species</span>
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    {hab.climateZone} · {hab.elevationOrDepth}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#cbd5e1' }}>{hab.tagline}</p>
                </article>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
