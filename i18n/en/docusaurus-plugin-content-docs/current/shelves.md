---
sidebar_position: 4
title: Shelves screen
---

# Shelves screen

This is the first screen you see when you start the app.
Here you can add and arrange shelves, and organize them into shelf groups.

<Screenshot id="shelves-main" alt="The Shelves screen" />

## What's on the screen

- **Top left**: The total number of books on all your shelves
- **"Settings" at the top right**: Opens the [Settings](./settings.md)
- **Continue reading**: The book you were reading last
- **Shelf groups**: "Racks" that hold several shelves
- **Shelves**: A tile for each shelf

## Continue reading

Shows the last book you were reading, from all your shelves.
It shows the cover, title, and author, and how far you have read if you are partway through.

- **Click the frame**: Opens that shelf and lets you continue reading the book right away.
- **Click the shelf name button**: Opens that shelf with the book selected (the book is not opened).

You can't click it if the book file can't be found.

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

Click "**+ Add shelf**" at the end of a shelf group, and choose a folder.
You can also add one by dragging a **folder** from File Explorer onto a shelf group.

### Open a shelf

Click a shelf tile to open the [Catalog screen](./catalog/index.md).

### Rearrange shelves

**Press and hold a shelf, then drag it** to change the order.
You can also move it to another shelf group.

### Change shelf settings

**Right-click** a shelf, or **press and hold it and let go without dragging**, to open the shelf settings.
Changes take effect right away.

<Screenshot id="shelf-settings" alt="Shelf settings" />

| Item | Details |
|---|---|
| Name | Changes the name of the shelf. |
| Use folder names as authors | Turn this on if you keep your books in folders named after each author. The folder name is used as the author name. |
| Treat image folders as books | Also lists uncompressed folders of images as books. |
| Remove from list | Removes the shelf from the app. |

:::note Removing a shelf is safe
"Remove from list" only removes the shelf from the app.
Your book files are not touched, and information such as ratings and bookmarks is kept too.
If you add the same folder again, everything comes back.
:::

## Shelf groups

A shelf group is a "rack" that holds several shelves.
If you divide them, for example into "Comics" and "Doujinshi", they stay easy to find even as you add more shelves.

- **Triangle on the left**: Collapses or expands the group.
- **Gear**: Opens the group settings.
- **Drag an empty part of the heading**: Rearranges the groups.

### Add a group

Click "**Add shelf group**" at the bottom of the list. A "New group" is created and its settings open.

### Group settings

| Item | Details |
|---|---|
| Name | Changes the name of the group. |
| Delete group | Deletes the group. You can choose to move its shelves to another group or remove them together. |

## Make thumbnails in advance {/* #thumbnails */}

Cover images (thumbnails) are usually made when covers appear in the list.
Press <kbd>F5</kbd> to make all the missing ones in advance.

| Where you press it | What it covers |
|---|---|
| Shelves screen | All connected shelves (offline shelves are skipped) |
| [Catalog screen](./catalog/keyboard.md) | The open shelf |

Once they are made, you can browse the list and reading lists with covers even when the shelf is "Offline", for example after you unplug an external drive or NAS.
