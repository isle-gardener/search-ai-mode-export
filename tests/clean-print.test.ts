import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { hideFloatingAndPrint } from '../src/content/clean-print.ts';

interface MockElement {
  position: string;
  style: {
    display: string;
    setProperty: (prop: string, value: string, priority?: string) => void;
  };
}

function createMockElement(position: string, initialDisplay = 'block'): MockElement {
  return {
    position,
    style: {
      display: initialDisplay,
      setProperty(prop: string, value: string) {
        if (prop === 'display') {
          this.display = value;
        }
      },
    },
  };
}

let mockElements: MockElement[] = [];
let printCallCount = 0;

beforeEach(() => {
  // 啟用 Node.js 原生假計時器，避免測試真的等待 500ms
  mock.timers.enable({ apis: ['setTimeout'] });
  printCallCount = 0;
  mockElements = [];

  (globalThis as Record<string, unknown>).document = {
    querySelectorAll: () => mockElements,
  };

  (globalThis as Record<string, unknown>).window = {
    getComputedStyle: (el: MockElement) => ({ position: el.position }),
    print: () => {
      printCallCount += 1;
    },
  };
});

afterEach(() => {
  mock.timers.reset();
});

/**
 * Given: 網頁中包含 fixed、sticky 與一般 static 定位的元素
 * When:  執行 hideFloatingAndPrint 函式
 * Then:  應該立即隱藏 fixed 與 sticky 元素並呼叫 window.print，且在 500ms 後還原原始 display 樣式
 */
void describe('Given a page with fixed, sticky, and static elements', () => {
  void it('When calling hideFloatingAndPrint, Then it hides floating elements during print and restores them after 500ms', () => {
    const fixedHeader = createMockElement('fixed', 'flex');
    const stickyNav = createMockElement('sticky', 'block');
    const normalContent = createMockElement('static', 'block');
    mockElements = [fixedHeader, stickyNav, normalContent];

    hideFloatingAndPrint();

    // 列印當下：懸浮元素應被隱藏，一般元素不受影響，且 print 被呼叫一次
    assert.equal(fixedHeader.style.display, 'none');
    assert.equal(stickyNav.style.display, 'none');
    assert.equal(normalContent.style.display, 'block');
    assert.equal(printCallCount, 1);

    // 快轉 500ms 後：懸浮元素應還原為原本的 display 樣式
    mock.timers.tick(500);
    assert.equal(fixedHeader.style.display, 'flex');
    assert.equal(stickyNav.style.display, 'block');
  });
});
