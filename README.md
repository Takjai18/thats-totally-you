# 👆 異手同指（That's Totally You）— 團契破冰多人連線版

> ⚠️ **部署前必讀警告（Production Security Check）**：
> 在推送到 `main` 或執行 `wrangler deploy` 前，請務必確認 `public/index.html` 入面已經**完全移除** `#dev-download-bundle-btn` 按鈕及成段 `<!-- DEV-ONLY START --> ... <!-- DEV-ONLY END -->` 開發專用打包區塊！（透過遊戲右上角 `📦 下載部署包` 匯出的壓縮檔已自動清除該區塊，但手動複製時請再次檢查。）

一款專為教會團契、小組聚會設計嘅《異手同指》（That's Totally You）網頁多人連線破冰遊戲。採用 **`pop-carnival` 糖果派對** 視覺風格，支援 **手機掃 QR Code 實時連線**（台上兩位用手機秘密指認、台下手機投票揀題、大螢幕同步播放「旋轉機關手」揭曉動畫）以及 **離線單機主持模式**（無需伺服器亦可即開即玩）。

---

## 📁 專案結構（Mode C 單一 Worker + Static Assets 架構）

> **重要架構原則**：本遊戲屬於 **Mode C 多裝置實時連線遊戲**，必須部署為**單一 Cloudflare Worker（含 Static Assets + Durable Objects）**，網址為 `https://thats-totally-you.ymtwill.workers.dev/`。**請勿**另外建立 Cloudflare Pages 網站。

```text
thats-totally-you/
├── public/
│   └── index.html       # 完整前端（大螢幕主持台 ＋ 團友手機控制器 ＋ 離線單機模式）
├── worker.js            # Cloudflare Worker 入口 ＋ GameRoom Durable Object (WebSocket + SQLite)
├── wrangler.toml        # Worker Static Assets ([assets]) 與 Durable Objects 綁定設定
└── README.md            # 本部署與上線手冊
```

---

## 🚀 Phase 1：建立獨立 GitHub Repository

1. 喺 GitHub（帳號 `Takjai18`）建立全新 Public Repository，命名為 `thats-totally-you`。
2. 將本部署包解壓，推送全部檔案到 `main` 分支：

```bash
git init
git add public/index.html worker.js wrangler.toml README.md
git commit -m "feat: initial Mode C release of thats-totally-you"
git branch -M main
git remote add origin https://github.com/Takjai18/thats-totally-you.git
git push -u origin main
```

---

## ☁️ Phase 2：部署至 Cloudflare Workers（單一 Worker + Durable Objects）

1. 確認已安裝 Node.js 18+ 及登入 Wrangler CLI：
   ```bash
   npx wrangler login
   ```
2. 在專案根目錄執行一鍵部署（會自動上傳 `./public` 靜態資源、發佈 `worker.js` 並執行 `GameRoom` SQLite Durable Object Migration）：
   ```bash
   npx wrangler deploy
   ```
3. 部署成功後，線上網址會係：
   - **主網址**：`https://thats-totally-you.ymtwill.workers.dev/`
   - **健康檢查 API**：`https://thats-totally-you.ymtwill.workers.dev/api/health`（應回傳 `{"ok":true,"service":"thats-totally-you","mode":"worker-do"}`）

---

## 🔗 Phase 3：同時連結至 KYC Joshua 及 KYC Daniel 破冰遊戲頁

本遊戲設計為**跨團契通用**（介面不含特定團契名稱），部署完成後請**同時**將遊戲卡片加入以下**兩個**網站嘅 `#icebreaking` 區塊：

1. **KYC Joshua**：`https://kyc-joshua.pages.dev/#icebreaking`（GitHub Repo: `Takjai18/kyc-joshua`）
2. **KYC Daniel**：`https://kyc-daniel.pages.dev/#icebreaking`（GitHub Repo: `Takjai18/kyc-daniel`）

建議遊戲卡片資料：
- **標題**：`👆 異手同指`
- **副標／簡介**：`唔准傾計！台上拍檔倒數 3-2-1 同時指認，睇下係咪真正「異手同指」！支援原版雙重配對、團契固定拍檔同 2 人合作。`
- **分類標籤**：`默契破冰` / `手機連線`
- **CTA 按鈕**：顏色 `#E63E7A`，文字 `開遊戲`，連結指向 `https://thats-totally-you.ymtwill.workers.dev/`

---

## ✅ Phase 4：上線實測清單（Live Verification Checklist）

- [ ] **DEV-ONLY 清除檢查**：打開 `https://thats-totally-you.ymtwill.workers.dev/`，確認右上角**沒有**顯示 `📦 下載部署包` 按鈕。
- [ ] **健康檢查與建房**：點擊「🖥️ 主持開房（手機連線）」，確認成功取得 4 位數房號並顯示 QR Code。
- [ ] **手機連線測試**：用 2 部以上手機掃描 QR Code（自動帶入 `?room=XXXX`），輸入暱稱加入大堂，確認大螢幕即時顯示團友名單。
- [ ] **投票揀題＋換題**：開局後進入 `PICK_PROMPT`，確認台下手機可投票揀 2 選 1 題目，且「🔄 換一張（限一次）」按官方規則即時鎖定新題。
- [ ] **原子鎖定與旋轉揭曉**：答題位兩位手機分別撳「指自己 / 指隊友」，確認未齊人前唔會劇透答案；齊人後大螢幕同步播 3-2-1 倒數並旋轉機關手揭曉。
- [ ] **防休眠與斷線重連**：手機熄芒或重新整理網頁後，確認自動重連並保留玩家身份；主持亦可在 `🛠️ 主持後台` 強制代撳或調整分數。
- [ ] **雙主站入口驗證**：確認 `kyc-joshua.pages.dev/#icebreaking` 及 `kyc-daniel.pages.dev/#icebreaking` 均已顯示《異手同指》卡片並可正常開啟。
