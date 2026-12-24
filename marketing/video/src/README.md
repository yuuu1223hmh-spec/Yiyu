# Pip 介紹影片原始檔
- `movie.js` 分鏡與動畫、`engine.js` 時間軸、`audio.py` 配樂與音效（全部由程式合成，沒有外部素材）
- `appdata.js` 是從 `index.html` 執行後取出的實際介面元件與樣式；論文與 AI 回答為虛構示範內容
- 重新輸出：以網頁伺服器把本資料夾放在 `/stage/`、Google Fonts（Chiron Sung HK、Newsreader、Iansui）放在 `/fonts/`，
  `node render.js frames 0 4752 60 輸出資料夾`、`node render.js sfx sfx.json`、`python3 audio.py sfx.json mix.wav`，再用 ffmpeg 合併
