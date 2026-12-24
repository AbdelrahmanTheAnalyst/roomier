<p align="center"><img src="site/img/icon-256.png" width="128" height="128" alt="Roomier icon"></p>

<h1 align="center">Roomier</h1>

<p align="center"><b>See what fills your Mac. Clear it safely.</b><br>
A storage map and a careful cleaner for macOS 13 or later, on Apple silicon and Intel.</p>

<p align="center">
  <a href="https://github.com/AbdelrahmanTheAnalyst/roomier/releases/latest/download/Roomier.zip"><b>Download Roomier</b></a> ·
  <a href="https://roomier-mac.vercel.app">Website</a> ·
  <a href="SAFETY.md">Safety rules</a> ·
  <a href="https://github.com/AbdelrahmanTheAnalyst/roomier/issues">Report a problem</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/img/shots/overview-dark-1280.webp">
    <img src="site/img/shots/overview-1280.webp" width="880" alt="Roomier's Overview: free space, what Smart Clean would free, items worth a look, the biggest apps and files">
  </picture>
</p>

Roomier maps everything that takes space on a Mac, from apps and big files to caches and Xcode leftovers, and clears the parts that are safe to clear. Files go to the Trash first, so they can be put back. It is free while in beta, needs no account and sends nothing anywhere.

> The pictures show a made-up Mac (Roomier's demo mode), not a real person's files.

## What it does

| | |
| --- | --- |
| **Storage map** | The whole Mac as blocks sized by the space they take. Click into any folder. What Changed lists what grew or shrank since a map from a day or more before. |
| **Apps** | Every app with its size, its data in your Library and when you last opened it. Uninstall moves the app to the Trash and lets you pick which of its data goes too. |
| **Largest files** | Every file over 100 MB, junk or not, by kind, with Quick Look. |
| **Cleanup** | App caches, logs, Xcode, developer caches (npm, pip, uv, Homebrew, Docker and more), AI models, downloads, project build folders, app leftovers, duplicates and the Trash. Each item says what it is and what happens if it goes. |
| **Smart Clean** | Removes only items marked Safe, after showing the full list. |
| **History** | Every clean, item by item, with Put Back. |
| **Menu bar** | Free space at a glance, a weekly scan and a low-space alert. It never cleans by itself. |

## How it keeps your files safe

- **One safety guard decides.** Every item is checked when it is found, and again right before anything happens.
- **Preview before every clean.** Nothing goes without a list of exactly what will go.
- **Trash, not delete.** Files go to the Trash, and History has Put Back for each one. A few things are cleaned by their own tool (Homebrew, Xcode simulators, Docker images); those can't be put back, and neither can Safe caches if you choose to delete them right away (off by default). Roomier says so before you clean.
- **Dry run first.** Every clean is only simulated until you turn dry run off.
- **Your work is protected.** Folders you protect, your files in git projects, Blender files and their renders, iCloud Drive, Photos and Music libraries, keychains, Mail, Messages and iPhone backups are never touched. Inside a git project, Roomier can clean only build folders, like `node_modules`, and only when git ignores the folder and nothing is left uncommitted.

Every rule is listed in [SAFETY.md](SAFETY.md).

## Screens

<table>
<tr>
<td width="50%"><img src="site/img/shots/storage-map-1280.webp" alt="Storage map"><br><b>Storage map</b></td>
<td width="50%"><img src="site/img/shots/smart-clean-preview-1280.webp" alt="Smart Clean preview"><br><b>Preview before every clean</b></td>
</tr>
<tr>
<td><img src="site/img/shots/xcode-1280.webp" alt="Xcode cleanup"><br><b>Xcode and simulators</b></td>
<td><img src="site/img/shots/uninstall-1280.webp" alt="Uninstall with leftovers"><br><b>Uninstall with its data</b></td>
</tr>
<tr>
<td><img src="site/img/shots/largest-files-1280.webp" alt="Largest files"><br><b>Largest files by kind</b></td>
<td><img src="site/img/shots/history-1280.webp" alt="History with Put Back"><br><b>History with Put Back</b></td>
</tr>
</table>

## Install

1. [Download Roomier](https://github.com/AbdelrahmanTheAnalyst/roomier/releases/latest/download/Roomier.zip), unzip it and drag **Roomier** to **Applications**.
2. Roomier isn't notarized by Apple yet, so the first time macOS says it can't check it. Click **Done**, then open **System Settings › Privacy & Security**, scroll down and click **Open Anyway** next to "Roomier" was blocked. Confirm with **Open Anyway** and Touch ID or your password. On macOS 13 or 14 you can instead right-click Roomier, choose **Open**, then click **Open** again.
3. On first launch Roomier asks for **Full Disk Access** (so it can see your whole Library and the Trash) and suggests folders to protect.

Or, in Terminal, after moving Roomier to Applications:

```sh
xattr -dr com.apple.quarantine /Applications/Roomier.app && open /Applications/Roomier.app
```

## How it is built

- Native **SwiftUI** app with a menu bar extra and a main window, for macOS 13 or later, shipped as one universal binary for Apple silicon and Intel.
- **Swift Package Manager** with three parts: a Foundation-only engine (scanning, the safety guard, the cleaner, the storage map layout and duplicate finding), the app, and a read-only command line tool.
- **One safety guard** is the only code that decides what may be removed. Each cleanup category is its own rule, and every rule's results pass through the guard twice.
- **Duplicates** are found by size, then a quick fingerprint, then a full SHA-256 of the contents.
- **Unit tests** cover the guard, the cleaner, every scanner and the demo Mac. They run only in temporary folders.
- **Demo mode** shows a made-up Mac, and the app takes its own window pictures (ScreenCaptureKit) for this page and the website.
- **GitHub Actions** builds, tests and screenshots the real app on every change. Signing with Developer ID and notarization are ready to switch on.

The app's source code is private. This repository holds the website (`site/`), the pictures and the downloads.

## Privacy

Roomier has no account, no analytics and no crash reporting, and it does not connect to the internet. See the [privacy policy](https://roomier-mac.vercel.app/privacy).

---

Built by [Abdelrahman S.](https://abdelrahman-automation-demos.vercel.app) · © 2026 · All rights reserved.
