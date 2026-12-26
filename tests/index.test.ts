import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/index.ts';

/**
 * Given: 傳入有效的目標名稱
 * When:  呼叫 greet 函式
 * Then:  應該回傳格式化的問候訊息
 */
void describe('Given a valid target name', () => {
  void it('When calling greet, Then it returns the formatted greeting message', () => {
    assert.equal(greet('Node 26'), 'Hello, Node 26!');
  });
});
