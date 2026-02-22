import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale, translations } from '../locales';

interface LanguageContextType {
    language: Locale;
    setLanguage: (lang: Locale) => void;
    t: (key: keyof typeof translations.en, ...args: (string | number)[]) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'pdf-style-inspector-lang';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Load from localStorage or default to 'en'
    const [language, setLanguageState] = useState<Locale>(() => {
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Locale;
        if (saved && (saved === 'en' || saved === 'zh' || saved === 'ja')) {
            return saved;
        }

        // Try to sniff browser language
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('zh')) return 'zh';
        if (browserLang.startsWith('ja')) return 'ja';
        return 'en';
    });

    const setLanguage = (lang: Locale) => {
        setLanguageState(lang);
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    };

    // Minimal translation function that supports dynamic arguments using {0}, {1}, etc.
    const t = (key: keyof typeof translations.en, ...args: (string | number)[]): string => {
        const dict = translations[language] || translations.en;
        let text = dict[key] || translations.en[key] || key;

        if (args && args.length > 0) {
            args.forEach((arg, index) => {
                text = text.replace(new RegExp(`\\{${index}\\}`, 'g'), String(arg));
            });
        }

        return text;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
