import { getExpiryStatus } from '../../lib/expiryUtils';
import './PrepList.css';

export default function PrepList({ items, onMarkUsed }) {
  return (
    <div className="prep-list">
      <div className="prep-list-head">
        <h3>Ready to use</h3>
        <span className="prep-list-ct">{items.length} items prepped</span>
      </div>
      {items.map(item => {
        const expiry = getExpiryStatus(item.expiry_date);
        const isWarning = expiry && (expiry.isExpiringSoon || expiry.isExpired);
        return (
          <div key={item.id} className={`prep-item ${isWarning ? 'warning' : ''}`}>
            <div className="prep-item-emoji">{item.emoji}</div>
            <div className="prep-item-info">
              <div className="prep-item-name">{item.name}</div>
              <div className="prep-item-meta">
                <span>{item.servings} servings</span>
                {item.note && <span>· {item.note}</span>}
              </div>
              <div className="prep-item-dates">
                <span className="prep-date">Prepped {new Date(item.date_prepped + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                {expiry && (
                  <span className={`prep-expiry ${expiry.isExpired ? 'expired' : expiry.isExpiringSoon ? 'expiring' : ''}`}>
                    · {expiry.label}
                  </span>
                )}
              </div>
            </div>
            <button className="prep-use-btn" onClick={() => onMarkUsed(item.id)}>
              Used it
            </button>
          </div>
        );
      })}
    </div>
  );
}
