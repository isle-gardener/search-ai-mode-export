import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeTitle } from '../src/shared/sanitize-title.ts';

/**
 * Given: 各種不同格式的網頁標題字串
 */
void describe('Given various page titles', () => {
  /**
   * When: 標題為正常字元組成
   * Then: 應該完整保留原始標題不變
   */
  void it('When title is valid, Then it keeps the full title intact', () => {
    assert.equal(sanitizeTitle('Christmas - Google Search'), 'Christmas - Google Search');
  });

  /**
   * When: 標題包含作業系統禁止的檔名字元（如冒號與斜線）
   * Then: 應該將非法字元替換為底線並保留完整標題
   */
  void it('When title contains invalid filename characters, Then it replaces them with underscores', () => {
    assert.equal(
      sanitizeTitle('Node.js 26: New Features / Benchmark - Google Search'),
      'Node.js 26_ New Features _ Benchmark - Google Search'
    );
  });

  /**
   * When: 標題為空字串或僅包含空白字元
   * Then: 應該回傳預設的備用檔名 'ai-mode-note'
   */
  void it('When title is empty or whitespace, Then it returns fallback name', () => {
    assert.equal(sanitizeTitle('   '), 'ai-mode-note');
  });
});
