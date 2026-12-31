# Lazy Moon 線上微醺酒吧（測試版）

## 放上 GitHub Pages
1. 解壓縮，把資料夾裡面的檔案全部拖進 repo 最外層（index.html 要在最外層，img 資料夾也要整個一起放）。
2. Settings → Pages → Source 選 Deploy from a branch → Branch 選 main、/(root) → Save。
3. 等 1～3 分鐘，網址是 https://yociknows.github.io/Lazymoonbar/

更新版本時，把新的 index.html、sw.js 和 img 資料夾一起蓋掉舊的。
換圖、補圖和更新版本號的做法，看 ASSETS_MANIFEST.md。

## 加到手機主畫面
- iPhone：Safari 開網址 → 分享 → 加入主畫面
- Android：Chrome 開網址 → 選單 → 安裝應用程式
- 從 IG 或 LINE 點開時，先選「在瀏覽器中開啟」

## 測試版說明
- 目前是單機版：場內其他人都是虛擬玩家，朋友之間看不到彼此。
- 名片、照片、月光幣只存在自己的手機瀏覽器，清除瀏覽資料就會不見。

## 正式上線前必改
- DEV_PASSWORD 寫在前端，看原始碼就找得到，要改成 Supabase Auth 的老闆權限。
- 移除「開發測試：強制開啟營業」（搜尋 data-force）。
- WALKERS 改成 0，虛擬玩家就不會進場。
- 月光幣、體力、盲盒、好感度改由伺服器計算。
- 發送冷卻與敏感詞現在只在手機端，伺服器要再擋一次。
