import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  formatLength,
  formatNumber,
  formatSpeed,
  formatWeight,
  getAllAnimals,
  getAnimalById,
  getCategoryById,
  getHabitatById
} from '../data/db';
import { AnimalScaleComparer } from '../components/AnimalScaleComparer';

export function ComparePage() {
  const animals = getAllAnimals();
  const [leftId, setLeftId] = useState('african-bush-elephant');
  const [rightId, setRightId] = useState('african-lion');

  const left = getAnimalById(leftId) ?? animals[0];
  const right = getAnimalById(rightId) ?? animals[1];

  const rows = [
    { label: 'Scientific Name', a: left.scientificName, b: right.scientificName },
    {
      label: 'Class',
      a: getCategoryById(left.categoryId)?.name ?? left.categoryId,
      b: getCategoryById(right.categoryId)?.name ?? right.categoryId
    },
    {
      label: 'Primary Biome',
      a: getHabitatById(left.habitatId)?.name ?? left.habitatId,
      b: getHabitatById(right.habitatId)?.name ?? right.habitatId
    },
    { label: 'Body Length', a: formatLength(left.lengthCm), b: formatLength(right.lengthCm) },
    { label: 'Adult Mass', a: formatWeight(left.weightKg), b: formatWeight(right.weightKg) },
    { label: 'Top Speed', a: formatSpeed(left.topSpeedKmh), b: formatSpeed(right.topSpeedKmh) },
    {
      label: 'Typical Lifespan',
      a: left.lifespanYears !== null ? `${formatNumber(left.lifespanYears, 1)} yr` : '—',
      b: right.lifespanYears !== null ? `${formatNumber(right.lifespanYears, 1)} yr` : '—'
    },
    { label: 'Diet', a: left.diet, b: right.diet },
    { label: 'IUCN Status', a: left.conservationStatus, b: right.conservationStatus },
    { label: 'Range', a: left.region, b: right.region }
  ];

  return (
    <div>
      <h1>Compare Two Animal Species</h1>
      <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
        Select any two species to compare their body size, mass, speed, lifespan, diet, and conservation status side by
        side.
      </p>

      <div className="filter-bar">
        <select
          className="select"
          value={left.id}
          onChange={(e) => setLeftId(e.target.value)}
          aria-label="Select first animal species"
        >
          {animals.map((a) => (
            <option key={a.id} value={a.id}>
              {a.commonName} ({a.scientificName})
            </option>
          ))}
        </select>

        <select
          className="select"
          value={right.id}
          onChange={(e) => setRightId(e.target.value)}
          aria-label="Select second animal species"
        >
          {animals.map((a) => (
            <option key={a.id} value={a.id}>
              {a.commonName} ({a.scientificName})
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <AnimalScaleComparer primary={left} reference={right} />
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Attribute</th>
              <th>
                <Link to={`/animals/${left.id}/`}>{left.commonName}</Link>
              </th>
              <th>
                <Link to={`/animals/${right.id}/`}>{right.commonName}</Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{r.label}</td>
                <td>{r.a}</td>
                <td>{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
