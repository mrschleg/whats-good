import { createContext, useContext } from 'react';
import { usePantry } from '../hooks/usePantry';
import { useRecipes } from '../hooks/useRecipes';
import { usePrep } from '../hooks/usePrep';
import { useDiary } from '../hooks/useDiary';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const pantry = usePantry();
  const recipes = useRecipes();
  const prep = usePrep();
  const diary = useDiary();

  return (
    <DataContext.Provider value={{ pantry, recipes, prep, diary }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

export const usePantryData = () => useData().pantry;
export const useRecipesData = () => useData().recipes;
export const usePrepData = () => useData().prep;
export const useDiaryData = () => useData().diary;
