# 臺北市立南港高工 重機科｜互動式科系探索網頁

本專案為**臺北市立南港高級工業職業學校 重機科（動力機械群）**設計之純靜態互動式網頁（Vanilla HTML / CSS / JavaScript，無需後端與建置工具），專為 **GitHub Pages** 部署並從學校 ischool 科網連結開啟而設計。

## 專案檔案結構

```text
nkhs-heavy-machinery/
├── index.html             # 網頁主結構與 SEO 設定
├── styles.css             # 工業精工視覺與響應式樣式（支援手機／平板／桌機）
├── app.js                 # 四款機具互動模擬器、三年課程地圖、升學出路與招生問答資料與邏輯
├── assets/
│   └── hero_workshop.jpg  # 主視覺實習工場意象圖（可隨時替換為真實工場照片）
└── README.md              # 本部署與維護說明
```

## 快速部署至 GitHub Pages（3 步驟）

1. **建立 GitHub 儲存庫（Repository）**
   - 登入 GitHub，點擊右上角 `+` → `New repository`，例如命名為 `nkhs-heavy-machinery`，設為 **Public**。
2. **上傳本資料夾內的所有檔案**
   - 點擊 `Add file` → `Upload files`，將 `index.html`、`styles.css`、`app.js` 與整個 `assets/` 資料夾直接拖曳上傳並點擊 `Commit changes`。
3. **開啟 GitHub Pages**
   - 進入儲存庫的 **Settings** → 左側選單 **Pages**。
   - 在 **Build and deployment** → **Branch** 選擇 `main`（資料夾選 `/ (root)`）後點擊 **Save**。
   - 等待約 1–2 分鐘，即可取得正式網址：`https://<你的GitHub帳號>.github.io/<儲存庫名稱>/`

## 連結到南港高工重機科科網（ischool）

- **方式一（推薦：另開新視窗連結）**：於科網橫式選單或首頁 Banner 新增超連結，指向上述 GitHub Pages 網址並勾選「另開新視窗（`target="_blank"`）」，手機與電腦皆能獲得最流暢的全螢幕互動體驗。
- **方式二（內嵌 iframe）**：若希望直接嵌在科網文章頁面中，可在 HTML 編輯模式貼上：
  ```html
  <iframe
    src="https://<你的GitHub帳號>.github.io/<儲存庫名稱>/"
    title="南港高工重機科互動探索網"
    style="width: 100%; min-height: 920px; border: 0; border-radius: 8px;"
    loading="lazy"
  ></iframe>
  ```

## 後續維護與內容更新

- **替換實習工場主視覺照片**：將真實拍攝的工場照片命名為 `hero_workshop.jpg`（建議 16:9 寬螢幕比例），直接覆蓋 `assets/hero_workshop.jpg` 即可。
- **修改課程、證照、升學或招生 Q&A 文案**：所有文字資料皆集中於 `app.js` 頂端的 `COMPARE_DATA`、`MACHINES`、`ROADMAP_DATA`、`PATHWAY_DATA`、`FAQ_DATA` 區塊，直接編輯中文內容並重新 commit 即自動更新。
