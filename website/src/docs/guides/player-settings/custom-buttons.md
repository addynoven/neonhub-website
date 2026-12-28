---
title: Custom player buttons
titleTemplate: Guides
description: Add your own buttons to the video player with short Lua scripts.
---

# Custom player buttons

You can add your own buttons to the video player.
Each button runs a short [Lua](https://www.lua.org/) script inside the player, which is based on [mpv](https://mpv.io/manual/master/#lua-scripting).

Open **Settings** -> **Player** -> **Custom buttons** and tap the plus button.

| Field | When it runs |
| --- | --- |
| **Title** | The label shown on the button |
| **Lua code** | On tap |
| **Lua code (on long press)** | On long press, optional |
| **On startup** | When the player loads, optional |

Tap the star on a button to make it the **primary** button, which is shown directly in the player controls.
The other buttons are in the player's button list.

## Script helpers

The app provides an `aniyomi` table (the name comes from the project Neon Hub is built on), alongside the normal mpv `mp` functions.

| Function | What it does |
| --- | --- |
| `aniyomi.seek_by(seconds)` | Seek forwards or backwards |
| `aniyomi.seek_to(seconds)` | Jump to a time |
| `aniyomi.pause()`, `aniyomi.unpause()`, `aniyomi.pauseunpause()` | Control playback |
| `aniyomi.next_episode()`, `aniyomi.previous_episode()` | Switch episode |
| `aniyomi.show_text(text)` | Show a message |
| `aniyomi.show_ui()`, `aniyomi.hide_ui()`, `aniyomi.toggle_ui()` | Show or hide the controls |
| `aniyomi.set_button_title(text)`, `aniyomi.reset_button_title()` | Change the primary button's label |
| `aniyomi.show_button()`, `aniyomi.hide_button()`, `aniyomi.toggle_button()` | Show or hide the primary button |
| `aniyomi.show_subtitle_settings()`, `aniyomi.show_subtitle_delay()`, `aniyomi.show_audio_delay()`, `aniyomi.show_video_filters()` | Open a player panel |

Inside a button's code, `$id` is replaced with the button's ID, and `$isPrimary` with `true` or `false`.

## Examples

Skip 85 seconds:

```lua
aniyomi.seek_by(85)
```

Toggle subtitles:

```lua
mp.command("cycle sub-visibility")
```

::: warning
Only paste scripts you understand or trust.
:::
