# Google Search AI Mode Exporter

🌐 **English** | [臺灣正體中文](README.zh-TW.md)

A **Chrome Extension** built on Manifest V3 that automatically hides floating input boxes and sticky headers when **printing to PDF** in Google Search AI Mode, or exports conversations to Markdown and plain text in one click.

[![CI](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/codeql.yml)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/google-search-ai-mode-exp/nppllklepfjjpmfceljlcjcbcobfgkdf)

## Why This Exists

AI conversations are useful, but saving them should not be a hassle.

- **Clean PDF Printing**: Automatically hides `fixed` and `sticky` floating elements before printing, then restores the layout immediately after.
- **One-Click Multi-Format Export**: Supports plain Markdown, Markdown with image links, and plain text.
- **Auto-Naming & Conflict Prevention**: Uses the exact page title, sanitizes invalid characters, and auto-numbers duplicate downloads (`(1)`, `(2)`).
- **Zero Background Overhead**: Runs without a persistent background service worker—executes strictly when a button is clicked.
- **Native Bilingual & Accessible**: Supports English and Traditional Chinese, keyboard navigation, and high-contrast light/dark themes.

## Export Formats

| Format | Content |
| :--- | :--- |
| `MD` | Markdown without images |
| `MD + Img` | Markdown with image links |
| `TXT` | Plain text with formatting stripped |

## Project Structure

| Directory | Responsibility |
| :--- | :--- |
| `src/popup/` | Popup UI, localization loader, file download |
| `src/content/` | Web page DOM extraction, print layout cleanup |
| `src/shared/` | HTML-to-Markdown conversion, filename sanitization |
| `public/` | Manifest, localization dictionaries, icons |
| `tests/` | Native Node.js unit tests |

## Getting Started

**Requirements:** Node.js, pnpm, Google Chrome

```bash
pnpm install --frozen-lockfile

pnpm check
pnpm test
pnpm build
```

### Load into Chrome

1. Open `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the project's `dist/` folder

## Development & Testing Tips

### Test Localization

Launch an isolated Chrome user data directory so it does not affect your current browser settings or tabs:

**Windows (PowerShell)**

```powershell
Start-Process "chrome.exe" -ArgumentList "--lang=en-US", "--user-data-dir=\$env:TEMP\chrome-en-test"
```

**macOS (Terminal)**

```bash
open -na "Google Chrome" --args --lang=en-US --user-data-dir="/tmp/chrome-en-test"
```

### Preview Light Theme

1. Right-click inside the extension popup and select **Inspect**.
2. Press `Ctrl + Shift + P` (macOS: `Cmd + Shift + P`).
3. Search for `Emulate CSS prefers-color-scheme: light` and run it.
