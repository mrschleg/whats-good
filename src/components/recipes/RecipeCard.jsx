import { useState } from 'react';
import './RecipeCard.css';

const SERVINGS_OPTIONS = [1, 2, 4, 6];

const TINT_MAP = {
  breakfast: 'var(--tint-breakfast)',
  lunch: 'var(--tint-lunch)',
  dinner: 'var(--tint-dinner)',
  snack: 'var(--tint-snacks)',
};

export default function RecipeCard({ recipe }) {
  const [servings, setServings] = useState(recipe.default_servings);
  const tint = TINT_MAP[recipe.meal_type] || 'var(--olive-lt)';

  return (
    <div className="recipe-card">
      <div
        className="recipe-card-hero"
        style={{
          background: recipe.image_url ? `url(${recipe.image_url}) center/cover` : tint,
        }}
      >
        {!recipe.image_url && <span className="recipe-card-emoji">{recipe.emoji}</span>}
        <div className="recipe-card-tags">
          <span className="recipe-meal-tag">{recipe.meal_type}</span>
          <span className="recipe-time-tag">{recipe.cook_time_minutes} min</span>
        </div>
        {recipe.source === 'goto' && <span className="recipe-goto-badge">Go-to</span>}
      </div>
      <div className="recipe-card-body">
        <h3 className="recipe-card-title">{recipe.title}</h3>
        <p className="recipe-card-desc">{recipe.description}</p>
        <div className="recipe-card-footer">
          <div className="servings-toggle">
            {SERVINGS_OPTIONS.map(s => (
              <button
                key={s}
                className={`serving-btn ${servings === s ? 'active' : ''}`}
                onClick={() => setServings(s)}
              >
                {s}
              </button>
            ))}
            <span className="servings-label">servings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
