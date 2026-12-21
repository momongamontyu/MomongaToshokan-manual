---
sidebar_position: 7
title: Settings
---

# Settings

Open the settings from "**Settings**" at the top right of the Shelves screen.
You can also open them from the gear in the Viewer menu (only the items related to the Viewer are shown then).
On the Shelves screen, the Catalog screen, and in the Viewer, <kbd>Ctrl</kbd>+<kbd>,</kbd> also opens them.

<Screenshot id="settings" alt="The Settings screen" />

- **There is no Save button.** Changes take effect right away.
- Each item has a "**Reset to default**" button that puts it back the way it was at first.

## Keyboard controls {/* #keyboard */}

You can use the settings with just the keyboard.

| Key | What it does |
|---|---|
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Moves in this order: "Close" button → tabs → items. |
| <kbd>←</kbd> <kbd>→</kbd> | On the tabs, switches tabs. |
| <kbd>Ctrl</kbd>+<kbd>Tab</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Tab</kbd> | Switches tabs from anywhere. <kbd>Ctrl</kbd>+<kbd>PageDown</kbd> / <kbd>Ctrl</kbd>+<kbd>PageUp</kbd> do the same. |
| <kbd>Esc</kbd> | Closes the settings. |

To change an item's value:

1. Choose an item with <kbd>↑</kbd> <kbd>↓</kbd>.
2. Press <kbd>Enter</kbd> to go into the item. If the item has more than one control, move between them with <kbd>←</kbd> <kbd>→</kbd>.
3. Press <kbd>Enter</kbd> again to change the value. Use <kbd>←</kbd> <kbd>→</kbd> for sliders and <kbd>↑</kbd> <kbd>↓</kbd> for drop-down lists. In a text box, you can also just start typing.
4. When you're done, press <kbd>Enter</kbd> or <kbd>Esc</kbd>.

## Library {/* #library */}

| Item | Details | Default |
|---|---|---|
| Language | Choose from Auto (follow OS), 日本語 (Japanese), or English. It changes **the next time you start the app**. | Auto |
| Theme | Choose from Follow system, Light, or Dark. The Viewer background is always black. | Light |
| Card style | Choose how cards in the list look: Simple, Tarot (classic), Arcana (modern), or Trading card. | Trading card |
| Items in New / History | 0–30 books | 10 |
| Days to count as new | 1–365 days | 30 |
| Treat image folders as books | The starting value, when you add a shelf, for whether image folders are treated as books. | On |
| Color labels | Change the colors and names of the 7 labels. | Red, Yellow, Green, Cyan, Blue, Purple, Black |

<Screenshot id="settings-card-style" alt="The different card styles" />

## Viewer {/* #viewer */}

| Item | Details | Default |
|---|---|---|
| Default binding | Right-bound (Japanese manga) or Left-bound | Right-bound |
| Single-page cover | Whether to show the cover on its own. Choose from "Marked books only", "Always single page", or "Single if its size differs from the body". Wide covers are always single pages. | Marked books only |
| Single page in a portrait window | Shows one page at a time when the window is portrait. | On |
| "Next book" follows the Library sort order | When off, the next book is chosen by the order in the folder. | Off |
| Mouse wheel page turning | Normal, Zigzag, or Centered ([details](./viewer/index.md#tsuzura)) | Zigzag |
| Smart zoom level | How far double-click or double-tap zooms in. 125, 150, 175, or 200% | 175% |
| Wheel zoom step (%) | How much one notch of the wheel zooms in or out. 1–50 | 5 |
| Flick sensitivity | 1–3 | 2 |
| N for N-page skip | The number of pages "Skip ahead N pages" moves. 1–200 | 16 |
| Page turn | The motion when turning pages. Slide, Wipe, or Instant | Slide |
| Page turn duration (ms) | How long the page turn motion takes. 0–2000 | 600 |
| Zoomed scroll duration (ms) | How long it takes to move around while zoomed in. 0–2000 | 500 |
| Always show page number | Shows the page number in a corner of the screen. | On |
| Stay on top in full screen | In full screen, keeps the window in front of other windows. | On |
| Disable edge swipes in full screen | On a touch screen, keeps Windows from reacting to swipes from the edge of the screen. Takes effect the next time you go full screen. | On |

## Keys {/* #keys */}

You can change which keyboard keys and mouse buttons do what in the Viewer.

<Screenshot id="settings-keys" alt="Key assignment settings" />

1. Click the field of the action you want to change.
2. Press the key (or mouse button) you want to assign. You can combine it with <kbd>Ctrl</kbd>, <kbd>Shift</kbd>, and so on.

- You can assign several keys to one action.
- If you assign a key used by another action, it moves to this one automatically (a message tells you it moved).
- To cancel, press <kbd>Esc</kbd>. To assign <kbd>Esc</kbd> itself, press <kbd>Shift</kbd>+<kbd>Esc</kbd>.
- "Remove this key" removes an assignment.

## Tap & click {/* #tap */}

You can change what happens when you click or tap each part of the screen in the Viewer.

<Screenshot id="settings-tap" alt="Tap & click settings" />

The screen is divided into these areas.

- **Priority areas**: The four corners (top-left, top-right, bottom-left, bottom-right) and the strips along the left, right, top, and bottom edges
- **Normal areas**: Left zone, right zone, and the center (single tap and double tap)

When you click, the areas are checked in this order: "corners → left and right strips → top and bottom strips → side zones → center".
An area set to "None" passes the click on to the next area.

| Item | Details | Default |
|---|---|---|
| Edge strip width (px) | Thickness of the edge strips. 20–400 | 100 |
| Side zone width (%) | Width of the left and right zones. 15–50 (at 50 there is no center) | 25 |
| Swap left and right for left-bound books | For left-bound books, swaps the left and right actions. | On |
| Area assignment | The action for each area. "Reset to default" resets all areas at once. | |

## Advanced {/* #advanced */}

| Item | Details | Default |
|---|---|---|
| App version | Shows the version of Momonga Toshokan, the database version, and the sync file format. Please include these when you report a problem. | |
| Cloud sync | Keeps your reading records the same on several PCs, using OneDrive ([Cloud sync](#sync)). | Off |
| Sync files | Shows the state of each PC's file in the OneDrive sync folder (PC name, date, sync format, and OK / NG). Not shown when OneDrive is not found. | |
| RAR / CBR support | Shows whether rar archives can be read ([If you can't read rar / cbr books](./faq.md#rar)). | |
| Explorer integration | Enables "Show in Explorer" in the book details, and copying or cutting to File Explorer with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>X</kbd>. | Off |
| Write log to file | Records what the app does in a file. Used to investigate problems. Takes effect the next time you start the app. | Off |
| Window position | Shows the window positions of the Library and the Viewer. | |

## Cloud sync {/* #sync */}

If you use Momonga Toshokan on more than one PC, this keeps your reading records the same on all of them.
It uses OneDrive, so **sign in to OneDrive with the same Microsoft account on each PC**,
then turn on "Cloud sync" under "Advanced". You turn it on or off separately on each PC.

Roughly, this is what is synced.

| Synced | Not synced |
|---|---|
| Records for each book (reading progress, ratings, labels, bookmarks, cover settings, and so on) | The book files themselves |
| [Network shelves](./shelves.md#local-network) and their reading lists | Local shelves and their reading lists |
| [Continue reading](./shelves.md#resume-other-pc) | The order of shelves and which sections are collapsed |
| Most display and control settings | The "Advanced" settings and window positions |

- Syncing happens automatically: when the app starts, when you close a book, and every so often.
- Changes on another PC take as long to arrive as OneDrive takes to sync them.
- The sync files are kept in the `MomongaToshokanSync` folder in your OneDrive. Don't touch the files inside it.
- Keep Momonga Toshokan at the same version on the PCs you sync. A file from a PC with a different version shows "NG" in "Sync files" under Advanced, along with which PC needs updating.

:::note[Removing a network shelf]
If Cloud sync is on and you remove a network shelf, it is also removed from the list on your other PCs.
Removing a local shelf only affects that PC.
:::
