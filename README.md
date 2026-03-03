# Remotion 課程影片腳本產生器 (Storyboard Generator)

這個工具用於將結構化的課程腳本 JSON 轉換為 Remotion 渲染所需的 Storyboard JSON。

## 目錄結構

- `src/scripts/storyboard-generator.ts`: 核心腳本。
- `lessons/`: 存放原始課程腳本 JSON。
- `public/`: 輸出產生的 `lesson-storyboard.json`。

## 技術細節

1. **技術棧**: 使用 TypeScript (配合 `tsx` 執行環境)。
2. **文字正規化**: 實作了簡單的數位、版本號轉中文唸法。
3. **TTS/STT 支援**: 預留了 Fish Audio 或 Edge TTS 的接口 (目前為 Mock 模式)。
4. **時長計算**: 預留了 FFprobe 接口，核心邏輯以語音時長優先，且最低保留 3 秒 (90幀)。

## 快速開始

1. 安裝 `tsx` 以直接執行 TypeScript 檔案：
   ```bash
   npm install -g tsx
   ```

2. 執行產生器：
   ```bash
   cd projects/remotion-video-gen/
   tsx src/scripts/storyboard-generator.ts
   ```

3. 檢查產出：
   產出的檔案位於 `public/lesson-storyboard.json`。

## 場景類型參考

- `title`: 標題頁。
- `section`: 章節過場。
- `bullet-points`: 重點列表。
- `code-editor`: 程式碼編輯器視窗。
- `cta`: 行動呼籲。
- (其他支援類型: `terminal`, `architecture`, `comparison`, `statistic`, `faq`)
