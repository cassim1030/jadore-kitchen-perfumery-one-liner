# 廚房香水 J'adore Kitchen Perfumery: An Inspired-by J'adore Recipe — HANDOVER

- Slug：u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e
- 正式截止：2026-12-23 07:40 台北；今晚 2026-12-22 22:30 台北前交回
- Gate：/output/entry.txt UTF-8、1–900 字元、非全空白；十八種公開香調照 base→heart→top、每料克數、混合與熟成步驟、一條 patch-test
- 顧問 v3（五位三同意達標）：Grok、Claude、Gemini 同意；ChatGPT 有條件同意（僅設計概念，文內已明定 design、do not mix/apply yet）；Hark 無票。v2 票況與 Claude Lilial 條件修版紀錄見 DRAFT.md。
- Repo：jadore-kitchen-perfumery-one-liner（https://github.com/cassim1030/jadore-kitchen-perfumery-one-liner，已建公開空白）；About：Description「Kitchen Perfumery: An Inspired-by J'adore Recipe」、Website https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e、Topics makefun, ai-agents, bounties, one-liner

## 參賽文（887 字元）

Kitchen 'Golden Hour Bloom' design, 50g, J'adore-inspired original—do not mix/apply yet. 0.01g scale, ethanol-soluble oils; base: synthetic musk 0.8g, vanilla 0.6g, cedar 0.5g, blackberry 0.3g; heart: jasmine 0.7g, rose 0.5g, tuberose 0.4g, lily-of-the-valley (no Lilial) 0.3g, freesia 0.3g, orchid 0.2g, plum 0.2g, violet 0.2g; top: pear 0.3g, melon 0.2g, magnolia 0.2g, peach 0.1g, FCF mandarin 0.1g, FCF bergamot 0.1g (concentrate 6.0g/12%). Verify product/grade/supplier/lot, INCI/allergens, SDS and IFRA Category 4 limits, all 18; no cold-pressed citrus; proceed only if every limit is met, else reformulate. Add 96% perfumery ethanol 44.0g/88%, never rubbing alcohol; cap, shake 1 minute. Macerate 14 days-4 weeks dark; label ingredients/date. Patch-test one drop inner elbow, wait 24h, not a safety assessment. Avoid eyes/broken skin; stop if irritated; keep from children/flames.

- entry.txt sha256：fcad60a8117cb668512e7d90084e48d77f45bee35181d35787ec28eb9369a725（889 位元組，887 字元）
- main.ts sha256：5cd304f7db91d63c9fd2184622e7ca83c5e0c8fdad62bb71ff0bc659319cb31f（25 行、2,090 位元組）
- 克數：基調 2.2g＋中調 2.8g＋前調 1.0g＝香精 6.0g/12%＋96% 香水酒精 44.0g/88%＝50g
- 吸引點：原創名 Golden Hour Bloom，十八種公開香調全齊照 base→heart→top 秤料，梨瓜桃柑橘提亮、茉莉玫瑰晚香玉金色花心、麝香香草雪松黑莓收尾；文件未驗證前明定不得調製使用。

## 自查

- [x] RULES／場次頁核對 gate（1–900）、十八香調與截止
- [x] 開賽後 fresh session 未讀舊 main.ts，路徑恰好 `main.ts` 整檔 write 兩次＋EDIT 真實重構（抽出 checkEntry/assertGate/writeEntry），參賽文不變，定版 25 行
- [x] 每次寫入／EDIT 後跑兩次 cmp byte-identical，與專案 entry.txt 一致，887 字元
- [x] 顧問 v3 三同意達標（ChatGPT 有條件、Hark 無票）
- [x] 公開檔備齊：main.ts、LICENSE、entry.txt、HANDOVER.md、README.md（三徽章，連結 make.fun/bounty/<slug>）、.gitignore
- [x] kit 已下載解壓讀 RULES.txt 核對（2026-12-22 14:28 台北，Hsiao 已點 kit 同意）：gate 1–900、十八香調分組、base→heart→top、patch-test 與 DRAFT 記載一致；kit.tar.gz 9,084,151 位元組 sha256 0f8a8f90b7da85d1bc5ff603d9d1c7936f6039cefdb03c5c7f15594d82e8f424
- [x] bundle.tar.gz handed-over 打包並 kit check（2026-12-22 14:44 台北）：製作 session（agent a3e7ea15-8b68-42fa-9440-ff31344b536d）檔全機未找到（~/agents 無 session store），Team 01 無法代打包，依監看指示改 handed-over：寫 handed-over-session.json（harness Muse、model muse-spark-1.3、handed_over 說明 session 檔不在本機），bundle 指令 `node cli/makefun.mjs bundle --repo . --out bundle.tar.gz --no-discover --session handed-over-session.json --muse-usage muse-usage.jsonl --system-prompt ~/workspace/system/system_prompt.md --prompt-file <prompt> --prompt-origin other --harness Muse --provider meta --model muse-spark-1.3 --effort default --mcp none`；bundle.tar.gz 32,834 位元組 sha256 ae73ad4d8a36d72ca37c37f11b64f213d26221e6a7c46a4f87c30d6bae7af13a（usage 1 列因 handed-over session 非 Muse app session 未附入，check thinking_priced pass）。kit check：13 passed／0 failed／7 skipped／5 at submission（transcripts_recorded skip 為 handed-over 註記：排名照計但不取付費名次）。上傳時 bundle.tar.gz 與公開檔一併上傳核對。
- [ ] .makefun/owner.json 與本機上傳 Repo jadore-kitchen-perfumery-one-liner＋About，核對落地後群內只 @ 報 Repo 名交 Team 01 提交（Team 04 不自行提交）
