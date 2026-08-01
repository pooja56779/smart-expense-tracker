export type ToastType = 'success' | 'error' | 'info';

export type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastListener = (toast: ToastItem) => void;

class ToastService {
  private listeners = new Set<ToastListener>();
  private id = 0;

  subscribe(listener: ToastListener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  show(message: string, type: ToastType = 'info', duration = 4000) {
    const toast: ToastItem = {
      id: ++this.id,
      message,
      type,
    };

    this.listeners.forEach((listener) => listener(toast));

    if (duration > 0) {
      window.setTimeout(() => this.dismiss(toast.id), duration);
    }

    return toast.id;
  }

  dismiss(id: number) {
    this.listeners.forEach((listener) => listener({ id, message: '', type: 'info' }));
  }
}

export const toastService = new ToastService();
