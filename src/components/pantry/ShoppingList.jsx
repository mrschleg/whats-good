import './ShoppingList.css';

const STORE_ORDER = ['costco', 'weavers_way', 'whole_foods', 'other'];

const STORE_DISPLAY = {
  costco: { icon: '🟦', label: 'Costco', color: '#4a5a9a' },
  weavers_way: { icon: '🟩', label: 'Co-op', color: 'var(--olive)' },
  whole_foods: { icon: '🟢', label: 'Whole Foods', color: '#3a7a3a' },
  other: { icon: '⬜', label: 'Other', color: 'var(--ink-mid)' },
};

const STATUS_LABEL = {
  low: 'Low',
  use_soon: 'Use soon',
};

export default function ShoppingList({ items }) {
  const grouped = STORE_ORDER
    .map(store => ({
      store,
      items: items.filter(i => i.store === store),
    }))
    .filter(g => g.items.length > 0);

  return (
    <div className="shop-preview">
      <div className="shop-label">
        Auto-generated shopping list — {items.length} items low
      </div>
      {grouped.map(({ store, items: storeItems }) => {
        const display = STORE_DISPLAY[store];
        return (
          <div key={store} className="shop-store">
            <div className="shop-store-name" style={{ color: display.color }}>
              {display.icon} {display.label}
            </div>
            {storeItems.map(item => (
              <div key={item.id} className="shop-item">
                <span className="si-emoji">{item.emoji}</span>
                <span className="si-name">{item.name}</span>
                <span className="si-why">{STATUS_LABEL[item.status] || item.status}</span>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
