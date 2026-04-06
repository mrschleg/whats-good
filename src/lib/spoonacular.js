const API_KEY = import.meta.env.VITE_SPOONACULAR_KEY;
const BASE_URL = 'https://api.spoonacular.com';

const imageCache = new Map();

export async function searchRecipeImage(title) {
  if (imageCache.has(title)) return imageCache.get(title);

  try {
    const res = await fetch(
      `${BASE_URL}/recipes/complexSearch?apiKey=${API_KEY}&query=${encodeURIComponent(title)}&number=1`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const imageUrl = data.results?.[0]?.image || null;
    imageCache.set(title, imageUrl);
    return imageUrl;
  } catch {
    return null;
  }
}

export async function getRecipeById(spoonacularId) {
  try {
    const res = await fetch(
      `${BASE_URL}/recipes/${spoonacularId}/information?apiKey=${API_KEY}`
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
