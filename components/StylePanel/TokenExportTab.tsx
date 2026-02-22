import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { DesignSystem } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface Props {
    designSystem: DesignSystem | null;
    onCopy: (text: string) => void;
}

const TokenExportTab: React.FC<Props> = ({ designSystem, onCopy }) => {
    const { t } = useLanguage();
    const [copied, setCopied] = useState(false);
    const jsonString = JSON.stringify(designSystem, null, 2);

    const handleCopy = () => {
        navigator.clipboard.writeText(jsonString);
        setCopied(true);
        onCopy(t('toast.jsonCopied'));
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">{t('export.title')}</h3>
                    <button
                        onClick={handleCopy}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                    >
                        {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                        {t('export.copyAll')}
                    </button>
                </div>
            </div>
            <div className="flex-1 bg-slate-900 rounded-2xl p-6 font-mono text-sm text-blue-200 overflow-auto shadow-inner border border-slate-800">
                <pre className="whitespace-pre-wrap">{jsonString}</pre>
            </div>
        </div>
    );
};

export default TokenExportTab;
