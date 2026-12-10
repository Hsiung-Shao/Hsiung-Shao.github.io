> **PobTools is no longer updated as of December 2026.** Watching Solved Exile over the past few days, it simply updates too fast, and it should support Traditional Chinese almost everywhere, so I can't think of a reason not to use it. I recommend switching to [Solved Exile](https://solvedexile.com/). Released versions can still be installed by following this guide, but they will not follow new leagues or POB updates.

## What PobTools does for you

If you play Path of Exile and plan builds in Path of Building (POB), you have probably run into this: translation tools often break as soon as POB updates. PobTools is what I made for that.

It is a Traditional Chinese localization launcher for POB on Windows, and it works with both PoE1 and PoE2. Translations and fonts are injected from the outside at launch, and **the POB files on your disk are never modified**, so POB's own updates keep running and the translation does not break with them.

The translation data is compiled from the text in the official game client, roughly 100,000 English–Chinese pairs. The launcher also comes with a few small tools: a translation editor, an item filter editor, Atlas strategy, a timeless jewel calculator and a search string generator.

## What you need before installing

- Windows 10 or 11.
- Path of Building Community itself. PobTools **does not include POB**, so download it separately:
  - PoE1: [latest Path of Building](https://github.com/PathOfBuildingCommunity/PathOfBuilding/releases/latest)
  - PoE2: [latest Path of Building PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases/latest)
  - A POB folder you have already installed also works as it is.
- Download **`PobTools-<VERSION>.zip`** from [PobTools Releases](https://github.com/Hsiung-Shao/PobTools-zh/releases/latest).

You will see three kinds of files on the Releases page. For a first install you only need the first one:

| File | What it is for |
|---|---|
| `PobTools-<VERSION>.zip` | The full package for a first install |
| `PobTools-update-<VERSION>.zip` | Used by the program's auto-update. **It contains no translation data**, so downloading it by hand gets you a POB with no Chinese |
| `PobTools-Data-<NUMBER>.zip` | Translation data only, found in the releases tagged `data-<NUMBER>` |

## How to use it: install and first launch

1. Extract `PobTools-<VERSION>.zip` to a permanent location, for example `D:\PobTools\`. Do not open it from inside the archive.
2. After extracting you should see `pob-zh.exe` and the `engine`, `Data` and `Fonts` folders.
3. Put your POB folder next to `pob-zh.exe`. The folder can have any name; it is found as long as it contains `Launch.lua`.
4. The PoE2 POB folder name needs to contain `PoE2`, for example `PathOfBuildingCommunity-PoE2-Portable`, otherwise the launcher treats it as PoE1.
5. Double-click `pob-zh.exe`. Each game version it detects gets its own row, with the POB version number beside it.
6. Press "Launch" on the row you want, and POB opens in Traditional Chinese.

Once everything is in place it looks roughly like this (folder names are only examples):

```text
D:\PobTools\
|-- pob-zh.exe
|-- engine\
|-- Data\
|-- Fonts\
|-- PathOfBuildingCommunity\                <- PoE1 POB
`-- PathOfBuildingCommunity-PoE2-Portable\  <- PoE2 POB (skip it if you do not play it)
```

If you only play one game, put in only that one. You can also drop `pob-zh.exe` together with `engine`, `Data` and `Fonts` straight into the POB folder (same level as `Launch.lua`), but placing them side by side is easier to keep tidy.

![PobTools launcher](/images/guides/pobtools/pobtools-launcher.png)

*The launcher lists the POB installs it found. You can switch the interface language and font at the bottom.*

## How to check that the translation worked

On the first launch, check these three things:

1. POB's tabs, buttons and tooltips are in Chinese, with no empty boxes or garbled characters.
2. The search box of the unique and base type databases on the items page finds things when you type Chinese, and English search works too.
3. Copy an item from a Traditional Chinese game client and paste it where POB creates a custom item. It parses normally.

![Traditional Chinese POB launched by PobTools](/images/guides/pobtools/pobtools-pob-main.png)

*Translations are only applied at runtime. Not a single file in the POB folder has been touched.*

## Updates: the program and the translations are separate

**Translation data** has its own release line (`data-1`, `data-2`…). The program checks and applies it by itself, so you do not have to do anything. The current translation data version is shown at the bottom of the Settings page. If you edit translations yourself and do not want them overwritten, set "Automatically update translation data" on the Settings page to "No". You will still be notified when there is new data, and you can press "Apply once now" when you want it.

**The program itself** checks once a day in the background. When there is a new version, an orange "New version" appears in the top right. It only downloads, replaces and restarts after you click it; if any step in between fails, it rolls back to the old version. If clicking every time is a hassle, tick "Install new versions at startup" under "Program updates" on the Settings page. It only acts right after you open it, before you have opened POB or any tool.

If you want to try new features early, tick "Join the beta (early builds)". Unticking it later does not downgrade you; it waits for the stable release to catch up and then updates as usual.

To replace the translation data by hand: find the `data-<NUMBER>` release in Releases, download `PobTools-Data-<NUMBER>.zip`, and copy the whole `Data` folder inside it over the one in your install directory. `Data\translations_version.json` has to be overwritten too. Without it the program thinks it has not been updated.

Your `pob-zh.ini`, your `PobTools\` folder and POB itself are not touched by updates.

If your network has trouble reaching GitHub, you can enter an HTTP proxy under "Network" on the Settings page. Leave it empty and it follows the system proxy automatically.

## Language, fonts and appearance

- **Interface language**: at the bottom of the launcher you can switch between Traditional Chinese, Simplified Chinese, 한국어 (Korean) and English. Korean mainly uses the translations from the official game files. About 80% of POB's own interface is translated, and the rest shows in English.
- **Fonts**: the font menu at the bottom lists every `.ttf` in `Fonts\`. To use your own font, drop a static TrueType font into `Fonts\` and reopen the launcher. A variable font has to be converted to a single weight before it can be read. The default is Noto Sans TC.
- **Launcher size**: under "Interface" on the Settings page you can adjust the font size (14–26 px). You can also resize the window by dragging its edges, and it remembers the size when you let go. Neither affects POB itself.
- **POB appearance**: on the "Appearance" tab you can adjust the opacity of POB's panels, change the background image and add a frosted effect, with separate settings for PoE1 and PoE2. Background images go in `PobTools\Backgrounds\`, and updates do not overwrite them.

## Included tools

All of these open from the toolbar at the top of the launcher. Each is its own window, and you can have several open at once.

- **Translation editor**: if a translation looks off, search for the entry by its English original and edit it directly. Saving writes it back to `Data\<game>\<locale>\*.json`, and it takes effect the next time you open POB. If you plan to maintain your own translations long term, remember to turn off "Automatically update translation data", or back up `Data` before updating.
- **Item filter editor**: a three-column `.filter` editor. The rule list is on the left, conditions and styles are in the middle, and adding new ones is on the right. Sounds are managed on a separate tab. The interface is in Chinese, but the output file is still in the English format the game reads.
- **Atlas strategy**: plan your atlas passive tree. Click a node and it fills in the shortest path for you, and the stats on the right can be searched in Chinese or English. You can save several plans and export JSON or a `PTAT1|...` share code for friends. When a new league starts, press the update button on the toolbar to fetch the new atlas tree.
- **Timeless jewel calculator**: choose the jewel type and faction, enter a seed or conditions, and it lists the affected nodes. The search box accepts Chinese, and it can directly generate trade site links for the international or Taiwan realm.
- **Search string generator**: similar to poe.re. Pick the game and item list, tick the mods you want to find, and it builds the regular expression for the in-game search box, ready to copy with one click. Combinations you use often can be saved as bookmarks.

![PobTools item filter editor](/images/guides/pobtools/pobtools-filter.png)

*The filter editor splits rules, current settings and things you can add into three columns.*

![PobTools Atlas strategy](/images/guides/pobtools/pobtools-atlas.png)

*Atlas strategy calculates the bonuses of your current path live, and you can save multiple plans and share codes.*

## FAQ

### It says "No POB detected"

First check that the POB folder is at the same level as `pob-zh.exe` and that it contains `Launch.lua`. The PoE2 folder name needs to contain `PoE2`. If several folders match, the one with the official name is used first; otherwise they are sorted by name and the first one is taken.

### The interface shows empty boxes or no Chinese

Check whether `Fonts\NotoSansTC-Regular.ttf` was missed during extraction. The other possibility is that you downloaded `PobTools-update-<VERSION>.zip` by hand. That package has no translation data, so download the full package instead.

### Blocked by antivirus

I have not bought a Windows code signing certificate for PobTools. Together with the fact that it auto-updates and patches POB's scripts in memory, some antivirus software flags it by mistake through heuristic rules. Download only from GitHub Releases, then you can compare against the `SHA256SUMS-<VERSION>.txt` attached to the release:

```powershell
Get-FileHash .\PobTools-<VERSION>.zip -Algorithm SHA256
```

You do not need to check auto-updates yourself: before installing, both the program and the translation data have their signatures verified against a public key compiled into the executable, and they are not installed if verification fails. That only proves the update really was published by me, though. It is not the same thing as Windows code signing, so antivirus false positives still cannot be avoided completely.

### Chinese search stopped working after a POB update

The Chinese interface is generally not affected. Chinese item search is patched in memory, and if a new POB version removes that spot, it automatically falls back to English search. Update PobTools to the latest version first, and if it still does not work, tell me your POB and PobTools versions.

### POB freezes or crashes

At the bottom of the Settings page there is "Open the problem log folder", which opens `PobTools\logs\`. When POB or the launcher freezes for more than 20 seconds, or closes suddenly, a record is left there. Attaching that day's files to your report helps the most; they contain nothing from your builds. Also, the launcher will not close a frozen POB for you, because it may just be working on a long calculation, and force-closing it would lose any build you have not saved.

## Boundaries

PobTools is an unofficial fan tool and has no connection to Grinding Gear Games or Garena. It only interacts with the POB calculator. It does not inject into the game, does not read or write game memory, and does not modify game files. The code is MIT licensed, and the copyright of the game data belongs to Grinding Gear Games. If you have problems or want to request a feature, come find me in the [Discord community](https://discord.gg/6VamPQb8nC).
