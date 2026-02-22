import { useState, useCallback } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { PDFParser } from '../services/pdfService';
import { DesignSystem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface UsePDFParserReturn {
    file: File | null;
    loading: boolean;
    error: string | null;
    designSystem: DesignSystem | null;
    pdfDocument: PDFDocumentProxy | null;
    processFile: (file: File) => Promise<void>;
    reset: () => void;
}

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export function usePDFParser(): UsePDFParserReturn {
    const { t } = useLanguage();
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [designSystem, setDesignSystem] = useState<DesignSystem | null>(null);
    const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);

    const processFile = useCallback(async (newFile: File) => {
        // Validate file size
        if (newFile.size > MAX_FILE_SIZE) {
            setError(t('error.sizeLimit', (newFile.size / 1024 / 1024).toFixed(1)));
            return;
        }

        // Validate file type
        if (newFile.type !== 'application/pdf') {
            setError(t('error.invalidType'));
            return;
        }

        setFile(newFile);
        setLoading(true);
        setError(null);
        setDesignSystem(null);
        setPdfDocument(null);

        try {
            const result = await PDFParser.parse(newFile);
            setDesignSystem(result.designSystem);
            setPdfDocument(result.pdfDocument);
        } catch (err) {
            console.error('PDF parsing error:', err);
            setError(
                err instanceof Error
                    ? t('error.parseFailed', err.message)
                    : t('error.corrupted'),
            );
        } finally {
            setLoading(false);
        }
    }, [t]);

    const reset = useCallback(() => {
        setFile(null);
        setLoading(false);
        setError(null);
        setDesignSystem(null);
        setPdfDocument(null);
    }, []);

    return { file, loading, error, designSystem, pdfDocument, processFile, reset };
}
