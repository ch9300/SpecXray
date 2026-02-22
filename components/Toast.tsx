
import React from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface Props {
    toasts: ToastMessage[];
    onDismiss: (id: number) => void;
}

const iconMap = {
    success: <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />,
    error: <XCircle size={18} className="text-red-500 flex-shrink-0" />,
    info: <Info size={18} className="text-blue-500 flex-shrink-0" />,
};

const bgMap = {
    success: 'bg-emerald-50 border-emerald-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
};

const ToastContainer: React.FC<Props> = ({ toasts, onDismiss }) => {
    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`toast-enter flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg backdrop-blur-sm ${bgMap[toast.type]}`}
                >
                    {iconMap[toast.type]}
                    <p className="text-sm font-medium text-slate-800 flex-1">{toast.message}</p>
                    <button
                        onClick={() => onDismiss(toast.id)}
                        className="p-0.5 hover:bg-black/5 rounded-md transition-colors"
                    >
                        <X size={14} className="text-slate-400" />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ToastContainer;
