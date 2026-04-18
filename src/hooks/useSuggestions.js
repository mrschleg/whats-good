import { useState, useEffect, useCallback } from 'react';
import { fetchSuggestions, hasApiKey } from '../lib/claude';
import { MOCK_SUGGESTIONS } from '../lib/mockData';

// Cache key tied to date + pantry item count so suggestions refresh daily
// or when pantry changes meaningfully, but not on every page load
function makeCacheKey(pantryItems) {
  const today = new Date().toISOString().split('T')[0];
  const fingerprint = pantryItems
    .map(i => `${i.id}:${i.status}:${i.expiry_date || ''}`)
    .join('|');
  // Simple hash
  let hash = 0;
  for (let i = 0; i < fingerprint.length; i++) {
    hash = ((hash << 5) - hash) + fingerprint.charCodeAt(i);
    hash |= 0;
  }
  return `whatsgood:suggestions:${today}:${hash}`;
}

export function useSuggestions(pantryItems) {
  const [suggestions, setSuggestions] = useState(MOCK_SUGGESTIONS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [source, setSource] = useState('mock'); // 'mock' | 'cache' | 'claude'

  const load = useCallback(async (skipCache = false) => {
    if (!hasApiKey || pantryItems.length === 0) {
      setSuggestions(MOCK_SUGGESTIONS);
      setSource('mock');
      return;
    }

    const cacheKey = makeCacheKey(pantryItems);

    if (!skipCache) {
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          setSuggestions(JSON.parse(cached));
          setSource('cache');
          return;
        }
      } catch { /* ignore */ }
    }

    setLoading(true);
    setError(null);
    try {
      const result = await fetchSuggestions(pantryItems);
      setSuggestions(result);
      setSource('claude');
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(result));
      } catch { /* quota — ignore */ }
    } catch (e) {
      console.error('Suggestion fetch failed:', e);
      setError(e.message || 'Failed to load suggestions');
      setSuggestions(MOCK_SUGGESTIONS);
      setSource('mock');
    } finally {
      setLoading(false);
    }
  }, [pantryItems]);

  useEffect(() => {
    if (pantryItems.length > 0) load();
  }, [pantryItems.length]); // only re-run when item count changes, not on every re-render

  return { suggestions, loading, error, source, refetch: () => load(true) };
}
