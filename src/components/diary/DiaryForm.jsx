import { useState } from 'react';
import './DiaryForm.css';

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function DiaryForm({ onSubmit, onCancel }) {
  const [mealType, setMealType] = useState('lunch');
  const [freeText, setFreeText] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!freeText.trim()) return;
    onSubmit({
      meal_type: mealType,
      free_text: freeText.trim(),
      note: note.trim(),
    });
  };

  return (
    <form className="diary-form" onSubmit={handleSubmit}>
      <div className="diary-form-label">Log a meal</div>

      <div className="diary-form-section">
        <div className="diary-pick-label">Meal</div>
        <div className="diary-pick-row">
          {MEAL_TYPES.map(t => (
            <button
              key={t}
              type="button"
              className={`diary-pick ${mealType === t ? 'sel' : ''}`}
              onClick={() => setMealType(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <input
        className="diary-text-input"
        value={freeText}
        onChange={e => setFreeText(e.target.value)}
        placeholder="What did you eat?"
        autoFocus
      />

      <input
        className="diary-note-input"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Quick note (optional)"
      />

      <div className="diary-form-actions">
        <button type="submit" className="diary-submit-btn">Log it</button>
        <button type="button" className="diary-cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
