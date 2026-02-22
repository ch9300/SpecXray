
import { PDFDocumentProxy } from 'pdfjs-dist';

export interface StyleToken {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  color: string;
  fontWeight: string;
  count: number;
  role: 'heading' | 'subheading' | 'body' | 'caption' | 'other';
  samples: string[];
}

export interface ColorToken {
  hex: string;
  count: number;
  type: 'text' | 'graphic' | 'background';
}

export interface DesignSystem {
  typography: StyleToken[];
  colors: ColorToken[];
  metadata: {
    title: string;
    pageCount: number;
  };
}

export interface ParseResult {
  designSystem: DesignSystem;
  pdfDocument: PDFDocumentProxy;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
