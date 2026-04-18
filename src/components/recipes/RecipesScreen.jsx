import { useState, useMemo, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import { useRecipesData } from '../../lib/DataContext';
import { MEAL_TYPES } from '../../lib/mockRecipeData';
import './RecipesScreen.css';

export default function RecipesScreen() {
  const { recipes, fetchImages } = useRecipesData();
  const [activeMeal, setActiveMeal] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [imagesFetched, setImagesFetched] = useState(false);

  useEffect(() => {
    if (!imagesFetched && recipes.length > 0) {
      setImagesFetched(true);
      fetchImages();
    }
  }, [recipes, imagesFetched, fetchImages]);

  const filtered = useMemo(() => {
    let result = recipes;
    if (activeMeal !== 'all') {
      result = result.filter(r => r.meal_type === activeMeal);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [recipes, activeMeal, searchQuery]);

  const goToCount = recipes.filter(r => r.source === 'goto').length;

  return (
    <div className="page">
      <div className="recipes-header">
        <h1>Recipes</h1>
        <span className="recipes-count">{recipes.length} recipes · {goToCount} go-to</span>
      </div>

      <div className="recipes-search">
        <input
          type="text"
          className="search-input"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="meal-tabs">
        {MEAL_TYPES.map(t => (
          <button
            key={t}
            className={`mtab ${activeMeal === t ? 'active' : ''}`}
            onClick={() => setActiveMeal(t)}
          >
            {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="recipe-grid">
        {filtered.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="recipes-empty">
          No recipes found.
        </div>
      )}
    </div>
  );
}
