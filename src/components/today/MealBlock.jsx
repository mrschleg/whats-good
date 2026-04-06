import HeroCard from './HeroCard';
import AltList from './AltList';
import './MealBlock.css';

export default function MealBlock({ mealType, hero, alts, delay, onMakeIt, onSave, onSelectAlt }) {
  const label = mealType.charAt(0).toUpperCase() + mealType.slice(1);
  const pluralLabel = mealType === 'snack' ? 'Snacks' : label;

  return (
    <div
      className="meal-block"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="meal-kicker">
        <div className="kicker-rule"></div>
        <div className="meal-kicker-text">{pluralLabel}</div>
        <div className="kicker-rule"></div>
      </div>
      {hero && (
        <HeroCard
          recipe={hero}
          mealType={mealType}
          onMakeIt={onMakeIt}
          onSave={onSave}
        />
      )}
      <AltList recipes={alts} onSelect={onSelectAlt} />
    </div>
  );
}
