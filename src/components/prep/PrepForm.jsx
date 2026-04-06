import { useState } from 'react';
import './PrepForm.css';

export default function PrepForm({ onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🍲');
  const [servings, setServings] = useState(4);
  const [note, setNote] = useState('');
  const [expiryDays, setExpiryDays] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + expiryDays);
    onSubmit({
      name: name.trim(),
      emoji,
      servings,
      note: note.trim(),
      expiry_date: expiry.toISOString().split('T')[0],
    });
  };

  return (
    <form className="prep-form" onSubmit={handleSubmit}>
      <div className="prep-form-label">New Prep Entry</div>

      <div className="prep-form-row">
        <input
          className="prep-emoji-input"
          value={emoji}
          onChange={e => setEmoji(e.target.value)}
          maxLength={2}
        />
        <input
          className="prep-name-input"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="What did you prep?"
          autoFocus
        />
      </div>

      <div className="prep-form-group">
        <div className="prep-form-field">
          <label className="prep-field-label">Servings / portions</label>
          <div className="prep-servings-row">
            {[2, 4, 6, 8].map(s => (
              <button
                key={s}
                type="button"
                className={`prep-serving-btn ${servings === s ? 'active' : ''}`}
                onClick={() => setServings(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="prep-form-field">
          <label className="prep-field-label">Keeps for</label>
          <div className="prep-servings-row">
            {[3, 5, 7].map(d => (
              <button
                key={d}
                type="button"
                className={`prep-serving-btn ${expiryDays === d ? 'active' : ''}`}
                onClick={() => setExpiryDays(d)}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>
      </div>

      <input
        className="prep-note-input"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Optional note..."
      />

      <div className="prep-form-actions">
        <button type="submit" className="prep-submit-btn">Add prep</button>
        <button type="button" className="prep-cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
