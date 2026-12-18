import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  const isDanger = variant === 'danger';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-xl bg-[#121821] border border-[#263141] p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
              isDanger ? 'bg-[#881337] text-[#FDA4AF]' : 'bg-[#0C4A6E] text-[#7DD3FC]'
            }`}
          >
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h3
              id="confirm-modal-title"
              className="text-[16px] font-semibold text-[#F1F5F9] leading-6"
            >
              {title}
            </h3>
            <p className="mt-1.5 text-[14px] leading-5 text-[#94A3B8]">{message}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] px-4 rounded-lg bg-[#1E293B] border border-[#263141] text-[13px] font-medium text-[#F1F5F9] hover:bg-[#293548] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64748B] transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[40px] px-4 rounded-lg text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 transition-colors ${
              isDanger
                ? 'bg-[#881337] text-[#FDA4AF] border border-[#FDA4AF]/30 hover:bg-[#9F1239] focus-visible:ring-[#FDA4AF]'
                : 'bg-[#F1F5F9] text-[#0B0F14] hover:bg-white focus-visible:ring-[#CBD5E1]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
