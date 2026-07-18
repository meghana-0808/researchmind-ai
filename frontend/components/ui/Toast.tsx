'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { X, CheckCircle2, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toast: (message: string, type?: ToastType, duration?: number) => void;
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, type: ToastType = 'info', duration = 4000) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, type, message, duration }]);
      setTimeout(() => {
        removeToast(id);
      }, duration);
    },
    [removeToast]
  );

  const success = useCallback((msg: string, dur?: number) => toast(msg, 'success', dur), [toast]);
  const error = useCallback((msg: string, dur?: number) => toast(msg, 'error', dur), [toast]);
  const warning = useCallback((msg: string, dur?: number) => toast(msg, 'warning', dur), [toast]);
  const info = useCallback((msg: string, dur?: number) => toast(msg, 'info', dur), [toast]);

  return (
    <ToastContext.Provider value={{ toast, success, error, warning, info }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const ToastCard: React.FC<{ toast: ToastMessage; onClose: () => void }> = ({ toast, onClose }) => {
  const { type, message } = toast;

  const styles = {
    success: {
      bg: 'bg-zinc-950/95 border-emerald-500/30 text-emerald-200',
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />,
      glow: 'shadow-[0_0_15px_-3px_rgba(16,185,129,0.15)]',
    },
    error: {
      bg: 'bg-zinc-950/95 border-rose-500/30 text-rose-200',
      icon: <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />,
      glow: 'shadow-[0_0_15px_-3px_rgba(244,63,94,0.15)]',
    },
    warning: {
      bg: 'bg-zinc-950/95 border-amber-500/30 text-amber-200',
      icon: <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />,
      glow: 'shadow-[0_0_15px_-3px_rgba(245,158,11,0.15)]',
    },
    info: {
      bg: 'bg-zinc-950/95 border-indigo-500/30 text-indigo-200',
      icon: <Info className="h-5 w-5 text-indigo-400 shrink-0" />,
      glow: 'shadow-[0_0_15px_-3px_rgba(99,102,241,0.15)]',
    },
  };

  const currentStyle = styles[type] || styles.info;

  return (
    <div
      className={`
        pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md
        transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-4
        ${currentStyle.bg} ${currentStyle.glow}
      `}
      role="alert"
    >
      {currentStyle.icon}
      <div className="flex-1 text-sm font-medium leading-5">{message}</div>
      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-md text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 transition-colors focus:outline-none"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
