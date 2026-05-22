# 📱 Japan 2026 旅遊 App

10 天滑雪 + 東京行程的 PWA（Progressive Web App）。
做成可以安裝到手機主畫面，全螢幕使用，離線也能看。

---

## 🚀 如何在手機上使用

### 步驟 1：把網頁部署到網路上

PWA 需要 **HTTPS** 才能完整運作（service worker 無法在 `file://` 跑）。
3 種免費部署方式擇一：

#### 方法 A：GitHub Pages（推薦）

1. 註冊 GitHub 帳號（[github.com](https://github.com)）
2. 建立 repo（例如 `japan-trip`）
3. 把 `japan_trip` 資料夾**所有檔案**上傳
4. Repo 設定 → Pages → Source 選 `main / root`
5. 等 1 分鐘 → 取得網址 `https://你的帳號.github.io/japan-trip/`

#### 方法 B：Netlify Drop（最快 30 秒）

1. 開 [app.netlify.com/drop](https://app.netlify.com/drop)
2. 把整個 `japan_trip` 資料夾直接拖進去
3. 立刻拿到網址（可改自訂名稱）

#### 方法 C：Vercel

1. 註冊 [vercel.com](https://vercel.com)
2. 連 GitHub repo → 自動部署

### 步驟 2：在手機安裝

#### 📱 iPhone (Safari)

1. 用 **Safari** 開上面的網址（**Chrome 沒用**！）
2. 等 2 秒會跳出「📱 加到主畫面」橫幅 → 點安裝照做
3. 或手動：點下方分享按鈕 ⬆ → **加入主畫面** → 新增
4. 主畫面就會出現 App 圖示

#### 🤖 Android (Chrome)

1. 用 **Chrome** 開網址
2. 跳出橫幅 → 點「安裝」
3. 或手動：右上角 ⋮ → **安裝應用程式**

### 步驟 3：開始用

從主畫面點圖示打開，就跟原生 App 一樣：
- ✅ 全螢幕（沒有瀏覽器網址列）
- ✅ 啟動畫面有自己的圖示
- ✅ **離線也能看**（service worker 快取了）
- ✅ 編輯的時間/地點、記帳資料都存在手機

---

## 🛠 本機測試（開發用）

直接雙擊 `index.html` **PWA 不會生效**，需要起本機伺服器：

```bash
# Python（最簡單）
cd japan_trip
python -m http.server 8000

# Node.js
npx serve japan_trip

# 之後瀏覽器開 http://localhost:8000
```

---

## 📦 檔案結構

```
japan_trip/
├── index.html         # 主畫面
├── app.js             # 全部 JS 邏輯（含 PWA 註冊）
├── data.js            # 10 天行程資料
├── manifest.json      # PWA app 設定
├── service-worker.js  # 離線快取
├── icon.svg           # App 圖示
└── README.md          # 你正在看的這份
```

---

## ✨ 功能總覽

| 功能 | 說明 |
|---|---|
| 📅 **行程** | 10 天詳細時間軸，含交通、餐廳、景點 |
| 🗺 **地圖** | 嵌入 Google Maps，看當天所有地點 |
| 💴 **記帳** | 8 大分類，自動 ¥ → NT$ 換算 |
| 🔖 **景點** | 預留收藏功能 |
| ✎ **編輯** | 每個行程都能改時間/地點/備註 |
| 📝 **筆記** | 每天可寫今日心情 |
| ⚙ **設定** | 改匯率、重置資料 |

---

## 🔐 資料儲存

全部存在**手機瀏覽器的 localStorage**：
- 編輯的時間/地點
- 每天的筆記
- 記帳資料
- 匯率設定

**不會上傳到任何地方**，只在你自己手機裡。

### ⚠ 注意

- 換瀏覽器 / 清快取 → 資料會消失
- 兩個人要分別記帳的話，目前沒有同步功能（需要後端）
- 如果想備份：手動截圖 / 抄出來，或請我幫忙加雲端同步功能

---

## 🎨 設計

仿造 Italia 遊記 App 的米色系設計：
- 主色：`#efe6d2` 米色背景 + `#2a241c` 深棕
- 字型：Cormorant Garamond（義式襯線）+ Noto Sans TC + Caveat（手寫）
- 響應式：手機 / 平板 / 桌面通吃
- 支援 iPhone 瀏海安全區

---

## 🆘 常見問題

**Q: 安裝後沒看到 App 圖示？**
A: iOS 需用 Safari 安裝，Android 需用 Chrome。其他瀏覽器（如 LINE 內建）不支援。

**Q: 離線打不開？**
A: 第一次安裝後要至少打開過一次有網路，service worker 才會快取檔案。

**Q: Google Maps 顯示空白？**
A: 地圖 iframe 需要網路，離線時不會顯示。但你可以用每個地點的 ↗ 按鈕開啟 Google Maps App。

**Q: 記帳的錢怎麼跟朋友分？**
A: 目前只是個人記帳。要分帳功能需要後端，可以叫我加。

**Q: 想加新行程怎麼辦？**
A: 編輯 `data.js` 然後重新部署。

---

## 💡 未來功能想法

- ☑ 行程已完成勾選
- 📸 照片上傳（用瀏覽器相簿）
- 📤 匯出 PDF / Excel
- 🌓 深色模式
- ☁ Firebase 雲端同步（多人共享）
- 🌐 多種語言

要哪個跟我說。
