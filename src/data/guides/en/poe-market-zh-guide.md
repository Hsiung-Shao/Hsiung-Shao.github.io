## What Poe Market zh does for you

The most annoying part of finding gear on the international trade site is that every mod is in English: you remember the Chinese name but do not know how to type it in English. Poe Market zh is a browser extension for both Chrome and Firefox. These are the main things it does:

- **Chinese trade site**: filters, mod lists, dropdowns and search results on the international trade site (`pathofexile.com`) all turn into Traditional Chinese. Both PoE1 `/trade` and PoE2 `/trade2` are supported, detected automatically from the URL.
- **Bookmark sidebar**: a sidebar appears next to the trade site. You can save searches you use often, recently opened searches are recorded automatically, and you can paste a Path of Building code to turn a whole set of gear into searches. It works on both the international and Taiwan (`pathofexile.tw`) sites.
- **Chinese for poe.ninja / pobb.in** (you have to turn it on yourself): when you look at other people's builds, characters, prices, passive trees and build pages, items, mods, passives and skills show in Chinese.

It does not need you to log in to your game account, does not trade automatically and does not touch the game itself. Bookmarks and search history are stored only in your own browser.

## Check before installing

- Chrome (or another browser that can install extensions from the Chrome Web Store), or Firefox 140 or later.
- The extension is called **Poe Market Zh**. The Chrome Web Store has other trade site extensions with very similar names, so before installing, make sure the URL is the one below.
- The Taiwan trade site is already in Chinese, so on the Taiwan site you only get bookmarks, history, the +/− filter buttons and PoB import, with no translation.

## How to use it: install and first-time setup

1. Open [Poe Market Zh on the Chrome Web Store](https://chromewebstore.google.com/detail/poe-market-zh/ipnmbepaghlkapopikbpcchblhfkieed) and press "Add to Chrome".
2. Click the puzzle piece icon on the browser toolbar and pin Poe Market Zh so it is easier to find later.
3. The first time you click the extension icon, pick Chinese or English under "Language" first. Translation data is only downloaded if you pick Chinese. If you pick English, the trade site stays in the official English and you only use features such as bookmarks.
4. In the "Trade site" section, press "Translate to Chinese (ZH_TW)" and wait until it shows that the build is done.
5. Reload the trade site. Every settings change needs a page reload to take effect, which is easy to forget.

The first time you open the trade site after installing, a feature tour walks you through step by step. To see it again later, replay it from Settings → Advanced in the sidebar.

Also, after installing or updating, the extension opens a permission page once, asking whether to let it read poe.ninja. This is for price lookup. If you do not need it, just close the page. You can turn it on in the settings at any time later.

If you want to install manually (for example a temporary load in Firefox), download the matching archive from [GitHub Releases](https://github.com/Hsiung-Shao/poe-market-zh/releases/latest). The steps are in the release notes. Installs from the store update automatically; manual installs do not.

## Searching in Chinese

It does not turn the sentence you type into search conditions. It replaces the trade site's own options with Chinese ones, and the search itself is still run by the official site:

1. In the "Search Items" field, type a Chinese item name or base type name and pick from the dropdown. Options show as "Chinese (English)", and you can find them by typing either language.
2. Expand the filters and enter minimum and maximum values. Field labels and group names are already in Chinese.
3. Add a new entry in the stat filters, type a keyword and pick the full mod from the list.
4. On a stat filter row you can pick T1…Tn directly, and it fills in that tier's values for you. You can choose to fill them as "Tier minimum" or "Strict".
5. Press search.

![Choosing trade site filters in Chinese](/images/guides/poe-market/poemarketzh-2-filters.jpg)

*Chinese names are for finding the options the trade site already has. You still have to click one in the dropdown.*

The mod dropdown also gets two more ways of finding things. Their results are placed after the official site's own results, without changing the original order:

- **Multiple keywords**: with spaces in between, every word is matched, and you can mix Chinese and English, such as "phy gem" or "物理 gems" (物理 means physical).
- **Fuzzy matching**: common shorthand also works, such as "移速" (movement speed) and "火抗" (fire resistance). These results go in a separate "Fuzzy matches" group.

Dropdowns that the official site queries live, such as unique rewards and required items, stay in English. Those menus only accept English, so showing Chinese would leave you unable to find anything.

## Reading search results

Mods on result rows are replaced with Chinese directly, and hovering over a mod shows the English original. If you want to see the original all the time, turn on "Bilingual mods (show English)" in the extension window, and a line of small English text appears under the Chinese.

![Translated mods in search results](/images/guides/poe-market/poemarketzh-3-results.jpg)

*Mods on result rows are now in Chinese. Hover to see the English original.*

Each mod is marked with its official tier and how high the roll is, such as "T2 高" (T2, high), so you can tell at a glance whether the mod is worth anything. On the far right there are also +/− buttons: one click adds the mod to your filters or excludes it.

"Total" pseudo stats get a background colour and a gold line on the left to set them apart from ordinary mods. Mods that cannot be translated stay in English, without stalling the whole page.

Whispers, direct purchase and live search are still the official trade site's features. The extension does not contact sellers for you.

## Bookmark sidebar

Turn on "Sidebar (bookmarks / history / prices)" in the extension window and reload the trade site, and the sidebar appears on the right:

- **Bookmarks**: folders can be two levels deep. Clicking anywhere on a bookmark opens the search, and you have to hold for about 0.35 seconds to drag. Dragging a folder onto another one makes it a subfolder. Bookmarks store a league-independent search ID, so they still open after a new league.
- **History**: searches with something filled in the search fields are recorded automatically, up to 20 entries, and can be saved as bookmarks with one click.
- **PoB import**: paste a Path of Building code and it creates folders by slot, with one search per item. Uniques use "unique name + base type", rare items use "base type + all mods". It amounts to saving a whole build you saw on poe.ninja (PoE1 only for now).
- **Moving bookmarks from other extensions**: it can read export codes from PoE Trade Extension and backup files from Better PathOfExile Trading.
- **Prices**: quick lookup of poe.ninja currency exchange rates. You need to allow reading poe.ninja first (international PoE1).
- **Backup**: the settings tab can export settings, bookmarks and history into a single file, so moving to another computer takes just that one file.

## Chinese for poe.ninja and pobb.in

1. In the "poe.ninja / pobb.in" section of the extension window, turn on "Chinese (builds, economy)".
2. The first time, it asks for access to these two sites. Press allow.
3. Reload the poe.ninja or pobb.in page.

Items, mods, passives, skills and the site's interface text turn into Chinese, and hovering shows the English. I deliberately leave league names in English. Name data is only downloaded when you open a page for that game, about 0.8 MB per game. Turn the switch off and the page goes back to English immediately.

## When the game gets a patch

Translation data updates by itself: when you open the trade site and the data is more than 6 hours old, the extension rebuilds it in the background. Translation fixes come through the online dictionary, so you do not need to reinstall the extension.

If you cannot find new items on patch day:

1. Click the extension icon and press "Clear cache" in the "Translation data" section.
2. Reload the trade site so it rebuilds the data.
3. Until the Taiwan realm data catches up, new items may only have English names for a while. Searching in English will find them.

## Switching back to English

Click the extension icon, press "Restore English (US)", then reload the trade site. If you only want to check whether the extension is causing a problem, you can also disable it on the browser's extensions page, reload and compare.

## FAQ

### I pressed "Translate to Chinese (ZH_TW)" and the page did not change

Reload the trade site first. Then check that the URL is `pathofexile.com/trade` or `/trade2` and that the extension is enabled. If that does not help, press "Clear cache" and apply it again.

### It says there is "not enough page storage" on the trade page

This means other trade site extensions are competing for browser storage on the same trade site tab. Turn off the other trade site extensions on that tab, or press "Clear cache" and reload.

### I cannot find new items or new mods

Early in a patch the official data is not fully updated yet. Clear the cache and rebuild first. If you still cannot find them, search in English for now.

### Can I use it together with other translation extensions

You can install them together, but I suggest enabling only one, because two extensions changing the trade page at the same time tend to conflict. To move your bookmarks over, just use the import feature in the sidebar settings.

### Are my bookmarks uploaded

No. Bookmarks, history and settings exist only in your browser. The extension only fetches public translation data and poe.ninja exchange rates.

## Reporting and license

You can report problems in [GitHub Issues](https://github.com/Hsiung-Shao/poe-market-zh/issues), or come chat in the [Discord community](https://discord.gg/6VamPQb8nC). The code is MIT licensed. The translation data comes from the official trade API, the game files and the built-in dictionary of POE Trade zh (original author: Baconrad), and that part is not covered by the MIT license. This is a community tool made by a player and has no connection to Grinding Gear Games.
