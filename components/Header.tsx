
import React from 'react';
import { Upload, Download, Layers, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Locale } from '../locales';

interface Props {
    onFileSelect: (file: File) => void;
    onExportJSON: () => void;
    hasData: boolean;
}

const Header: React.FC<Props> = ({ onFileSelect, onExportJSON, hasData }) => {
    const { t, language, setLanguage } = useLanguage();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (selected) {
            onFileSelect(selected);
        }
    };

    return (
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-20 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
                    <Layers size={22} />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-slate-900 leading-tight">{t('app.title')}</h1>
                    <p className="text-xs text-slate-500 font-medium">{t('app.subtitle')}</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 mr-2">
                    <Globe size={16} className="text-slate-400" />
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as Locale)}
                        className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer hover:text-slate-900 transition-colors"
                    >
                        <option value="en">English</option>
                        <option value="zh">中文</option>
                        <option value="ja">日本語</option>
                    </select>
                </div>

                <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 shadow-sm">
                    <Upload size={16} />
                    {t('app.uploadBtn')}
                    <input
                        type="file"
                        className="hidden"
                        accept="application/pdf"
                        onChange={handleChange}
                    />
                </label>

                {hasData && (
                    <button
                        className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                        onClick={onExportJSON}
                    >
                        <Download size={16} />
                        {t('app.exportBtn')}
                    </button>
                )}
            </div>
        </header>
    );
};

export default Header;
