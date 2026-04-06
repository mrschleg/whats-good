import './PantryHeader.css';

export default function PantryHeader({ onScan, onAudit, isAuditing }) {
  return (
    <div className="pantry-top">
      <h1>Your Pantry</h1>
      <div className="pantry-actions">
        <button
          className={`audit-btn ${isAuditing ? 'active' : ''}`}
          onClick={onAudit}
        >
          {isAuditing ? 'Exit audit' : 'Audit'}
        </button>
        <button className="scan-btn" onClick={onScan}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 9V6a1 1 0 011-1h3M3 15v3a1 1 0 001 1h3M21 9V6a1 1 0 00-1-1h-3M21 15v3a1 1 0 01-1 1h-3" />
            <line x1="7" y1="12" x2="17" y2="12" />
          </svg>
          Scan item
        </button>
      </div>
    </div>
  );
}
