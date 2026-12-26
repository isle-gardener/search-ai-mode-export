export function applyI18n(): void {
  document.documentElement.lang = chrome.i18n.getUILanguage();

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const msg = key ? chrome.i18n.getMessage(key) : '';
    if (msg) el.textContent = msg;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-tooltip]').forEach((el) => {
    const key = el.dataset.i18nTooltip;
    const msg = key ? chrome.i18n.getMessage(key) : '';
    if (msg) {
      el.setAttribute('data-tooltip', msg);
      el.setAttribute('aria-label', msg);
    }
  });
}
