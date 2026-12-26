interface HiddenElementRecord {
  el: HTMLElement;
  originalDisplay: string;
}

/**
 * 隱藏網頁中的 fixed 與 sticky 懸浮元素後執行列印，並於列印視窗開啟後還原
 * 注意：此函式會透過 chrome.scripting.executeScript 序列化注入目標網頁，內部不可相依於外部變數
 */
export function hideFloatingAndPrint(): void {
  const hiddenEls: HiddenElementRecord[] = [];
  const ignoredTags = new Set([
    'SCRIPT',
    'STYLE',
    'SPAN',
    'P',
    'A',
    'LI',
    'CODE',
    'PRE',
    'SVG',
    'PATH',
    'STRONG',
    'EM',
    'B',
    'I',
    'BR',
  ]);

  document.querySelectorAll<HTMLElement>('*').forEach((el) => {
    if (ignoredTags.has(el.tagName)) return;

    const pos = window.getComputedStyle(el).position;
    if (pos === 'fixed' || pos === 'sticky') {
      hiddenEls.push({ el, originalDisplay: el.style.display });
      el.style.setProperty('display', 'none', 'important');
    }
  });

  window.print();

  setTimeout(() => {
    hiddenEls.forEach((item) => {
      item.el.style.display = item.originalDisplay;
    });
  }, 500);
}
