# CLAUDE.md

個人作品集網站,Astro 5 靜態輸出(沒有 React 島嶼、沒有 3D),部署於 GitHub Pages。
2026-11 改版成 Claude Design 的 A 版深色設計,設計稿在 https://claude.ai/artifact/7VQg6Lm9vc8XMzThtx1wXQ 。
專案結構與頁面清單見 [README.md](README.md) 與 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md);
這份文件只寫「動手前必須知道、但從程式碼看不出來」的部分。

## 1. 隱私鐵律(唯一不能破的規則)

**客戶／受保護專案的身分,不得出現在任何會被建置進網站的內容中。**

這個站公開展示的是工程方法,不是客戶是誰。具體要求:

- 受保護專案在 `src/data/projects.json` 一律用去識別化代號
  (現有的是 `protected-management-platform`、`protected-commerce-site`),
  且 `visibility: protected` + `status: client`,**不得有 `link`**——客戶站網址本身就是身分。
- 受保護專案的文章只能是 `type: case-study`,內容只談可複用的工程決策。
- `activity.json` 中 `tier: protected` 的條目,摘要不得帶出客戶名、網域或可反查的細節。

### 客戶真名放哪裡

**這個 repo 是公開的,所以真名不在裡面。** `scripts/projects.config.json` 存的是
去識別化代號(`protected-commerce-site`、`protected-management-platform`),
它們的 `path` 指向不存在的目錄,`update-site.mjs` 會印「略過(非 git repo)」跳過。

隱私掃描要比對的真名來自兩個來源,依序合併:

| 來源 | 用在哪 | 說明 |
|---|---|---|
| 環境變數 `PROTECTED_TERMS`(逗號分隔) | CI | 由 GitHub secret 注入,已接在 `ci.yml` 與 `deploy.yml` |
| `scripts/protected-terms.local.json`(字串陣列) | 本機 | 在 `.gitignore` 裡,**絕對不要 commit** |

兩個來源都沒有時的行為,依路徑而不同:

- **部署(`deploy.yml`)**:設了 `REQUIRE_PROTECTED_TERMS=1`,**直接讓建置失敗**。
  這條路徑無人值守,secret 若被誤刪只印警告的話沒人會看到,護欄會靜默退化成
  只檢查本機路徑而網站照常上線。寧可紅燈也不要假的綠燈。
- **PR 檢查(`ci.yml`)與本機**:只印警告、掃描降級,不失敗。
  GitHub 不會把 secret 傳給 fork 送出的 PR,硬失敗會讓外部 PR 永遠是紅的。

看到那行警告就表示客戶名沒有被實際比對過——不要當成通過。

### 護欄實作

`scripts/lib/content-policy.mjs`,同時被兩處使用,確保不會只剩一邊:

| 位置 | 時機 | 作用 |
|---|---|---|
| `scripts/validate-content.mjs` | `npm run build` 前 | 掃到洩漏就中止建置,永遠上不了線 |
| `tests/content-policy.test.ts` | `npm test` | 用反例證明掃描器真的抓得到,不是空轉 |

掃描範圍是 `src/` 與 `public/`,比對真名(含去掉網域後綴的變體)與本機路徑樣式。
**刻意不掃 `scripts/`**——本機真名檔在那裡,掃它等於自我矛盾。

## 2. 指令

```bash
npm run dev              # 開發伺服器
npm test                 # vitest,175 個測試
npm run validate-content # 內容護欄(隱私掃描 + 資料結構),build 會自動先跑
npm run build            # validate-content + astro build
npm run typecheck        # astro check,必須 0 錯誤(CI 硬性 gate)
npm run update-site      # 掃描允許的專案 Git 紀錄,產生 digest(本身不改內容)
npm run pull-data        # 從 data 分支拉 releases.json、download-history.json 到 src/data/
npm run fetch-releases   # 抓 /downloads 與產品頁用的 GitHub Release 下載數與版本,寫 src/data/releases.json
npm run record-history   # 把今天的下載數寫進 src/data/download-history.json(同一天重跑會覆蓋)
```

`dev`、`build`、`validate-content`、`typecheck` 前會自動跑 `pull-data`;離線時沿用上次拉到的副本,
一次都沒拉過就會失敗。後兩支平常由 Actions 執行(見 §3),本機手動跑只改到自己的副本。

沒有 lint。

## 3. 內容工作流

資料驅動,頁面只是呈現層:

- `src/data/projects.json` — 專案卡片、狀態、公開層級、文章關聯
- `src/data/posts.json` — 文章;`src/data/posts.ts` 會用 `?raw` 把
  `src/data/guides/*.md` 的內容**蓋進** 5 篇教學文的 `body`,
  改教學內容要改 markdown 檔,不是改 posts.json 的 body
- `src/data/activity.json` — 跨專案活動;`activity.astro` 自己排序,JSON 順序無所謂
- `src/data/now.json` — 目前動態,版面上限 6 個專案
- `src/data/poe-tools.json` — `/downloads` 頁列哪些工具、各自的下載數口徑(資產檔名 regex)與手動數字。
  Chrome 每週使用者數沒有 API,由人工填 `manual.users.value` + `asOf`;`null` 時頁面顯示「待更新」
- `src/data/products.json` — `/projects/<slug>` 六個介紹頁(PobTools、Poe Market zh、ExileAppraiser、
  PoE 掉落過濾器編輯器、MultiStream Hub、Kumori Music)的文案、統計口徑、截圖路徑,Kumori 另有 `songs`(縮圖從 YouTube 載)。
  過濾器編輯器的 repo 是私有的(本機 `D:\codeproject\FilterBlade`),介紹頁只連到 filter.hsiungshao.com,截圖取自該 repo 的 `out/phase1/`。
  截圖放 `src/assets/products/<slug>/`,副檔名只能是小寫 png/jpg/webp(要和 `src/data/products.ts` 的 glob 一致)。
  段落型別由欄位決定:有 `image` 是圖文交錯、`cards` 卡片格、`table` 表格、`steps` 安裝步驟、`bullets` 條列。
  介紹的內容要跟各 repo 的 README 與版本紀錄同步,過期會誤導使用者(2026-11 改版時三頁都落後好幾版)
- 舊網址 `/poe`、`/poe/<slug>`、`/concepts/*` 由 `astro.config.mjs` 的 `redirects` 轉到新頁,不要刪
- `releases.json`、`download-history.json` — **不在 main,存在 `data` 分支**,`pull-data` 拉到
  `src/data/`(已 gitignore)。`deploy.yml` 的 stats job 每天台灣 04:00 跑 `fetch-releases` →
  `record-history` 後推上 data 分支,再用新資料部署;電腦關著也照常累積。
  下載數是檔案下載次數,不是使用人數——頁面文案要維持這個區分。
  歷史從 2026-10-04 開始累積(GitHub 不提供歷史),`/downloads` 的每日長條圖與「較前日」由它算出。
  Chrome 每週使用者用匯出的 CSV 回填:`pull-data` → `npm run record-history -- --import-chrome-csv <檔> <projectId>`
  → 把 `src/data/download-history.json` commit 到 data 分支並 push(push 要使用者同意)
- `src/data/articles/<slug>.md` — 一般文章的內文,檔名就是 slug,`posts.ts` 會蓋進 posts.json 的 `body`

**新文章一律先以 `draft: true` 加入,人工確認後才發佈。** 開發伺服器上草稿也會顯示並標「草稿」,
方便預覽;正式建置不輸出草稿。

**活動日誌、`now.json` 由本機每日排程、下載數由 Actions 自動更新並推上線**(見 §4.6),這是 2026-10-04
使用者明確選擇的,不需要逐次人工確認。文章不在自動範圍內。

`validate-content.mjs` 裡有一批寫死的內容契約(必備教學文、Kumori Music 的頻道與首發連結、
贊助頁的指定連結)。這些是刻意的——它們是對外承諾過的東西,改動前先確認不是誤刪。

### 中英雙語

中文在原網址,英文在 `/en/`。頁面都在 `src/pages/[...lang]/`,同一份模板出兩種語言;
合併與缺譯檢查在 `scripts/lib/i18n.mjs`,`validate-content` 會跑,所以**缺英文就建置失敗**。

| 改了什麼 | 英文要改哪裡 |
|---|---|
| 頁面上的字 | 該頁的 `en` 物件(`en: typeof zh`,漏 key 由 typecheck 抓);跨頁字串在 `src/i18n/index.ts` |
| `products`、`projects`、`resume`、`poe-tools` 的 JSON | `src/data/en/` 同名檔;依 id/slug 與陣列順序合併,陣列長度要一致 |
| 已發佈文章 | `src/data/en/posts.json` + `src/data/{articles,guides}/en/<slug>.md` |
| 草稿 | 不用;要改成 `draft: false` 時才需要英文 |
| `now.json` | 不改也能建置;`src/data/en/now.json` 的 `zh` 和現在的中文一致才顯示英文,否則英文頁顯示中文 |
| 活動紀錄、GitHub 版本說明、歌名 | 不翻譯 |

- 檢查只抓得到「缺」英文。**中文改了、英文沒跟上不會報錯**(只有 `now.json` 有比對),改內容時兩邊一起改。
- 站內連結在模板裡用 `localePath(href, lang)`,不要寫死 `/xxx`,否則英文頁會跳回中文版。
- 英文內文的 markdown 站內連結要自己寫 `/en/…`;內文逐行檢查,帶中文句讀(。，；)或整行以中文為主就算漏翻
  (括號裡附中文按鈕名、程式碼區塊、日文歌名除外)。
- 取資料用 `productsFor(lang)`、`projectsFor(lang)`、`postsFor(lang)`、`nowFor(lang)`、`resumeFor(lang)`。

## 4. Git Log 同步交接

### 4.1 各檔案的責任

| 檔案 | 責任 | 是否提交 |
|---|---|---|
| `scripts/projects.config.json` | 可掃描的 repo、路徑、狀態與內容政策 | 是 |
| `scripts/.lastrun.json` | 每個 repo 上次完成同步的 commit SHA | 否,已 gitignore |
| `scripts/pending-digest.md` | `update-site` 產生的待審 commit 摘要與下一版基準 | 否,已 gitignore |
| `src/data/activity.json` | 已審核、會顯示在活動日誌的代表性工程進度 | 是 |
| `src/data/now.json` | 「現在進行式」摘要,最多 6 個專案 | 是 |
| `src/data/posts.json`、`src/data/guides/*.md` | 有獨立教學價值時才新增或更新的文章 | 是 |

`.lastrun.json` 只是游標,不是公開內容來源。不要先推進游標再整理內容,否則下一次掃描會把
尚未寫入網站的 commit 當成已處理。也不要把 `.lastrun.json` 或 `pending-digest.md` 強制加入 Git。

### 4.2 每次同步的執行順序

1. 先跑 `git status --short --branch`,保留使用者現有變更,不可用 reset 或 checkout 清掉。
2. 檢查 `scripts/projects.config.json`。公開專案的 `path` 必須指向實際 repo；
   `contentPolicy: disabled` 的專案不會掃描；protected 代號的不存在路徑是刻意的隱私設計。
3. 跑 `npm run update-site`。它只讀 Git 並生成 `scripts/pending-digest.md`,本身不改內容。
   每個 repo 會先 `git fetch origin`,再從 origin 預設分支與本機 HEAD 中挑「包含游標、且游標之後
   commit 最多」的那個來讀(multi-stream 本機停在舊分支、DiscordBot 的 origin/main 停在 4 月,
   兩種都遇過)。digest 每段會寫出實際讀取範圍,例如 `d62d8f4..origin/HEAD`。
4. 閱讀 digest,先用專案名、功能關鍵字與短 SHA 搜尋 `src/data/activity.json`,排除已發布內容。
5. 每個專案挑 1-3 則具有代表性的進度。把同一功能的一組 commit 合併為一則活動,
   不要把每個 commit 逐筆倒進頁面；保留實際相關的 7 字元短 SHA。
6. 更新 `activity.json`；只有仍在進行或維護中的重點專案才更新 `now.json`,且最多 6 個。
   只有能提供完整安裝、使用或工程決策脈絡時才建立文章,新文章一律先設 `draft: true`。
7. 完成內容審核後,才把 digest 最下方的 `nextLastrun` **原樣**寫入 `scripts/.lastrun.json`。
8. 再跑一次 `npm run update-site`。所有可讀 repo 應顯示「無新 commit」；若仍有新紀錄,
   重新檢查游標是否完整複製,不要直接手改 SHA 猜測。
9. 依序跑 `npm test`、`npm run validate-content`、`npm run typecheck`、`npm run build`,全部要過。

### 4.3 指令輸出的判讀

- `無新 commit`:該 repo 的基準已追上讀取的 ref(origin 預設分支或本機 HEAD)。
- `游標不在 origin/HEAD 上,讀本機 HEAD`:該 repo 的開發在本機分支上(例如 DiscordBot),屬預期。
- `fetch origin 失敗,只用本機資料`:離線或沒有權限,這次只看得到本機已有的 commit。
- digest 出現「已達 maxCommitsPerRun 上限」:這段可能不完整,照提示的 `git log` 讀完整範圍再寫活動。
- `略過(內容更新已停用)`:預期行為,例如已封存的 `poe-build`。
- `略過(非 git repo)`:protected 代號屬預期行為；若是公開專案,代表路徑不存在、不是 repo，
  或 repo 已搬動,要先查出正確路徑再更新 config,不可直接宣稱已同步。
- `同步基準失效，有限回溯最新 commit`:舊 SHA 已不在目前歷史中,通常是 rebase、force push
  或 repo 搬移。程式會限制在 `maxCommitsPerRun` 筆,避免把整段歷史重新灌入；仍須人工去重。
- Git 顯示 `detected dubious ownership`:只對該 repo 使用
  `git -c safe.directory=<絕對路徑> -C <絕對路徑> ...`,不要寫入全域 safe.directory。

### 4.4 活動內容規格

`activity.json` 的每一則內容使用以下結構：

```json
{
  "date": "YYYY-MM-DD",
  "project": "PobTools",
  "tier": "personal",
  "summary": "以使用者看得到的成果為主，補上關鍵工程方法與必要限制，避免只改寫 commit 標題。",
  "tags": ["release", "tooling"],
  "commits": ["abcdef1"]
}
```

- `date`:單一功能採實際 commit 日期；合併多筆時採該組最新一筆日期。
- `project`:使用網站既有名稱,例如 `PobTools`、`Poe Market zh`、
  `Awakened PoE Trade-zh-TW`、`個人網站`,不要直接沿用資料夾名造成前台名稱分裂。
- `tier`:個人／公開專案用 `personal`；去識別化客戶案例才用 `protected`。
- `summary`:繁體中文約 40-80 字,優先寫「完成什麼、怎麼做、解決何種限制」；
  不寫無法從程式碼或 commit 驗證的效能數字、使用者數量或發布狀態。
- `tags`:2-4 個穩定分類即可,避免把每個技術名詞都列成標籤。
- `commits`:只放支撐這則摘要的真實 7 字元短 SHA；同一 SHA 不應重複形成等義活動。

`now.json` 不是完整 changelog。它只保留目前最重要的 6 個進行中／維護中項目，狀態文字
應描述現在正在處理的方向，不要把單次 commit 清單貼進去。AI Music 對外名稱為
`Kumori Music`,目前視為 active；頻道與首發歌曲連結受內容驗證器保護,不可在同步時誤刪。

### 4.5 專案與隱私邊界

- 各專案 repo 的實際路徑以 `scripts/projects.config.json` 為準,這份文件不重複列。
- `Awakened PoE Trade-zh-TW` 已於 2026-10-10 封存(`contentPolicy: disabled`),不再掃描。
- `PobTools`(config 的 `Pob2`)於 2026-12-10 宣告停止更新,改為 `archived` + `contentPolicy: disabled`,
  不再進 `now.json`;首頁 featured 與首屏下載按鈕改為 ExileAppraiser。
- `poeMarketTranslate` 的前台名稱固定寫 `Poe Market zh`。
- `ai-Music` 若輸出為非 Git repo,先驗證實際位置,
  不可因 config 有一列就聲稱已讀取其 Git 歷史。
- protected 專案的真實路徑與名稱不得放進這個公開 repo。若另有授權來源提供其變更，
  必須先去識別化,只整理可複用的技術決策,再以 `tier: protected` 寫入活動。
- Git Log 只能證明程式變更,不能單獨證明功能已部署、公開發布或使用者已可取得；
  這類措辭需要 release、部署紀錄或使用者明確資訊佐證。

### 4.6 每日排程(Claude 桌面版)

排程任務 `myweb-daily-site-update`,每天 08:00(本機時間)在主 checkout(非 worktree)
執行,完整指令存在使用者家目錄的 `.claude/scheduled-tasks/myweb-daily-site-update/SKILL.md`。流程:

1. 只在 `main`、工作區乾淨時才動手,先 `git pull --ff-only`;不符合就中止回報。
2. 照 §4.2 跑 Git Log 同步,寫 `activity.json`(必要時 `now.json`),推進游標;AI Music 從
   Obsidian 的 `Change Log.md` 取新條目。不建立或修改文章。
3. `npm test`、`validate-content`、`typecheck`、`build` 任一失敗就不 commit。
4. 有變更才 commit(`chore: daily site update YYYY-MM-DD`)並 `git push origin main`,
   被拒就中止,不 force push、不 rebase。push 會觸發 `deploy.yml` 部署。

排程只在 Claude 桌面版開著時執行,關著時會在下次開啟補跑。下載數不歸這個排程管(2026-10-14 起):
`deploy.yml` 的 04:00 stats job 負責寫 data 分支,電腦沒開也會累積。
repo 連續 60 天沒有活動時 GitHub 會停用排程,bot 推 data 分支算不算活動文件沒寫清楚;
`/downloads` 出現「MM-DD 較 MM-DD」代表歷史停更了,先去 Actions 頁看排程是不是被停用。

## 5. 已知狀況

- **型別檢查是硬性 gate**:2026-10-04 刪掉舊版首頁殘留的死碼(HeroSection、AboutSection、
  three/HeroScene、three/SkillSphere、react/FeaturedProjects)後,`astro check` 歸零,
  CI 的 typecheck job 拿掉了 `continue-on-error`。新增任何型別錯誤 PR 就會紅。
- **首頁「作品」的大卡由 `projects.json` 的 `featured` 決定**。`src/components/Home.astro`
  取 featured 中**依陣列順序**第一個有 release 快照、也有介紹頁的專案(目前只留 ExileAppraiser 與 ai-music 是 featured)。
  要換首頁展示什麼就改資料,不要回頭在 astro 裡寫死專案名——2026-10-02 之前那段
  是寫死的,導致改 `featured` 完全沒有效果。找不到可用的 featured 專案時建置會直接失敗。
- **2026-12-16 工作室感改版**(設計稿 https://claude.ai/artifact/5bJci4LQ7hj7EivhNYRxdf):首頁改成作品集加「談合作」,
  合作文案不寫價格(接案條件還沒定)。不在本站的網站(過濾器編輯器 filter.hsiungshao.com、multistreaming.org、
  Kumori YouTube)集中在 `src/i18n/index.ts` 的 `externalSites`,頁首、頁尾、首頁共用。
  活動熱度圖是 `ActivityHeatmap.astro`,週數由 `weeklyCounts()` 從 activity.json 算。
- **全站只有一份樣式** `src/styles/site.css`(2026-11-06 第二階段後):沒有 Tailwind、沒有 global.css。
  檔頭有一段最小重設,取代原本的 Tailwind preflight;新元件的間距請寫在元件上,不要依賴瀏覽器預設。
  篩選按鈕共用 `src/components/FilterScript.astro`(data-filter-group / data-filter / data-filter-item)。
- **中文長標題要手動斷行**:CSS 沒辦法對中文斷詞,`.h1` 是 `white-space: pre-line`,
  在資料或模板的標題裡放 `\n` 指定斷點,不然會把「繁中」「直播」這類詞拆在兩行。
- **verify skill 有兩份**:主 checkout 的 `.claude/skills/verify/` 仍是舊選擇器(`a.guide-lead`、`article-body`),
  改版後要換成 worktree 裡更新過的版本(`a.post-row[data-tags=guide]`、`article.prose`),
  worktree session 不能寫主 checkout 的 `.claude/`。
- **導覽列不要把 `position: fixed` 的東西放進 header**:header 有 `backdrop-filter`,
  裡面的 fixed 元素會改以 header 為基準,手機選單曾因此變成 0 高。
- **CI 分兩條**:`ci.yml`(PR 進 main 時跑 validate + test + build + typecheck)與
  `deploy.yml`(push main 後建置並部署;排程與手動觸發時先跑 stats job 寫 data 分支)。

## 6. 本機環境陷阱

Windows 11 + PowerShell 5.1 + Git Bash:

- **含中文的檔案一律用 Write/Edit 工具寫**,不要用 PowerShell 的
  `Get-Content` + `-replace` + `Set-Content`(PS5.1 會用 cp950 解讀無 BOM 的 UTF-8,
  中文全毀且不可逆),也不要用 Bash heredoc(會把 `\\` 折成 `\`)。
- **驗證建置不要 pipe**:`npm run build | tail` 會讓失敗的退出碼被 tail 的 0 蓋掉。
  要縮短輸出就先導檔再 tail,或用 `${PIPESTATUS[0]}` 取真實退出碼。

## 7. 測試邊界

測試基線只涵蓋機器能穩定判定的事:內容護欄、資料層不變式與純函式(產品資料驗證、版本說明拆段、每日長條圖)。
**版面、互動與視覺不在此列**,改到那些東西要在瀏覽器實際看過才算完成。

不要為了覆蓋率補測試。新增測試前先問:這條測的是「改壞了會出事」的東西嗎?
