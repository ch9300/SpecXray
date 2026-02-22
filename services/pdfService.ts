
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { TextItem as PDFTextItem } from 'pdfjs-dist/types/src/display/api';
import { DesignSystem, StyleToken, ColorToken, ParseResult } from '../types';

// Configure pdf.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url,
).toString();

interface FontStyleData {
  count: number;
  samples: string[];
  fontSize: number;
  fontName: string;
  totalWidth: number;
  colors: string[];
}

/**
 * Converts RGB components (0-1 range) to hex color string
 */
function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => {
    const val = Math.round(Math.max(0, Math.min(1, c)) * 255);
    return val.toString(16).padStart(2, '0');
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * Normalizes a hex color to uppercase 6-digit format
 */
function normalizeHex(hex: string): string {
  hex = hex.replace('#', '').toUpperCase();
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  return `#${hex}`;
}

/**
 * Checks if a color is near-white or near-black (common page colors to de-prioritize)
 */
function isNeutralColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r + g + b) / 3;
  return brightness > 240 || brightness < 15;
}

export class PDFParser {
  /**
   * Parse a PDF file and extract design tokens.
   * Returns both the design system and the PDFDocumentProxy for reuse (e.g., in preview).
   */
  static async parse(file: File): Promise<ParseResult> {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdf: PDFDocumentProxy = await loadingTask.promise;

    const fontStyles: Record<string, FontStyleData> = {};
    const colorCounts: Record<string, { count: number; type: ColorToken['type'] }> = {};

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);

      // --- Extract typography from text content ---
      const textContent = await page.getTextContent();

      for (const item of textContent.items) {
        // Skip non-text items (marked content, etc.)
        if (!('str' in item)) continue;
        const textItem = item as PDFTextItem;
        const text = (textItem.str || '').trim();
        if (!text || text.length < 1) continue;

        // Font size from transform matrix [a, b, c, d, e, f]. 
        // We prioritize transform[3] / textItem.height for vertical height
        const fontSizeY = Math.sqrt(
          textItem.transform[2] ** 2 + textItem.transform[3] ** 2,
        );
        const fontSize = textItem.height || fontSizeY || Math.sqrt(
          textItem.transform[0] ** 2 + textItem.transform[1] ** 2,
        );
        const rawFontName = textItem.fontName || 'Unknown';

        // Clean PDF subset names like "AAAAAA+Helvetica" → "Helvetica"
        const normalizedFontName = rawFontName.includes('+')
          ? rawFontName.split('+').slice(1).join('+')
          : rawFontName;

        // Round font size to avoid duplicates (11.99px vs 12px)
        const roundedSize = Math.round(fontSize * 10) / 10;
        const styleKey = `${normalizedFontName}-${roundedSize}`;

        if (!fontStyles[styleKey]) {
          fontStyles[styleKey] = {
            count: 0,
            samples: [],
            fontSize: roundedSize,
            fontName: normalizedFontName,
            totalWidth: 0,
            colors: [],
          };
        }

        fontStyles[styleKey].count++;
        fontStyles[styleKey].totalWidth += textItem.width || 0;

        // Keep a few unique, meaningful samples
        if (
          fontStyles[styleKey].samples.length < 3 &&
          text.length > 5 &&
          !fontStyles[styleKey].samples.includes(text)
        ) {
          fontStyles[styleKey].samples.push(text.slice(0, 80));
        }
      }

      // --- Extract colors from rendered pixels for highest accuracy ---
      try {
        const viewport = page.getViewport({ scale: 0.5 }); // Low scale for speed
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        if (ctx) {
          canvas.width = viewport.width;
          canvas.height = viewport.height;

          // Fill white background first (PDFs are transparent by default)
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({ canvasContext: ctx, viewport, canvas }).promise;

          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

          // Step distance to skip pixels for performance (check every 4th pixel)
          const step = 4 * 4;

          for (let p = 0; p < imgData.length; p += step) {
            const r = imgData[p];
            const g = imgData[p + 1];
            const b = imgData[p + 2];
            const a = imgData[p + 3];

            if (a < 128) continue;

            // Quantize to reduce anti-aliasing noise (round to nearest multiple of 8)
            const rQ = Math.round(r / 8) * 8;
            const gQ = Math.round(g / 8) * 8;
            const bQ = Math.round(b / 8) * 8;

            const hex = rgbToHex(rQ / 255, gQ / 255, bQ / 255);

            if (!colorCounts[hex]) {
              colorCounts[hex] = { count: 0, type: 'graphic' }; // default type
            }
            colorCounts[hex].count++;
          }
        }
      } catch (err) {
        console.error("Canvas color extraction failed for page", i, err);
      }
    }

    // --- Process typography tokens ---
    const sortedStyles = Object.entries(fontStyles)
      .map(([key, data]) => ({ key, ...data }))
      .sort((a, b) => b.fontSize - a.fontSize);

    const typography = this.buildTypographyTokens(sortedStyles);

    // --- Process color tokens ---
    const colors = this.buildColorTokens(colorCounts);

    return {
      designSystem: {
        typography,
        colors,
        metadata: {
          title: file.name,
          pageCount: pdf.numPages,
        },
      },
      pdfDocument: pdf,
    };
  }

  /**
   * Build typography tokens with statistical role inference.
   */
  private static buildTypographyTokens(
    sortedStyles: (FontStyleData & { key: string })[],
  ): StyleToken[] {
    if (sortedStyles.length === 0) return [];

    // Compute statistics for role inference
    const sizes = sortedStyles.map((s) => s.fontSize);
    const counts = sortedStyles.map((s) => s.count);
    const totalCount = counts.reduce((a, b) => a + b, 0);

    // Weighted median: the font size used by the "middle" character
    let cumulative = 0;
    let medianSize = sizes[0];
    const sizeCountPairs = sortedStyles
      .map((s) => ({ size: s.fontSize, count: s.count }))
      .sort((a, b) => a.size - b.size);
    for (const pair of sizeCountPairs) {
      cumulative += pair.count;
      if (cumulative >= totalCount / 2) {
        medianSize = pair.size;
        break;
      }
    }

    const maxSize = sortedStyles.length > 0 ? sortedStyles[0].fontSize : 0;

    return sortedStyles.map((data, index) => {
      const role = this.inferRole(
        data.fontSize,
        data.count,
        medianSize,
        totalCount,
        maxSize,
        index === 0 // is largest
      );
      const isBold =
        data.fontName.toLowerCase().includes('bold') ||
        data.fontName.toLowerCase().includes('700') ||
        data.fontName.toLowerCase().includes('heavy') ||
        data.fontName.toLowerCase().includes('black');

      return {
        id: `style-${index}`,
        name:
          data.fontName === 'Unknown'
            ? `Style ${data.fontSize}px`
            : `${data.fontName} ${data.fontSize}px`,
        fontFamily: data.fontName,
        fontSize: data.fontSize,
        lineHeight: 1.4,
        color: '#1e293b',
        fontWeight: isBold ? '700' : '400',
        count: data.count,
        role,
        samples:
          data.samples.length > 0
            ? data.samples
            : ['The quick brown fox jumps over the lazy dog'],
      };
    });
  }

  /**
   * Infer typographic role using relative sizing, ranking, and usage frequency.
   */
  private static inferRole(
    size: number,
    count: number,
    medianSize: number,
    totalCount: number,
    maxSize: number,
    isLargest: boolean
  ): StyleToken['role'] {
    if (isLargest && size > medianSize) return 'heading';

    const ratio = size / medianSize;
    const frequency = count / totalCount;

    // A solid size difference from median points to heading
    if (ratio > 1.4) return 'heading';

    // Subheading cases
    if (ratio >= 1.15) {
      if (frequency < 0.1) return 'heading'; // If rare, probably another heading level
      return 'subheading';
    }

    if (ratio >= 0.85 && ratio < 1.15) return 'body';
    if (ratio < 0.85) return 'caption';
    return 'other';
  }

  /**
   * Build color tokens from extracted colors. Deduplicate near-identical colors,
   * sort by usage, and classify as text/graphic/background.
   */
  private static buildColorTokens(
    colorCounts: Record<string, { count: number; type: ColorToken['type'] }>,
  ): ColorToken[] {
    const entries = Object.entries(colorCounts)
      .map(([hex, data]) => ({
        hex: normalizeHex(hex),
        count: data.count,
        type: data.type,
      }))
      .sort((a, b) => b.count - a.count);

    // Classify: very high-count near-white = background, dark grays with high count = text
    const classified: ColorToken[] = entries.map((entry) => {
      const r = parseInt(entry.hex.slice(1, 3), 16);
      const g = parseInt(entry.hex.slice(3, 5), 16);
      const b = parseInt(entry.hex.slice(5, 7), 16);
      const brightness = (r + g + b) / 3;

      let type: ColorToken['type'] = 'graphic';
      if (brightness > 240) type = 'background';
      else if (brightness < 60) type = 'text';

      return { ...entry, type };
    });

    // Remove exact duplicates, extremely rare colors (anti-aliasing noise), and limit to top 20
    const seen = new Set<string>();
    const unique: ColorToken[] = [];

    // Threshold to ignore anti-aliasing artifacts
    // e.g., require the color to represent at least a meaningful block of pixels
    const totalPixels = classified.reduce((acc, c) => acc + c.count, 0);
    const minCountThreshold = Math.max(10, totalPixels * 0.0005);

    for (const color of classified) {
      // Skip colors that are too rare (likely aliasing artifacts) 
      if (color.count < minCountThreshold) continue;

      if (!seen.has(color.hex)) {
        // Before adding, check if it's visually identical to an existing one (Delta E approx)
        let isTooSimilar = false;
        const [r1, g1, b1] = [
          parseInt(color.hex.slice(1, 3), 16),
          parseInt(color.hex.slice(3, 5), 16),
          parseInt(color.hex.slice(5, 7), 16)
        ];

        for (const existing of unique) {
          const [r2, g2, b2] = [
            parseInt(existing.hex.slice(1, 3), 16),
            parseInt(existing.hex.slice(3, 5), 16),
            parseInt(existing.hex.slice(5, 7), 16)
          ];
          // Simple euclidean distance in RGB space
          const dist = Math.sqrt(Math.pow(r1 - r2, 2) + Math.pow(g1 - g2, 2) + Math.pow(b1 - b2, 2));
          if (dist < 15) { // Very similar
            isTooSimilar = true;
            // Optionally merge counts?
            existing.count += color.count;
            break;
          }
        }

        if (!isTooSimilar) {
          seen.add(color.hex);
          unique.push(color);
        }
      }
      if (unique.length >= 20) break;
    }

    // If no colors were extracted, return a placeholder with a clear label
    if (unique.length === 0) {
      return [
        { hex: '#000000', count: 0, type: 'text' },
        { hex: '#FFFFFF', count: 0, type: 'background' },
      ];
    }

    return unique;
  }
}
