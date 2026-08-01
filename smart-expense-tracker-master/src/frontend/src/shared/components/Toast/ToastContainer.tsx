import { useEffect, useState } from 'react';
import { toastService, type ToastItem } from '../../services/toast.service';

const ToastContainer = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const unsubscribe = toastService.subscribe((toast) => {
      if (!toast.message) {
        setToasts((current) => current.filter((item) => item.id !== toast.id));
        return;
      }

      setToasts((current) => {
        const existing = current.find((item) => item.id === toast.id);
        if (existing) {
          return current.map((item) => (item.id === toast.id ? toast : item));
        }
        return [toast, ...current];
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (!toasts.length) {
    return null;
  }

  return (
    <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{
            minWidth: 260,
            maxWidth: 360,
            padding: '12px 14px',
            borderRadius: 12,
            color: '#fff',
            background:
              toast.type === 'error'
                ? 'linear-gradient(135deg, #7f1d1d 0%, #ef4444 100%)'
                : toast.type === 'success'
                  ? 'linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)'
                  : 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)',
            boxShadow: '0 16px 35px rgba(44, 16, 74, 0.32)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
