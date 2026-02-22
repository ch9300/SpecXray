
import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
  pdfDocument: PDFDocumentProxy;
}

const PDFPreviewer: React.FC<Props> = ({ pdfDocument }) => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [pdfDocument]);

  useEffect(() => {
    if (!pdfDocument || !canvasRef.current) return;

    let cancelled = false;

    const renderPage = async () => {
      setRendering(true);
      try {
        const page = await pdfDocument.getPage(currentPage);
        if (cancelled) return;

        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current!;
        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;
      } catch (err) {
        if (!cancelled) {
          console.error('Page render error:', err);
        }
      } finally {
        if (!cancelled) {
          setRendering(false);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
    };
  }, [pdfDocument, currentPage, scale]);

  const numPages = pdfDocument.numPages;

  return (
    <div className="flex flex-col h-full bg-slate-200">
      <div className="bg-white border-b border-slate-300 p-2 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <button
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-medium">
            {t('preview.pageOf', currentPage, numPages)}
          </span>
          <button
            disabled={currentPage >= numPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="p-1.5 hover:bg-slate-100 rounded disabled:opacity-30 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setScale((s) => Math.max(0.5, +(s - 0.1).toFixed(1)))}
            className="p-1.5 hover:bg-slate-100 rounded transition-colors"
          >
            <ZoomOut size={18} />
          </button>
          <span className="text-sm font-mono w-12 text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => setScale((s) => Math.min(3, +(s + 0.1).toFixed(1)))}
            className="p-1.5 hover:bg-slate-100 rounded transition-colors"
          >
            <ZoomIn size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 flex justify-center pdf-viewer">
        {rendering ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          </div>
        ) : (
          <canvas ref={canvasRef} className="bg-white shadow-xl" />
        )}
      </div>
    </div>
  );
};

export default PDFPreviewer;
