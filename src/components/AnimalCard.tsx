import { Link } from 'react-router-dom';
import type { Animal } from '../types';
import { formatLength, formatWeight, getAnimalImageUrl, getCategoryById } from '../data/db';

interface AnimalCardProps {
  animal: Animal;
}

export function AnimalCard({ animal }: AnimalCardProps) {
  const category = getCategoryById(animal.categoryId);
  const imageUrl = getAnimalImageUrl(animal.id);

  return (
    <Link to={`/animals/${animal.id}/`} className="card-link">
      <article className="card">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={animal.commonName}
            loading="lazy"
            style={{
              width: '100%',
              aspectRatio: '16 / 9',
              objectFit: 'cover',
              borderRadius: '8px',
              display: 'block'
            }}
          />
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="animal-swatch" style={{ backgroundColor: animal.colorHex }} aria-hidden="true" />
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{animal.commonName}</h3>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {animal.scientificName}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span className="badge">{category?.name ?? animal.categoryId}</span>
          <span className="badge badge-warm">{animal.conservationStatus}</span>
        </div>

        <p style={{ margin: 0, fontSize: '0.89rem', color: '#cbd5e1' }}>{animal.tagline}</p>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: '0.6rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}
        >
          <span>{animal.diet}</span>
          <span className="mono">
            {formatLength(animal.lengthCm)} · {formatWeight(animal.weightKg)}
          </span>
        </div>
      </article>
    </Link>
  );
}
