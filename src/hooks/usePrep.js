import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const INITIAL_PREPS = [
  { id: 1, name: 'Baked Potatoes', emoji: '🥔', servings: 6, date_prepped: '2026-04-03', expiry_date: '2026-04-08', note: 'Red + gold, salted', used: false },
  { id: 2, name: 'Hard Boiled Eggs', emoji: '🥚', servings: 6, date_prepped: '2026-04-04', expiry_date: '2026-04-09', note: '', used: false },
  { id: 3, name: 'Marinated Bean Salad', emoji: '🫘', servings: 4, date_prepped: '2026-04-05', expiry_date: '2026-04-10', note: "Za'atar dressing", used: false },
];

export function usePrep() {
  const [preps, setPreps] = useState(INITIAL_PREPS);
  const [loading, setLoading] = useState(true);

  const fetchPreps = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('prep_items')
        .select('*')
        .eq('used', false)
        .order('date_prepped', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setPreps(data);
      }
    } catch {
      // Fall back to initial data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPreps(); }, [fetchPreps]);

  const addPrep = async (prep) => {
    const today = new Date().toISOString().split('T')[0];
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 5);
    const newPrep = {
      ...prep,
      id: Date.now(),
      date_prepped: today,
      expiry_date: prep.expiry_date || expiry.toISOString().split('T')[0],
      used: false,
    };
    setPreps(prev => [newPrep, ...prev]);

    try {
      const { id, ...rest } = newPrep;
      const { data } = await supabase.from('prep_items').insert(rest).select().single();
      if (data) {
        setPreps(prev => prev.map(p => p.id === newPrep.id ? data : p));
      }
    } catch { /* keep local */ }
  };

  const markUsed = async (id) => {
    setPreps(prev => prev.filter(p => p.id !== id));

    try {
      await supabase.from('prep_items').update({ used: true }).eq('id', id);
    } catch { /* keep local */ }
  };

  return { preps, loading, addPrep, markUsed, refetch: fetchPreps };
}
