# 狸開地球前的休息站

> 地球是不完美的，但在離開之前，先休息一下吧。

[閱讀文章](https://reststop.yenslife.top/) · [瀏覽主題](https://reststop.yenslife.top/categories/) · [訂閱 RSS](https://reststop.yenslife.top/index.xml)

本站使用 Hugo 和自訂的 [story 主題](themes/story/)，由 GitHub Actions 部署到 GitHub Pages。

## 閱讀文章

單篇文章頂端的細線顯示閱讀進度。讀到文末，點「上一篇」可讀較早的文章，點「下一篇」可讀較新的文章。

手機閱讀文章時，往下捲動會收起頁首，往上滑回前文時會再次顯示。頁首保留站名、搜尋與日夜模式切換。點選單按鈕即可找到主題、日曆、歌單、關於我和 RSS。點選單外或按 Esc 可收起選單。

## 休息站歌單

[休息站歌單](https://reststop.yenslife.top/music/) 會依文章日期由新到舊整理 `[music]` 配樂。相同的 YouTube 影片只列一次，使用最近一篇的歌曲資訊，並列出所有相關文章與感想。點播放鍵才會載入影片，切換歌曲時會停止上一首。文章內文的一般連結不會加入歌單。

## 文章日曆

點導覽列的「日曆」可按日期瀏覽文章。預設顯示最近有文章的月份，左右箭頭會跳過沒有文章的月份。

點日曆上方的年月可查看當年 12 個月份，沒有文章的月份會淡化且無法點選。再點年份即可跨年選擇，每頁最多顯示 12 個有發文的年份。選好年份與月份後會切回日曆。想保留原本選取的日期，可按 Esc 或「返回日曆」。

有底色的日期代表當天有發文。點選日期即可查看當天所有文章，再點一次或選「整月」可回到當月清單。日曆沿用文章頁顯示的日期，新增文章不必另填欄位。

## 搜尋文章

點導覽列的放大鏡，或按 `⌘ K`（Windows、Linux 用 `Ctrl K`）開啟搜尋。滑鼠移到放大鏡上，或用 Tab 選到它，就能看到快捷鍵提示。

輸入中文片語即可查找，也可以用空格分隔多個關鍵字，找出同時符合的文章。按 Esc 可關閉提示或搜尋視窗。

搜尋範圍包括標題、內文、主題、歌名和演出者。例如輸入「兩段式睡眠」可找內文，輸入「草東」也能找到配樂是〈爛泥〉的文章。

Hugo 會在建置時產生搜尋索引。讀者第一次開啟搜尋時才下載索引，查詢在瀏覽器內完成。正式站只收錄已發佈的文章，以 `hugo server -D` 預覽時也能搜尋草稿。

## 寫一篇新文章

在專案根目錄執行下列指令，將 `rainy-afternoon` 換成你想用的文章網址名稱。建議使用與部署環境相同的 **Hugo Extended 0.164.0**，可用 `hugo version` 確認版本。

```bash
hugo new content posts/rainy-afternoon/index.md
hugo server -D
```

1. 開啟 `content/posts/rainy-afternoon/index.md`，填寫標題，在第二個 `+++` 下方開始寫正文。
2. 到 [本機預覽](http://localhost:1313/posts/rainy-afternoon/) 看結果。`-D` 會一併顯示草稿。
3. 準備發表時，將 `draft` 改為 `false`，確認 `date` 已到發表時間。

每篇文章使用一個資料夾，方便把圖片和文章放在一起。新文章的預設欄位來自 [archetypes/default.md](archetypes/default.md)。

## 文章設定與摘要

新文章開頭的兩行 `+++` 之間是 TOML 格式的文章設定（Front Matter）。以下是一篇含配樂與手動摘要的完整範例。

```markdown
+++
date = '2025-12-14T15:30:00+08:00'
author = '海狸大師'
draft = true
title = '下雨的午後'
categories = ['心情']
description = '一場午後雨，讓我想起以前在實驗室聽歌的日子。'
image = ''

[music]
url = 'https://youtu.be/2fQ5es-qLaY'
title = '爛泥'
artist = '草東沒有派對'
note = '寫到雨聲的時候，剛好播到這首歌。'
+++

雨開始下的時候，整間實驗室只剩下我。

<!--more-->

我把耳機拿下來，才發現雨聲比音樂還大。
```

- **首頁與列表摘要**會顯示 `<!--more-->` 之前的內容。省略這行時，Hugo 會自動擷取摘要。
- **分享文字**優先使用 `description`，留空時會取用文章摘要。
- **文章主題**填在 `categories`，例如 `['心情', '生活']`。沒有合適的主題就保留 `[]`。

## 加入 YouTube 配樂

新文章已預留 `[music]`，只填 `url` 就能使用。**請把 `[music]` 放在所有文章欄位之後**，以免把文章標題填成歌名。沒有配樂時，保留空白即可。

| 欄位 | 用途 |
| --- | --- |
| `url` | 支援 `www.youtube.com/watch?v=…`、`youtu.be/…` 和 `music.youtube.com/watch?v=…`，請貼上含 `https://` 的完整網址 |
| `title` | 歌名，留空時顯示「在 YouTube 聆聽」 |
| `artist` | 歌名下方的演出者 |
| `note` | 顯示在歌曲資訊下方的感想 |

配樂只出現在單篇文章。視窗寬度至少 1280px、高度至少 500px 時，點右側的黑膠唱片可展開橫式卡片。再點一次唱片即可收起並停止播放。其他尺寸會直接在標題與內文之間顯示卡片。

按下播放才會載入 YouTube。播放器只取用影片 ID，會略過播放清單和起始時間。若影片禁止嵌入，可點「前往 YouTube」。

<details>
<summary>舊文章使用 YAML 時，如何加入配樂？</summary>

若文章開頭是 `---`，請在結尾的 `---` 之前加入下列設定。`music` 與文章的 `title` 同層，底下四個欄位各縮排兩個空格。

```yaml
music:
  url: "https://youtu.be/2fQ5es-qLaY"
  title: "爛泥"
  artist: "草東沒有派對"
  note: "寫到雨聲的時候，剛好播到這首歌。"
```

</details>

## 插入圖片與設定分享圖

**文章插圖**放在正文。假設 `rain.jpg` 和 `index.md` 在同一個資料夾，另起一段寫下：

```markdown
![雨水沿著實驗室的窗戶滑落](rain.jpg)
```

方括號裡的文字會同時作為圖片替代文字和圖說。本站會直接發佈原圖，上傳前可先縮小檔案並檢查是否含有不想公開的定位資訊。

**分享預覽圖**由文章的 `image` 欄位指定，不會自動插入正文。若想沿用上面的照片，在 `[music]` 之前填入 `image = 'rain.jpg'` 即可。

| 圖片位置 | `image` 的值 |
| --- | --- |
| 與文章的 `index.md` 放在一起 | `'rain.jpg'` |
| 全站共用的 `static/images/rain.jpg` | `'/images/rain.jpg'` |
| 外部網站 | `'https://example.com/rain.jpg'` |

單檔文章（例如 `content/posts/my-story.md`）可使用共用圖片或完整網址。留空時，Open Graph 和 Twitter Card 會使用 [hugo.toml](hugo.toml) 中的 `[params].ogImage`，目前是 [全站預設分享圖](static/images/beaver-master-story-banner.png)。

## 發佈與排查問題

推送到 `main` 後，[GitHub Actions](.github/workflows/hugo.yml) 會自動建置並部署到 GitHub Pages。日常寫作照常執行 `hugo server -D` 即可，預覽會使用完整的芫荽字型，草稿裡的新字也能直接顯示。

若要在本機重現正式建置，請先停止預覽伺服器，再從專案根目錄執行下列指令。需要 Hugo 和 uv，第一次執行時 uv 會自動安裝腳本所需的套件。

```bash
uv run scripts/build.py
```

[建置腳本](scripts/build.py) 先從正式頁面收集用字，再把 [芫荽](themes/story/static/fonts/OFL.txt) 製成 WOFF2 子集，最後重新建置到 `public/`。若要輸出到其他目錄，可加上 `--destination`。單獨執行 `hugo --minify` 會沿用完整字型。

主題的 CSS、JavaScript 和字型原檔都在 [assets/](assets/)。Hugo 會在輸出檔名加上內容指紋，檔案變更時網址也會更新。請直接修改原始檔，無須提交 `public/` 或產生的字型子集。

| 遇到的情況 | 先檢查 |
| --- | --- |
| 本機看得到，正式站找不到文章 | 確認 `draft = false`、發表時間與時區，以及部署是否成功 |
| 本機與正式站的摘要換行不同 | 用 `hugo version` 比對部署流程中的 `HUGO_VERSION` |
| 找不到唱片 | 開啟單篇文章，確認 `[music]` 下的 `url` 是支援的影片網址。窄螢幕請看標題下方 |
| 更新後仍看到舊版面 | 強制重新整理，macOS 按 `⌘ + Shift + R`，Windows 或 Linux 按 `Ctrl + Shift + R` |
