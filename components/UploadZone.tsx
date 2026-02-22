
import React from 'react';
import { FileText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
    onFileSelect: (file: File) => void;
}

const UploadZone: React.FC<Props> = ({ onFileSelect }) => {
    const { t } = useLanguage();

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile?.type === 'application/pdf') {
            onFileSelect(droppedFile);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (selected) {
            onFileSelect(selected);
        }
    };

    return (
        <div
            className="flex-1 flex flex-col items-center justify-center p-8 text-center"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
        >
            <div className="max-w-md w-full p-12 border-2 border-dashed border-slate-200 rounded-3xl bg-white flex flex-col items-center gap-6 shadow-sm hover:border-blue-300 transition-colors">
                <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center">
                    <FileText size={40} />
                </div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900">{t('upload.title')}</h2>
                    <p className="text-slate-500">
                        {t('upload.desc')}
                    </p>
                </div>
                <label className="cursor-pointer bg-slate-900 hover:bg-black text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg">
                    {t('upload.selectBtn')}
                    <input
                        type="file"
                        className="hidden"
                        accept="application/pdf"
                        onChange={handleChange}
                    />
                </label>
                <p className="text-xs text-slate-400">{t('upload.note')}</p>
            </div>
        </div>
    );
};

export default UploadZone;
