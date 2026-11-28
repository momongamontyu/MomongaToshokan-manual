---
sidebar_position: 10
title: Troubleshooting
---

# Troubleshooting

## I can't read rar / cbr books {/* #rar */}

Books in rar / cbr format are read with **UnRAR.dll**, which comes with Momonga Toshokan.
Usually, no setup is needed.

If you can't read them, first look at "Advanced" → "RAR / CBR support" in [Settings](./settings.md#advanced).

### If it says "Unavailable"

UnRAR.dll (`UnRAR64.dll`) is not in the same folder as the Momonga Toshokan program (`momonga-app.exe`).

- **If you installed it with the installer**: Reinstall Momonga Toshokan.
- **If you placed it without the installer**: When you move `momonga-app.exe` somewhere else,
  move `UnRAR64.dll` and `UnRAR-license.txt` along with it.

UnRAR.dll placed anywhere else, such as `C:\Windows\System32`, is not used.

### If it says "Available"

The book file may be damaged, or the archive may have no images in it.
If you see a message like "No image pages (contains .rar ×6)",
the archive contains other archives. Extract the inner archives and read them instead.

:::note[About UnRAR.dll]
UnRAR.dll is freeware distributed by RARLAB, the developer of WinRAR.
Its license is in `UnRAR-license.txt`, in the same folder as the program.
:::

## Some books are shown as "Broken"

Books whose files are damaged and can't be opened are shown as "Broken" in the list.
Check whether they also fail to open in other apps.

## A shelf says "Offline" or "Not found"

- **Offline (list only)**: The external drive or NAS is not connected. Connect it and open the shelf again.
- **Not found**: The folder may have been moved or renamed. Check where the folder is, and add the shelf again.

## What if I rename or move a book file?

Momonga Toshokan tells books apart by the file's **modified date and size**.
So even if you rename a file or move it to another folder, its ratings, bookmarks, and other information carry over.

However, a file is treated as a different book in cases like these.

- When its contents change, for example because you recompressed it
- When the file's modified date changes because of how it was copied

## Cloud sync {/* #sync */}

### I can't turn on "Cloud sync"

If it says "Unavailable because OneDrive was not found", OneDrive is not set up on that PC.
Sign in to OneDrive, then start Momonga Toshokan again.

### It says "The last sync failed"

The reason is shown in the description of "Cloud sync".
If the reason mentions the "format version" (形式版), your PCs have different versions of Momonga Toshokan.
Follow the message and update Momonga Toshokan on the PC with the older version.

### Shelves from my other PC don't show up

**Only network shelves** reach your other PCs ([Local and network](./shelves.md#local-network)).
Local shelves belong to that PC only.
If you keep the same book files on both PCs, add a shelf on each PC, and the book records such as ratings and bookmarks will match.

### "Continue reading" is dimmed and I can't click it

The last book you were reading on the other PC is on a **local shelf** of that PC.
It can't be opened from this PC, so only which book it was is shown ([Continue reading from your other PCs](./shelves.md#resume-other-pc)).

### I tried to change a shelf's folder and was told to add the shelf again

You can't move a local shelf to a network location (or the other way around).
Add a new shelf at the new location, then remove the old one from the list.
Book records such as ratings and bookmarks are kept.

## I changed the language, but nothing changed

The language setting takes effect **the next time you start the app**. Quit the app and start it again.

## I want to run two copies of Momonga Toshokan

Only one copy of Momonga Toshokan runs at a time.
If you try to start a second one, the window that's already open comes to the front.
(Files you open directly can be opened in separate windows.)

## Where is my data saved? {/* #data */}

All of Momonga Toshokan's data is saved in the following places on your PC.
None of it is sent over the internet.
However, when [Cloud sync](./settings.md#sync) is on, files for syncing are placed in your OneDrive.

| Data | Location |
|---|---|
| Shelves, book information, and settings | `%LOCALAPPDATA%\MomongaToshokan2\library.sqlite` |
| Cover images (thumbnails) | `%LOCALAPPDATA%\MomongaToshokan2\Thumbnails\` |
| Saved copies of shelf lists | `%LOCALAPPDATA%\MomongaToshokan2\ShelfCache\` |
| Logs (only when turned on in Settings) | `%LOCALAPPDATA%\MomongaToshokan2\Logs\` |
| Sync files (only when Cloud sync is on) | `%OneDrive%\MomongaToshokanSync\` |

:::tip
Type `%LOCALAPPDATA%` or `%OneDrive%` into the address bar of File Explorer to open that location.
It's fine to delete the cover image folder (the images are made again when needed, or you can [make them all at once](./shelves.md#thumbnails) with <kbd>F5</kbd>).
:::
