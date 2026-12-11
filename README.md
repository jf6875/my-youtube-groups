# 📁 My YouTube Groups

<img width="1100" height="690" alt="2026-12-11 02_16_11-Ave Mujica - ‘S_’ The Way (Official Music Video) - YouTube - Brave" src="https://github.com/user-attachments/assets/e9cc9aee-9362-483c-b7ba-ee67e0f22585" />

<img width="1100" height="690" alt="2026-12-11 02_25_47-【Official Music Video】叶有灯 _ MyGO!!!!!【オリジナル楽曲】 - YouTube - Brave" src="https://github.com/user-attachments/assets/b27f48d6-8218-4238-9dc7-362a905fdaf1" />

<p align="center">
  <b><a href="#-english">English</a></b> • <b><a href="#-繁體中文">繁體中文</a></b>
</p>

---

## 🇺🇸 English

A fast, ultra-lightweight (**~60 KB**), zero-bloat Chrome/Edge extension for organizing your YouTube subscriptions into clean, collapsible folders right inside the native YouTube sidebar.

No external servers, no tracking, no ads, and no paywalls—100% local and privacy-friendly.

### ✨ Key Features

- **🍃 Ultra-Lightweight & Zero Bloat:** Only ~60 KB total with zero external dependencies, background service workers, telemetry, or upsell banners.
- **🎨 Native Dark & Light Theme Support:** Seamlessly adapts to YouTube's **Dark** and **Light** modes with crisp contrast and native styling.
- **⚡ Instant SPA Navigation:** Clicking any channel triggers YouTube's internal router (`yt-navigate`) for instant page transitions without full browser reloads.
- **🖐️ Full Drag-and-Drop Sorting:** Reorder folders, reorder channels within a folder, or drag channels directly across folders—your manual order is always preserved.
- **🛡️ Safe Two-Step Channel Removal:** Clicking `×` next to a channel turns into a red `✓` confirmation button for 2.5 seconds to prevent accidental removals.
- **🌐 One-Click Bilingual UI:** Automatically detects your browser language and lets you switch between **English** and **Traditional Chinese (繁體中文)** instantly via the `🌐` button—no reload required.
- **📦 PocketTube & JSON Backup Compatible:** Export your folders anytime (`📤`) or import (`📥`) existing JSON backups—including direct migration from **PocketTube** export files.
- **🔒 Strict Security Compliance:** 100% compliant with YouTube's Trusted Types CSP (zero `innerHTML` usage) and zero extra browser permissions required.

### 🚀 Installation (3 Simple Steps)

1. **Download or Clone** this repository to a permanent folder on your computer:
   ```bash
   git clone https://github.com/jf6875/my-youtube-groups.git
   ```
   *(Or simply click the green **Code** button at the top of this page and select **Download ZIP**, then extract it to a folder you won't delete.)*

2. **Open Browser Extensions Page:**
   - **Chrome:** Navigate to `chrome://extensions/`
   - **Edge:** Navigate to `edge://extensions/`
   - Enable **Developer mode** using the toggle in the top-right corner.

3. **Load the Extension:**
   - Click **Load unpacked** (top-left) and select the extracted `my-youtube-groups` folder.
   - Refresh your YouTube tab, and your **Subscription Groups** panel will appear at the top of the left sidebar!

### 🔄 Migrating from PocketTube

1. Open your old PocketTube settings and **Export** your data as a `.json` file.
2. Click the **Import (`📥`)** icon in the top-right corner of the **Subscription Groups** header on YouTube.
3. Select your `.json` file—all your folders and channel IDs will be imported automatically, and channel names/avatars will populate as you open each folder.

### 🛠️ Usage Tips

- **Add/Remove Channels:** Visit any channel page or video watch page and click the **`📁 Group ▾`** button next to the Subscribe button.
- **Create a Folder:** Click **`➕`** in the sidebar header or type a new folder name at the bottom of the **`📁 Group ▾`** dropdown menu.
- **Keep Your Folder Safe:** Since this extension is loaded in Developer Mode, keep the folder in a permanent location on your drive.
- **⚠️ Back Up Regularly (`📤`):** All folder data is stored locally in your browser's site storage (`localStorage`). Clearing browser **Cookies & Site Data** (or using system cleaner tools) will wipe your folders—remember to click **`📤`** occasionally to save a `.json` backup!

### 🤖 About This Project (Pure AI Collaboration)

Full disclosure: **I don't actually know how to write code!** 🙋‍♂️

I built this entire extension from scratch through pure trial-and-error and **AI collaboration**—brainstorming, debugging, and refining the architecture with **Gemini**, and spending nearly **\$2 USD on OpenRouter** to polish every pixel, animation, and edge case—all because existing extensions had become way too bloated for my daily VTuber watching.

Because I'm not a professional developer:
- **PRs are warmly welcome!** If YouTube updates its layout and breaks a button, feel free to submit a Pull Request—I'd love the community's help keeping this lightweight tool alive.
- **No guarantees, just pure minimalism:** Enjoy the ~60 KB smoothness!

---

## 🇹🇼 繁體中文

一個快速、極致輕量化（**約 60 KB**）、零肥大負擔的 Chrome / Edge 擴充功能，直接在 YouTube 原生左側邊欄中將你的訂閱頻道整理成乾淨的可折疊資料夾。

沒有外部伺服器、沒有追蹤、沒有廣告，也沒有付費牆——100% 本地運行且保護隱私。

### ✨ 核心功能特色

- **🍃 極致輕量與零肥大：** 總體積僅約 60 KB，無任何外部依賴套件、背景常駐服務（Service Workers）、遙測追蹤或促銷橫幅。
- **🎨 原生深淺色雙主題自適應：** 完美支援 YouTube 的**深色**與**淺色**模式，無論白底或黑底都擁有清晰對比與原生質感。
- **⚡ 毫秒級無刷新換頁（SPA Navigation）：** 點擊任何頻道都會直接觸發 YouTube 內部路由（`yt-navigate`），實現瞬間切換頁面，無需整頁重新載入。
- **🖐️ 完整拖曳排序：** 自由調整資料夾順序、調整資料夾內的頻道順序，甚至能直接跨資料夾拖曳移動頻道——你的手動排序永遠會被完整保留。
- **🛡️ 安全的兩段式移除保護：** 點擊頻道旁的 `×` 會先變成紅色的 `✓` 確認按鈕並維持 2.5 秒，防止手滑誤刪收藏。
- **🌐 一鍵中英雙語切換：** 自動偵測瀏覽器語言，並可隨時透過標題列的 `🌐` 按鈕在**英文**與**繁體中文**之間瞬間切換——無需重新整理網頁。
- **📦 支援 PocketTube 與 JSON 備份匯入：** 隨時匯出你的分組備份（`📤`）或匯入（`📥`）現有的 JSON 備份檔——包含直接從 **PocketTube** 匯出的備份檔案無痛搬家。
- **🔒 嚴格資安規範相容：** 100% 符合 YouTube 的 Trusted Types 內容安全政策（全程零使用 `innerHTML`），且無需任何額外的瀏覽器權限。

### 🚀 安裝教學（簡單 3 步驟）

1. **下載或複製（Clone）** 此專案到電腦上的固定資料夾：
   ```bash
   git clone https://github.com/jf6875/my-youtube-groups.git
   ```
   *（或者直接點擊本頁面上方的綠色 **Code** 按鈕並選擇 **Download ZIP**，接著將壓縮檔解壓縮到一個不會誤刪的資料夾中。）*

2. **開啟瀏覽器擴充功能頁面：**
   - **Chrome：** 在網址列輸入並前往 `chrome://extensions/`
   - **Edge：** 在網址列輸入並前往 `edge://extensions/`
   - 開啟右上角的 **開發人員模式（Developer mode）** 開關。

3. **載入擴充功能：**
   - 點擊左上角的 **載入未封裝項目（Load unpacked）**，選擇剛才解壓縮的 `my-youtube-groups` 資料夾。
   - 重新整理你的 YouTube 分頁，**訂閱組別（Subscription Groups）** 面板就會出現在左側邊欄最上方了！

### 🔄 從 PocketTube 無痛轉移

1. 打開舊版 PocketTube 的設定頁面，將你的訂閱資料 **匯出（Export）** 為 `.json` 檔案。
2. 在 YouTube 左側 **訂閱組別** 標題列右上角，點擊 **匯入（`📥`）** 圖示。
3. 選擇該 `.json` 檔案——你所有的資料夾與頻道 ID 都會自動匯入，當你點開各個資料夾時，頻道名稱與大頭貼也會自動在背景載入並快取。

### 🛠️ 使用小技巧

- **新增 / 移除頻道：** 進入任何頻道主頁或影片觀看頁面，點擊「訂閱」按鈕旁邊的 **`📁 分組 ▾`（`📁 Group ▾`）** 按鈕即可勾選歸類。
- **建立新資料夾：** 點擊側邊欄標題列的 **`➕`** 圖示，或在 **`📁 分組 ▾`** 下拉選單最下方直接輸入新資料夾名稱。
- **妥善保留專案資料夾：** 由於此擴充功能是透過「開發人員模式」載入，請將專案資料夾存放在電腦硬碟的固定位置（載入後請勿刪除或移動該資料夾）。
- **⚠️ 記得定期匯出備份（`📤`）：** 所有分組資料皆儲存在瀏覽器的本地網站空間（`localStorage`）中。若清除瀏覽器的**「Cookie 與其他網站資料」**或使用一鍵清理軟體，分組將會被一併清空——強烈建議每次大整理後順手點擊 **`📤`** 下載 `.json` 備份檔保平安！

### 🤖 關於本專案（純 AI 協作誕生）

坦白從寬：**其實我完全不會寫程式！** 🙋‍♂️

因為受夠了現有擴充功能在追 VTuber 時變得越來越肥大卡頓，這個專案是我在完全不懂程式碼的情況下，透過不斷測試與 **AI 協作**——與 **Gemini** 一起腦力激盪、除錯與打磨架構，並在 **OpenRouter 花了將近 2 美元**微調每一個像素、動畫與防呆細節——從零搓出來的。

既然我不是專業工程師：
- **非常歡迎大家發 PR（Pull Request）！** 如果未來 YouTube 改版導致某個按鈕跑掉，歡迎高手們直接提交修復，一起讓這個極簡小工具活下去。
- **不提供商業級保固，只有純粹的極簡體驗：** 盡情享受這約 60 KB 的絲滑感吧！

---

## 📄 License

Distributed under the **MIT License**. Feel free to fork, customize, and submit Pull Requests!
