---
title: Advanced editing
titleTemplate: Local source - Guides
description: Add details to local manga and anime.
---

# Advanced editing

You can add details such as author, artist, description and genre to local manga and anime.

Put a file named `details.json` in the series folder:

```json
{
  "title": "Example Title",
  "author": "Example Author",
  "artist": "Example Artist",
  "description": "Example Description",
  "genre": ["genre 1", "genre 2"],
  "status": 0
}
```

Status values: 0 = unknown, 1 = ongoing, 2 = completed, 3 = licensed, 4 = publishing finished, 5 = cancelled, 6 = on hiatus.

For manga, the app converts `details.json` into a `ComicInfo.xml` file the first time it reads it, and `ComicInfo.xml` files are read directly.

## Custom cover

Put an image named `cover.jpg` in the series folder.
