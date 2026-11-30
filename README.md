# 小小拍立得研究所

純前端、免安裝網站。使用 HTML、CSS、JavaScript 製作，不需要 PHP、資料庫或本機伺服器。可部署到 GitHub Pages，之後用網址在手機、平板、電腦開啟。

## 專案結構

```text
polaroid-studio/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## 放到 GitHub Pages（免費）

1. 登入 GitHub，按右上角 **＋ → New repository**。
2. Repository name 可填 `polaroid-studio`，選 **Public**，按 **Create repository**。
3. 在新儲存庫頁面按 **Add file → Upload files**。
4. 將本資料夾中的 `index.html`、`styles.css`、`app.js`、`README.md` 四個檔案拖進上傳區（不要只上傳外層 ZIP）。
5. 按 **Commit changes**。
6. 進入儲存庫 **Settings → Pages**。
7. 在 **Build and deployment** 的 Source 選 **Deploy from a branch**；Branch 選 `main`，資料夾選 `/(root)`，按 **Save**。
8. 等待部署完成，網址通常會是 `https://你的GitHub帳號.github.io/polaroid-studio/`。

之後更新網站：直接在 GitHub 上傳並覆蓋同名檔案，Commit 後等待 Pages 更新即可。

## 功能

- 拍貼機、女僕咖啡廳畫拍兩種版型
- 一次加入 1～2 張 PNG/JPG/WEBP 圖片（支援透明 PNG）
- 7 種背景、12 種邊框、30 種文字／Emoji 配件
- 照片與配件可拖曳；選取後可調整大小、旋轉、刪除、移到最上層
- 可編輯底部文字，下載 3 倍尺寸 PNG
- 響應式版面，支援手機、平板、桌機

## 注意

- 這是靜態網站，圖片只在瀏覽器記憶體中處理，不會上傳到伺服器；重新整理頁面後作品不會自動保存。
- 透明底請使用已去背的 PNG。網站不會自動去背。
- 下載使用瀏覽器 Canvas；Google Fonts 只影響介面字型，若離線可能改用系統字型。
