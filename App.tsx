
import React, { useState, useCallback } from 'react';
import { FileText, Palette, Code } from 'lucide-react';

import { usePDFParser } from './hooks/usePDFParser';
import { useToast } from './hooks/useToast';

import Header from './components/Header';
import UploadZone from './components/UploadZone';
import PDFPreviewer from './components/PDFPreviewer';
import StatusBar from './components/StatusBar';
import ToastContainer from './components/Toast';
import TypographyTab from './components/StylePanel/TypographyTab';
import ColorTab from './components/StylePanel/ColorTab';
import TokenExportTab from './components/StylePanel/TokenExportTab';
import { useLanguage } from './contexts/LanguageContext';

type Tab = 'typography' | 'colors' | 'export';

const App: React.FC = () => {
  const { file, loading, error, designSystem, pdfDocument, processFile } = usePDFParser();
  const { toasts, showToast, dismissToast } = useToast();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('typography');

  // Show errors as toasts
  React.useEffect(() => {
    if (error) {
      showToast(error, 'error');
    }
  }, [error, showToast]);

  const handleExportJSON = useCallback(() => {
    if (!designSystem || !file) return;

    const blob = new Blob([JSON.stringify(designSystem, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name.replace('.pdf', '')}-tokens.json`;
    a.click();

    // Fix memory leak: revoke the object URL after download
    URL.revokeObjectURL(url);
    showToast(t('toast.exported'), 'success');
  }, [designSystem, file, showToast, t]);

  const handleCopyNotify = useCallback(
    (message: string) => {
      showToast(message, 'success');
    },
    [showToast],
  );

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'typography', label: t('tab.typography'), icon: <FileText size={16} /> },
    { key: 'colors', label: t('tab.colors'), icon: <Palette size={16} /> },
    { key: 'export', label: t('tab.export'), icon: <Code size={16} /> },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <Header
        onFileSelect={processFile}
        onExportJSON={handleExportJSON}
        hasData={!!designSystem}
      />

      <main className="flex-1 flex overflow-hidden">
        {!file ? (
          <UploadZone onFileSelect={processFile} />
        ) : (
          <>
            {/* Left: PDF Preview */}
            <div className="w-1/2 border-r border-slate-200 bg-slate-100 overflow-hidden relative shadow-inner">
              {pdfDocument && <PDFPreviewer pdfDocument={pdfDocument} />}
            </div>

            {/* Right: Style Panel */}
            <div className="w-1/2 flex flex-col bg-white overflow-hidden shadow-2xl z-10">
              {/* Tabs */}
              <div className="flex px-6 border-b border-slate-200 bg-white">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`py-4 px-4 text-sm font-semibold transition-all border-b-2 -mb-[1px] flex items-center gap-2 ${activeTab === tab.key
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Panel Content */}
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
                    <div className="text-center">
                      <p className="text-slate-900 font-bold text-lg">Analyzing Document</p>
                      <p className="text-slate-500 text-sm">
                        Extracting style layers and tokens...
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {activeTab === 'typography' && (
                      <TypographyTab
                        typography={designSystem?.typography}
                        onCopy={handleCopyNotify}
                      />
                    )}
                    {activeTab === 'colors' && (
                      <ColorTab
                        colors={designSystem?.colors}
                        onCopy={handleCopyNotify}
                      />
                    )}
                    {activeTab === 'export' && (
                      <TokenExportTab
                        designSystem={designSystem}
                        onCopy={handleCopyNotify}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {file && (
        <StatusBar
          file={file}
          pageCount={designSystem?.metadata.pageCount || 0}
        />
      )}
    </div>
  );
};

export default App;
