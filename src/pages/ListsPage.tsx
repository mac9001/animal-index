import { Link, useParams } from 'react-router-dom';
import { getAllLists, getAnimalById, getCategoryById, getListById } from '../data/db';
import { ResponsiveTable } from '../components/ResponsiveTable';

export function ListsPage() {
  const { id } = useParams();
  const lists = getAllLists();
  const activeList = id ? getListById(id) : lists[0];

  if (!activeList) {
    return (
      <div className="panel">
        <h1>List Not Found</h1>
        <Link to="/lists/">View all ranked lists →</Link>
      </div>
    );
  }

  const rows = activeList.items
    .map((item, idx) => {
      const animal = getAnimalById(item.id);
      if (!animal) return null;
      return {
        rank: idx + 1,
        animal,
        valueDisplay: item.valueDisplay
      };
    })
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div>
      <h1>Animal Index Top 10 Lists</h1>
      <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
        Ranked biological records across mammals, birds, reptiles, amphibians, fish, and invertebrates.
      </p>

      <div className="tab-row" style={{ marginBottom: '1.5rem' }}>
        {lists.map((l) => (
          <Link
            key={l.id}
            to={`/lists/${l.id}/`}
            className={`tab-btn${l.id === activeList.id ? ' active' : ''}`}
            style={{ textDecoration: 'none' }}
          >
            {l.title}
          </Link>
        ))}
      </div>

      <section className="panel" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ marginBottom: '0.35rem' }}>{activeList.title}</h2>
        <p className="section-subtitle">{activeList.subtitle}</p>
        <p style={{ margin: '0.75rem 0 0', fontSize: '0.9rem', color: '#cbd5e1' }}>
          Rankings are generated directly from the Animal Index catalog using verified biological reference averages and
          IUCN Red List assessments. Peak speeds reflect maximum documented burst velocities (such as aerial stoops for
          falcons or sprints for cheetahs), while lengths and masses represent typical large adults.
        </p>
      </section>

      <ResponsiveTable
        rows={rows}
        rowKey={(r) => r.animal.id}
        columns={[
          { key: 'rank', label: 'Rank', render: (r) => <span className="mono">#{r.rank}</span> },
          {
            key: 'name',
            label: 'Species',
            render: (r) => (
              <Link to={`/animals/${r.animal.id}/`} style={{ fontWeight: 600 }}>
                {r.animal.commonName}
              </Link>
            )
          },
          {
            key: 'class',
            label: 'Class',
            render: (r) => getCategoryById(r.animal.categoryId)?.name ?? r.animal.categoryId
          },
          { key: 'metric', label: activeList.metricLabel, render: (r) => <span className="mono">{r.valueDisplay}</span> },
          { key: 'region', label: 'Range', render: (r) => r.animal.region }
        ]}
      />
    </div>
  );
}
