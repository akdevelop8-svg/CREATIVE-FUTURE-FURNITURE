import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { t, toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="flex items-center justify-between gap-3 bg-[#0B2D52] text-white px-4 py-3 shadow-lg border border-[#C5C8CC]/30"
        >
          <div className="flex items-center gap-2.5 text-sm">
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-[#C43D36] shrink-0" />
            ) : (
              <Info className="h-4 w-4 text-[#C5C8CC] shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label={t.nav.dismissNotification}
            className="text-[#C5C8CC] hover:text-white p-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
