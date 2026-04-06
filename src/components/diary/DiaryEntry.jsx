import './DiaryEntry.css';

const MEAL_EMOJI = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '✨',
};

export default function DiaryEntry({ entry }) {
  const time = new Date(entry.logged_at).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <div className="diary-entry">
      <div className="diary-entry-time">{time}</div>
      <div className="diary-entry-content">
        <div className="diary-entry-meal">
          <span className="diary-meal-emoji">{MEAL_EMOJI[entry.meal_type] || '🍽'}</span>
          <span className="diary-meal-type">{entry.meal_type}</span>
        </div>
        <div className="diary-entry-text">{entry.free_text}</div>
        {entry.note && <div className="diary-entry-note">{entry.note}</div>}
      </div>
    </div>
  );
}
