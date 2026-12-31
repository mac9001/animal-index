import { Link, useParams } from 'react-router-dom';
import {
  formatLength,
  formatNumber,
  formatSpeed,
  formatWeight,
  getAllAnimals,
  getAnimalById,
  getAnimalImageUrl,
  getAnimalsByHabitat,
  getCategoryById,
  getHabitatById
} from '../data/db';
import { buildAnimalComparisonParagraph, buildAnimalFaqs } from '../data/prose';
import { AnimalScaleComparer } from '../components/AnimalScaleComparer';
import { AnimalCard } from '../components/AnimalCard';
import { FaqAccordion } from '../components/FaqAccordion';

export function AnimalDetailPage() {
  const { id } = useParams();
  const animal = id ? getAnimalById(id) : undefined;

  if (!animal) {
    return (
      <div className="panel">
        <h1>Species Not Found</h1>
        <p>No animal profile matched that identifier.</p>
        <Link to="/animals/">Return to directory →</Link>
      </div>
    );
  }

  const category = getCategoryById(animal.categoryId);
  const habitat = getHabitatById(animal.habitatId);
  const all = getAllAnimals();
  const referenceAnimal =
    animal.id === 'african-lion'
      ? getAnimalById('african-bush-elephant') ?? all[0]
      : getAnimalById('african-lion') ?? all[0];

  const habitatPeers = getAnimalsByHabitat(animal.habitatId)
    .filter((a) => a.id !== animal.id)
    .slice(0, 6);

  const comparisonParagraph = buildAnimalComparisonParagraph(animal, category, habitat);
  const faqs = buildAnimalFaqs(animal, habitat);
  const imageUrl = getAnimalImageUrl(animal.id);

  return (
    <div>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Atlas</Link>
        <span>/</span>
        {category && (
          <>
            <Link to={`/categories/${category.id}/`}>{category.name}</Link>
            <span>/</span>
          </>
        )}
        <span>{animal.commonName}</span>
      </nav>

      <header className="hero" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span
            className="animal-swatch"
            style={{ width: 52, height: 52, backgroundColor: animal.colorHex }}
            aria-hidden="true"
          />
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
              {category && (
                <Link to={`/categories/${category.id}/`} className="badge">
                  {category.name}
                </Link>
              )}
              {habitat && (
                <Link to={`/habitats/${habitat.id}/`} className="badge badge-violet">
                  {habitat.name}
                </Link>
              )}
              <span className="badge badge-warm">{animal.conservationStatus}</span>
            </div>
            <h1 style={{ margin: 0 }}>{animal.commonName}</h1>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {animal.scientificName}
            </p>
          </div>
        </div>
        <p className="hero-lead" style={{ marginTop: '1rem', marginBottom: 0 }}>
          {animal.tagline}
        </p>
      </header>

      <div className="detail-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {imageUrl && (
            <figure className="panel" style={{ margin: 0, padding: '0.75rem', overflow: 'hidden' }}>
              <img
                src={imageUrl}
                alt={`${animal.commonName} (${animal.scientificName})`}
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

          <section className="panel">
            <h2>Biological &amp; Physical Specifications</h2>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Body Length</span>
                <span className="spec-value mono">{formatLength(animal.lengthCm)}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Adult Mass</span>
                <span className="spec-value mono">{formatWeight(animal.weightKg)}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Top Speed</span>
                <span className="spec-value mono">{formatSpeed(animal.topSpeedKmh)}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Typical Lifespan</span>
                <span className="spec-value mono">
                  {animal.lifespanYears !== null
                    ? animal.lifespanYears < 1
                      ? `${Math.round(animal.lifespanYears * 12)} months`
                      : `${formatNumber(animal.lifespanYears, 0)} years`
                    : '—'}
                </span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Diet</span>
                <span className="spec-value">{animal.diet}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">IUCN Status</span>
                <span className="spec-value">{animal.conservationStatus}</span>
              </div>
              <div className="spec-item" style={{ gridColumn: 'span 2' }}>
                <span className="spec-label">Geographic Range</span>
                <span className="spec-value">{animal.region}</span>
              </div>
            </div>
          </section>

          <section className="panel prose-block">
            <h2>Overview &amp; Natural History</h2>
            <p>{animal.overview}</p>
            <h3>Anatomy &amp; Adaptations</h3>
            <p>{animal.anatomyNotes}</p>
            <h3>Ecology &amp; Conservation</h3>
            <p>{animal.ecologyNotes}</p>
            <h3>Comparative Scale &amp; Biome Role</h3>
            <p>{comparisonParagraph}</p>
          </section>

          {animal.keyFacts.length > 0 && (
            <section className="panel">
              <h2>Key Facts</h2>
              <ul className="fact-list">
                {animal.keyFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="panel">
            <h2>Frequently Asked Questions</h2>
            <FaqAccordion items={faqs} />
          </section>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {referenceAnimal && <AnimalScaleComparer primary={animal} reference={referenceAnimal} />}

          <div className="panel">
            <h3 style={{ fontSize: '1rem' }}>Taxonomy &amp; Biome Links</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.92rem' }}>
              {category && (
                <div>
                  Class: <Link to={`/categories/${category.id}/`}>{category.name}</Link>
                </div>
              )}
              {habitat && (
                <div>
                  Primary Biome: <Link to={`/habitats/${habitat.id}/`}>{habitat.name}</Link>
                </div>
              )}
              <div>
                <Link to="/compare/">Compare {animal.commonName} with another species →</Link>
              </div>
            </div>
          </div>

          {animal.sources.length > 0 && (
            <div className="panel">
              <h3 style={{ fontSize: '1rem' }}>Reference Sources</h3>
              <ul className="fact-list" style={{ fontSize: '0.85rem' }}>
                {animal.sources.map((src) => (
                  <li key={src} style={{ wordBreak: 'break-all' }}>
                    <a href={src} target="_blank" rel="noreferrer">
                      {src}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {habitatPeers.length > 0 && habitat && (
        <section className="section">
          <h2>Other Wildlife in {habitat.name}</h2>
          <div className="grid-cards">
            {habitatPeers.map((peer) => (
              <AnimalCard key={peer.id} animal={peer} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
