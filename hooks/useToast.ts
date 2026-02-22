
import { useState, useCallback, useRef } from 'react';
import { ToastMessage } from '../types';

let toastId = 0;

interface UseToastReturn {
    toasts: ToastMessage[];
    showToast: (message: string, type?: ToastMessage['type']) => void;
    dismissToast: (id: number) => void;
}

export function useToast(): UseToastReturn {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);
    const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

    const dismissToast = useCallback((id: number) => {
        const timer = timersRef.current.get(id);
        if (timer) {
            clearTimeout(timer);
            timersRef.current.delete(id);
        }
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback(
        (message: string, type: ToastMessage['type'] = 'info') => {
            const id = ++toastId;
            const toast: ToastMessage = { id, message, type };
            setToasts((prev) => [...prev, toast]);

            // Auto-dismiss after 3 seconds
            const timer = setTimeout(() => {
                dismissToast(id);
            }, 3000);
            timersRef.current.set(id, timer);
        },
        [dismissToast],
    );

    return { toasts, showToast, dismissToast };
}
