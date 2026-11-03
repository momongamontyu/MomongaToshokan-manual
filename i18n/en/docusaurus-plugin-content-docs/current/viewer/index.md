---
title: Viewer
sidebar_label: Viewer
sidebar_position: 1
---

# Viewer

This is the window for reading books.
When you "Read" a book in the Library, it opens in a separate window (the Library is hidden while it's open).

<Screenshot id="viewer-main" alt="Showing a two-page spread in the Viewer" />

## What's on the screen

- The bar at the top shows "**Back to Catalog**", the book title, and the full screen button (not shown in full screen).
- The current page number is shown in a corner of the page (you can hide it in [Settings](../settings.md#viewer)).
- The mouse pointer disappears if you don't move the mouse for 5 seconds.
- When you open a book you were partway through, "Resuming from page ○ of ○" is shown.

## Turning pages

There are many ways to turn pages.

| How | What happens |
|---|---|
| Click or tap the left or right side of the screen | Goes to the next or previous page. |
| Flick left or right | Turns the page in the direction you flicked. |
| Drag left or right and let go (swipe) | Turns the page in the direction you dragged. |
| Mouse wheel | Turning the wheel turns pages. |
| Keyboard | Use <kbd>←</kbd> <kbd>→</kbd>, <kbd>Space</kbd>, and so on ([Controls](./controls.md)). |

For right-bound books (Japanese manga), **the left side of the screen goes to the next page, and the right side to the previous page**.
For left-bound books, it's the other way around.

<Screenshot id="viewer-tap-areas" alt="Areas of the screen with different click and tap actions" />

You can change what happens when you click each part of the screen in [Settings](../settings.md#tap).
When you move the mouse, the shape of the pointer tells you what will happen at that spot.

## Spreads and single pages

Momonga Toshokan **switches automatically between spreads (two pages) and single pages (one page)** to suit the shape of the pages and the window.

- Wide pages (such as two-page artwork) are automatically shown as single pages.
- When the window is portrait (taller than it is wide), pages are shown one at a time (you can change this in [Settings](../settings.md#viewer)).
- You can also always show single pages with the "Single page / Spread" button in the menu.

If the pages in a spread are paired wrongly, see [Fixing misaligned spreads](./page-list.md#spread).

## Zoom

| Action | What happens |
|---|---|
| Double-click or double-tap | Zooms in around the spot you clicked (Smart zoom). Do it again to go back. |
| <kbd>Ctrl</kbd>+wheel | Zooms in and out. |
| Wheel while holding the right button | Zooms in and out. |
| Pinch with two fingers | Zooms in and out. Also works on a touchpad. |

While zoomed in, drag to move around the page.
You can also turn pages while staying zoomed in.

### Zigzag {/* #tsuzura */}

When you zoom in, the page doesn't fit on the screen.
"**Zigzag**" is a way of turning pages that looks across the parts you can't see, one after another, before going to the next page.
When you're not zoomed in, pages turn as usual.

You can choose how the mouse wheel turns pages from these three in [Settings](../settings.md#viewer).

| Mode | What happens |
|---|---|
| Normal | Goes to the next page right away, even when zoomed in. |
| Zigzag | While zoomed in, looks across the hidden parts before going to the next page. |
| Centered | Goes to the next page and lines up with its center. |

## When you reach the end of a book

If you go further on the last page, "**This is the last page**" is shown, along with the cover and title of the next book.
Click "**Open next book**" to keep reading with the next book.

<Screenshot id="viewer-next-book" alt="Suggesting the next book on the last page" />

The "next book" depends on where you opened the book from.

- A book opened from inside a box → the next book in that box
- A book opened from a reading list → the next book in that list
- Otherwise → the next book in the folder (in [Settings](../settings.md#viewer), you can make it follow the Library's sort order instead)

If you try to go back from the first page, "**Open previous book**" is shown.

## Your reading position is saved automatically

How far you've read, how many times you've opened the book, and when you last read it are saved automatically.
The next time you open the book, you can pick up where you left off.
Books you've read to the end open from the first page.

## Reading in full screen

Use the full screen button in the top bar, or the <kbd>F11</kbd> key, to go full screen.
In full screen, the window stays on top of other windows (you can change this in [Settings](../settings.md#viewer)).

## Closing

Click "**Back to Catalog**" at the top left, or press <kbd>Esc</kbd>.
