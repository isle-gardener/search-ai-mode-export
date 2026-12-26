import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { htmlToMd } from '../src/shared/html-to-md.ts';

interface MockNode {
  nodeType: number;
  textContent?: string;
  tagName?: string;
  href?: string;
  src?: string;
  alt?: string;
  display?: string;
  position?: string;
  parentElement?: { tagName: string } | null;
  childNodes?: MockNode[];
}

const createText = (text: string): MockNode => ({ nodeType: 3, textContent: text });

const createEl = (
  tag: string,
  children: MockNode[] = [],
  options: Partial<MockNode> = {}
): MockNode => ({
  nodeType: 1,
  tagName: tag.toUpperCase(),
  childNodes: children,
  display: 'block',
  position: 'static',
  ...options,
});

const getStyle = (el: Element) => {
  const mock = el as unknown as MockNode;
  return { display: mock.display ?? 'block', position: mock.position ?? 'static' };
};

const sampleTree = createEl('div', [
  createEl('h2', [createText('Section Overview')]),
  createEl('p', [
    createText('This is '),
    createEl('strong', [createText('important')]),
    createText(' context with a '),
    createEl('a', [createText('reference link')], { href: 'https://example.com' }),
    createText('.'),
  ]),
  createEl('img', [], { src: 'https://example.com', alt: 'Architecture diagram' }),
  createEl('div', [createText('Floating banner')], { position: 'fixed' }),
  createEl('script', [createText('console.log("hidden")')]),
]) as unknown as Node;

/**
 * Given: 包含標題、格式化段落、圖片與懸浮/腳本干擾元素的 DOM 樹
 */
void describe('Given a DOM tree with formatted content, images, and floating elements', () => {
  /**
   * When: 以預設 'md' 模式呼叫 htmlToMd
   * Then: 應該輸出標準 Markdown 語法，並過濾圖片與懸浮/腳本干擾元素
   */
  void it('When mode is "md", Then it outputs Markdown without images or floating elements', () => {
    const md = htmlToMd(sampleTree, 'md', getStyle);

    assert.ok(md.includes('## Section Overview'));
    assert.ok(md.includes('This is **important** context with a [reference link](https://example.com).'));
    assert.ok(!md.includes('![Architecture diagram]'));
    assert.ok(!md.includes('Floating banner'));
  });

  /**
   * When: 以 'md-images' 模式呼叫 htmlToMd
   * Then: 應該在 Markdown 輸出中保留標準圖片語法
   */
  void it('When mode is "md-images", Then it includes Markdown image syntax', () => {
    const md = htmlToMd(sampleTree, 'md-images', getStyle);

    assert.ok(md.includes('![Architecture diagram](https://example.com)'));
  });

  /**
   * When: 以 'txt' 純文件模式呼叫 htmlToMd
   * Then: 應該移除所有 Markdown 格式標記與圖片，僅保留純文字段落
   */
  void it('When mode is "txt", Then it strips all formatting and images', () => {
    const txt = htmlToMd(sampleTree, 'txt', getStyle);

    assert.ok(txt.includes('Section Overview'));
    assert.ok(!txt.includes('##'));
    assert.ok(txt.includes('This is important context with a reference link.'));
    assert.ok(!txt.includes('**'));
    assert.ok(!txt.includes('![Architecture diagram]'));
  });
});
