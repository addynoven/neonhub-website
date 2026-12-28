---
title: Download
description: Download the latest version of Neon Hub.
lastUpdated: false
editLink: false
aside: false
prev: false
next: false
---

<script setup>
import DownloadButtons from "@theme/components/DownloadButtons.vue";
import Changelog from "@theme/components/Changelog.vue";
</script>

# Download

<DownloadButtons group="primary" />

<Changelog hide-asset-selection-tip />

## Other downloads

<DownloadButtons group="other" />

## Updating

Neon Hub can check for new releases itself, under <nav to="about"> then **Check for updates**.
You can also download the newest release here and install it over the old one.
Your library stays.

Coming from the old **Neon Manga** app? Neon Hub has a new app ID, so it installs next to the old app.
Follow [moving from Neon Manga](/docs/guides/getting-started#coming-from-neon-manga).

## Verifying your download

Releases are published on [GitHub](https://github.com/addynoven/NeonHub/releases).
The APK is signed with a certificate whose SHA-256 fingerprint is:

```text
1dc8e688aad1288413c2ab19fbbf673a1ebd5e0d80acbe614c0749c1babe7fab
```

You can check it with `apksigner verify --print-certs`.

## Play Protect warnings

Android may show "Harmful app blocked" or "App not installed as app isn't certified" for apps installed from outside the Play Store.
Tap **More details**, then **Install anyway**.
