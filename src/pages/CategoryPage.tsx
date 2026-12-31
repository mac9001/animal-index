import { Link, useParams } from 'react-router-dom';
import { getAllCategories, getAnimalsByCategory, getCategoryById } from '../data/db';
import { AnimalCard } from '../components/AnimalCard';
import type { CategoryId } from '../types';

export function CategoryPage() {
  const { id } = useParams();
  const category = id ? getCategoryById(id) : undefined;
  const categories = getAllCategories();

  if (!category) {
    return (
      <div className="panel">
        <h1>Class Not Found</h1>
        <Link to="/animals/">Browse all species →</Link>
      </div>
    );
  }

  const members = getAnimalsByCategory(category.id as CategoryId);

  return (
    <div>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Atlas</Link>
        <span>/</span>
        <Link to="/animals/">Species</Link>
        <span>/</span>
        <span>{category.name}</span>
      </nav>

      <header className="hero" style={{ padding: '1.75rem' }}>
        <div className="hero-eyebrow">Taxonomic Class · {members.length} Species</div>
        <h1>{category.name}</h1>
        <p className="hero-lead" style={{ marginBottom: '0.75rem' }}>
          {category.description} Every species profile below includes body length, mass, top speed, lifespan,
          conservation status, anatomy, and biome links.
        </p>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
          Use the class tabs below to jump between taxonomic groups, or open any species card to inspect its full
          biological specifications, habitat relationships, frequently asked questions, and proportional size comparison.
        </p>
      </header>

      <div className="tab-row" style={{ marginBottom: '1.5rem' }}>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/categories/${c.id}/`}
            className={`tab-btn${c.id === category.id ? ' active' : ''}`}
            style={{ textDecoration: 'none' }}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="grid-cards">
        {members.map((a) => (
          <AnimalCard key={a.id} animal={a} />
        ))}
      </div>
    </div>
  );
}
