import PantryItem from './PantryItem';
import './ZoneSection.css';

const ZONE_DISPLAY = {
  fridge: { icon: '\u{1F9CA}', label: 'Fridge' },
  freezer: { icon: '\u{2744}\u{FE0F}', label: 'Freezer' },
  pantry: { icon: '\u{1FAD9}', label: 'Pantry' },
  counter: { icon: '\u{1F34B}', label: 'Counter' },
};

export default function ZoneSection({ zone, items, onItemClick }) {
  const { icon, label } = ZONE_DISPLAY[zone] || { icon: '', label: zone };

  return (
    <div className="zone-sec">
      <div className="zone-head">
        <h3>{icon} {label}</h3>
        <span className="zone-ct">{items.length} items</span>
      </div>
      <div className="p-list">
        {items.map(item => (
          <PantryItem
            key={item.id}
            item={item}
            onClick={() => onItemClick?.(item)}
          />
        ))}
        <div className="add-row">+ Add to {label.toLowerCase()}</div>
      </div>
    </div>
  );
}
