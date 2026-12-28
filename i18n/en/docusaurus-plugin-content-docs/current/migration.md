---
sidebar_position: 9
title: Moving from the old version
---

# Moving from the old version

If you used the earlier Momonga Toshokan (the WPF version, such as "Momonga Toshokan Classic"), your data is carried over **automatically the first time you start the app**.
You don't need to do anything special.

## What is carried over

- Shelves, and the view state of each shelf
- Information for each book (bookmarks, rating, label, binding direction, cover setting, times opened, last read date, date added)
- The last book you read on each shelf (used for [Continue reading](./shelves.md#resume))
- Settings

:::info[About shelf groups]
The new Momonga Toshokan has no shelf groups.
Shelves are sorted automatically into "Local" and "Network" by where they are ([Local and network](./shelves.md#local-network)).
The order of your shelves in the old version is kept, following the order of the groups.
:::

## What is not carried over

- Cover images (thumbnails): They are made again in a new format. The first time you open a shelf, it takes a little while. You can [make them all at once](./shelves.md#thumbnails) by pressing <kbd>F5</kbd> on the Shelves screen.

:::note[If you kept the old version's data in the app's folder]
If you used the old version with its xml files in the same folder as the app (exe), your data is not carried over automatically.
Before you start the new app for the first time, copy `BookDB.xml`, `ShelvesV2.xml`, `History.xml`, and `Settings.xml` to the following folder. If the folder doesn't exist, create it.

```text
%APPDATA%\MomongaToshokan
```
:::

## Your old data stays as it is

The app only reads the old version's data. It never changes or deletes it.
The old and new versions save their data separately, so **you can use both at the same time**.
However, ratings and bookmarks you add in one are not reflected in the other.

## Results of the move

If anything noteworthy happened during the move, it is shown in small text at the bottom of the Shelves screen.
If no data from the old version is found, "Starting with a new library" is shown.

## To carry over the data again

You can't redo the move from within the app.
If you really need to, quit Momonga Toshokan, move the following file somewhere else, and start the app again.

```text
%LOCALAPPDATA%\Packages\Montyu.50264140CC57F_ft2s4hf8vhws4\LocalCache\Local\MomongaToshokan2\library.sqlite
```

:::caution
If you redo the move this way, everything you set in the new Momonga Toshokan, such as ratings, bookmarks, and shelf settings, is lost.
:::
