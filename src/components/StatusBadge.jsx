import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import { diffDaysISO, getTodayISO } from '../utils/dateUtils';

export function getLoanVisualStatus(loan, referenceDate = getTodayISO()) {
  if (loan.status === 'Dikembalikan') {
    return {
      key: 'dikembalikan',
      label: 'Dikembalikan',
      tone: 'success',
      Icon: CheckCircle2,
      overdueDays: 0,
    };
  }
  if (loan.status === 'Hilang') {
    return {
      key: 'hilang',
      label: 'Hilang',
      tone: 'danger',
      Icon: XCircle,
      overdueDays: 0,
    };
  }
  // Status masih Dipinjam
  const diff = diffDaysISO(loan.tgl_kembali_rencana, referenceDate);
  if (diff > 0) {
    return {
      key: 'terlambat',
      label: `Terlambat ${diff} Hari`,
      tone: 'danger',
      Icon: AlertCircle,
      overdueDays: diff,
    };
  }
  if (diff === 0) {
    return {
      key: 'jatuh_tempo',
      label: 'Jatuh Tempo Hari Ini',
      tone: 'warning',
      Icon: Clock,
      overdueDays: 0,
    };
  }
  return {
    key: 'dipinjam',
    label: 'Dipinjam',
    tone: 'info',
    Icon: BookOpen,
    overdueDays: 0,
  };
}

export function getStockVisualStatus(stok) {
  if (stok <= 0) {
    return { label: 'Habis', tone: 'danger', Icon: XCircle };
  }
  if (stok <= 2) {
    return { label: 'Menipis', tone: 'warning', Icon: AlertTriangle };
  }
  return { label: 'Tersedia', tone: 'success', Icon: CheckCircle2 };
}

const TONE_CLASSES = {
  success: 'bg-[#064E3B] text-[#6EE7B7] border-[#6EE7B7]/25',
  info: 'bg-[#0C4A6E] text-[#7DD3FC] border-[#7DD3FC]/25',
  warning: 'bg-[#78350F] text-[#FCD34D] border-[#FCD34D]/25',
  danger: 'bg-[#881337] text-[#FDA4AF] border-[#FDA4AF]/25',
};

export function StatusBadge({ tone = 'info', label, Icon, className = '' }) {
  const colors = TONE_CLASSES[tone] || TONE_CLASSES.info;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold leading-4 whitespace-nowrap ${colors} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
