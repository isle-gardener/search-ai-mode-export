import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { applyI18n } from '../src/popup/i18n.ts';

interface MockI18nElement {
  dataset: Record<string, string>;
  textContent: string;
  attributes: Record<string, string>;
  setAttribute: (name: string, value: string) => void;
}

function createMockEl(dataset: Record<string, string>): MockI18nElement {
  return {
    dataset,
    textContent: '',
    attributes: {},
    setAttribute(name: string, value: string) {
      this.attributes[name] = value;
    },
  };
}

let textNodes: MockI18nElement[] = [];
let tooltipNodes: MockI18nElement[] = [];

beforeEach(() => {
  textNodes = [createMockEl({ i18n: 'btnExport' })];
  tooltipNodes = [createMockEl({ i18nTooltip: 'tooltipMd' })];

  (globalThis as Record<string, unknown>).document = {
    documentElement: { lang: '' },
    querySelectorAll: (selector: string) => {
      if (selector === '[data-i18n]') return textNodes;
      if (selector === '[data-i18n-tooltip]') return tooltipNodes;
      return [];
    },
  };

  (globalThis as Record<string, unknown>).chrome = {
    i18n: {
      getUILanguage: () => 'en',
      getMessage: (key: string) => {
        const dict: Record<string, string> = {
          btnExport: 'Export',
          tooltipMd: 'Without images',
        };
        return dict[key] ?? '';
      },
    },
  };
});

/**
 * Given: 帶有 data-i18n 與 data-i18n-tooltip 屬性的 DOM 元素
 * When:  執行 applyI18n 函式
 * Then:  應該同步更新頁面語系、文字內容、data-tooltip 與無障礙 aria-label 屬性
 */
void describe('Given elements with i18n data attributes', () => {
  void it('When applyI18n is called, Then it updates lang, textContent, data-tooltip, and aria-label', () => {
    applyI18n();

    const doc = (globalThis as unknown as { document: { documentElement: { lang: string } } }).document;
    assert.equal(doc.documentElement.lang, 'en');
    assert.equal(textNodes[0]?.textContent, 'Export');
    assert.equal(tooltipNodes[0]?.attributes['data-tooltip'], 'Without images');
    assert.equal(tooltipNodes[0]?.attributes['aria-label'], 'Without images');
  });
});
