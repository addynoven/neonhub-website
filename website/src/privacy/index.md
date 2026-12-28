---
title: Privacy policy
description: What the Neon Hub app and this website store, and what they send over the network.
editLink: false
---

# Privacy policy

Neon Hub is a free and open source Android app.
This page describes what the app does with your data, based on its [source code](https://github.com/addynoven/NeonHub).

## The short version

- Neon Hub has no accounts of its own and no server that collects your data.
- Neon Hub adds no analytics, crash reporting or ads of its own. One library it uses, Google Cast, [sends usage data to Google](#libraries-from-other-companies).
- It does connect to the internet to do its job, and the services it connects to can see your IP address and what you asked them for.

## What stays on your device

Your library, reading and watching history, categories, settings and downloads are stored on your device, in the app's own storage and in the [storage folder](/docs/faq/storage) you choose.
Login tokens for trackers and sync services are stored on the device too.

Crash logs are not sent anywhere.
**Share crash logs** in <nav to="advanced"> creates a file, and you decide whether to send it to anyone.

## What the app connects to on its own

| Service | Why | What it can see |
| --- | --- | --- |
| GitHub | Checking for app updates, and refreshing the list of suggested sources | Your IP address |
| Extension and plugin repositories | Listing, installing and updating extensions and novel plugins, including repositories added during first setup | Your IP address |
| Sources you use | Browsing, library updates, covers, chapters and videos, and extension health checks | Your IP address, the requests for titles you open, and any login or cookies for that site |
| AniList, MyAnimeList (through Jikan), Kitsu and MangaUpdates | [Related titles and watch order](#related-titles) | Titles or IDs of entries you open |
| Google | The [Cast library](#libraries-from-other-companies) | Your IP address and Cast usage data |

## Related titles

Opening a title's page, or tapping **Refresh related**, can look up its watch order and recommendations.
This is on by default.
The app asks the title's source, which may include searches for words from the title or for its genres, and sends the title or a tracker ID to AniList, Jikan, Kitsu and, for manga and novels, MangaUpdates.
Answers are kept for a while, so not every visit asks again.
Asking for recommendations for several library entries does the same for each.
You can turn off the two sections or each provider in the settings.

## What happens only when you turn it on or use it

- **Trackers.** After you log in to a tracking service, the app sends it your progress, status, scores and dates, and searches it by title. See [Tracking](/docs/guides/tracking).
- **Automatic tracking** (newer versions, off by default). Adding a title to your library, or finishing a chapter or episode, searches your logged-in trackers for its names and links a certain match, or asks you. Adult titles are linked as private, or skipped if you choose.
- **Sync.** If you set up SyncYomi, Google Drive or WebDAV, a copy of your library data (and whatever else you select) is uploaded to that server or account. With Google Drive the app asks for access to its own app data and to files it creates.
- **Online subtitles.** Only when you tap to get or search subtitles in the player. A linked AniList or MyAnimeList ID goes to ani.zip, the title to Cinemeta, and the show and episode to OpenSubtitles, and the chosen file is downloaded.
- **AniSkip.** If enabled, the anime's ID and episode number are sent to AniSkip to find openings and endings.
- **Data saver.** If enabled, image addresses are sent to the data saver service you choose (your own Bandwidth Hero server, wsrv.nl or reSmush.it), which downloads and compresses the images.
- **FlareSolverr** and **custom DNS over HTTPS.** Requests go to the server you configure.
- **Discord Rich Presence.** If you connect Discord, what you are reading or watching is shown to Discord and to people who can see your status.
- **Torrents.** Playing a torrent makes your IP address visible to its trackers and to other peers.
- **Casting.** Casting to a TV uses your local network, and the app may run a small web server on your device so the TV can fetch the video.
- **Built-in gallery sources** (newer versions). If you log in, the site's login cookies are stored on your device and sent to that site. They may be included in backups and sync data that contain app settings, so treat those as private. Importing favourites reads your list from the site and does not change it.
- **Batch Add** (newer versions). The links you paste are opened with the matching source.
- **Live TV, network streams and WebView.** These connect to the addresses you open.

## Libraries from other companies

- **Google Cast.** On devices with Google Play services, the app starts this library and looks for Cast devices when its main screen opens, even if you never cast. Google says the library [automatically collects data](https://developers.google.com/cast/docs/android_sender/data_disclosure) about device discovery, casting sessions, your device and the app, sends it to Google, and that you cannot opt out. It uses Google's datatransport library for sending. [Google's privacy policy](https://policies.google.com/privacy).
- **Discord SDK.** The app loads it every time it opens, even if you never connect Discord. Your activity is shared only after you log in and turn Rich Presence on. The library has its own usage reporting, and it may send data to Discord before that; we could not confirm either way. [Discord's privacy policy](https://discord.com/privacy).
- **Google Drive client.** Used only when you set up or use Google Drive sync. [Google's privacy policy](https://policies.google.com/privacy).

## Third parties

Extensions and novel plugins are made by other people.
An extension is code that runs with the app's permissions, so it can reach the network and the data the app can reach.
Only install ones you trust.

Sources, trackers, sync providers and the other services above have their own privacy policies, and Neon Hub does not control them.

## Permissions

| Permission | Used for |
| --- | --- |
| Internet, network and Wi-Fi state | Everything that goes online, and "only on Wi-Fi" options |
| Nearby Wi-Fi devices and multicast | Finding TVs to cast to |
| Storage (Android 9 and older) | Reading and writing your chosen folder |
| Install and delete packages, see installed apps | Installing and listing extensions, and installing app updates. Android shows its own prompt for every install |
| Notifications, foreground services, wake lock, ignore battery optimization | Library updates, downloads, backups and playback in the background |
| Camera | Only for scanning the QR code of a sync API key |

Removing the app deletes the data in its own storage.
Files in the folder you chose stay until you delete them.

## This website

This site is hosted on GitHub Pages, so GitHub receives your IP address when you visit it.
The site asks the GitHub API for the newest release, and some pages load pictures from GitHub.
It has no analytics and no tracking cookies.
Your light or dark theme choice is saved in your browser.

## Changes and contact

This page can change when the app changes; its history is [public](https://github.com/addynoven/neonhub-website/commits/main).
Questions go to the [issue tracker](https://github.com/addynoven/NeonHub/issues).
Issues there are public, so do not include personal information.
