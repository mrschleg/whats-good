import { useState } from 'react';
import PrepForm from './PrepForm';
import PrepList from './PrepList';
import { usePrepData } from '../../lib/DataContext';
import './PrepScreen.css';

export default function PrepScreen() {
  const { preps, addPrep, markUsed } = usePrepData();
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (prep) => {
    addPrep(prep);
    setShowForm(false);
  };

  const active = preps.filter(p => !p.used);

  return (
    <div className="page">
      <div className="prep-header">
        <h1>Prep</h1>
        <button className="prep-add-btn" onClick={() => setShowForm(s => !s)}>
          {showForm ? 'Cancel' : '+ New prep'}
        </button>
      </div>

      {showForm && <PrepForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />}

      {active.length > 0 ? (
        <PrepList items={active} onMarkUsed={markUsed} />
      ) : (
        <div className="prep-empty">
          <p>Nothing prepped yet.</p>
          <p className="prep-empty-hint">Tap "+ New prep" to log what you've made ahead.</p>
        </div>
      )}
    </div>
  );
}
