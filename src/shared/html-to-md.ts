import type { ExportMode } from './types.js';

export type StyleGetter = (el: Element) => { display: string; position: string };

const IGNORED_TAGS = new Set(['script', 'style', 'button', 'input', 'textarea', 'svg']);

function renderImage(el: HTMLImageElement, keepImages: boolean): string {
  if (!keepImages) return '';
  const src = el.currentSrc || el.src;
  if (!src) return '';
  const alt = (el.alt || 'image').replace(/[\[\]]/g, '');
  return `\n![${alt}](${src})\n\n`;
}

function renderPlainTextTag(tag: string, childrenMd: string): string {
  switch (tag) {
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'p':
    case 'div':
      return childrenMd.trim() ? `${childrenMd.trim()}\n\n` : '';
    case 'li':
      return `${childrenMd.trim()}\n`;
    case 'ul':
    case 'ol':
      return `\n${childrenMd}\n`;
    case 'br':
      return '\n';
    default:
      return childrenMd;
  }
}

function renderMarkdownTag(tag: string, el: HTMLElement, childrenMd: string): string {
  switch (tag) {
    case 'h1': return `\n# ${childrenMd.trim()}\n\n`;
    case 'h2': return `\n## ${childrenMd.trim()}\n\n`;
    case 'h3': return `\n### ${childrenMd.trim()}\n\n`;
    case 'h4': return `\n#### ${childrenMd.trim()}\n\n`;
    case 'strong':
    case 'b': return `**${childrenMd}**`;
    case 'em':
    case 'i': return `*${childrenMd}*`;
    case 'a': {
      const anchor = el as HTMLAnchorElement;
      return anchor.href ? `[${childrenMd}](${anchor.href})` : childrenMd;
    }
    case 'li': return `- ${childrenMd.trim()}\n`;
    case 'ul':
    case 'ol': return `\n${childrenMd}\n`;
    case 'p':
    case 'div':
      return childrenMd.trim() ? `${childrenMd.trim()}\n\n` : '';
    case 'br': return '\n';
    default: return childrenMd;
  }
}

export function htmlToMd(
  node: Node,
  mode: ExportMode = 'md',
  getComputedStyleFn: StyleGetter = () => ({ display: '', position: '' })
): string {
  if (node.nodeType === 3) return node.textContent ?? '';
  if (node.nodeType !== 1) return '';

  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (IGNORED_TAGS.has(tag)) return '';

  const style = getComputedStyleFn(el);
  if (style.display === 'none' || style.position === 'fixed') return '';

  const isPlainText = mode === 'txt';
  const keepImages = mode === 'md-images';

  if (tag === 'img') {
    return renderImage(el as HTMLImageElement, keepImages);
  }

  if (tag === 'pre') {
    const code = (el.innerText || el.textContent || '').trim();
    return isPlainText ? `\n${code}\n\n` : `\n\`\`\`\n${code}\n\`\`\`\n\n`;
  }

  if (tag === 'code' && el.parentElement?.tagName.toLowerCase() !== 'pre') {
    const text = el.textContent ?? '';
    return isPlainText ? text : `\`${text}\``;
  }

  let childrenMd = '';
  el.childNodes.forEach((child) => {
    childrenMd += htmlToMd(child, mode, getComputedStyleFn);
  });

  return isPlainText
    ? renderPlainTextTag(tag, childrenMd)
    : renderMarkdownTag(tag, el, childrenMd);
}
