import Masthead from './Masthead';
import MealBlock from './MealBlock';
import { MOCK_SUGGESTIONS } from '../../lib/mockData';

const MEAL_ORDER = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function TodayScreen() {
  const suggestions = MOCK_SUGGESTIONS;
  const itemCount = 47;
  const lowCount = 3;

  const handleMakeIt = (recipe) => {
    console.log('Make it:', recipe.title);
  };

  const handleSave = (recipe) => {
    console.log('Save for later:', recipe.title);
  };

  return (
    <div className="page">
      <Masthead
        itemCount={itemCount}
        lowCount={lowCount}
        allMealsCovered={true}
      />
      {MEAL_ORDER.map((meal, i) => {
        const data = suggestions[meal];
        if (!data) return null;
        return (
          <MealBlock
            key={meal}
            mealType={meal}
            hero={data.hero}
            alts={data.alts}
            delay={i * 100}
            onMakeIt={handleMakeIt}
            onSave={handleSave}
            onSelectAlt={(r) => console.log('Selected alt:', r.title)}
          />
        );
      })}
    </div>
  );
}
