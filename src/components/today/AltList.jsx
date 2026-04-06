import './AltList.css';

export default function AltList({ recipes, onSelect }) {
  if (!recipes?.length) return null;

  return (
    <div className="alts-section">
      <div className="alts-label">Other options</div>
      <div className="alt-list">
        {recipes.map((r, i) => {
          const isFullMatch = r.match_type === 'full';
          return (
            <div
              key={i}
              className="alt-item"
              onClick={() => onSelect?.(r)}
            >
              <div className="alt-emoji">{r.emoji || '🍽'}</div>
              <div className="alt-name">{r.title}</div>
              <div className="alt-time">{r.estimated_cook_time} min</div>
              <div className={`alt-status ${isFullMatch ? 's-full' : 's-partial'}`}>
                {isFullMatch ? '✓' : `Need: ${r.missing_ingredients?.join(', ')}`}
              </div>
              <div className="alt-arrow">›</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
