import * as esbuild from 'esbuild';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const DIST_DIR = 'dist';

rmSync(DIST_DIR, { recursive: true, force: true });
mkdirSync(DIST_DIR, { recursive: true });

console.log('[1/2] Bundling TypeScript with esbuild...');
await esbuild.build({
  entryPoints: [
    'src/popup/main.ts',
    'src/content/export-md.ts',
    'src/content/clean-print.ts',
  ],
  bundle: true,
  format: 'iife',
  target: 'chrome120',
  outdir: DIST_DIR,
  outbase: 'src',
});

console.log('[2/2] Copying static assets...');
if (existsSync('public')) {
  cpSync('public', DIST_DIR, { recursive: true });
}

cpSync('src', DIST_DIR, {
  recursive: true,
  filter: (source) => !source.endsWith('.ts'),
});

console.log('✓ Build complete. Output is ready in dist/');
