
import React from 'react';
import { FileText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
    file: File;
    pageCount: number;
}

const StatusBar: React.FC<Props> = ({ file, pageCount }) => {
    const { t } = useLanguage();

    return (
        <footer className="h-10 bg-white border-t border-slate-200 px-6 flex items-center justify-between text-xs text-slate-500 flex-shrink-0 z-20">
            <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <FileText size={14} className="text-blue-500" /> {file.name}
                </span>
                <span className="text-slate-300">|</span>
                <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                <span className="text-slate-300">|</span>
                <span>{pageCount} {t('status.pages')}</span>
            </div>
            <div className="flex items-center gap-4 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> {t('status.localProcessing')}
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-400">v2.0</span>
            </div>
        </footer>
    );
};

export default StatusBar;
