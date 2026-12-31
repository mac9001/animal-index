import { Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Atlas', end: true },
  { to: '/animals/', label: 'Species' },
  { to: '/habitats/', label: 'Habitats' },
  { to: '/lists/', label: 'Top 10 Lists' },
  { to: '/compare/', label: 'Compare' },
  { to: '/about/', label: 'About' }
];

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="14" fill="#0d1222" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="16" cy="19" r="5" fill="#10b981" />
              <circle cx="10" cy="12" r="2" fill="#34d399" />
              <circle cx="14" cy="9.5" r="2" fill="#34d399" />
              <circle cx="18" cy="9.5" r="2" fill="#34d399" />
              <circle cx="22" cy="12" r="2" fill="#34d399" />
            </svg>
            <span>Animal Index</span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="container main-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>Animal Index</strong> — Wildlife reference atlas of mammals, birds, reptiles, amphibians, fish, and
            invertebrates. Part of <a href="https://mainindex.fun/" rel="noopener">Main Index</a>.
          </div>
          <div className="footer-links">
            <Link to="/animals/">All Species</Link>
            <Link to="/habitats/">Habitats</Link>
            <Link to="/about/">About</Link>
            <Link to="/contact/">Contact</Link>
            <Link to="/privacy/">Privacy</Link>
            <Link to="/terms/">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
