import { useMemo } from 'react';
import { getExpiryStatus, addDays, todayISO } from '../../lib/expiryUtils';
import './AuditView.css';

const STORE_LABEL = {
  costco: 'Costco',
  weavers_way: 'Co-op',
  whole_foods: 'Whole Foods',
  other: 'Other',
};

export default function AuditView({ items, onClose, onUpdateItem, onDeleteItem, onItemClick }) {
  const groups = useMemo(() => {
    const expired = [];
    const expiringSoon = [];
    const allClear = [];
    const noExpiry = [];

    items.forEach(item => {
      if (!item.expiry_date) {
        noExpiry.push(item);
        return;
      }
      const status = getExpiryStatus(item.expiry_date);
      if (status.isExpired) {
        expired.push({ ...item, _expiry: status });
      } else if (status.isExpiringSoon) {
        expiringSoon.push({ ...item, _expiry: status });
      } else {
        allClear.push({ ...item, _expiry: status });
      }
    });

    expired.sort((a, b) => a._expiry.daysUntilExpiry - b._expiry.daysUntilExpiry);
    expiringSoon.sort((a, b) => a._expiry.daysUntilExpiry - b._expiry.daysUntilExpiry);
    allClear.sort((a, b) => a._expiry.daysUntilExpiry - b._expiry.daysUntilExpiry);
    noExpiry.sort((a, b) => a.name.localeCompare(b.name));

    return { expired, expiringSoon, allClear, noExpiry };
  }, [items]);

  const handleExtend = (item) => {
    const base = item.expiry_date || todayISO();
    onUpdateItem({ ...item, expiry_date: addDays(base, 7) });
  };

  const renderSection = (title, sectionItems, variant) => {
    if (sectionItems.length === 0) return null;
    return (
      <div className="audit-section">
        <div className="audit-section-head">
          <h3>{title}</h3>
          <span className="audit-section-ct">{sectionItems.length}</span>
        </div>
        {sectionItems.map(item => {
          const expiry = item._expiry || getExpiryStatus(item.expiry_date);
          return (
            <div key={item.id} className={`audit-row ${variant}`}>
              <div className="audit-row-main" onClick={() => onItemClick?.(item)}>
                <span className="audit-emoji">{item.emoji}</span>
                <div className="audit-info">
                  <div className="audit-name">{item.name}</div>
                  <div className="audit-meta">
                    {item.detail && <span className="audit-detail">{item.detail}</span>}
                    <span className="audit-store">{STORE_LABEL[item.store] || item.store}</span>
                  </div>
                </div>
                <div className={`audit-expiry-label ${variant}`}>
                  {expiry ? expiry.label : 'No date'}
                </div>
              </div>
              <div className="audit-row-actions">
                {item.expiry_date && (
                  <button className="audit-btn-extend" onClick={() => handleExtend(item)}>
                    Extend +7d
                  </button>
                )}
                <button className="audit-btn-discard" onClick={() => onDeleteItem(item.id)}>
                  {variant === 'expired' ? 'Discard' : 'Used it'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="audit-view">
      <button className="audit-back" onClick={onClose}>
        ← Back to pantry
      </button>

      <div className="audit-header">
        <h2>Pantry Audit</h2>
        <p className="audit-subtitle">
          {groups.expired.length} expired · {groups.expiringSoon.length} expiring soon · {items.length} total
        </p>
      </div>

      {renderSection('Expired', groups.expired, 'expired')}
      {renderSection('Expiring Soon', groups.expiringSoon, 'expiring')}
      {renderSection('All Clear', groups.allClear, 'clear')}
      {renderSection('No Expiry Set', groups.noExpiry, 'none')}
    </div>
  );
}
