import { useState } from 'react';
import './ScanModal.css';

const ZONES = ['Fridge', 'Freezer', 'Pantry', 'Counter'];
const STORES = [
  { key: 'costco', label: 'Costco', selClass: 'sel-costco' },
  { key: 'weavers_way', label: 'Co-op', selClass: 'sel-coop' },
  { key: 'whole_foods', label: 'Whole Foods', selClass: 'sel-wf' },
  { key: 'other', label: 'Other', selClass: '' },
];

export default function ScanModal({ onClose }) {
  const [selectedZone, setSelectedZone] = useState('Pantry');
  const [selectedStore, setSelectedStore] = useState('weavers_way');
  const [scanned, setScanned] = useState(true); // demo: show result

  return (
    <div className="scan-modal">
      <div className="modal-label">Barcode Scanner — Open Food Facts</div>

      <div className="scan-viewport">
        <div className="scan-frame">
          <div className="corner c-tl"></div>
          <div className="corner c-tr"></div>
          <div className="corner c-bl"></div>
          <div className="corner c-br"></div>
          <div className="beam"></div>
          <p>Point at barcode</p>
        </div>
      </div>

      {scanned && (
        <div className="scan-result">
          <div className="sr-emoji">🌾</div>
          <div className="sr-info">
            <div className="sr-brand">Bob's Red Mill</div>
            <div className="sr-name">Almond Flour, Super-Fine</div>
            <div className="sr-detail">16 oz · Gluten free · Recognized instantly</div>

            <div className="pick-label">Zone</div>
            <div className="zone-pick">
              {ZONES.map(z => (
                <button
                  key={z}
                  className={`zp ${selectedZone === z ? 'sel' : ''}`}
                  onClick={() => setSelectedZone(z)}
                >
                  {z}
                </button>
              ))}
            </div>

            <div className="pick-label">Where you buy it</div>
            <div className="store-pick">
              {STORES.map(s => (
                <button
                  key={s.key}
                  className={`sp ${selectedStore === s.key ? s.selClass || 'sel' : ''}`}
                  onClick={() => setSelectedStore(s.key)}
                >
                  {s.label}{selectedStore === s.key ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <div className="sr-actions">
              <button className="btn-add">Add to pantry</button>
              <button className="btn-edit" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
