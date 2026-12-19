const BOOKINGS_KEY = 'edsh_bookings_v1';
const VACCINES_KEY = 'edsh_vaccines_v1';

export function getSavedBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  const existing = getSavedBookings();
  const next = [booking, ...existing];
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  return next;
}

export function deleteBooking(id) {
  const next = getSavedBookings().filter((b) => b.id !== id);
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function getSavedVaccines() {
  try {
    const raw = localStorage.getItem(VACCINES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveVaccineRecord(record) {
  const existing = getSavedVaccines();
  const next = [record, ...existing];
  try {
    localStorage.setItem(VACCINES_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota issues with large previews
  }
  return next;
}

export function deleteVaccineRecord(id) {
  const next = getSavedVaccines().filter((v) => v.id !== id);
  try {
    localStorage.setItem(VACCINES_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function evaluateVaccineStatus(expirationDateStr) {
  if (!expirationDateStr) {
    return { status: 'missing', label: 'Date Needed', daysRemaining: null };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(`${expirationDateStr}T00:00:00`);
  if (Number.isNaN(exp.getTime())) {
    return { status: 'missing', label: 'Invalid Date', daysRemaining: null };
  }
  const diffMs = exp.getTime() - today.getTime();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    return { status: 'expired', label: 'Expired', daysRemaining };
  }
  if (daysRemaining <= 30) {
    return { status: 'expiring', label: 'Expiring Soon', daysRemaining };
  }
  return { status: 'compliant', label: 'Compliant', daysRemaining };
}

export function generateRefCode(prefix = 'EDS') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${suffix}`;
}

export function formatFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
