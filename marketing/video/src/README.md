# Pip 介紹影片原始檔
- `movie.js` 分鏡與動畫、`engine.js` 時間軸、`audio.py` 配樂與音效（全部由程式合成，沒有外部素材）
- `appdata.js` 是從 `index.html` 執行後取出的實際介面元件與樣式；論文與 AI 回答為虛構示範內容
- 重新輸出：以網頁伺服器把本資料夾放在 `/stage/`、Google Fonts（Chiron Sung HK、Newsreader、Iansui）放在 `/fonts/`，
  `node render.js frames 0 4752 60 輸出資料夾`、`node render.js sfx sfx.json`、`python3 audio.py sfx.json mix.wav`，再用 ffmpeg 合併

## 主題影片（`films/`）
- `stage2.html?f=片名`、`kit.js` 為共用版面與動畫工具，`films/` 每支一個檔（v 開頭為直式 1080×1920，h 開頭為橫式 1920×1080）
- `appdata2.js` 為第二批實際介面元件；`score.py` 依各片設定合成配樂與音效
- 重新輸出：`node render2.js v2 sfx v2.json`、`python3 score.py v2.json v2.wav`、`node render2.js v2 frames 0 828 30 輸出資料夾`，再用 ffmpeg 合併
- `songs.py` 為各片專屬配樂（lofi、noir、folk、garden、uke、chip、bossa、pop4、east、waltz），由片檔 `SCORE.song` 指定；合成後各片音量統一到約 −16 LUFS
- 預覽：瀏覽器開 `stage2.html?f=v2#play`
- `v10.js`（12 秒短片）用 v53 的實際截圖 `img/hk_*.png`，配樂是 `songs.py` 的 `drift`（沒有撥弦）
- `films/doodle.html` + `render_doodle.js` + `score_doodle.py`：11 就讀一篇而已（塗鴉搞笑短片，每秒 15 格，自成一套，不用 stage2）
  - 背景：`BG=fall`（黃變灰，定稿候選）、`yellow`、`gloom`、`night`、`class`、`desk`、`paper`
