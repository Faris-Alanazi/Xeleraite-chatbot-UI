import { useState, useEffect } from 'react';

export type ToastOptions = {
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

let listeners: ((toast: ToastOptions) => void)[] = [];

export function toast(options: ToastOptions) {
  listeners.forEach(listener => listener(options));
}

export function useToast() {
  const [lastToast, setLastToast] = useState<ToastOptions | null>(null);
  
  useEffect(() => {
    const listener = (toast: ToastOptions) => {
      setLastToast(toast);
      console.log('Toast:', toast);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);
  
  return { toast, lastToast };
}
