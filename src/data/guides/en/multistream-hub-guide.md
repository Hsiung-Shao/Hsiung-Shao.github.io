## What MultiStream Hub does for you

When you want to watch several streams at once, such as multiple views of a match or everyone's screen during a collab, you usually open a pile of tabs and switch between them. MultiStream Hub is a free, no-sign-up multistream viewer for Twitch / YouTube that puts these streams on one canvas: every stream and chat is a window you can drag and resize, and once arranged you can save it and apply it again next time. If you would rather not arrange things yourself, ready-made layouts do it in one click.

If you follow Taiwanese VTubers, you can also use the "Stream Schedule" to see on one page who is live and who is going live in the next 7 days, then tick a few and send them straight to the canvas to watch together. There is a section on it below.

Favourites, lists, tags, layouts and preferences are mainly stored in the browser you are using now. So before you switch browsers, clear site data or move to another computer, remember to export a JSON backup.

## Before you start

- Use a current version of Chrome, Edge, Firefox or Safari.
- For Twitch, just type the channel name to search; for YouTube, it is best to have the full URL of the stream video ready, like `https://www.youtube.com/watch?v=VIDEO_ID`.
- Searching YouTube by channel name only finds channels the site already tracks, not all of YouTube; what you find is usually added to favourites first and loaded once it goes live.
- The canvas holds up to 16 streams at once. The more you open, the more CPU, memory and bandwidth they take. If your computer cannot keep up, open fewer or lower the quality of individual streams.

## Usage: build your first multistream canvas

1. Open [MultiStream Hub](https://multistreaming.org/) and go to "Canvas". The first visit starts a short tour that shows how to add a stream, and after you add the first one it shows how to use the windows and the dynamic island at the bottom. To see it again later, press "?" on the dynamic island.
2. The empty canvas has a large search box in the middle, and so does the home page. It works like the search box on the dynamic island: you can switch between Twitch / YouTube to search channel names, or paste a stream URL directly.
3. For Twitch, type the streamer's name and press `+` in the live search results to add them; for YouTube, paste the stream URL.
4. Add other channels the same way. Each source becomes its own stream window. If you have favourites, the empty canvas lists the ones that are live, and you can click one or tick several to add them all at once.
5. Open the layout list on the dynamic island and pick a layout that suits you; to arrange things yourself, just drag windows and pull the four corners to resize.

While the canvas is open, `Ctrl + K` (or `Alt + S`) jumps straight to the search box on the dynamic island.

![MultiStream Hub search box on the dynamic island](/images/guides/multistream/island-search-bar.webp)

*The search box understands stream URLs and can also search Twitch and the YouTube channels the site tracks.*

If you have no channel ready to play right now, you can also press `+` on the dynamic island first:

- "Add Group": opens two empty windows at once, a stream and a chat.
- "Add Stream Window": opens just a player.
- "Add Chat Window": opens just a chat, for when you only want to follow chat.

In an empty stream window you can search or paste a URL directly; in an empty chat window you can pick one of the streams already on the canvas to show. New windows fit themselves into the current layout automatically, so there is nothing to rearrange.

![Adding a stream and chat group](/images/guides/multistream/add-window-combo.webp)

*If you want video and chat side by side, "Add Group" is the quickest way.*

## Layouts and window controls

The layout list has three tabs, "Stream Only", "Chat Included" and "Custom". Pick one and all the windows on the canvas are arranged at once. Every layout is calculated from your screen ratio, and the video fills the canvas from edge to edge without leaving large blank areas.

"Chat Included" has a set of layouts with **one shared chat** (2 to 4 streams): streams on the left and a full-height chat on the right, with a dropdown above the chat to switch which stream's chat you are reading at any time. It works well for group collabs, since you do not need a chat for every stream.

Hover over a window and a toolbar floats above it:

- Hold the handle on the far left to drag the window. While dragging, a purple dashed outline marks where it will land, and dropping it on another window swaps them.
- Pull the four corners to resize, and neighbouring windows in the way make room in order.
- The star, "Set as main": this stream swaps position and size with whichever slot is currently largest.
- "Maximize (T)": this stream fills the whole screen while the others keep playing behind it; press `T` or `Esc` to restore.
- Each window can be muted, have its volume adjusted, be refreshed or be closed on its own.

Open "Media Control" to adjust the master volume or mute everything at once (`Ctrl + M`). The relative volumes of the windows are kept.

When you have it arranged, open the layout list, switch to "Custom", press "Save Current Layout" and give it a name. The dynamic island also has a one-click save button. Later you can apply, preview or delete it under "Favorites Manager → Manage Layouts".

![Dragging and resizing windows](/images/guides/multistream/window-drag-resize.webp)

*The green area is the drag handle, and the four corners are for resizing.*

If you forget a shortcut, `Ctrl + /` brings up a cheat sheet.

## Finding who is live with the Stream Schedule

Open the "Stream Schedule" on the site. Streams by Taiwanese VTubers on YouTube and Twitch are gathered on one page, in three parts:

- **Live now**: what is playing right now, newest starts first.
- **Coming up**: the schedule for the next 7 days on a timeline, with a red line on today marking the current time.
- **Just ended**: streams that ended in the past 12 hours.

The toolbar at the top filters by region, agency and platform, and you can switch to "My favorites" to see only the people you have favourited.

![Stream Schedule](/images/guides/multistream/schedule-overview.webp)

*The filter toolbar is at the top of the schedule, with the "Live now" cards below.*

To watch them together, tick the box at the top right of the cards. "N selected" appears at the bottom, and "Watch together on canvas" sends those streamers and their chats to the canvas. Clicking a name on a card opens that VTuber's own schedule page, with the next 7 days and the streams from the last 30 days.

![Watch together in one click after ticking](/images/guides/multistream/schedule-selected.webp)

*After ticking three, "Watch together on canvas" appears at the bottom.*

The schedule data is checked in scheduled batches, so a new stream usually takes a few to twenty-odd minutes to show up. I wrote up how it works and its limits separately in the post about the Stream Schedule launch.

## Where to put chat

Regular layouts can show chats along with the stream windows. If you want to follow chat for long periods, use the shared chat layouts above, or one of the side chat arrangements:

- Single Chat Layout: main view on the left, one chat fixed on the right.
- Dual Column Chat Layout: two chats fixed on the right.
- Quad Chat Layout: four chats on the right in `2 × 2`.

If a Twitch chat is blank or you cannot post, first check whether your browser is blocking third-party cookies, tracking content or embedded frames; Brave Shields may block chat too. If nothing helps, the chat window has an "Open chat in a new window" button that opens the native chat so you can post.

## Favourites, lists and tags

1. Open "Favorites Manager".
2. Press "Add New" and paste a Twitch / YouTube URL or type a channel name.
3. Confirm the platform and display name. You can assign a list and add several tags.
4. To watch right away, tick "Load to screen right after adding".
5. Go back to the canvas and press the star to open the "Favorites" panel.
6. Narrow the list with "Online Only", lists and tags, then tick one or more channels to load.

The refresh button next to favourites on the dynamic island immediately rechecks who is live. Twitch users can also connect their account in Favorites Manager and import the channels they already follow. This is only used to build local favourites; the site itself needs no account.

![Favorites Manager screen](/images/guides/multistream/favorites-manager.webp)

*Channels, lists, tags, Twitch import and layouts are all in Favorites Manager.*

## Backing up, moving and clearing data

1. Open "Settings" or "Favorites Manager → Settings".
2. In the data management area, press "Export Backup" to download a JSON backup. The backup now includes your saved layouts too.
3. Open the same site in the other browser or device.
4. Press "Import Backup" and choose that JSON file.
5. Confirm that favourites, lists, tags and layouts are all there before deleting the data on the old device.

To wipe all the data in this browser, use "Clear all data" under "Favorites Manager → Settings". Favourites, layouts and settings are deleted in one go, and other open tabs reload too. Remember to export a backup before pressing it.

![MultiStream Hub settings panel](/images/guides/multistream/settings-panel.webp)

*Before clearing data, export a backup from data management here.*

## FAQ

### A YouTube URL will not play after adding it

Prefer the `watch?v=` URL of the actual stream video. A channel's `/live` URL only works if the channel is live right now, so it is better suited to loading from your favourites.

### YouTube search does not find a channel

YouTube name search only matches the site's database. Paste the full stream URL instead; for a Taiwanese VTuber, you can press "Add a VTuber" on the Stream Schedule to suggest them.

### I have 16 streams and cannot add more

The canvas holds up to 16 streams at once, so close a few before adding more. Empty windows and chats do not count towards the 16.

### There is sound but the chat is blank

Refresh that chat window, then check your browser's third-party cookie settings, content blocking and privacy extensions. The player and the chat are both official Twitch / YouTube embeds, and the rules that block them may differ.

### Watching many at once is laggy

Mute and lower the quality of the streams you are not mainly watching, and close chats or streams you do not need for now. Decoding many high quality streams at once is still limited by your computer and network.

## Data and privacy

Favourites and settings are stored in the browser's local storage, and clearing the site data in your browser removes them. The players and chats are provided by Twitch / YouTube and are still subject to each platform's cookie, sign-in and privacy policies. What data is sent to the site's server, how long it is kept and how to request deletion are all written in the site's Privacy Policy.
