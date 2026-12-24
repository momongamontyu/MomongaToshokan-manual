---
title: Catalog screen
sidebar_label: Catalog screen
sidebar_position: 1
---

# Catalog screen

This screen lists the books on a shelf. It appears when you open a shelf.
Here you look for the book you want to read and choose it.

<Screenshot id="catalog-main" alt="The whole Catalog screen" />

The screen has three main parts.

1. **Menu bar** (top): Sort order, view size, search, and more
2. **Side panel** (left): Switching the view mode, and lists such as authors and folders
3. **Book list** (center): The list of books

## Menu bar

<Screenshot id="catalog-menubar" alt="The Catalog screen's menu bar" />

| Part | Details |
|---|---|
| ‹ Shelves | Goes back to the [Shelves screen](../shelves.md) (<kbd>Ctrl</kbd>+<kbd>W</kbd>). |
| Shelf name and count | The name of the open shelf and its number of books. |
| Grouping into boxes | Chooses how books are grouped together ([Boxes](#box)). |
| Sort | Chooses the order of the books ([Sort order](#sort)). |
| List / Cards | Switches how the list is shown ([View size](#size)). |
| Search box | Finds books by file name ([Search and filter](./search.md)). |
| Funnel button | Narrows down books by rating, label, and so on ([Search and filter](./search.md#filter)). |

When the window is narrow, the search box and funnel button move above the book list.

## Side panel (view modes) {/* #mode */}

At the top of the side panel, you can choose the view mode from "**All / Lists / Author / Folder**".
You can also switch them in this order with the <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> keys.

### All

Shows all the books on the shelf.
The side panel shows "**New**" and "**History**".

- **New**: Recently added books that you haven't read yet. You can change how many days count as new in [Settings](../settings.md#library).
- **History**: Books you opened recently.

Click a book to select it in the book list. Double-click it to read it right away.
Click a heading to collapse or expand New or History.

### Lists

Shows lists of books you made yourself (reading lists).
See [Reading lists](./selections.md) for details.

### Author

The side panel shows a list of authors. Choose an author to show only their books in the center.
Type a name in the "Find author" box to narrow down the list of authors.
Books with no known author are grouped under "Unknown".

### Folder

The side panel shows folders one level at a time. Choose a folder to show the books in it.
Click the path shown at the top (the breadcrumb) to go back up a level.

:::tip
Drag the border between the side panel and the book list to change the width of the side panel.
:::

## Book list

### View size {/* #size */}

Switch the view with the "**List / Cards**" button in the menu bar. The button shows the icon of the current view.

- **Cards**: A card view that lines up the covers. The book under the mouse pointer is shown a little larger.
- **List**: A table showing the title, author, volume, issue date, rating, progress, size, and more.

<Screenshot id="catalog-list" alt="List view" />

You can choose how the cards look with "Card style" in [Settings](../settings.md#library).

### Badges on books

Cards get badges like these, depending on their state.

| Badge | Meaning |
|---|---|
| NEW | A newly added book |
| Unread | A book you haven't opened yet |
| ○○% | A book you are partway through (how far you've read) |
| Broken | A book that can't be read because the file is damaged |
| Not on this shelf | A book whose information remains, but whose file can't be found |

### Sort order {/* #sort */}

Choose it with "**Sort**" in the menu bar.

| Sort | Details |
|---|---|
| Name | Sorts by author name → series → volume number. |
| Date added | Newly added books come first. |
| Last read | Books you read recently come first. |
| Issue date | Books with a newer issue date (read from the file name) come first. |
| Date modified | Books whose file was modified more recently come first. |

Except for Name, books with the same date are sorted by name.

While a reading list is shown, books appear in the order of the list (List order).

### Choosing books

| Action | What happens |
|---|---|
| Click | Selects the book and opens its [book details](./book-info.md) below it. Click again to deselect it. |
| Double-click | Reads the book. For a box, opens the box. |
| <kbd>Ctrl</kbd>+click | Selects or deselects books one at a time (multiple selection). |
| <kbd>Shift</kbd>+click | Selects a range of books at once. |

When you select several books, a bar appears above the list, and you can save the selected books to a [reading list](./selections.md) all at once.

When you scroll far down the list, a "**Back to top**" button appears at the bottom.

## Boxes {/* #box */}

You can group books, such as those in a series, into a single "box".
Even with many books, the list stays tidy.

<Screenshot id="catalog-box" alt="A list grouped into boxes" />

Choose how to group them with "**Grouping into boxes**" in the menu bar (only available when the view mode is "All").

| Grouping | Details |
|---|---|
| No boxes | Shows all books without grouping. |
| Box automatically | Groups series of three or more books by series, and the remaining books by author. Good for shelves with many kinds of books. |
| Box by series | Groups books of the same series. |
| Box by author | Groups books by the same author. |
| Box by folder | Groups books in the same folder. |

Double-click a box to open it.
Click "**Leave box**" at the top to go back to the original list.

## Shelves are checked automatically

A shelf opens quickly using the last list, and then the app checks the folder again in the background.
If books were added or removed, it lets you know with "Shelf checked and updated".

## Mouse "Back" and "Forward" buttons

If your mouse has "Back" and "Forward" buttons, you can go back and forward through what you did on the Catalog screen (such as switching view modes or opening and leaving boxes).
