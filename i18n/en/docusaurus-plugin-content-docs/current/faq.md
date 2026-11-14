---
sidebar_position: 10
title: Troubleshooting
---

# Troubleshooting

## I can't read rar / cbr books {/* #rar */}

To read books in rar / cbr format, you need **UnRAR.dll (64-bit)**, which is used to extract RAR archives.
It is not included with Momonga Toshokan.

First, look at "Advanced" → "RAR / CBR support" in [Settings](./settings.md#advanced).
If it says "Available", you're all set.

### Getting UnRAR.dll

UnRAR.dll is distributed by RARLAB, the developer of WinRAR, separately from WinRAR.

1. Download "**UnRAR.dll**" from RARLAB's "Extras" page ([https://www.rarlab.com/rar_add.htm](https://www.rarlab.com/rar_add.htm)).
2. Run the downloaded file and extract it to any location.
3. Put `UnRAR64.dll` from the `x64` folder in the extracted folder into the same folder as the Momonga Toshokan program (`momonga-app.exe`).
4. Restart Momonga Toshokan.

### Advanced: Putting it in System32

Momonga Toshokan looks for `unrar64.dll` in this order.

1. The same folder as the program (`momonga-app.exe`)
2. `C:\Windows\System32\unrar64.dll`

If you already have `C:\Windows\System32\unrar64.dll` for another app, it works as it is.
You can also put a new one in System32, but you need administrator rights.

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

## I changed the language, but nothing changed

The language setting takes effect **the next time you start the app**. Quit the app and start it again.

## I want to run two copies of Momonga Toshokan

Only one copy of Momonga Toshokan runs at a time.
If you try to start a second one, the window that's already open comes to the front.
(Files you open directly can be opened in separate windows.)

## Where is my data saved? {/* #data */}

All of Momonga Toshokan's data is saved in the following places on your PC.
None of it is sent over the internet.

| Data | Location |
|---|---|
| Shelves, book information, and settings | `%APPDATA%\MomongaToshokan2\library.sqlite` |
| Cover images (thumbnails) | `%LOCALAPPDATA%\MomongaToshokan2\Thumbnails\` |
| Saved copies of shelf lists | `%LOCALAPPDATA%\MomongaToshokan2\ShelfCache\` |
| Logs (only when turned on in Settings) | `%LOCALAPPDATA%\MomongaToshokan2\Logs\` |

:::tip
Type `%APPDATA%` or `%LOCALAPPDATA%` into the address bar of File Explorer to open that location.
It's fine to delete the cover image folder (the images are made again when needed, or you can [make them all at once](./shelves.md#thumbnails) with <kbd>F5</kbd>).
:::
