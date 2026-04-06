import './SearchRow.css';

export default function SearchRow({ value, onChange }) {
  return (
    <div className="search-row">
      <input
        className="search-input"
        type="text"
        placeholder="Search your pantry..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <button className="add-manual">+ Add manually</button>
    </div>
  );
}
