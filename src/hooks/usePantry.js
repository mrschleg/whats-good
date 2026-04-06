import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { MOCK_PANTRY_ITEMS } from '../lib/mockPantryData';

export function usePantry() {
  const [items, setItems] = useState(MOCK_PANTRY_ITEMS);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .select('*')
        .order('zone')
        .order('name');

      if (error) throw error;
      if (data && data.length > 0) {
        setItems(data);
      }
    } catch {
      // Fall back to mock data silently
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const addItem = async (item) => {
    const newItem = { ...item, id: Date.now() };
    setItems(prev => [...prev, newItem]);

    try {
      const { id, ...rest } = newItem;
      const { data } = await supabase.from('pantry_items').insert(rest).select().single();
      if (data) {
        setItems(prev => prev.map(i => i.id === newItem.id ? data : i));
      }
    } catch { /* keep local */ }
  };

  const updateItem = async (updatedItem) => {
    setItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));

    try {
      const { id, ...rest } = updatedItem;
      rest.updated_at = new Date().toISOString();
      await supabase.from('pantry_items').update(rest).eq('id', id);
    } catch { /* keep local */ }
  };

  const deleteItem = async (id) => {
    setItems(prev => prev.filter(i => i.id !== id));

    try {
      await supabase.from('pantry_items').delete().eq('id', id);
    } catch { /* keep local */ }
  };

  return { items, loading, addItem, updateItem, deleteItem, refetch: fetchItems };
}
