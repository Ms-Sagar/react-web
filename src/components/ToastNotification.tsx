import { useEffect, useState, useCallback } from 'react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastNotificationProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastNotification({ toasts, onRemove }: ToastNotificationProps) {
  const toastsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    toastsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [toasts.length]);

  const getIcon = (type: ToastType) => {
    const icons = {
      success: '✓',
      error: '✕',
      info: 'ℹ',
    };
    return icons[type];
  };

  const getStyles = (type: ToastType) => {
    const styles = {
      success: 'bg-emerald-500/90 border-emerald-400/30 text-white',
      error: 'bg-rose-500/90 border-rose-400/30 text-white',
      info: 'bg-sky-500/90 border-sky-400/30 text-white',
    };
    return styles[type];
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-slide-up flex items-center gap-3 rounded-xl border px-4 py-3 shadow-xl backdrop-blur-md ${getStyles(toast.type)} shadow-${toast.type === 'success' ? 'emerald' : toast.type === 'error' ? 'rose' : 'sky'}-500/25`}
          role="alert"
        >
          <span className="text-lg">{getIcon(toast.type)}</span>
          <p className="text-sm font-medium">{toast.message}</p>
          <button
            onClick={() => onRemove(toast.id)}
            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      ))}
      <div ref={toastsEndRef} />
    </div>
  );
}

// Toast provider for global toast management
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    addToast(message, type);
  }, [addToast]);

  const showSuccess = useCallback((message: string) => {
    showToast(message, 'success');
  }, [showToast]);

  const showError = useCallback((message: string) => {
    showToast(message, 'error');
  }, [showToast]);

  const showInfo = useCallback((message: string) => {
    showToast(message, 'info');
  }, [showToast]);

  return (
    <div className="ToastProvider">
      {children}
      <ToastNotification toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

// Hook to access toast functions
export function useToast() {
  const [toast, setToast] = useState<{ show: boolean; message: string; type: ToastType }>({
    show: false,
    message: '',
    type: 'info',
  });

  const addToastHook = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 4000);
  }, []);

  const removeToastHook = useCallback((id: string) => {
    setToast((prev) => ({ ...prev, show: false }));
  }, []);

  const showToastHook = useCallback((message: string, type: ToastType = 'info') => {
    addToastHook(message, type);
  }, [addToastHook]);

  const showSuccessHook = useCallback((message: string) => {
    showToastHook(message, 'success');
  }, [showToastHook]);

  const showErrorHook = useCallback((message: string) => {
    showToastHook(message, 'error');
  }, [showToastHook]);

  return {
    addToast: addToastHook,
    removeToast: removeToastHook,
    showToast: showToastHook,
    showSuccess: showSuccessHook,
    showError: showErrorHook,
    toast,
  };
}