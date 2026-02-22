# PDF Style Inspector

A professional tool for designers to reverse-engineer design specifications from PDF documents. Extract typography, color palettes, and layout tokens — fully local, no server required.

## Features

- **Typography extraction** — Detects font families, sizes, weights, and infers typographic roles (heading/subheading/body/caption) using statistical analysis
- **Color extraction** — Extracts actual colors from PDF graphic operators (RGB, CMYK, Gray fills and strokes)
- **Design token export** — Export extracted tokens as JSON for use in your design system
- **PDF preview** — Built-in PDF viewer with zoom and page navigation
- **Fully local** — All processing happens in the browser, no data leaves your machine

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:

   ```
   npm install
   ```

2. Run the app:

   ```
   npm run dev
   ```

3. Open <http://localhost:3000>

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- PDF.js (pdfjs-dist)
