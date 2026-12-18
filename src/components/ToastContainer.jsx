import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const VARIANT_STYLES = {
  success: {
    container: 'bg-[#064E3B]/95 border-[#6EE7B7]/30 text-[#F1F5F9]',
    iconColor: 'text-[#6EE7B7]',
    Icon: CheckCircle2,
  },
  info: {
    container: 'bg-[#0C4A6E]/95 border-[#7DD3FC]/30 text-[#F1F5F9]',
    iconColor: 'text-[#7DD3FC]',
    Icon: Info,
  },
  warning: {
    container: 'bg-[#78350F]/95 border-[#FCD34D]/30 text-[#F1F5F9]',
    iconColor: 'text-[#FCD34D]',
    Icon: AlertTriangle,
  },
  danger: {
    container: 'bg-[#881337]/95 border-[#FDA4AF]/30 text-[#F1F5F9]',
    iconColor: 'text-[#FDA4AF]',
    Icon: AlertCircle,
  },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useLibrary();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="no-print fixed top-4 right-4 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.type] || VARIANT_STYLES.info;
        const { Icon } = style;
        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm transition-all duration-200 ${style.container}`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${style.iconColor}`} aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold leading-5 text-[#F1F5F9]">
                {toast.title}
              </p>
              {toast.message && (
                <p className="text-[12px] leading-[18px] text-[#CBD5E1] mt-0.5">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup notifikasi"
              className="p-1 rounded hover:bg-white/10 text-[#CBD5E1] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
