# Google Search AI Mode Exporter

🌐 [English](README.md) | **臺灣正體中文**

這是一個基於 Manifest V3 建置的 **Chrome 擴充套件**，讓你在 Google 搜尋 AI 模式中 **列印成 PDF** 時自動隱藏懸浮輸入框與固定列，並可一鍵將對話匯出為 Markdown 或純文字文件。

[![CI](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/ci.yml/badge.svg)](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/ci.yml)
[![CodeQL](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/codeql.yml/badge.svg)](https://github.com/isle-gardener/search-ai-mode-export/actions/workflows/codeql.yml)
[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/google-search-ai-mode-exp/nppllklepfjjpmfceljlcjcbcobfgkdf)


## 為什麼需要這個工具

AI 對話很有用，但存檔不應該這麼麻煩。

- **無干擾 PDF 列印**：列印前自動隱藏網頁中的 `fixed` 與 `sticky` 懸浮元素，列印後自動還原版面。
- **一鍵多格式匯出**：支援純 Markdown、含圖片連結的 Markdown，以及純文字。
- **自動命名與防覆蓋**：沿用完整網頁標題並過濾非法字元，重複下載時自動加上 `(1)`、`(2)` 編號。
- **零背景資源消耗**：沒有常駐 Background Service Worker，僅在按按鈕時執行。
- **原生雙語與無障礙**：支援臺灣正體中文與英文、鍵盤導覽，以及高對比深淺色主題。

## 匯出格式

| 格式 | 輸出內容 |
| :--- | :--- |
| `MD` | Markdown，不含圖片 |
| `MD + Img` | Markdown，保留圖片連結 |
| `TXT` | 純文字，移除格式標記 |

## 專案結構

| 目錄 | 職責 |
| :--- | :--- |
| `src/popup/` | 彈出視窗介面、多語系載入、檔案下載 |
| `src/content/` | 網頁 DOM 擷取、列印版面清理 |
| `src/shared/` | HTML 轉 Markdown、檔名清理 |
| `public/` | Manifest、語系字典、圖示 |
| `tests/` | Node.js 原生單元測試 |

## 快速開始

**環境需求：** Node.js、pnpm、Google Chrome

```bash
pnpm install --frozen-lockfile

pnpm check
pnpm test
pnpm build
```

### 載入至 Chrome

1. 開啟 `chrome://extensions/`
2. 啟用 **開發人員模式（Developer mode）**
3. 點擊 **載入未封裝項目（Load unpacked）**
4. 選擇專案的 `dist/` 資料夾

## 開發測試技巧

### 測試語系

使用獨立的 Chrome 使用者資料目錄啟動視窗，不影響目前的瀏覽器設定或分頁：

**Windows (PowerShell)**

```powershell
Start-Process "chrome.exe" -ArgumentList "--lang=en-US", "--user-data-dir=\$env:TEMP\chrome-en-test"
```

**macOS (Terminal)**

```bash
open -na "Google Chrome" --args --lang=en-US --user-data-dir="/tmp/chrome-en-test"
```

### 預覽淺色佈景主題

1. 在擴充套件彈出視窗按右鍵，選擇 **檢查（Inspect）**。
2. 按下 `Ctrl + Shift + P`（macOS：`Cmd + Shift + P`）。
3. 搜尋 `Emulate CSS prefers-color-scheme: light` 並執行。