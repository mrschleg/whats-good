export function getExpiryStatus(expiryDate) {
  if (!expiryDate) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(expiryDate + 'T00:00:00');
  const diffMs = expiry - today;
  const daysUntilExpiry = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  const isExpired = daysUntilExpiry < 0;
  const isExpiringSoon = !isExpired && daysUntilExpiry <= 7;

  let label;
  if (isExpired) {
    label = 'Expired';
  } else if (daysUntilExpiry === 0) {
    label = 'Expires today';
  } else if (daysUntilExpiry === 1) {
    label = 'Expires tomorrow';
  } else if (daysUntilExpiry <= 7) {
    label = `Expires in ${daysUntilExpiry} days`;
  } else {
    const d = expiry.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    label = `Exp ${d}`;
  }

  return { isExpired, isExpiringSoon, daysUntilExpiry, label };
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function todayISO() {
  return new Date().toISOString().split('T')[0];
}
