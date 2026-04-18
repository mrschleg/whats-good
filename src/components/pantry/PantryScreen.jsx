import { useState, useMemo } from 'react';
import PantryHeader from './PantryHeader';
import SearchRow from './SearchRow';
import ZoneTabs from './ZoneTabs';
import ZoneSection from './ZoneSection';
import ScanModal from './ScanModal';
import ShoppingList from './ShoppingList';
import ItemDetailModal from './ItemDetailModal';
import AuditView from './AuditView';
import { usePantryData } from '../../lib/DataContext';
import { getExpiryStatus } from '../../lib/expiryUtils';
import './PantryScreen.css';

const ZONES = ['all', 'fridge', 'freezer', 'pantry', 'counter'];

export default function PantryScreen() {
  const { items, updateItem, deleteItem } = usePantryData();
  const [activeZone, setActiveZone] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showAudit, setShowAudit] = useState(false);

  const zoneCounts = useMemo(() => {
    const counts = { all: items.length };
    ZONES.slice(1).forEach(z => {
      counts[z] = items.filter(i => i.zone === z).length;
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    let result = items;
    if (activeZone !== 'all') {
      result = result.filter(i => i.zone === activeZone);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.brand?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, activeZone, searchQuery]);

  const groupedByZone = useMemo(() => {
    if (activeZone !== 'all') {
      return [{ zone: activeZone, items: filteredItems }];
    }
    const order = ['fridge', 'counter', 'pantry', 'freezer'];
    return order
      .map(z => ({ zone: z, items: filteredItems.filter(i => i.zone === z) }))
      .filter(g => g.items.length > 0);
  }, [filteredItems, activeZone]);

  const lowItems = useMemo(() =>
    items.filter(i => {
      if (i.status === 'low' || i.status === 'use_soon') return true;
      const expiry = getExpiryStatus(i.expiry_date);
      return expiry && (expiry.isExpiringSoon || expiry.isExpired);
    }),
    [items]
  );

  const handleItemClick = (item) => setSelectedItem(item);

  const handleSaveItem = (updatedItem) => {
    updateItem(updatedItem);
    setSelectedItem(null);
  };

  const handleDeleteItem = (id) => {
    deleteItem(id);
    setSelectedItem(null);
  };

  const handleUpdateItem = (updatedItem) => {
    updateItem(updatedItem);
  };

  return (
    <div className="page">
      <PantryHeader
        onScan={() => setShowScanner(s => !s)}
        onAudit={() => setShowAudit(s => !s)}
        isAuditing={showAudit}
      />

      {showAudit ? (
        <AuditView
          items={items}
          onClose={() => setShowAudit(false)}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onItemClick={handleItemClick}
        />
      ) : (
        <>
          <SearchRow value={searchQuery} onChange={setSearchQuery} />
          <ZoneTabs
            active={activeZone}
            onChange={setActiveZone}
            counts={zoneCounts}
          />

          {showScanner && (
            <ScanModal onClose={() => setShowScanner(false)} />
          )}

          {groupedByZone.map(({ zone, items: zoneItems }) => (
            <ZoneSection
              key={zone}
              zone={zone}
              items={zoneItems}
              onItemClick={handleItemClick}
            />
          ))}

          {lowItems.length > 0 && <ShoppingList items={lowItems} />}
        </>
      )}

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          onSave={handleSaveItem}
          onDelete={handleDeleteItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
