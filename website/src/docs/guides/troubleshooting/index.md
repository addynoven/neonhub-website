---
title: Troubleshooting
titleTemplate: Guides
description: Facing source or app issues? Here's how to troubleshoot.
---

# Troubleshooting

Facing source or app issues? Here's how to troubleshoot.

See also the [common issues](/docs/guides/troubleshooting/common-issues) and [library](/docs/faq/library) pages.

## Library updates {#library-updates}

### Entries are skipped
Global updates skip entries on purpose, see [why updates skip entries](/docs/faq/library#why-is-my-global-update-skipping-entries).

### Updates fail for some entries
The error notification after an update lists what failed.
Open the entry, try refreshing it by pulling down, and check the site in WebView.
If the source no longer works, [migrate](/docs/guides/source-migration) the entry.

### Updates do not run in the background
Turn off battery optimization for Neon Hub under <nav to="advanced">, and see [Don't kill my app](https://dontkillmyapp.com/) for your phone's brand.

## WebView

### Accessing websites via WebView

::: tabs
== From Browse
1. Open <nav to="sources"> and tap the source.
1. Tap the **WebView** icon in the top toolbar.
1. Complete a **CAPTCHA** if one is shown, then close it.
== From a series
1. Open a series.
1. Tap the **WebView** button.
1. Complete a **CAPTCHA** if one is shown, then close it.
:::

### Clearing cookies and WebView data
Go to <nav to="advanced">, then tap **Clear cookies** and **Clear WebView data**.

### Updating WebView
Keep [Android System WebView](https://play.google.com/store/apps/details?id=com.google.android.webview) or [Google Chrome](https://play.google.com/store/apps/details?id=com.android.chrome) up to date, whichever your device uses.

## Cloudflare

Some sites use **Cloudflare** to block apps.

1. Open the source in WebView and pass the check.
1. If it loops, change the **Default user agent string** under <nav to="advanced">, then restart the app.
1. If you run your own FlareSolverr server, you can set it under <nav to="advanced">.

If none of this works, wait or use another source.

## Crash logs

Go to <nav to="advanced"> and tap **Share crash logs**.
Attach the file to your [issue](https://github.com/addynoven/NeonHub/issues).
Check it first, as issues are public.

## Installation problems {#app-or-extension-installation-issues}

::: details `INSTALL_FAILED_UPDATE_INCOMPATIBLE`
The installed app was signed with a different key. Back up your data, uninstall it, then install again.
:::

::: details `INSTALL_FAILED_NO_MATCHING_ABIS`
The `.apk` does not match your device's processor. Use the [universal download](/download/).
:::

::: details "Harmful app blocked" or "App isn't certified"
This is Google Play Protect. Tap **More details**, then **Install anyway**.
:::
