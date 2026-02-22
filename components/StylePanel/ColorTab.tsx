
import React, { useState } from 'react';
import { AlertCircle, Copy, Check, Palette, Info } from 'lucide-react';
import { ColorToken } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface Props {
    colors: ColorToken[] | undefined;
    onCopy: (text: string) => void;
}

const ColorTab: React.FC<Props> = ({ colors, onCopy }) => {
    const { t } = useLanguage();
    const [copiedColor, setCopiedColor] = useState<string | null>(null);

    const handleCopy = (hex: string) => {
        navigator.clipboard.writeText(hex);
        setCopiedColor(hex);
        onCopy(t('toast.colorCopied', hex));
        setTimeout(() => setCopiedColor(null), 2000);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">{t('color.title')}</h3>
            </div>
            <div>
                {colors && colors.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {colors.map((color, i) => (
                            <button
                                key={`${color.hex}-${i}`}
                                className="group relative text-left"
                                onClick={() => handleCopy(color.hex)}
                                title={`Click to copy ${color.hex}`}
                            >
                                <div
                                    className="w-full aspect-square rounded-2xl shadow-sm border border-slate-200 transition-transform group-hover:scale-105 relative overflow-hidden"
                                    style={{ backgroundColor: color.hex }}
                                >
                                    {copiedColor === color.hex && (
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-2xl">
                                            <Check size={24} className="text-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="p-3 border-t border-slate-100 flex flex-col items-center justify-between bg-slate-50 relative group-hover:bg-slate-100 transition-colors h-[72px]">
                                    <div className="flex flex-col items-center w-full">
                                        <span className="text-sm font-bold text-slate-800 font-mono tracking-wide">{color.hex}</span>
                                        <span className="text-[10px] uppercase font-semibold text-slate-400 mt-0.5 tracking-wider bg-slate-200/50 px-1.5 py-0.5 rounded">
                                            {t(`colorType.${color.type}` as const)}
                                        </span>
                                    </div>
                                    {color.count > 0 && (
                                        <p className="text-[10px] text-slate-300">×{color.count}</p>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-slate-200 rounded-3xl border-dashed">
                        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex flex-col items-center justify-center mb-4">
                            <Palette size={32} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 mb-2">{t('color.title')}</h4>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto">
                            {t('color.notFound')}
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-8 bg-blue-50/50 border border-blue-100 rounded-xl p-5 flex gap-4 items-start">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg mt-0.5">
                    <Info size={18} />
                </div>
                <div>
                    <h4 className="font-semibold text-blue-900 mb-1">{t('color.about.title')}</h4>
                    <p className="text-sm text-blue-800/80 leading-relaxed">
                        {t('color.about.desc')}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ColorTab;
