import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const INITIAL_ENTRIES = [
  { id: 1, meal_type: 'breakfast', free_text: "Melissa's Skillet Scramble", note: 'Used the last of the spinach', logged_at: '2026-04-05T08:30:00' },
  { id: 2, meal_type: 'lunch', free_text: "Marinated Za'atar Bean Salad", note: 'Double batch, saved half', logged_at: '2026-04-05T12:45:00' },
  { id: 3, meal_type: 'snack', free_text: 'Hummus + carrots', note: '', logged_at: '2026-04-05T15:30:00' },
  { id: 4, meal_type: 'dinner', free_text: 'Shell Pasta with Peas & Ricotta', note: 'Fresh mint made it', logged_at: '2026-04-04T19:00:00' },
  { id: 5, meal_type: 'breakfast', free_text: 'Overnight Oats with Frozen Peaches', note: '', logged_at: '2026-04-04T07:45:00' },
  { id: 6, meal_type: 'lunch', free_text: 'Tuna Salad Situation', note: 'On seed crackers', logged_at: '2026-04-04T13:00:00' },
  { id: 7, meal_type: 'snack', free_text: 'Almonds + Dark Chocolate', note: '', logged_at: '2026-04-03T16:00:00' },
  { id: 8, meal_type: 'dinner', free_text: 'Mongolian Beef + Cabbage', note: 'Quick and good', logged_at: '2026-04-03T19:30:00' },
];

export function useDiary() {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('diary_entries')
        .select('*')
        .order('logged_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      if (data && data.length > 0) {
        setEntries(data);
      }
    } catch {
      // Fall back to initial data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEntries(); }, [fetchEntries]);

  const addEntry = async (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now(),
      logged_at: new Date().toISOString(),
    };
    setEntries(prev => [newEntry, ...prev]);

    try {
      const { id, ...rest } = newEntry;
      const { data } = await supabase.from('diary_entries').insert(rest).select().single();
      if (data) {
        setEntries(prev => prev.map(e => e.id === newEntry.id ? data : e));
      }
    } catch { /* keep local */ }
  };

  return { entries, loading, addEntry, refetch: fetchEntries };
}
