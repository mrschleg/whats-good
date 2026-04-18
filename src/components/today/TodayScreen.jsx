import { useState, useMemo } from 'react';
import Masthead from './Masthead';
import MealBlock from './MealBlock';
import MakeItModal from './MakeItModal';
import { useSuggestions } from '../../hooks/useSuggestions';
import { usePantryData, useDiaryData } from '../../lib/DataContext';
import { getExpiryStatus } from '../../lib/expiryUtils';
import './TodayScreen.css';

const MEAL_ORDER = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function TodayScreen() {
  const { items: pantryItems, updateItem, deleteItem } = usePantryData();
  const { addEntry } = useDiaryData();
  const { suggestions, loading, error, source, refetch } = useSuggestions(pantryItems);
  const [makingRecipe, setMakingRecipe] = useState(null);

  const lowCount = useMemo(() =>
    pantryItems.filter(i => {
      if (i.status === 'low' || i.status === 'use_soon') return true;
      const exp = getExpiryStatus(i.expiry_date);
      return exp && (exp.isExpiringSoon || exp.isExpired);
    }).length,
    [pantryItems]
  );

  const allMealsCovered = useMemo(() => {
    if (!suggestions) return true;
    return MEAL_ORDER.every(m => suggestions[m]?.hero?.match_type === 'full');
  }, [suggestions]);

  const handleMakeIt = (recipe, mealType) => {
    setMakingRecipe({ ...recipe, _mealType: mealType });
  };

  const handleConfirmMake = ({ recipe, logToDiary, decrementedIds }) => {
    if (logToDiary) {
      addEntry({
        meal_type: recipe._mealType,
        free_text: recipe.title,
        note: '',
      });
    }

    // Decrement pantry items that were used
    decrementedIds.forEach(id => {
      const item = pantryItems.find(p => p.id === id);
      if (!item) return;
      // Simple logic: bump status one level down
      if (item.status === 'good') {
        updateItem({ ...item, status: 'ok' });
      } else if (item.status === 'ok') {
        updateItem({ ...item, status: 'low' });
      } else if (item.status === 'low' || item.status === 'use_soon') {
        // Depleted — remove from pantry
        deleteItem(id);
      }
    });

    setMakingRecipe(null);
  };

  const handleSave = (recipe) => {
    console.log('Save for later:', recipe.title);
  };

  return (
    <div className="page">
      <Masthead
        itemCount={pantryItems.length}
        lowCount={lowCount}
        allMealsCovered={allMealsCovered}
      />

      {loading && source === 'mock' && (
        <div className="suggestions-status loading">
          <span className="status-dot"></span>
          Reading your pantry...
        </div>
      )}

      {error && (
        <div className="suggestions-status error">
          Couldn't reach the recipe assistant. Showing example suggestions.
          <button className="retry-btn" onClick={refetch}>Try again</button>
        </div>
      )}

      {!loading && source === 'claude' && (
        <div className="suggestions-status fresh">
          <span className="status-dot fresh"></span>
          Suggestions based on your pantry right now.
          <button className="retry-btn" onClick={refetch}>Refresh</button>
        </div>
      )}

      {MEAL_ORDER.map((meal, i) => {
        const data = suggestions?.[meal];
        if (!data) return null;
        return (
          <MealBlock
            key={meal}
            mealType={meal}
            hero={data.hero}
            alts={data.alts}
            delay={i * 100}
            onMakeIt={(recipe) => handleMakeIt(recipe, meal)}
            onSave={handleSave}
            onSelectAlt={(r) => handleMakeIt(r, meal)}
          />
        );
      })}

      {makingRecipe && (
        <MakeItModal
          recipe={makingRecipe}
          pantryItems={pantryItems}
          onConfirm={handleConfirmMake}
          onClose={() => setMakingRecipe(null)}
        />
      )}
    </div>
  );
}
