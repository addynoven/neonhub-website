---
title: Common issues
titleTemplate: Troubleshooting - Guides
description: How to tackle common problems with sources and the app.
---

# Common issues

## Basic issues

### Slow loading
This can be the site, your connection, or limits the site sets.

### "Invalid location" error
The app cannot use your storage folder.

* Go to <nav to="data-and-storage">, tap **Storage location** and select your folder again.
* Do not use the root of your storage or system folders such as **Downloads**. Create a dedicated folder. See [Storage](/docs/faq/storage).

## Connection errors

### `Unable to resolve host`, `Failed to connect`, `timeout`, `connection reset`

* Switch between Wi-Fi and mobile data.
* Try **DNS over HTTPS** under <nav to="advanced">, and restart the app.
* The site may be down.

### `CertPathValidatorException`
Check that your device's date and time are correct, then try another network.

## HTTP errors

| Error | Usual meaning | Try |
| --- | --- | --- |
| 401 | Login expired | Log in again (for trackers, under <nav to="tracking">) |
| 403 | Blocked | See [Cloudflare](/docs/guides/troubleshooting/#cloudflare) |
| 404 | Page removed | Refresh the entry, or [migrate](/docs/guides/source-migration) it |
| 429 | Too many requests | Pause downloads and updates and wait a while |
| 5xx | The site has a problem | Check it in WebView and try later |

If this does not help, see [Diagnosis](/docs/guides/troubleshooting/diagnosis).
