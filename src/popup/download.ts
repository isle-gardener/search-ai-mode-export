import type { ExportMode } from '../shared/types.js';

export async function downloadExtractedFile(
  title: string,
  content: string,
  mode: ExportMode
): Promise<void> {
  const isPlainText = mode === 'txt';
  const ext = isPlainText ? 'txt' : 'md';
  const mime = isPlainText ? 'text/plain;charset=utf-8' : 'text/markdown;charset=utf-8';
  const dataUrl = `data:${mime},${encodeURIComponent(content)}`;

  await chrome.downloads.download({
    url: dataUrl,
    filename: `${title}.${ext}`,
    conflictAction: 'uniquify',
    saveAs: false,
  });
}
