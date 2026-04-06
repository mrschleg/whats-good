import './HeroCard.css';

const TINT_MAP = {
  breakfast: 'var(--tint-breakfast)',
  lunch: 'var(--tint-lunch)',
  dinner: 'var(--tint-dinner)',
  snack: 'var(--tint-snacks)',
};

export default function HeroCard({ recipe, mealType, onMakeIt, onSave }) {
  const tint = TINT_MAP[mealType] || 'var(--olive-lt)';
  const isFullMatch = recipe.match_type === 'full';

  return (
    <div className="hero-recipe">
      <div className="hero-text">
        <div className={`match-line ${isFullMatch ? '' : 'partial'}`}>
          {isFullMatch ? '✓ Full pantry match' : `⚠ Need: ${recipe.missing_ingredients?.join(', ')}`}
        </div>
        <div className="hero-title">{recipe.title}</div>
        <div className="hero-desc">{recipe.description}</div>
        <div className="ing-row">
          {recipe.ingredients_needed?.map((ing, i) => {
            const status = ing.status || 'have';
            return (
              <span key={i} className={`ing ${status}`}>
                {ing.name}{status === 'low' ? ' ↓' : ''}
              </span>
            );
          })}
        </div>
        <div className="hero-actions">
          <button className="btn-make" onClick={() => onMakeIt?.(recipe)}>
            Make it
          </button>
          <button className="btn-save" onClick={() => onSave?.(recipe)}>
            Save for later
          </button>
        </div>
      </div>
      <div className="hero-img-block" style={{ background: tint }}>
        <span className="hero-emoji">{recipe.emoji || '🍽'}</span>
        <div className="time-tag">{recipe.estimated_cook_time} min</div>
      </div>
    </div>
  );
}
