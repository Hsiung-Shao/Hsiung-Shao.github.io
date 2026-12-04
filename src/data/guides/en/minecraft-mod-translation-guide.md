## What this tool does for you

The most common problem when playing modpacks is a pile of mods with no Chinese and a quest book full of English. The Minecraft MOD translation tool scans the mods and config data in a modpack and produces a Traditional Chinese resource pack for you. It can translate:

- `assets/*/lang/en_us.json` inside JARs.
- Language files in folders such as `config` and `kubejs`.
- FTB Quests `en_us.snbt` language files.
- Text such as `title` and `description` written directly on quests in FTB Quests chapters.

Translation can use a local model through LM Studio / Ollama, the free Google Translate endpoint, or another OpenAI-compatible API. Regular Windows users only need to download one executable, with no Python to install.

![Main screen of the Minecraft MOD translation tool](/images/guides/minecraft/00-app-overview.png)

*Translation source and folders are set on the left; analysis, progress and logs are on the right.*

## Before you start: prepare and back up

1. Download `MinecraftTranslate.exe` from [Minecraft MOD translation tool Releases](https://github.com/Hsiung-Shao/minecraftTranslate/releases/latest).
2. Find the modpack's Minecraft instance folder and confirm that it has folders such as `mods`, `config` and `resourcepacks`.
3. **Back up `config/ftbquests/quests/` first**. Translations of ordinary mods are written to a new resource pack, but text in FTB Quests chapters is changed directly in the original SNBT files.
4. Decide which kind of translation to use: if you have no suitable graphics card or just want to get going quickly, choose Google Translate; if you care about keeping data on your own computer and want more accurate terminology, choose LM Studio.

Windows SmartScreen may warn you because the executable is not signed. Download only from the project's Releases, confirm the source, then decide whether to run it.

## Usage A: Google Translate

Google Translate needs no API key and no dedicated graphics card, and is the quickest way to start.

1. Open the tool and switch to the Connection tab (連線).
2. For the provider, pick the free "Google Translate" option, and leave the API URL and key empty.
3. Press the test connection button (測試連線) and confirm that the status is success.
4. Switch back to the Translate tab (翻譯), press the folder button and select the modpack's `mods` folder.
5. The tool tries to set the output to `resourcepacks` of the same instance automatically; check the path so you do not write into a different modpack.
6. Choose Traditional Chinese `zh_tw` as the target language.
7. Press the Analyze button (分析) first and see which JARs, folder sources and FTB Quests were found, and how many strings there are to translate.
8. To translate everything, press the start translation button (開始翻譯); to translate only part, press the select mods button (選擇模組), tick what you want, then press the button that starts translating the selected mods (開始翻譯選定模組).
9. When it finishes, confirm that `ModTranslation_zh_tw.zip` is in the output path.

The free Google endpoint has rate limits. The tool adds a delay between requests, but you may still be blocked temporarily. If you get errors, stop for a few minutes before continuing instead of retrying over and over.

## Usage B: local model with LM Studio

A local model needs no API key and the text being translated is not sent outside, but you need enough RAM and video memory. With 8GB VRAM you can start with a Q4 quantisation of Qwen3 8B; with 12GB VRAM, consider Qwen3 14B Q4.

### 1. Install and download a model

1. Install the desktop app from [LM Studio](https://lmstudio.ai/).
2. Open Discover on the left and search for `Qwen3 8B` or `Qwen3 14B`.
3. Choose the GGUF format, and do not pick a VL or Coder version.
4. For a first try I suggest `Q4_K_M`; if LM Studio shows Full GPU Offload Possible, you have enough video memory.
5. After downloading, go to the Developer page.

![Downloading a Qwen3 model in LM Studio](/images/guides/minecraft/01-download-model.png)

*Q4_K_M is usually a good balance between model size, speed and quality.*

### 2. Start the local API

1. On the Developer page, switch Status to Running.
2. Confirm that Reachable at shows an address; the default is `http://localhost:1234`.
3. Press "Load Model" and choose the model you just downloaded.
4. Wait until the log shows that the model has loaded. If you see CUDA0 or GPU offload, the graphics card is doing most of the work.

![LM Studio Developer server](/images/guides/minecraft/02-developer-server.png)

*The server has to stay Running, and do not close LM Studio while translating.*

### 3. Turn off Thinking and set Context

After the model loads, in the parameter panel on the right:

- Set Context Length to at least `8192`.
- **Be sure to turn off Enable Thinking**. Translating string by string needs no reasoning at all; leaving it on can make it 10 to 20 times slower, and the model may mix its thinking into the translation.
- Leave System Prompt empty. The translation tool supplies its own prompt.

![LM Studio model parameters](/images/guides/minecraft/05-model-ready.png)

*Turning off Enable Thinking is the setting with the biggest effect on speed.*

### 4. Connect the translation tool to LM Studio

1. Go back to the Connection tab of the Minecraft translation tool.
2. For the provider, pick the local "LM Studio" option (本機).
3. Confirm that the API URL is `http://localhost:1234/v1`.
4. Press the test connection button. On success it lists the available models and the one currently loaded.
5. Go back to the Translate tab, select `mods`, the output folder and `zh_tw`, and run an analysis first.

If the model runs on another computer on your local network, turn on Serve on Local Network in LM Studio and change the URL to that machine's IP, for example `http://192.168.1.100:1234/v1`. Only do this on a local network you trust.

## Analyze, select mods, then translate

Analyze only scans. It does not call a translation service or change any file. When it finishes you see the number of sources and the total string count:

1. First confirm that the `mods` path is the right instance.
2. Check whether language files in folders and FTB Quests were found.
3. With the select mods button you can exclude mods that already have good Traditional Chinese, that you do not need for now, or that have a frightening number of strings.
4. Once translation starts you can pause or cancel; cancelling does not delete translations already written to the cache.
5. The progress bar shows cache hits and strings actually sent for translation separately.

It is fine if translation is interrupted halfway. Just reopen the program and run it again. `translation_cache.db` remembers identical strings that were already translated and reuses them next time.

## Choosing performance settings

You can start with the auto-configure by VRAM detection button under Advanced (進階 → 偵測 VRAM 自動設定), then adjust gradually depending on how stable it is:

| VRAM | Context | Batch | Workers |
| --- | ---: | ---: | ---: |
| Under 6GB | 4096 | 8 | 1 |
| 6–12GB | 8192 | 15 | 2 |
| 12–24GB | 16384 | 20 | 2 |
| 24GB and above | 32768 | 30 | 3 |

If batches time out, lower batch to 10 first; if you run out of memory, lower Context or Workers. More Workers is not necessarily faster: if the model backend can only handle one request properly at a time, running in parallel just leaves everything waiting.

## Installing the resource pack in the game

1. When translation is done, open the output folder.
2. Confirm that `ModTranslation_zh_tw.zip` sits directly in that instance's `resourcepacks`.
3. Open Minecraft and go to "Options → Resource Packs".
4. Move `ModTranslation_zh_tw` to the selected list.
5. I suggest placing it above other mod translation packs so that it has higher priority.
6. In game, check item names, interfaces and descriptions; some mods only reload language data after a game restart.

The output ZIP contains an auto-detected `pack.mcmeta` and each mod's `assets/<namespace>/lang/zh_tw.json`. Do not unzip it and then wrap it in an extra folder, or Minecraft may not recognise it.

## Take special care with FTB Quests

FTB Quests is handled in two ways:

- `en_us.snbt` language files: `zh_tw.snbt` is created in the same folder.
- Text written directly in chapter files: `config/ftbquests/quests/chapters/*.snbt` is modified directly.

The second one is not an override through a resource pack; the original files really are changed, so you must back up first. A modpack update may also overwrite your changes; compare with the backup before and after updating, and translate again if needed.

## Existing translations, merging and the cache

The tool reads the ZIPs already in `resourcepacks`, compares existing `zh_tw` entries one by one and translates only what is missing. Merge mode does not overwrite old translations, which suits filling in a modpack gradually.

- `translation_cache.db`: the shared cache of translated strings. Delete it only when you want to retranslate everything.
- `logs/translation_YYYYMMDD_*.log`: the full run log.
- `logs/issues_YYYYMMDD_*.log`: warnings and errors; send me this first when reporting a problem.

After you change the terminology dictionary, the old cache may still return earlier translations. If you are sure you want the new terms applied, back up first, then delete the related cache entries or the whole `translation_cache.db` and retranslate.

## FAQ

### The LM Studio connection test fails

Confirm that Status on the Developer page is Running, a model is loaded and the URL ends in `/v1`. If the model is on another computer, also check the firewall and Serve on Local Network.

### Translation is very slow, or the output includes the thinking process

Turn off Enable Thinking and confirm that GPU offload is on. Running a large model on the CPU is very slow; if necessary, switch to a smaller model or use Google Translate.

### Batch translation times out

Lower Batch to 10, step Context down one level and set Workers to 1. Try a few mods until it is stable, then process the whole pack.

### Mods that were already translated are sent for translation again

Confirm that the old resource pack ZIP is in the `resourcepacks` of the current instance and that the language code inside is also `zh_tw`. Also check that the output path does not point to another instance.

### The resource pack does not show up in the game

Confirm that the ZIP is in the correct `resourcepacks`, that `pack.mcmeta` is directly in its root and that it is enabled in the game's resource pack menu. If you changed game version, run the tool again so it produces a pack format that matches the current version.

### Translation quality is inconsistent

Narrow down to a single mod to test the model and terminology before processing the whole pack. Local models follow prompts and terminology better, but different batches can still differ; Google Translate is more consistent, but usually weaker with game context and proper nouns.
