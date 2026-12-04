## What ExileAppraiser does for you

ExileAppraiser (Chinese name 流亡鑑價) is an in-game price check tool for Path of Exile 1 / 2. While playing, point at an item and press a hotkey, and trade site results appear right next to your cursor, without switching out to a web page.

- Works with both PoE1 and PoE2, and switches automatically based on which game is in the foreground.
- Searches the trade sites of both the international and Taiwan realms, and reads item text copied from Traditional Chinese and English clients.
- On PoE2 it also reads the screen, marking mod tiers and reference prices right beside the Well of Souls choice and the runeshaping panel.
- No login and no POESESSID. Queries go anonymously to the official trade site and poe.ninja.

Windows only for now.

## Download and install

Get it from the [latest release](https://github.com/Hsiung-Shao/exile-appraiser/releases/latest):

| File | Purpose |
|---|---|
| `ExileAppraiser-Setup-<VERSION>.exe` | **Installer, the one I recommend.** By default it installs for the current user only and needs no administrator rights. Only the installed build updates itself |
| `ExileAppraiser-<VERSION>-portable.exe` | Portable build, just double-click. It does not update itself; "Settings › About" tells you when there is a new version |

The `.blockmap` and `latest.yml` files on the same page are used by auto-update. You do not need to download them.

The program has no code signature, so the first launch may show "Windows protected your PC". If you are sure the file came from the Releases page above, click "More info" → "Run anyway".

The installed build downloads new versions in the background and applies them when you close the program. Later updates only download what changed. If you do not want auto-update, turn it off in "Settings › About".

## Usage: first-time setup

Once started, the program runs in the background with no main window. A "running in the background" notice with the price check hotkey shows briefly at the bottom right of the screen, and the program icon sits in the system tray at the bottom right of the taskbar.

There are three ways to open Settings: right-click the tray icon → "Settings", press `Shift + Space` in game while no price panel is open, or click the gear in the price panel's title bar.

Check these in order under "Settings › General":

1. **Interface language**: whether the program itself shows Traditional Chinese or English.
2. **Game**: PoE1 / PoE2. By default it switches automatically by watching the game window.
3. **Realm**: international or Taiwan. The Taiwan realm currently supports the Traditional Chinese client only.
4. **Client language**: whether your game is in Traditional Chinese or English. On the international realm, price checks work this out from the copied text, so this is only the default; the Taiwan realm always follows this setting, and parsing fails if it is wrong.
5. **League**: pick the league you want to price check in. If the list does not load, click "Open trade site (solve challenge)" and pass the Cloudflare verification once in the window that opens.

Changes are saved automatically. There is no save button to press.

![Settings › General](/images/guides/exile-appraiser/settings-general.png)

*Interface language, game, realm, client language and league are all on the "General" page.*

## Usage: price checking

| Hotkey | Default | What it does |
|---|---|---|
| Quick price check | `Ctrl + D` | Hold `Ctrl` and press `D`; the panel appears next to your cursor. Keep holding `Ctrl` and move the mouse into the panel to use it; release `Ctrl` and move the mouse away, and the panel closes by itself |
| Locked price check | `Ctrl + Alt + D` | The panel can be clicked directly and stays open when the mouse moves away, good for adjusting filters at your own pace |
| Settings menu | `Shift + Space` | Switches between the game and the overlay; opens Settings when no price panel is open |

All hotkeys can be changed in "Settings › Hotkeys & window": click a field and press the combination you want. `Esc` or `Backspace` clears it.

1. With the game in the foreground, point at an item and press a price check hotkey. The program sends the copy key for you: `Ctrl + C` on PoE1, `Ctrl + Alt + C` on PoE2 (advanced copy is needed to get the tier of desecrated mods).
2. The panel lists the item's mods. Tick the ones you want to search with and adjust the value ranges. The default tolerance is in "Settings › Price check".
3. Uniques and currency are searched right away; for other items, adjust the filters and click "Search".
4. To see the full results, click "Trade" to open the same search on the trade site in your browser.

You can also paste by hand: when the panel has no item, paste item text copied from the game and click "Parse".

If a price check goes wrong, click "Report this item" at the bottom of the panel and the program turns it into a GitHub issue draft. It does not send anything by itself and does not include your account name. Submit it yourself once you have checked it.

![Settings › Hotkeys & window](/images/guides/exile-appraiser/settings-hotkeys.png)

*Hotkeys, OCR status and the recognition area are all on the "Hotkeys & window" page.*

## Well of Souls choice recognition (PoE2)

Text cannot be copied from the Well of Souls reveal panel, so the program reads the screen with the text recognition (OCR) built into Windows. Recognition runs on your computer, and screenshots are neither saved nor uploaded.

You need to install the Windows OCR language pack first, once:

1. Windows Settings → Time & language → Language & region.
2. On "Chinese (Traditional, Taiwan)" click "⋯ → Language options"; for an English client pick "English (United States)" instead. Add the language first if it is not in the list.
3. Click Download under "Optical character recognition".
4. Go back to "Settings › Hotkeys & window" in the program. When "OCR status" shows "Available", you are set.

After that, when you open the Well of Souls choice screen, a "Tier · mod pool · value range" label appears to the right of each option. `Ctrl + Shift + R` pauses or resumes auto recognition.

If a label shows "?", you have not price checked this item in the last 10 minutes, so the program does not know the base type and can only work from the bases on which all three options could appear. Price check the item once before opening the panel and the result is much more accurate.

![Well of Souls recognition labels](/images/guides/exile-appraiser/well-of-souls-ocr.png)

*The mod tier, mod pool and value range are marked to the right of each option.*

If recognition is unreliable, click "Select on game screen" in "Settings › Hotkeys & window", draw a box around the reveal panel and press `Enter`. From then on it starts by looking at just that area, which is faster and more accurate.

## Runeshaping auto price check (PoE2)

Tick "Enable runeshape auto price check" in "Settings › Hotkeys & window". It is off by default. While the runeshaping panel is open, the program reads it at intervals and marks a poe.ninja reference price to the right of each row. It only takes screenshots and runs OCR locally, and sends no key presses to the game.

- Prices are in Exalted Orbs, switching to Divine Orbs from 1 Divine Orb. Totals above the threshold show in gold, totals below it are dimmed, and you can change the thresholds in Settings.
- Rows without a poe.ninja price (skill gems, for example) are queued for a trade site lookup automatically and shown as "Mkt …". So that this does not get in the way of your normal price checks, lookups are pushed back automatically when your trade site quota runs low.
- The Taiwan realm has no poe.ninja prices, so everything is looked up on the Taiwan trade site and shown in the currency of the listing.

![Runeshaping auto price check](/images/guides/exile-appraiser/runeshape-prices.png)

*A reference price is marked to the right of each row, and prices looked up on the trade site are also marked "Mkt".*

## Other useful features

- **Poe Regex search string generator** (Settings › Regex): pick a game and a list, tick the mods or names you are looking for, click "Copy" and paste into the stash or vendor search bar in game. You can combine ticks from several pages, save bookmarks and give friends a share code, and there are built-in templates such as dangerous T17 mods and no-reflect maps. The output language has to match your game client.
- **Disenchant ranking** (PoE1): when you price check a unique, the panel tells you how much dust it disenchants into. The "Disenchant ranking" page lists all uniques and can be sorted by "Dust / c", "Dust / gold" and so on. Prices come from poe.ninja, so this is international realm only.
- **Chat commands and stash search** (Settings › Chat commands): by default `F5` is `/hideout` and `F9` is `/exit`, and you can bind your own hotkeys to things like `@last ty`; a stash search hotkey types a string into the stash search box.
- **Change settings in a browser**: "Open settings in browser" in the tray menu lets you view and change settings in a normal browser. Only your own computer can open it.

![Disenchant ranking](/images/guides/exile-appraiser/dust-ranking.png)

*The disenchant ranking can be sorted by dust efficiency, and every row can open the trade site or poe.ninja directly.*

## FAQ

### Pressing the hotkey does nothing and the overlay does not appear over the game

Run the game in borderless or windowed mode. In exclusive fullscreen the overlay may not draw on top, and OCR may only capture a black screen. Also check that the game window title in "Settings › Hotkeys & window" matches the real one (the default is `Path of Exile` / `Path of Exile 2`). When another program has taken a hotkey, the settings page warns you; just pick a different one. If you do not want an overlay, untick "Overlay on the game" to use a separate window instead.

### The league list does not load, or a verification page appears

The trade site sits behind Cloudflare protection. Click "Open trade site (solve challenge)" in "Settings › General", pass the verification once, then click "Retry". If it says "Rate limited", that is the trade site's query rate limit, and it retries by itself when the countdown ends.

### OCR cannot read anything or cannot find the panel

First confirm that "OCR status" is "Available"; if the language pack is missing, install it with the steps above. A very dark game UI also affects recognition. Narrowing the area to the panel with a selection box is usually more accurate, and you need to draw it again after changing resolution or UI scale. "Recognition language" has to match the language actually on the game screen.

### How the Taiwan and international realms differ

The Taiwan realm queries `pathofexile.tw` and currently supports the Traditional Chinese client only. poe.ninja has no Taiwan realm prices, so the Taiwan realm has no disenchant prices, and runeshaping uses Taiwan trade site lookups instead.

### Where settings and logs are stored

Settings are in `%APPDATA%\exile-appraiser\config.json`, and "Open config folder" in the tray menu opens it directly. Program logs stay on your computer, are kept for 7 days and are not uploaded automatically. When you want to report a problem, you can filter the errors in "Settings › Log", then copy and paste them.

## License and reporting

The code is MIT licensed. ExileAppraiser is built on top of several open source projects: PoE1 parsing, filters and trade queries come from [Awakened PoE Trade](https://github.com/SnosMe/awakened-poe-trade) (SnosMe), the PoE2 side comes from [Exiled Exchange 2](https://github.com/Kvan7/Exiled-Exchange-2) (Kvan7), and the disenchant values draw on [poe-disenchant-tool](https://github.com/deronek/poe-disenchant-tool) (deronek) and the poe-dust data compiled by [@alserom](https://gist.github.com/alserom/22bdd4106806cbd4f85a5cb8c4345c08). If you get the chance, please support the original authors too.

If you have a problem, report it on [GitHub Issues](https://github.com/Hsiung-Shao/exile-appraiser/issues) or find me in the [Discord community](https://discord.gg/6VamPQb8nC). This is a community tool made by a player and is not affiliated with Grinding Gear Games.
