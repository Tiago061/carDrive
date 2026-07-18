import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-3 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => {
        const isSuccess = t.type === 'success';
        const isWarning = t.type === 'warning';
        const isDanger = t.type === 'danger';

        return (
          <div
            key={t.id}
            className="pointer-events-auto p-4 rounded-2xl bg-[#181A1E] border border-[#252830] shadow-2xl backdrop-blur-md flex items-start gap-3 transition-all duration-300 animate-slide-in glass-panel-accent"
          >
            <div className="mt-0.5">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-[#36C98F]" />}
              {isWarning && <AlertTriangle className="w-5 h-5 text-[#F0B84B]" />}
              {isDanger && <XCircle className="w-5 h-5 text-[#F06464]" />}
              {!isSuccess && !isWarning && !isDanger && <Info className="w-5 h-5 text-[#5B8CFF]" />}
            </div>

            <div className="flex-1">
              <h4 className="text-xs font-bold text-white">{t.title}</h4>
              {t.description && (
                <p className="text-[11px] text-[#979CA8] mt-0.5">{t.description}</p>
              )}
            </div>

            <button
              onClick={() => removeToast(t.id)}
              className="text-[#979CA8] hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
