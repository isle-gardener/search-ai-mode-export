import { htmlToMd } from '../shared/html-to-md.js';
import { sanitizeTitle } from '../shared/sanitize-title.js';
import type { ExportMode, ExtractedPage } from '../shared/types.js';

interface ExportWindow extends Window {
  __EXPORT_MODE__?: ExportMode;
  __EXTRACTED_PAGE__?: ExtractedPage;
}

const win = window as unknown as ExportWindow;
const mode: ExportMode = win.__EXPORT_MODE__ ?? 'md';
const container = document.querySelector('[role="main"]') || document.body;

win.__EXTRACTED_PAGE__ = {
  title: sanitizeTitle(document.title),
  content: htmlToMd(container, mode, window.getComputedStyle)
    .replace(/\n{3,}/g, '\n\n')
    .trim(),
};
