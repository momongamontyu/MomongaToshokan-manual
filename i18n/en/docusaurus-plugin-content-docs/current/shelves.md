---
sidebar_position: 4
title: Shelves screen
---

# Shelves screen

This is the first screen you see when you start the app.
Here you can add and arrange shelves.

<Screenshot id="shelves-main" alt="The Shelves screen" />

## What's on the screen

- **Top left**: The total number of books on all your shelves
- **"Settings" at the top right**: Opens the [Settings](./settings.md)
- **Continue reading**: The book you were reading last
- **Drop a folder**: At the right end of the "Continue reading" row. A reminder of how to add a shelf
- **Local / Network**: Shelves are sorted into these two automatically, by where they are
- **Shelves**: A tile for each shelf

## Continue reading {/* #resume */}

Shows the last book you were reading on this PC, from all your shelves.
It shows the cover, title, and author, and how far you have read if you are partway through.

- **Click the frame**: Opens that shelf and lets you continue reading the book right away.
- **Click the shelf name button**: Opens that shelf with the book selected (the book is not opened).

You can't click it if the book file can't be found.

### Continue reading from your other PCs {/* #resume-other-pc */}

When [Cloud sync](./settings.md#sync) is on, the last book you were reading on another PC is shown too.
It says which PC it was, as in "Continue reading (PC name)".

- If the last book on the other PC was on a **local shelf** of that PC, it is shown dimmed and you can't click it (it can't be opened from this PC).
- If both point to the same book on the same shelf, only the one you read more recently is shown.

## Shelves

<Screenshot id="shelf-tile" alt="A shelf tile" />

A shelf tile shows the name, location, and number of books.
The location is shown as "volume name (drive letter)". For a folder on a network, the computer name is shown.

Depending on the state of the shelf, you may see one of the following.

| Shown | Meaning |
|---|---|
| Not scanned | The app hasn't looked inside this shelf yet. |
| Offline (list only) | The external drive or network is not connected. You can see the last list, but you can't open books. |
| Not found | The folder can't be found. Check whether it was moved or renamed. |

### Add a shelf

Drag a **folder** from File Explorer and drop it anywhere on this screen.
If you drop several folders at once, they are all added.

:::note[Shelves are added only by drag and drop]
Adding a shelf doesn't use a folder picker.
In the folder picker, the list of network locations is often slow to appear,
and shared folders on your own PC often don't show up.
:::

A new shelf goes into "Local" or "Network" automatically, depending on where the folder is ([Local and network](#local-network)).

### Open a shelf

Click a shelf tile to open the [Catalog screen](./catalog/index.md).

### Rearrange shelves

With a mouse, **drag a shelf** to change the order.
With touch, **press and hold a shelf, then drag it**.
You can only rearrange shelves within "Local" or within "Network".

### Change shelf settings

Press the **gear** at the top right of a shelf to open the shelf settings.
With a mouse, the gear appears when you point at the shelf. With touch, it stays visible after you touch the screen.
With the keyboard, select a shelf and press <kbd>Shift</kbd>+<kbd>F10</kbd> or the Menu key.
Changes take effect right away.

<Screenshot id="shelf-settings" alt="Shelf settings" />

| Item | Details |
|---|---|
| Location | Shows the shelf's folder, and whether it is a local or a network shelf. "Change folder" lets you choose the folder again. Use it when you moved or renamed the folder and the shelf can no longer be found (you can't change a local shelf into a network shelf, or the other way around). |
| Name | Changes the name of the shelf. |
| Use folder names as authors | Turn this on if you keep your books in folders named after each author. The folder name is used as the author name. |
| Treat image folders as books | Also lists uncompressed folders of images as books. |
| Remove from list | Removes the shelf from the app. |

:::note[Removing a shelf is safe]
"Remove from list" only removes the shelf from the app.
Your book files are not touched, and information such as ratings and bookmarks is kept too.
If you add the same folder again, everything comes back.

However, if Cloud sync is on and you remove a network shelf, it is also removed from the list on your other PCs.
:::

## Keyboard controls {/* #keyboard */}

| Key | What it does |
|---|---|
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> | Moves between "Continue reading" and the shelves. Collapsed groups are skipped. |
| <kbd>Enter</kbd> | Opens the selected shelf or book. |
| <kbd>Shift</kbd>+<kbd>F10</kbd> / Menu key | Opens the settings of the selected shelf. |
| <kbd>Ctrl</kbd>+<kbd>,</kbd> | Opens [Settings](./settings.md). |
| <kbd>F5</kbd> | Makes cover images in advance (see [Make thumbnails in advance](#thumbnails)). |

When you come back from the Catalog screen, the first arrow key selects the shelf you had open.

## Local and network {/* #local-network */}

Shelves are sorted into these two automatically, by where they are. You can't make your own groups.

| Section | Where the folder is |
|---|---|
| Local | A drive in this PC, or an external drive |
| Network | A shared folder on a NAS or another PC (a location like `\\PC-name\share`) |

- Use the **triangle on the left** of a heading to collapse or expand that section.
- A section with no shelves is not shown.
- A folder mapped to a network drive (such as `Z:`) becomes a network shelf.

With [Cloud sync](./settings.md#sync), **only network shelves** reach your other PCs.
Local shelves can't be opened from other PCs, so they are not synced.

## Make thumbnails in advance {/* #thumbnails */}

Cover images (thumbnails) are usually made when covers appear in the list.
Press <kbd>F5</kbd> to make all the missing ones in advance.

| Where you press it | What it covers |
|---|---|
| Shelves screen | All connected shelves (offline shelves are skipped) |
| [Catalog screen](./catalog/keyboard.md) | The open shelf |

Once they are made, you can browse the list and reading lists with covers even when the shelf is "Offline", for example after you unplug an external drive or NAS.
