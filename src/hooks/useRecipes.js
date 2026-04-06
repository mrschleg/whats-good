import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { searchRecipeImage } from '../lib/spoonacular';
import { MOCK_RECIPES } from '../lib/mockRecipeData';

export function useRecipes() {
  const [recipes, setRecipes] = useState(MOCK_RECIPES);
  const [loading, setLoading] = useState(true);

  const fetchRecipes = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .order('meal_type')
        .order('title');

      if (error) throw error;
      if (data && data.length > 0) {
        setRecipes(data);
      }
    } catch {
      // Fall back to mock data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchRecipes(); }, [fetchRecipes]);

  const fetchImages = useCallback(async () => {
    const needImages = recipes.filter(r => !r.image_url);
    for (const recipe of needImages.slice(0, 5)) {
      const imageUrl = await searchRecipeImage(recipe.title);
      if (imageUrl) {
        setRecipes(prev => prev.map(r =>
          r.id === recipe.id ? { ...r, image_url: imageUrl } : r
        ));
        // Cache in Supabase if connected
        try {
          await supabase.from('recipes').update({ image_url: imageUrl }).eq('id', recipe.id);
        } catch { /* ok */ }
      }
    }
  }, [recipes]);

  const addRecipe = async (recipe) => {
    const newRecipe = { ...recipe, id: Date.now() };
    setRecipes(prev => [...prev, newRecipe]);

    try {
      const { id, ...rest } = newRecipe;
      const { data } = await supabase.from('recipes').insert(rest).select().single();
      if (data) {
        setRecipes(prev => prev.map(r => r.id === newRecipe.id ? data : r));
      }
    } catch { /* keep local */ }
  };

  return { recipes, loading, addRecipe, fetchImages, refetch: fetchRecipes };
}
