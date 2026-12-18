/**
 * Helper pemformatan tanggal, selisih hari, dan mata uang Rupiah.
 */

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentMonthISO() {
  return getTodayISO().slice(0, 7);
}

export function parseISODateUTC(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return null;
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [y, m, d] = parts;
  return Date.UTC(y, m - 1, d);
}

export function addDaysISO(isoDate, days) {
  const utc = parseISODateUTC(isoDate);
  if (utc === null) return getTodayISO();
  const dt = new Date(utc + days * 86400000);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addMonthsISO(isoMonth, offsetMonths) {
  const [y, m] = isoMonth.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + offsetMonths, 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  return `${yy}-${mm}`;
}

export function diffDaysISO(startISO, endISO) {
  const startUTC = parseISODateUTC(startISO);
  const endUTC = parseISODateUTC(endISO);
  if (startUTC === null || endUTC === null) return 0;
  return Math.round((endUTC - startUTC) / 86400000);
}

export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

const BULAN_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const BULAN_PANJANG_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatTanggalID(isoDate) {
  if (!isoDate) return '-';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [y, m, d] = parts;
  return `${String(d).padStart(2, '0')} ${BULAN_ID[m - 1] || ''} ${y}`;
}

export function formatBulanID(isoMonth) {
  if (!isoMonth) return '-';
  const [y, m] = isoMonth.split('-').map(Number);
  if (!y || !m) return isoMonth;
  return `${BULAN_PANJANG_ID[m - 1] || ''} ${y}`;
}

export function formatBulanSingkatID(isoMonth) {
  if (!isoMonth) return '-';
  const [y, m] = isoMonth.split('-').map(Number);
  if (!y || !m) return isoMonth;
  return `${BULAN_ID[m - 1] || ''} ${String(y).slice(2)}`;
}
