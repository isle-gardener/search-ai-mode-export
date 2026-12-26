/**
 * 保留完整網頁標題，僅過濾作業系統禁止的檔名字元
 */
export function sanitizeTitle(rawTitle: string): string {
  const cleaned = rawTitle.replace(/[\\/:*?"<>|]/g, '_').trim();
  return cleaned || 'ai-mode-note';
}