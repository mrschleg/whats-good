import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/nav/Nav';
import TodayScreen from './components/today/TodayScreen';
import RecipesScreen from './components/recipes/RecipesScreen';
import PantryScreen from './components/pantry/PantryScreen';
import PrepScreen from './components/prep/PrepScreen';
import DiaryScreen from './components/diary/DiaryScreen';
import { DataProvider, usePantryData } from './lib/DataContext';

function AppNav() {
  const { items } = usePantryData();
  return <Nav itemCount={items.length} />;
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <AppNav />
        <Routes>
          <Route path="/" element={<TodayScreen />} />
          <Route path="/recipes" element={<RecipesScreen />} />
          <Route path="/pantry" element={<PantryScreen />} />
          <Route path="/prep" element={<PrepScreen />} />
          <Route path="/diary" element={<DiaryScreen />} />
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
