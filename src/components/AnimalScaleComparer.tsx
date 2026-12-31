import type { Animal } from '../types';
import { formatLength, formatWeight } from '../data/db';

interface AnimalScaleComparerProps {
  primary: Animal;
  reference: Animal;
}

export function AnimalScaleComparer({ primary, reference }: AnimalScaleComparerProps) {
  const l1 = primary.lengthCm ?? 100;
  const l2 = reference.lengthCm ?? 100;
  const maxL = Math.max(l1, l2, 1);

  const w1 = Math.max(18, Math.round((l1 / maxL) * 230));
  const w2 = Math.max(18, Math.round((l2 / maxL) * 230));

  return (
    <div className="panel" aria-label="Proportional Length Comparison">
      <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Proportional Length Comparison</h3>
      <svg
        viewBox="0 0 360 140"
        style={{ width: '100%', height: 'auto', display: 'block', background: '#070b17', borderRadius: '8px' }}
        role="img"
        aria-label={`Length comparison between ${primary.commonName} and ${reference.commonName}`}
      >
        <text x="16" y="28" fill="#eef2ff" fontSize="11.5" fontWeight="600">
          {primary.commonName} ({formatLength(primary.lengthCm)} · {formatWeight(primary.weightKg)})
        </text>
        <rect x="16" y="36" width={w1} height="16" rx="8" fill={primary.colorHex} />

        <text x="16" y="84" fill="#cbd5e1" fontSize="11.5" fontWeight="600">
          {reference.commonName} ({formatLength(reference.lengthCm)} · {formatWeight(reference.weightKg)})
        </text>
        <rect x="16" y="92" width={w2} height="16" rx="8" fill={reference.colorHex} />
      </svg>
    </div>
  );
}
