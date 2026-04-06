import { getExpiryStatus } from '../../lib/expiryUtils';
import './PantryItem.css';

const STORE_CLASS = {
  costco: 'store-costco',
  weavers_way: 'store-coop',
  whole_foods: 'store-wf',
  other: 'store-other',
};

const STORE_LABEL = {
  costco: 'Costco',
  weavers_way: 'Co-op',
  whole_foods: 'Whole Foods',
  other: 'Other',
};

const STATUS_CLASS = {
  good: 'ps-good',
  ok: 'ps-ok',
  low: 'ps-low',
  use_soon: 'ps-low',
};

const STATUS_LABEL = {
  good: 'Good',
  ok: 'In stock',
  low: 'Low',
  use_soon: 'Use soon',
};

export default function PantryItem({ item, onClick }) {
  const expiry = getExpiryStatus(item.expiry_date);
  const isExpired = expiry?.isExpired;

  let statusClass = STATUS_CLASS[item.status] || 'ps-ok';
  let statusLabel = item.status_label || STATUS_LABEL[item.status] || item.status;

  if (isExpired) {
    statusClass = 'ps-expired';
    statusLabel = 'Expired';
  }

  return (
    <div className="p-item" onClick={onClick}>
      <div className="p-emoji">{item.emoji}</div>
      <div className="p-info">
        <div className="p-name">{item.name}</div>
        <div className="p-meta">
          {item.detail && <div className="p-detail">{item.detail}</div>}
          <div className={`store-tag ${STORE_CLASS[item.store] || 'store-other'}`}>
            {STORE_LABEL[item.store] || item.store}
          </div>
          {expiry && (expiry.isExpiringSoon || expiry.isExpired) && (
            <span className={`p-expiry ${isExpired ? 'expired' : 'expiring'}`}>
              {expiry.label}
            </span>
          )}
        </div>
      </div>
      <div className="p-right">
        <div className={`p-status ${statusClass}`}>
          {statusLabel}
        </div>
        <div className="p-arrow">›</div>
      </div>
    </div>
  );
}
