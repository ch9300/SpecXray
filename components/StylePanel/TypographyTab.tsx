import React from 'react';
import { FileQuestion } from 'lucide-react';
import { StyleToken } from '../../types';
import TypographyCard from '../TypographyCard';
import { useLanguage } from '../../contexts/LanguageContext';

interface Props {
    typography: StyleToken[] | undefined;
    onCopy: (text: string) => void;
}

const TypographyTab: React.FC<Props> = ({ typography, onCopy }) => {
    const { t } = useLanguage();

    if (!typography || typography.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white border border-slate-200 rounded-3xl border-dashed">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-4">
                    <FileQuestion size={32} />
                </div>
                <h4 className="text-lg font-bold text-slate-800 mb-2">{t('type.notFound.title')}</h4>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                    {t('type.notFound.desc')}
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">{t('type.title')}</h3>
                <span className="text-xs bg-white border border-slate-200 text-slate-500 px-2 py-1 rounded-full font-mono shadow-sm">
                    {typography.length} {t('type.stylesDetected')}
                </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {typography.map((style) => (
                    <TypographyCard key={style.id} style={style} onCopy={onCopy} />
                ))}
            </div>
        </div>
    );
};

export default TypographyTab;
