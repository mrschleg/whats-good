import { useState, useEffect } from 'react';
import './ItemDetailModal.css';

const ZONES = ['fridge', 'freezer', 'pantry', 'counter'];
const ZONE_LABELS = { fridge: 'Fridge', freezer: 'Freezer', pantry: 'Pantry', counter: 'Counter' };

const STORES = [
  { key: 'costco', label: 'Costco', selClass: 'sel-costco' },
  { key: 'weavers_way', label: 'Co-op', selClass: 'sel-coop' },
  { key: 'whole_foods', label: 'Whole Foods', selClass: 'sel-wf' },
  { key: 'other', label: 'Other', selClass: 'sel-other' },
];

const STATUSES = [
  { key: 'good', label: 'Good' },
  { key: 'ok', label: 'In stock' },
  { key: 'low', label: 'Low' },
  { key: 'use_soon', label: 'Use soon' },
];

export default function ItemDetailModal({ item, onSave, onDelete, onClose }) {
  const [name, setName] = useState(item.name);
  const [detail, setDetail] = useState(item.detail || '');
  const [zone, setZone] = useState(item.zone);
  const [store, setStore] = useState(item.store);
  const [status, setStatus] = useState(item.status);
  const [expiryDate, setExpiryDate] = useState(item.expiry_date || '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsOpen(true));
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 200);
  };

  const handleSave = () => {
    onSave({
      ...item,
      name,
      detail,
      zone,
      store,
      status,
      expiry_date: expiryDate || undefined,
      status_label: undefined,
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete(item.id);
  };

  return (
    <div className={`modal-backdrop ${isOpen ? 'open' : ''}`} onClick={handleClose}>
      <div className={`modal-panel ${isOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose}>Done</button>

        <div className="modal-emoji">{item.emoji}</div>

        <div className="modal-field">
          <input
            className="modal-name-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Item name"
          />
        </div>

        <div className="modal-field">
          <input
            className="modal-detail-input"
            value={detail}
            onChange={e => setDetail(e.target.value)}
            placeholder="Detail (brand, quantity, notes)"
          />
        </div>

        <div className="modal-divider" />

        <div className="modal-section">
          <div className="modal-pick-label">Zone</div>
          <div className="modal-pick-row">
            {ZONES.map(z => (
              <button
                key={z}
                className={`mpick ${zone === z ? 'sel' : ''}`}
                onClick={() => setZone(z)}
              >
                {ZONE_LABELS[z]}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <div className="modal-pick-label">Store</div>
          <div className="modal-pick-row">
            {STORES.map(s => (
              <button
                key={s.key}
                className={`mpick ${store === s.key ? s.selClass : ''}`}
                onClick={() => setStore(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <div className="modal-pick-label">Status</div>
          <div className="modal-pick-row">
            {STATUSES.map(s => (
              <button
                key={s.key}
                className={`mpick ${status === s.key ? 'sel' : ''}`}
                onClick={() => setStatus(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <div className="modal-pick-label">Expires</div>
          <div className="modal-expiry-row">
            <input
              type="date"
              className="modal-date-input"
              value={expiryDate}
              onChange={e => setExpiryDate(e.target.value)}
            />
            {expiryDate && (
              <button className="modal-clear-date" onClick={() => setExpiryDate('')}>
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="modal-divider" />

        <div className="modal-actions">
          <button className="modal-save-btn" onClick={handleSave}>Save changes</button>
          <button
            className={`modal-delete-btn ${confirmDelete ? 'confirming' : ''}`}
            onClick={handleDelete}
          >
            {confirmDelete ? 'Tap again to confirm' : 'Delete item'}
          </button>
        </div>
      </div>
    </div>
  );
}
