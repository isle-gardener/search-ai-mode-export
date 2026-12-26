import { hideFloatingAndPrint } from '../content/clean-print.js';
import type { ExportMode, ExtractedPage } from '../shared/types.js';
import { downloadExtractedFile } from './download.js';
import { applyI18n } from './i18n.js';

applyI18n();

let toastTimer: number | undefined;

function showToast(i18nKey: string): void {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;

  toastEl.textContent = chrome.i18n.getMessage(i18nKey) || i18nKey;
  toastEl.classList.add('show');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

function isGoogleSearchUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      parsed.hostname.includes('google.') &&
      parsed.pathname.startsWith('/search')
    );
  } catch {
    return false;
  }
}

document.getElementById('btn-export')?.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  if (tab.url && !tab.url.startsWith('http')) {
    showToast('errRestrictedPage');
    return;
  }

  if (tab.url && !isGoogleSearchUrl(tab.url)) {
    showToast('errNotGoogleSearch');
    return;
  }

  const mode = (document.querySelector<HTMLInputElement>('input[name="export-mode"]:checked')
    ?.value ?? 'md') as ExportMode;

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (selectedMode: ExportMode) => {
        (window as unknown as { __EXPORT_MODE__?: ExportMode }).__EXPORT_MODE__ = selectedMode;
      },
      args: [mode],
    });

    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content/export-md.js'],
    });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const win = window as unknown as { __EXTRACTED_PAGE__?: ExtractedPage };
        const data = win.__EXTRACTED_PAGE__;
        delete win.__EXTRACTED_PAGE__;
        return data;
      },
    });

    const extracted = results[0]?.result;
    if (extracted?.content) {
      await downloadExtractedFile(extracted.title, extracted.content, mode);
    }
  } catch {
    showToast('errRestrictedPage');
  }
});

document.getElementById('btn-print')?.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  if (tab.url && !tab.url.startsWith('http')) {
    showToast('errRestrictedPage');
    return;
  }

  if (tab.url && !isGoogleSearchUrl(tab.url)) {
    showToast('errNotGoogleSearch');
    return;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: hideFloatingAndPrint,
    });
  } catch {
    showToast('errRestrictedPage');
  }
});
