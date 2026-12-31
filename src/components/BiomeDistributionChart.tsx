import { Link } from 'react-router-dom';
import type { Animal, Habitat } from '../types';

interface BiomeDistributionChartProps {
  habitats: Habitat[];
  animals: Animal[];
}

export function BiomeDistributionChart({ habitats, animals }: BiomeDistributionChartProps) {
  const counts = habitats.map((h) => ({
    habitat: h,
    count: animals.filter((a) => a.habitatId === h.id).length
  }));
  const maxCount = Math.max(...counts.map((c) => c.count), 1);

  return (
    <section className="panel" aria-label="Species Count by Biome">
      <div className="section-header" style={{ marginBottom: '0.85rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Species Distribution Across Earth&apos;s Biomes</h2>
          <p className="section-subtitle">Click any biome bar to inspect its climate zone, food web, and resident species.</p>
        </div>
      </div>

      <svg
        viewBox="0 0 880 280"
        style={{ width: '100%', height: 'auto', display: 'block', background: '#070b17', borderRadius: '10px' }}
        role="img"
        aria-label="Horizontal bar chart of profiled animal species per biome"
      >
        {counts.map((item, idx) => {
          const y = 20 + idx * 32;
          const barW = Math.round((item.count / maxCount) * 460);
          return (
            <Link key={item.habitat.id} to={`/habitats/${item.habitat.id}/`}>
              <g style={{ cursor: 'pointer' }}>
                <text x="18" y={y + 16} fill="#eef2ff" fontSize="12" fontWeight="600">
                  {item.habitat.name}
                </text>
                <rect x="290" y={y + 3} width="460" height="18" rx="9" fill="rgba(148,163,184,0.12)" />
                <rect x="290" y={y + 3} width={barW} height="18" rx="9" fill="#10b981" />
                <text x={302 + barW} y={y + 16} fill="#34d399" fontSize="11.5" fontWeight="600">
                  {item.count} species
                </text>
              </g>
            </Link>
          );
        })}
      </svg>
    </section>
  );
}
