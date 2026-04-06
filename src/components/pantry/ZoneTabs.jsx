import './ZoneTabs.css';

const ZONE_LABELS = {
  all: 'All',
  fridge: '\u{1F9CA} Fridge',
  freezer: '\u{2744}\u{FE0F} Freezer',
  pantry: '\u{1FAD9} Pantry',
  counter: '\u{1F34B} Counter',
};

export default function ZoneTabs({ active, onChange, counts }) {
  return (
    <div className="zone-tabs">
      {Object.entries(ZONE_LABELS).map(([key, label]) => (
        <button
          key={key}
          className={`ztab ${active === key ? 'active' : ''}`}
          onClick={() => onChange(key)}
        >
          {label} · {counts[key] || 0}
        </button>
      ))}
    </div>
  );
}
