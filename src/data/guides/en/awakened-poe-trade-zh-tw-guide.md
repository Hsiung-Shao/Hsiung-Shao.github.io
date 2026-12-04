## What this version does for you

If you play on the international realm with the Traditional Chinese client and want to price check with [Awakened PoE Trade](https://github.com/SnosMe/awakened-poe-trade), you have probably found that it cannot understand the copied text of many items. Awakened PoE Trade-zh-TW is a Traditional Chinese fix version that deals with this.

Price checking, the overlay, hotkeys and trade data sources are all the original author's. What I changed is mainly making item text copied from the Traditional Chinese client parse correctly, and fixing the wrong fields being used when chart areas and mercenary builds are sent to the trade site.

To be clear up front: this is an unofficial third-party program. Grinding Gear Games does not guarantee that any third-party tool is allowed now or in the future, and you have to assess the account risk yourself.

## What you need before installing

- Windows 10 or 11.
- The Path of Exile international PC client, with the language set to Traditional Chinese.
- The installer or portable build from [Awakened PoE Trade-zh-TW Releases](https://github.com/Hsiung-Shao/awakened-poe-trade-zh-TW/releases/latest).
- If the official version is already on your computer, you can use either one, but do not run both at the same time.

The installer uses a separate install location and uninstall entry from the official version, but both keep settings in `%APPDATA%\awakened-poe-trade`. So your existing league, hotkeys and login state usually carry straight over; the flip side is that settings you change here also affect the other version the next time you open it.

## Usage: download, verify and install

1. On the Release page, pick the installer `Awakened-PoE-Trade-zh-TW-Setup-<VERSION>.exe` or the portable build.
2. Download `SHA256SUMS-<VERSION>.txt` from the same version as well.
3. Open PowerShell in the download folder and compute the file hash:

```powershell
Get-FileHash .\Awakened-PoE-Trade-zh-TW-Setup-<VERSION>.exe -Algorithm SHA256
```

4. Compare it with `SHA256SUMS`. If it differs, delete the file and do not run it.
5. The installer has no digital signature. When SmartScreen appears, once you are sure the source and hash are fine, choose "More info → Run anyway".
6. After installing, open the program. It stays running in the background in the Windows notification area.

SHA-256 only confirms that the file you downloaded matches what the Release announces. It cannot prove that the publisher's account has not been compromised.

## First-time setup

1. Start Path of Exile and wait for the tool to find the game window. The default window title is `Path of Exile`.
2. In game, press `Shift + Space` to open the overlay.
3. Click the gear to open Settings.
4. Under "General", confirm that the language is Traditional Chinese and the realm is international, then pick the league you are playing.
5. Check the paths for "PoE log file" and "PoE config file". The paths have to be correct if you want features such as chat notifications and stash tab scrolling.
6. Go to "Hotkeys" and confirm that the price check and overlay keys do not clash with the game or other programs.

The overlay defaults to `Shift + Space`. The price check hotkey may carry over from your earlier settings and is not necessarily the same on every computer, so go by the combination shown under "Price check → Auto-hide Mode" in Settings.

## Price checking an item

1. Keep the game window in the foreground.
2. Point at an item in your inventory or stash. There is no need to click it first.
3. Press the price check hotkey shown in Settings. The tool sends a copy for you, reads the clipboard text and opens the price check window.
4. Confirm that the item name, base type, item level and league at the top are all correct.
5. Uniques are usually fine searched by name; for rare gear, tick the mods that really affect the price, and do not set every value as an exact condition.
6. Adjust conditions such as minimum / maximum values, item level, corrupted, listed time, online status and currency.
7. Look at the number of results, the price spread, sellers and listing times. If there are too few results, loosen mod values a little at a time instead of removing all the conditions at once.
8. To see the full official search, use "Trade" or the browser button in the price check window to open the trade site.

Rare items never have a single correct price. The tool can only help you build a search and compare listings; what you can actually sell for still depends on the mod combination, values, league supply and demand, and listing time.

## What gets special handling for the Traditional Chinese client

Text copied from the Traditional Chinese client has some quirks: separator lines of inconsistent length, full-width colons, magic item names without spaces, extra blank lines and a slightly different mod tag format. The fix version tidies these up first, then hands the text to the original parsing flow.

When checking chart areas or Mercenary Warrants, make sure the variant name shown in the price check window is right. The trade site itself also has limits: not every chart area can be searched, and mercenary level cannot be used as a filter on the official trade site.

## Tuning price check conditions for better accuracy

- Uniques: first confirm the variant, whether it is corrupted and whether the sockets are right; for unidentified ones you may have to choose which unique it is by hand.
- Rare gear: just tick the core mods. Similar ones such as elemental resistances can be combined with pseudo stats.
- Weapons: see whether physical DPS, elemental DPS, attack speed or critical strike is what matters.
- Gems: confirm level, quality and special versions.
- Maps: confirm tier, area, corruption and dangerous mods.
- Bulk items: look at stock and the quantity you can actually trade, not just the cheapest listing.

"Fill stat values" puts the item's current numbers straight into the conditions, and if you also tick "Exact value", the search easily becomes too narrow. For a general estimate, leave some margin first and narrow down gradually.

## The overlay and other features

- `Shift + Space`: by default toggles the interactive overlay, where you can move or configure widgets.
- Item info: opens the matching page on the Wiki, PoEDB or Craft of Exile directly.
- Map check: marks dangerous map mods according to your profile.
- Stash search: types the search text for you, which makes finding things in stash tabs quicker.
- Widgets such as the stopwatch and image strip: add them from the overlay's widget menu.

If two hotkeys are the same, the program refuses to register one of them. If pressing a key does nothing at all, first go to Settings and change it to a combination not taken by the game, recording software or another overlay.

## To lower the risk: turn off the chat command hotkeys

The default settings include two chat commands that send a whole string of key presses into the game:

- `F5`: `/hideout`
- `F9`: `/exit`

With this kind of feature, one press performs Enter, pasting the text and Enter again, which is more than a single game action, and it is the riskiest part of the whole tool. Price checking does not need them at all. To lower the risk:

1. Open "Settings → Chat".
2. Select the hotkey fields for `/hideout` and `/exit`.
3. Press Backspace to clear the binding.
4. Save, restart the tool and confirm that F5 and F9 no longer trigger chat commands.

The tool still reads the clipboard, sends `Ctrl + C`, shows the overlay and reads `Client.txt` and `production_Config.ini`; it does not read game memory, inject DLLs, modify game files or intercept network packets.

## Updating

When the program starts, and every 16 hours after that, it only checks whether there is a new version. It does not download anything by itself.

1. Open "Settings → About".
2. If there is a new version, it shows the version and "Install now".
3. The download only starts when you press it, and when it finishes you are told that it installs when you close the program.
4. If you want to check the SHA-256 yourself first, press "Open the Downloads page" to download and verify manually.
5. The portable build cannot update itself and takes you to the download page.

If you start it with `--no-updates`, it does not even check.

## FAQ

### The price check key does nothing at all

Confirm that the program is running in the notification area and the game window title matches the setting, then check for hotkey conflicts. If the game was started as administrator and the tool was not, key presses may also fail to get through.

### A parsing error is shown

First confirm that you are on the latest Traditional Chinese fix version. Press `Ctrl + C` on the item again in game and keep the full item text; when reporting, include the item text, game version and tool version. With only a screenshot of an empty error window, I cannot tell what the problem is.

### League or trade data will not load

It could be server maintenance, Cloudflare verification or an outdated User-Agent. Update the program first, then press "Browser" on the error screen to pass any verification; do not keep hammering retry.

### Settings act strangely after switching back to the official version

Both versions share `%APPDATA%\awakened-poe-trade`. Close both first and back up this folder, then decide whether to reset. Do not let both versions write to it at the same time.
