---
title: Local source
titleTemplate: Guides
description: Read your own manga and novels, and watch your own videos.
---

# Local source

Neon Hub can read and play files that are already on your device.

## Where to put files

Your [storage location](/docs/faq/storage) has one folder for each kind:

| Folder | For | Shown in |
| --- | --- | --- |
| `local` | Manga and comics | **Read** -> Local source |
| `localnovels` | Novels | **Novels** -> Local novels |
| `localanime` | Anime and other video | **Watch** -> Local source |

Open them under <nav to="sources"> and use the switch at the top.

## Manga {#manga}

Each series is a folder inside `local`, and each chapter is a folder of images or an archive inside it.

```text
local/
└── Series title/
    ├── cover.jpg
    ├── Chapter 1/
    │   ├── 001.jpg
    │   └── 002.jpg
    └── Chapter 2.cbz
```

Supported archives are `zip`, `cbz`, `rar`, `cbr`, `7z`, `cb7`, `tar` and `cbt`.
`epub` files can also be used.
A folder or archive is one chapter.
Folders inside an archive are ignored.

::: tip
Add a file named `.nomedia` to the folder so the images do not show up in your gallery.
:::

## Novels {#novels}

Put `epub` or `txt` files in `localnovels`, or use the **Add book** button in Local novels to pick a file from your device.

```text
localnovels/
├── A single book.epub
└── A series/
    ├── cover.jpg
    ├── Volume 1.epub
    └── Volume 2.txt
```

A book on its own is one entry.
A folder is one entry made of all the books inside it, in name order.
An `epub` is split into its chapters.

## Anime {#anime}

Each series is a folder inside `localanime`, with one video file per episode.

```text
localanime/
└── Series title/
    ├── cover.jpg
    ├── Episode 1.mkv
    └── Episode 2.mp4
```

Supported files include `mkv`, `mp4`, `webm`, `avi`, `mov`, `flv` and `wmv`.

* A series can have season folders, each holding its own episodes.
* The cover can be named `cover`, `poster`, `folder` or `thumb`; a background image can be named `background`, `fanart`, `backdrop` or `banner`.
* If there is no cover, the app takes a frame from a video.

## More

To add descriptions, authors and genres, see [advanced editing](/docs/guides/local-source/advanced).
If you add files later, pull down on the series page to refresh it.
