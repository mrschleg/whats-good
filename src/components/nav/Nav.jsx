import { NavLink } from 'react-router-dom';
import './Nav.css';

const tabs = [
  { to: '/', label: 'Today' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/pantry', label: 'Pantry' },
  { to: '/prep', label: 'Prep' },
  { to: '/diary', label: 'Diary' },
];

export default function Nav({ itemCount }) {
  return (
    <>
      {/* Desktop top nav */}
      <nav className="top-nav">
        <div className="logo">what's <em>good.</em></div>
        <div className="nav-center">
          {tabs.map(t => (
            <NavLink
              key={t.to}
              to={t.to}
              className={({ isActive }) => isActive ? 'active' : ''}
              end={t.to === '/'}
            >
              {t.label}
            </NavLink>
          ))}
        </div>
        <div className="nav-right">{itemCount} items in stock</div>
      </nav>

      {/* Mobile bottom tab bar */}
      <nav className="bottom-nav">
        {tabs.map(t => (
          <NavLink
            key={t.to}
            to={t.to}
            className={({ isActive }) => `bottom-tab ${isActive ? 'active' : ''}`}
            end={t.to === '/'}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
