import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const DIST_DIR = 'dist';

// 清理並重建輸出目錄
rmSync(DIST_DIR, { recursive: true, force: true });
mkdirSync(DIST_DIR, { recursive: true });

// 編譯 src/ 內的 TypeScript 程式碼至 dist/
console.log('[1/2] Compiling TypeScript...');
execFileSync(
  'pnpm',
  ['exec', 'tsc', '-p', 'tsconfig.build.json'],
  { stdio: 'inherit' }
);

// 複製 src/ 與 public/ 內的靜態資源至 dist/
console.log('[2/2] Copying static assets...');
if (existsSync('public')) {
  cpSync('public', DIST_DIR, { recursive: true });
}

cpSync('src', DIST_DIR, {
  recursive: true,
  filter: (source) => !source.endsWith('.ts')
});

// 建置完成通知
console.log('✓ Build complete! Output is ready in dist/');
