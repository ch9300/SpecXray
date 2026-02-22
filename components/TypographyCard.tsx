import React, { useState } from 'react';
import { StyleToken } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Copy, Check, ChevronDown, ChevronUp, Code } from 'lucide-react';

interface Props {
  style: StyleToken;
  onCopy: (text: string) => void;
}

const roleColorMap: Record<string, string> = {
  heading: 'bg-purple-100 text-purple-700',
  subheading: 'bg-indigo-100 text-indigo-700',
  body: 'bg-blue-100 text-blue-700',
  caption: 'bg-amber-100 text-amber-700',
  other: 'bg-slate-100 text-slate-700',
};

const TypographyCard: React.FC<Props> = ({ style, onCopy }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showCss, setShowCss] = useState(false); // New state for CSS visibility

  const cssCode = `.style-${style.id} {
  font-family: "${style.fontFamily}";
  font-size: ${style.fontSize}px;
  font-weight: ${style.fontWeight};
  color: ${style.color};
  line-height: ${style.lineHeight};
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    onCopy(t('toast.cssCopied')); // Use translation
    setTimeout(() => setCopied(false), 2000);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'heading': return t('role.heading');
      case 'subheading': return t('role.subheading');
      case 'body': return t('role.body');
      case 'caption': return t('role.caption');
      default: return t('role.other');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all hover:shadow-md">
      <div className="p-4 flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${roleColorMap[style.role] || roleColorMap.other
                }`}
            >
              {getRoleLabel(style.role)}
            </span>
            <span className="text-slate-400 text-xs">{t('type.usedTimes', style.count)}</span>
          </div>
          <h3 className="font-semibold text-slate-800 truncate mb-2">{style.name}</h3>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
            <div>
              <span className="font-medium text-slate-700">{t('type.font')}:</span> {style.fontFamily}
            </div>
            <div>
              <span className="font-medium text-slate-700">{t('type.size')}:</span> {style.fontSize}px
            </div>
            <div>
              <span className="font-medium text-slate-700">{t('type.weight')}:</span> {style.fontWeight}
            </div>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
          title={t('type.copyCss')}
        >
          {copied ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>

      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100">
        <p
          style={{
            fontFamily: style.fontFamily,
            fontSize: Math.min(style.fontSize, 24),
            fontWeight: style.fontWeight as React.CSSProperties['fontWeight'],
            color: style.color,
          }}
          className="line-clamp-2"
        >
          {style.samples[0] || t('type.sampleFallback')}
        </p>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-2 text-[10px] font-semibold text-slate-400 uppercase flex items-center justify-center hover:bg-slate-50 transition-colors"
      >
        {expanded ? (
          <>
            <ChevronUp size={14} className="mr-1" /> {t('type.hideDetails')}
          </>
        ) : (
          <>
            <ChevronDown size={14} className="mr-1" /> {t('type.viewCss')}
          </>
        )}
      </button>

      {expanded && (
        <div className="p-4 bg-slate-900 text-slate-300 font-mono text-xs overflow-x-auto">
          <pre>{cssCode}</pre>
        </div>
      )}
    </div>
  );
};

export default TypographyCard;
