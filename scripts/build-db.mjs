import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const SEED_DIR = path.join(ROOT, 'db', 'seed');
const DB_PATH = path.join(ROOT, 'db', 'animals.sqlite');
const OUT_JSON = path.join(ROOT, 'src', 'data', 'animals.json');

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && next === '\n') i += 1;
      row.push(field);
      field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    if (row.length > 1 || row[0] !== '') rows.push(row);
  }

  const [header, ...body] = rows;
  return body.map((r, idx) => {
    if (r.length !== header.length) {
      throw new Error(`CSV row ${idx + 2} has ${r.length} cols, expected ${header.length}: ${r.slice(0, 3).join(',')}`);
    }
    const obj = {};
    header.forEach((h, i) => {
      obj[h.trim()] = r[i];
    });
    return obj;
  });
}

function toNum(v) {
  if (v === undefined || v === null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function toInt(v) {
  if (v === undefined || v === null || v === '') return null;
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? n : null;
}

function splitPipe(v) {
  if (!v) return [];
  return v.split('|').map((s) => s.trim()).filter(Boolean);
}

function scanImageMap(subdir) {
  const dir = path.join(ROOT, 'public', 'images', subdir);
  const map = {};
  if (!fs.existsSync(dir)) return map;
  for (const file of fs.readdirSync(dir)) {
    const ext = path.extname(file).toLowerCase();
    if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
      map[path.basename(file, ext)] = `/images/${subdir}/${file}`;
    }
  }
  return map;
}

const categoriesRaw = parseCsv(fs.readFileSync(path.join(SEED_DIR, 'categories.csv'), 'utf8'));
const habitatsRaw = parseCsv(fs.readFileSync(path.join(SEED_DIR, 'habitats.csv'), 'utf8'));
const animalsRaw = parseCsv(fs.readFileSync(path.join(SEED_DIR, 'animals.csv'), 'utf8'));

if (fs.existsSync(DB_PATH)) {
  fs.unlinkSync(DB_PATH);
}

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL,
    description TEXT NOT NULL
  );

  CREATE TABLE habitats (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    climate_zone TEXT NOT NULL,
    continent_coverage TEXT NOT NULL,
    elevation_or_depth TEXT NOT NULL,
    tagline TEXT NOT NULL,
    summary TEXT NOT NULL,
    highlights TEXT NOT NULL
  );

  CREATE TABLE animals (
    id TEXT PRIMARY KEY,
    common_name TEXT NOT NULL,
    scientific_name TEXT NOT NULL,
    category_id TEXT NOT NULL REFERENCES categories(id),
    habitat_id TEXT NOT NULL REFERENCES habitats(id),
    conservation_status TEXT NOT NULL,
    length_cm REAL,
    weight_kg REAL,
    top_speed_kmh REAL,
    lifespan_years REAL,
    diet TEXT NOT NULL,
    region TEXT NOT NULL,
    color_hex TEXT NOT NULL,
    tagline TEXT NOT NULL,
    overview TEXT NOT NULL,
    anatomy_notes TEXT NOT NULL,
    ecology_notes TEXT NOT NULL,
    key_facts TEXT NOT NULL,
    sources TEXT NOT NULL
  );

  CREATE INDEX idx_animals_category ON animals(category_id);
  CREATE INDEX idx_animals_habitat ON animals(habitat_id);
`);

const insertCat = db.prepare('INSERT INTO categories (id, name, sort_order, description) VALUES (?, ?, ?, ?)');
for (const c of categoriesRaw) {
  insertCat.run(c.id, c.name, toInt(c.sort_order), c.description);
}

const insertHab = db.prepare(`
  INSERT INTO habitats (id, name, climate_zone, continent_coverage, elevation_or_depth, tagline, summary, highlights)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
for (const h of habitatsRaw) {
  insertHab.run(h.id, h.name, h.climate_zone, h.continent_coverage, h.elevation_or_depth, h.tagline, h.summary, h.highlights);
}

const insertAnimal = db.prepare(`
  INSERT INTO animals (
    id, common_name, scientific_name, category_id, habitat_id, conservation_status,
    length_cm, weight_kg, top_speed_kmh, lifespan_years, diet, region, color_hex,
    tagline, overview, anatomy_notes, ecology_notes, key_facts, sources
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const a of animalsRaw) {
  insertAnimal.run(
    a.id,
    a.common_name,
    a.scientific_name,
    a.category_id,
    a.habitat_id,
    a.conservation_status,
    toNum(a.length_cm),
    toNum(a.weight_kg),
    toNum(a.top_speed_kmh),
    toNum(a.lifespan_years),
    a.diet,
    a.region,
    a.color_hex,
    a.tagline,
    a.overview,
    a.anatomy_notes,
    a.ecology_notes,
    a.key_facts,
    a.sources
  );
}

const categories = db
  .prepare('SELECT id, name, sort_order AS sortOrder, description FROM categories ORDER BY sort_order ASC')
  .all();

const habitats = db
  .prepare(`
    SELECT id, name, climate_zone AS climateZone, continent_coverage AS continentCoverage,
           elevation_or_depth AS elevationOrDepth, tagline, summary, highlights
    FROM habitats
    ORDER BY name ASC
  `)
  .all()
  .map((h) => ({ ...h, highlights: splitPipe(h.highlights) }));

const animals = db
  .prepare(`
    SELECT id, common_name AS commonName, scientific_name AS scientificName,
           category_id AS categoryId, habitat_id AS habitatId,
           conservation_status AS conservationStatus,
           length_cm AS lengthCm, weight_kg AS weightKg,
           top_speed_kmh AS topSpeedKmh, lifespan_years AS lifespanYears,
           diet, region, color_hex AS colorHex, tagline, overview,
           anatomy_notes AS anatomyNotes, ecology_notes AS ecologyNotes,
           key_facts AS keyFacts, sources
    FROM animals
    ORDER BY category_id ASC, common_name ASC
  `)
  .all()
  .map((a) => ({
    ...a,
    keyFacts: splitPipe(a.keyFacts),
    sources: splitPipe(a.sources)
  }));

const fmtNum = (n, dec = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

const lists = [
  {
    id: 'heaviest-animals',
    title: 'Heaviest Living Animals',
    subtitle: 'Ranked by adult body mass in kilograms across terrestrial megafauna and freshwater giants.',
    metricLabel: 'Weight',
    items: [...animals]
      .filter((a) => a.weightKg !== null)
      .sort((a, b) => (b.weightKg ?? 0) - (a.weightKg ?? 0))
      .slice(0, 10)
      .map((a) => ({ id: a.id, valueDisplay: `${fmtNum(a.weightKg)} kg` }))
  },
  {
    id: 'fastest-animals',
    title: 'Fastest Animals in the Atlas',
    subtitle: 'Ranked by peak recorded burst speed in air, water, or across open ground.',
    metricLabel: 'Top Speed',
    items: [...animals]
      .filter((a) => a.topSpeedKmh !== null)
      .sort((a, b) => (b.topSpeedKmh ?? 0) - (a.topSpeedKmh ?? 0))
      .slice(0, 10)
      .map((a) => ({ id: a.id, valueDisplay: `${fmtNum(a.topSpeedKmh)} km/h` }))
  },
  {
    id: 'longest-lived',
    title: 'Longest-Lived Animal Species',
    subtitle: 'Ranked by typical maximum wild lifespan in years.',
    metricLabel: 'Lifespan',
    items: [...animals]
      .filter((a) => a.lifespanYears !== null)
      .sort((a, b) => (b.lifespanYears ?? 0) - (a.lifespanYears ?? 0))
      .slice(0, 10)
      .map((a) => ({ id: a.id, valueDisplay: `${fmtNum(a.lifespanYears)} yr` }))
  },
  {
    id: 'longest-animals',
    title: 'Longest Animals by Body Length',
    subtitle: 'Ranked from nose to tail (or tentacle tip) in meters and centimeters.',
    metricLabel: 'Length',
    items: [...animals]
      .filter((a) => a.lengthCm !== null)
      .sort((a, b) => (b.lengthCm ?? 0) - (a.lengthCm ?? 0))
      .slice(0, 10)
      .map((a) => ({
        id: a.id,
        valueDisplay: a.lengthCm >= 100 ? `${fmtNum(a.lengthCm / 100, 1)} m` : `${fmtNum(a.lengthCm)} cm`
      }))
  },
  {
    id: 'threatened-wildlife',
    title: 'Critically Endangered & Endangered Spotlight',
    subtitle: 'High-priority species facing acute habitat loss, climate shifts, or poaching pressure.',
    metricLabel: 'IUCN Status',
    items: animals
      .filter((a) => a.conservationStatus === 'Critically Endangered' || a.conservationStatus === 'Endangered')
      .slice(0, 10)
      .map((a) => ({ id: a.id, valueDisplay: a.conservationStatus }))
  }
];

const images = {
  animals: scanImageMap('animals'),
  habitats: scanImageMap('habitats')
};

fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify({ categories, habitats, animals, lists, images }, null, 2));

console.log(
  `Built db/animals.sqlite & src/data/animals.json: ${categories.length} categories, ${habitats.length} habitats, ${animals.length} animals, ${lists.length} lists.`
);
