import { useState, useEffect, useMemo } from 'react';
import './MakeItModal.css';

// Fuzzy match ingredient name to pantry item — lowercase + includes check
function matchIngredientToPantry(ingredientName, pantryItems) {
  const needle = ingredientName.toLowerCase().trim();
  return pantryItems.find(item => {
    const haystack = item.name.toLowerCase();
    return haystack.includes(needle) || needle.includes(haystack);
  });
}

export default function MakeItModal({ recipe, pantryItems, onConfirm, onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState(new Set());
  const [logToDiary, setLogToDiary] = useState(true);

  // Match recipe ingredients to pantry items
  const matchedIngredients = useMemo(() => {
    const source = recipe.ingredients_needed || [];
    return source.map(ing => {
      const match = matchIngredientToPantry(ing.name, pantryItems);
      return { ...ing, pantryItem: match };
    });
  }, [recipe, pantryItems]);

  useEffect(() => {
    requestAnimationFrame(() => setIsOpen(true));
  }, []);

  // Stagger-animate chips checking off on mount
  useEffect(() => {
    if (!isOpen) return;
    const ings = matchedIngredients.filter(i => i.status === 'have' || i.status === 'low');
    ings.forEach((ing, idx) => {
      if (!ing.pantryItem) return;
      setTimeout(() => {
        setCheckedIngredients(prev => new Set([...prev, ing.pantryItem.id]));
      }, 200 + idx * 100);
    });
  }, [isOpen, matchedIngredients]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 200);
  };

  const handleConfirm = () => {
    const decrementedIds = matchedIngredients
      .filter(ing => ing.pantryItem && (ing.status === 'have' || ing.status === 'low'))
      .map(ing => ing.pantryItem.id);

    onConfirm({ recipe, logToDiary, decrementedIds });
  };

  const usedCount = matchedIngredients.filter(i => i.pantryItem && (i.status === 'have' || i.status === 'low')).length;

  return (
    <div className={`make-backdrop ${isOpen ? 'open' : ''}`} onClick={handleClose}>
      <div className={`make-panel ${isOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
        <button className="make-close" onClick={handleClose}>Cancel</button>

        <div className="make-eyebrow">Making it</div>
        <h2 className="make-title">{recipe.title}</h2>

        <div className="make-section">
          <div className="make-section-label">Ingredients in your pantry</div>
          <div className="make-chips">
            {matchedIngredients.map((ing, i) => {
              const isChecked = ing.pantryItem && checkedIngredients.has(ing.pantryItem.id);
              const hasIt = ing.status === 'have' || ing.status === 'low';
              return (
                <span
                  key={i}
                  className={`make-chip ${ing.status} ${isChecked ? 'checked' : ''} ${!hasIt ? 'missing' : ''}`}
                >
                  {isChecked && <span className="chip-check">✓</span>}
                  {ing.name}
                  {ing.status === 'low' && ' ↓'}
                </span>
              );
            })}
          </div>
          {usedCount > 0 && (
            <div className="make-deduct-note">
              {usedCount} {usedCount === 1 ? 'item' : 'items'} will update in your pantry.
            </div>
          )}
        </div>

        <div className="make-section">
          <label className="make-diary-toggle">
            <input
              type="checkbox"
              checked={logToDiary}
              onChange={e => setLogToDiary(e.target.checked)}
            />
            <span className="toggle-label">Log this to my diary</span>
          </label>
        </div>

        <div className="make-actions">
          <button className="make-confirm-btn" onClick={handleConfirm}>
            Done — I made it
          </button>
          <button className="make-cancel-btn" onClick={handleClose}>
            Nevermind
          </button>
        </div>
      </div>
    </div>
  );
}
