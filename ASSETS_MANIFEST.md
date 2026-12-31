# Lazy Moon 圖檔目錄

版本 `1231e`。機器可讀版在 `assets-manifest.json`，內容相同。

## 檢查結果

| 項目 | 結果 |
|---|---|
| 使用中的圖檔 | 14 個 |
| 引用到但找不到的檔案 | 0 個 |
| 放了但沒用到的圖檔 | 0 個 |
| 可以另外補的圖 | 117 個（沒放也能正常玩） |

「未放」不是缺檔：這些東西目前由程式直接畫，之後想換成自己的圖再補就好。

## 使用中的圖檔

### 底圖

| key | 路徑 | 用途 | 狀態 | 目前尺寸 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|---|
| `BG_DATA` | `img/bg.webp` | 1F 大廳場景；也是首頁、打烊頁的背景 | ✅ 已放入 | 2560x1440（321 KB） | 2560x1440 | 座位、走道、吧台座標是照這張圖對的，換圖要維持同樣構圖，不然人會走到牆裡 |

### 對話立繪

| key | 路徑 | 用途 | 狀態 | 目前尺寸 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|---|
| `talk_barista` | `img/talk_barista.webp` | Mina 對話時的立繪 | ✅ 已放入 | 760x861（60 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_clerk` | `img/talk_clerk.webp` | 小喬 對話時的立繪 | ✅ 已放入 | 760x861（53 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_coco` | `img/talk_coco.webp` | Coco 對話時的立繪 | ✅ 已放入 | 760x861（86 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_dj` | `img/talk_dj.webp` | Luna 對話時的立繪 | ✅ 已放入 | 760x861（52 KB） | 760x861，透明底 | 半身、置中，裁在腰部 |
| `talk_momo` | `img/talk_momo.webp` | Momo 對話時的立繪 | ✅ 已放入 | 760x861（80 KB） | 760x861，透明底 | 半身、置中，裁在腰部 |
| `talk_nina` | `img/talk_nina.webp` | Nina 對話時的立繪 | ✅ 已放入 | 760x861（67 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_reader` | `img/talk_reader.webp` | 茉莉 對話時的立繪 | ✅ 已放入 | 760x861（70 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_sleeper` | `img/talk_sleeper.webp` | 桃子 對話時的立繪 | ✅ 已放入 | 760x861（73 KB） | 760x861，透明底 | 半身、置中，裁在腰部。胸口愛心依這個位置對齊 |
| `talk_tetsu` | `img/talk_tetsu.webp` | 阿澈 對話時的立繪 | ✅ 已放入 | 760x861（67 KB） | 760x861，透明底 | 半身、置中，裁在腰部 |
| `talk_xixi` | `img/talk_xixi.webp` | 希希姊 對話時的立繪 | ✅ 已放入 | 760x861（77 KB） | 760x861，透明底 | 半身、置中，裁在腰部 |

### App 圖示

| key | 路徑 | 用途 | 狀態 | 目前尺寸 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|---|
| `manifest.icons[0]` | `icon-192.png` | Android 主畫面圖示、瀏覽器分頁圖示 | ✅ 已放入 | 192x192（37 KB） | 192x192 |  |
| `manifest.icons[1]、[2]` | `icon-512.png` | Android 安裝畫面、啟動畫面、自動裁圓（maskable） | ✅ 已放入 | 512x512（217 KB） | 512x512 | LOGO 放在中間 80% 內，四角會被手機裁掉 |
| `apple-touch-icon` | `icon-180.png` | iPhone 主畫面圖示 | ✅ 已放入 | 180x180（33 KB） | 180x180，不透明底 |  |

## 可以補的圖（選用）

### 選用：立繪表情


| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `talk_barista_blush` | `img/talk_barista_blush.webp` | Mina 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_reader_blush` | `img/talk_reader_blush.webp` | 茉莉 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_clerk_blush` | `img/talk_clerk_blush.webp` | 小喬 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_sleeper_blush` | `img/talk_sleeper_blush.webp` | 桃子 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_coco_blush` | `img/talk_coco_blush.webp` | Coco 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_nina_blush` | `img/talk_nina_blush.webp` | Nina 害羞臉紅 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 和平常那張同姿勢、同大小，只改表情。放了會自動切換 |
| `talk_sleeper_sleepy` | `img/talk_sleeper_sleepy.webp` | 桃子 剛睡醒 | ➖ 未放（用程式內建圖） | 760x861，透明底 |  |
| `talk_drunk` | `img/talk_drunk.webp` | 阿醺 對話立繪 | ➖ 未放（用程式內建圖） | 760x861，透明底 | 現在對話時顯示小人 |

### 選用：介面


| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `ui_logo` | `img/ui_logo.webp` | 首頁 LOGO | ➖ 未放（用程式內建圖） | 寬 630，透明底 |  |
| `ui_coin` | `img/ui_coin.webp` | 月光幣圖示 | ➖ 未放（用程式內建圖） | 96x96，透明底 |  |

### 選用：菜單

建議尺寸 512x512，透明底。

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `menu_yuzu` | `img/menu_yuzu.webp` | 晚安蜂蜜柚子茶 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_moon` | `img/menu_moon.webp` | Lazy Moon 特調 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_tears` | `img/menu_tears.webp` | 前任的眼淚 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_long` | `img/menu_long.webp` | 長島冰茶 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_shots` | `img/menu_shots.webp` | 全場一人一杯 Shot | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_bean` | `img/menu_bean.webp` | 鹽酥毛豆 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_fries` | `img/menu_fries.webp` | 深夜黑松露薯條 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_shrimp` | `img/menu_shrimp.webp` | 月亮蝦餅 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_platter` | `img/menu_platter.webp` | 豪華炸物大拼盤 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_party` | `img/menu_party.webp` | 派對開香檳 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |
| `menu_tycoon` | `img/menu_tycoon.webp` | 全場大老闆 | ➖ 未放（用程式內建圖） | 512x512，透明底 |  |

### 選用：樓層場景


| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `scene_2F` | `img/scene_2F.webp` | 2F 心動盲盒交友 整張場景 | ➖ 未放（用程式內建圖） | 3120x2010 | 家具位置要照現有場景，否則座位和走道會對不上 |
| `scene_3F` | `img/scene_3F.webp` | 3F 星空大通鋪 整張場景 | ➖ 未放（用程式內建圖） | 2960x1790 | 家具位置要照現有場景，否則座位和走道會對不上 |
| `scene_B1` | `img/scene_B1.webp` | B1 包廂區 整張場景 | ➖ 未放（用程式內建圖） | 3170x1900 | 家具位置要照現有場景，否則座位和走道會對不上 |
| `scene_B2` | `img/scene_B2.webp` | B2 遊樂場 整張場景 | ➖ 未放（用程式內建圖） | 3140x1900 | 家具位置要照現有場景，否則座位和走道會對不上 |
| `scene_B3` | `img/scene_B3.webp` | B3 造型館 整張場景 | ➖ 未放（用程式內建圖） | 2160x1440 | 家具位置要照現有場景，否則座位和走道會對不上 |
| `scene_1F` | `img/scene_1F.webp` | 1F 大廳（會取代 bg.webp） | ➖ 未放（用程式內建圖） | 2560x1440 | 直接換 bg.webp 就好，不必另外放 |

### 選用：場景物件


| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `obj_counter` | `img/obj_counter.webp` | 1F 櫃檯 | ➖ 未放（用程式內建圖） | 520x520，透明底 |  |
| `obj_lift` | `img/obj_lift.webp` | 電梯 | ➖ 未放（用程式內建圖） | 480x660，透明底 |  |

### 選用：場上小人

建議尺寸 1000x1000，透明底。頭部中心 (500,390)、腳底 y=984。只有一個姿勢，放了就不會有走路、舉杯動作

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `npc_drunk` | `img/npc_drunk.webp` | 阿醺 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_reader` | `img/npc_reader.webp` | 茉莉 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_clerk` | `img/npc_clerk.webp` | 小喬 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_sleeper` | `img/npc_sleeper.webp` | 桃子 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_dj` | `img/npc_dj.webp` | Luna 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_coco` | `img/npc_coco.webp` | Coco 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_nina` | `img/npc_nina.webp` | Nina 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_tetsu` | `img/npc_tetsu.webp` | 阿澈 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_momo` | `img/npc_momo.webp` | Momo 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_barista` | `img/npc_barista.webp` | Mina 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `npc_xixi` | `img/npc_xixi.webp` | 希希姊 場上小人 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |

### 選用：衣服


| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `outfit_suit` | `img/outfit_suit.webp` | 西裝套裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_velvet` | `img/outfit_velvet.webp` | 絲絨洋裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_hoodie` | `img/outfit_hoodie.webp` | 寬鬆帽T | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_susp` | `img/outfit_susp.webp` | 襯衫吊帶 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_leather` | `img/outfit_leather.webp` | 皮衣外套 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_sequin` | `img/outfit_sequin.webp` | 亮片小禮服 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_knit` | `img/outfit_knit.webp` | 針織短裙 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_yukata` | `img/outfit_yukata.webp` | 浴衣 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_bomber` | `img/outfit_bomber.webp` | 棒球外套 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_tux` | `img/outfit_tux.webp` | 燕尾禮服 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_cheong` | `img/outfit_cheong.webp` | 改良旗袍 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_gown` | `img/outfit_gown.webp` | 星夜長禮服 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿） |
| `outfit_k_chick` | `img/outfit_k_chick.webp` | 小雞裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_bunny` | `img/outfit_k_bunny.webp` | 兔兔裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_cat` | `img/outfit_k_cat.webp` | 黑貓裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_bear` | `img/outfit_k_bear.webp` | 熊熊裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_dino` | `img/outfit_k_dino.webp` | 恐龍裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_fox` | `img/outfit_k_fox.webp` | 狐狸裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |
| `outfit_k_uni` | `img/outfit_k_uni.webp` | 獨角獸裝 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 | 另可加 _back（背面）、_sit（坐姿）、_hood（帽子）、_hood_back、_tail（尾巴） |

### 選用：髮型

建議尺寸 1000x1000，透明底。另可加 _behind（後髮）、_back（背面）。用灰階畫，程式會染成玩家選的髮色

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `hair_short_front` | `img/hair_short_front.webp` | 俐落短髮（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_wolf_front` | `img/hair_wolf_front.webp` | 狼尾鯔魚頭（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_bob_front` | `img/hair_bob_front.webp` | 鮑伯頭（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_long_front` | `img/hair_long_front.webp` | 長直髮（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_wavy_front` | `img/hair_wavy_front.webp` | 慵懶捲髮（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_pony_front` | `img/hair_pony_front.webp` | 高馬尾（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_buns_front` | `img/hair_buns_front.webp` | 雙丸子（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_hime_front` | `img/hair_hime_front.webp` | 姬髮式（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_braid_front` | `img/hair_braid_front.webp` | 雙麻花辮（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_fade_front` | `img/hair_fade_front.webp` | 復古油頭（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_curl_front` | `img/hair_curl_front.webp` | 羊毛捲短髮（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `hair_half_front` | `img/hair_half_front.webp` | 蝴蝶結公主頭（前髮） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |

### 選用：配件

建議尺寸 1000x1000，透明底。另可加 _back（背面）

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `acc_ear` | `img/acc_ear.webp` | 垂墜耳環 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_glass` | `img/acc_glass.webp` | 圓框眼鏡 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_cat` | `img/acc_cat.webp` | 貓耳髮箍 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_beret` | `img/acc_beret.webp` | 貝雷帽 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_rose` | `img/acc_rose.webp` | 玫瑰髮飾 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_shade` | `img/acc_shade.webp` | 墨鏡 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_choker` | `img/acc_choker.webp` | 頸鍊 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_bow` | `img/acc_bow.webp` | 大蝴蝶結 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_cap` | `img/acc_cap.webp` | LM 棒球帽 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_bunny` | `img/acc_bunny.webp` | 兔耳 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_halo` | `img/acc_halo.webp` | 天使光環 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `acc_tiara` | `img/acc_tiara.webp` | 月亮髮冠 | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |

### 選用：表情

建議尺寸 1000x1000，透明底。

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `face_normal` | `img/face_normal.webp` | 平常（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `face_happy` | `img/face_happy.webp` | 開心（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `face_blush` | `img/face_blush.webp` | 臉紅（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `face_closed` | `img/face_closed.webp` | 閉眼（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `face_sleepy` | `img/face_sleepy.webp` | 想睡（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |
| `face_open` | `img/face_open.webp` | 張眼（全部小人共用） | ➖ 未放（用程式內建圖） | 1000x1000，透明底 |  |

### 選用：陀螺

建議尺寸 400x400，透明底。正上方俯視、置中

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `top_red` | `img/top_red.webp` | 赤月・攻擊型 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_fog` | `img/top_fog.webp` | 紫霧・防禦型 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_sand` | `img/top_sand.webp` | 金沙・持久型 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_sakura` | `img/top_sakura.webp` | 櫻吹雪 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_cat` | `img/top_cat.webp` | 黑貓夜行 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_ice` | `img/top_ice.webp` | 極地冰晶 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_bolt` | `img/top_bolt.webp` | 紫電雷霆 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_star` | `img/top_star.webp` | 星塵漫遊 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_dragon` | `img/top_dragon.webp` | 赤焰龍牙 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |
| `top_moon` | `img/top_moon.webp` | 滿月女王 | ➖ 未放（用程式內建圖） | 400x400，透明底 |  |

### 選用：貓咪

建議尺寸 480x480，透明底。面向右，腳底在高度 87.5% 處

| key | 路徑 | 用途 | 狀態 | 建議尺寸 | 備註 |
|---|---|---|---|---|---|
| `cat_orange_sit` | `img/cat_orange_sit.webp` | 橘貓肉鬆 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_orange_run1` | `img/cat_orange_run1.webp` | 橘貓肉鬆 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_orange_run2` | `img/cat_orange_run2.webp` | 橘貓肉鬆 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_calico_sit` | `img/cat_calico_sit.webp` | 三花麻糬 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_calico_run1` | `img/cat_calico_run1.webp` | 三花麻糬 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_calico_run2` | `img/cat_calico_run2.webp` | 三花麻糬 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_black_sit` | `img/cat_black_sit.webp` | 黑貓炭炭 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_black_run1` | `img/cat_black_run1.webp` | 黑貓炭炭 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_black_run2` | `img/cat_black_run2.webp` | 黑貓炭炭 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_white_sit` | `img/cat_white_sit.webp` | 白貓雪球 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_white_run1` | `img/cat_white_run1.webp` | 白貓雪球 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_white_run2` | `img/cat_white_run2.webp` | 白貓雪球 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tabby_sit` | `img/cat_tabby_sit.webp` | 虎斑布丁 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tabby_run1` | `img/cat_tabby_run1.webp` | 虎斑布丁 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tabby_run2` | `img/cat_tabby_run2.webp` | 虎斑布丁 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tuxedo_sit` | `img/cat_tuxedo_sit.webp` | 賓士貓西裝 坐著 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tuxedo_run1` | `img/cat_tuxedo_run1.webp` | 賓士貓西裝 跑步 1 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |
| `cat_tuxedo_run2` | `img/cat_tuxedo_run2.webp` | 賓士貓西裝 跑步 2 | ➖ 未放（用程式內建圖） | 480x480，透明底 |  |

## 怎麼換圖

**換掉已經有的圖**
1. 新圖用同樣的檔名、同樣的格式和尺寸，蓋掉 `img/` 裡的舊檔。
2. 更新版本號（見下面），一起上傳。

**補一張新的圖**
1. 檔名就是 key，例如 `menu_moon.webp`，放進 `img/`。
2. 打開 `index.html`，搜尋 `const ART={`，在大括號最前面加上：
   `"menu_moon":"img/menu_moon.webp?v=1231e",`
3. 打開 `sw.js`，在 `F=[` 的清單裡加上 `'img/menu_moon.webp?v=1231e',`，離線時才看得到。
4. 更新版本號。

**換 App 圖示**：蓋掉 `icon-180.png`、`icon-192.png`、`icon-512.png` 三個檔。已經加到主畫面的手機，要刪掉重新加入才會換。

## 怎麼更新快取版本號

手機會把圖片存起來，版本號沒改就會一直看到舊圖。

1. 在 `index.html` 和 `sw.js` 裡，把所有 `1231e` 全部取代成新的版本號，例如 `1231f`。目前 `index.html` 有 11 處、`sw.js` 有 12 處。
2. 兩個檔的版本號要一樣。
3. 上傳後等 1 到 3 分鐘，手機重開網頁就會換成新的。

在 GitHub 的 repo 頁面按鍵盤 `.` 會打開網頁編輯器，用「全部取代」最快。如果是由 Lazy 重新打包 ZIP，版本號已經換好，直接上傳就可以。

## 不能改的

- `img/` 資料夾名稱、檔名大小寫（GitHub Pages 會分大小寫）。
- `manifest.json` 裡的圖示路徑，除非檔名也一起改。
