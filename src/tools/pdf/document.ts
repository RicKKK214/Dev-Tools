import { getDocument, GlobalWorkerOptions, Util, type PDFDocumentProxy } from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PDFDocument, degrees } from 'pdf-lib';
import { StaticCanvas } from 'fabric';

GlobalWorkerOptions.workerSrc = worker;
type Source = { viewer: PDFDocumentProxy; original: PDFDocument };
export type Sheet = { source?: Source; number: number; angle: number; ink: string };
export type Line = { x: number; y: number; w: number; h: number; text: string };
export const blank = (): Sheet => ({ number: 0, angle: 0, ink: '' });

export async function readPDF(file: File): Promise<Sheet[]> {
  const data = await file.arrayBuffer();
  const original = await PDFDocument.load(data, { updateMetadata: false });
  const base = import.meta.env.DEV ? '/node_modules/pdfjs-dist/' : '/pdf-assets/';
  const task = getDocument({
    data: data.slice(0),
    isEvalSupported: false,
    cMapUrl: base + 'cmaps/',
    cMapPacked: true,
    standardFontDataUrl: base + 'standard_fonts/',
    wasmUrl: base + 'wasm/',
    enableXfa: false,
  });
  try {
    const viewer = await task.promise;
    if (!viewer.numPages || viewer.numPages !== original.getPageCount())
      throw Error('Invalid page count');
    const source = { viewer, original };
    return Array.from({ length: viewer.numPages }, (_, i) => ({ ...blank(), source, number: i + 1 }));
  } catch (e) {
    await task.destroy();
    throw e;
  }
}

// The editor uses displayed PDF points, independent of screen zoom or pixel density.
export async function raster(sheet: Sheet, findText = false) {
  const page = await sheet.source?.viewer.getPage(sheet.number);
  const rotation = ((page?.rotate || 0) + sheet.angle) % 360;
  const view = page?.getViewport({ scale: 1, rotation });
  const width = view?.width ?? (rotation % 180 ? 842 : 595);
  const height = view?.height ?? (rotation % 180 ? 595 : 842);
  const scale = Math.min(2.5, 6800 / Math.max(width, height), Math.sqrt(12000000 / (width * height)));
  const image = document.createElement('canvas');
  image.width = Math.ceil(width * scale);
  image.height = Math.ceil(height * scale);
  const ctx = image.getContext('2d')!;
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, image.width, image.height);
  const lines: Line[] = [];
  if (page && view) {
    await page.render({ canvas: image, viewport: page.getViewport({ scale, rotation }) }).promise;
    if (findText) {
      const content = await page.getTextContent().catch(() => null);
      for (const item of content?.items || []) {
        if (!('str' in item) || !item.str.trim() || lines.length >= 3000) continue;
        const [a, b, c, d, x, y] = Util.transform(view.transform, item.transform);
        const h = Math.hypot(c, d);
        if (a <= 0 || Math.abs(b) > 0.02 || !h || !item.width) continue;
        const ascent = content?.styles[item.fontName]?.ascent || 0.82;
        lines.push({ text: item.str, x, y: y - ascent * h, w: item.width * page.userUnit, h });
      }
    }
    page.cleanup();
  }
  return { image, width, height, scale, lines };
}

function jpeg(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(Error('Image too large'))), 'image/jpeg', 0.95),
  );
}

export async function download(sheets: Sheet[], name: string, progress: (s: string) => void) {
  const out = await PDFDocument.create();
  for (const [i, sheet] of sheets.entries()) {
    progress('Preparing page ' + (i + 1) + ' of ' + sheets.length + '…');
    if (!sheet.ink && sheet.source) {
      const [copy] = await out.copyPages(sheet.source.original, [sheet.number - 1]);
      copy.setRotation(degrees((copy.getRotation().angle + sheet.angle) % 360));
      out.addPage(copy);
      continue;
    }
    const { image, width, height, scale } = await raster(sheet);
    if (sheet.ink) {
      const overlay = new StaticCanvas(undefined, {
        width: image.width,
        height: image.height,
        enableRetinaScaling: false,
      });
      try {
        await overlay.loadFromJSON(sheet.ink);
        overlay.setZoom(scale);
        overlay.renderAll();
        image.getContext('2d')!.drawImage(overlay.getElement(), 0, 0);
      } finally {
        await overlay.dispose();
      }
    }
    const jpg = await out.embedJpg(await (await jpeg(image)).arrayBuffer());
    out.addPage([width, height]).drawImage(jpg, { x: 0, y: 0, width, height });
    image.width = 0;
  }
  const blob = new Blob([new Uint8Array(await out.save())], { type: 'application/pdf' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name.replace(/\.pdf$/i, '') + '-edited.pdf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
