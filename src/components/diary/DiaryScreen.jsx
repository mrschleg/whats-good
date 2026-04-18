import { useState, useMemo } from 'react';
import DiaryEntry from './DiaryEntry';
import DiaryForm from './DiaryForm';
import { useDiaryData } from '../../lib/DataContext';
import './DiaryScreen.css';

function groupByDay(entries) {
  const groups = {};
  entries.forEach(entry => {
    const date = entry.logged_at.split('T')[0];
    if (!groups[date]) groups[date] = [];
    groups[date].push(entry);
  });
  return Object.entries(groups)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, entries]) => ({ date, entries }));
}

function formatDayLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.getTime() === today.getTime()) return 'Today';
  if (d.getTime() === yesterday.getTime()) return 'Yesterday';
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function DiaryScreen() {
  const { entries, addEntry } = useDiaryData();
  const [showForm, setShowForm] = useState(false);

  const grouped = useMemo(() => groupByDay(entries), [entries]);

  const handleAdd = (entry) => {
    addEntry(entry);
    setShowForm(false);
  };

  return (
    <div className="page">
      <div className="diary-header">
        <h1>Diary</h1>
        <button className="diary-add-btn" onClick={() => setShowForm(s => !s)}>
          {showForm ? 'Cancel' : '+ Log meal'}
        </button>
      </div>

      {showForm && <DiaryForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />}

      {grouped.map(({ date, entries: dayEntries }) => (
        <div key={date} className="diary-day">
          <div className="diary-day-label">{formatDayLabel(date)}</div>
          {dayEntries.map(entry => (
            <DiaryEntry key={entry.id} entry={entry} />
          ))}
        </div>
      ))}
    </div>
  );
}
