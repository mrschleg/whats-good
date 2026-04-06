import './Masthead.css';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning,';
  if (h < 17) return 'Good afternoon,';
  return 'Good evening,';
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export default function Masthead({ itemCount, lowCount, allMealsCovered }) {
  return (
    <div className="masthead">
      <div className="masthead-eyebrow">{formatDate()}</div>
      <h1>
        {getGreeting()}
        <br />
        <em>Melissa.</em>
      </h1>
      <div className="masthead-stats">
        <div className="stat">
          <strong>{itemCount}</strong> items in stock
        </div>
        <div className="stat">
          <strong>{allMealsCovered ? 'All meals' : 'Most meals'}</strong> covered
        </div>
        <div className="stat">
          <strong>{lowCount} items</strong> running low
        </div>
      </div>
    </div>
  );
}
