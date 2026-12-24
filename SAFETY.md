# How Roomier keeps your files safe

Roomier is a cleaner, so the most important thing it does is *not* remove the wrong thing. This page lists every rule. In the app's code they live in one place, a single safety guard, and unit tests cover them.

## How a clean works

1. **Scan.** Each cleanup category finds items and labels them **Safe**, **Your call** or **Protected**. Every item passes through the safety guard; anything the guard refuses is shown with a lock and the reason, and can't be ticked.
2. **Preview.** Nothing is removed without a list of exactly what will go and how much space it frees. Smart Clean only ever includes Safe items.
3. **Check again.** Right before acting, the guard checks every item a second time, because files change between a scan and a clean. Items that are now protected, already gone, or belong to an app that has since been opened are skipped and listed.
4. **Trash.** Items are moved to the Trash with macOS's own Trash API, so Finder's Put Back works too. Roomier records each one in History with its own **Put Back** button.
5. **Dry run.** Until you turn dry run off (Settings > Safety), steps 1 to 3 happen but step 4 is only simulated. Dry run is on for every new install.

Everything goes to the Trash except these, which can't be put back:

- **Safe caches**, only if you switch on "Delete Safe caches right away". It is off by default.
- **Homebrew, Xcode simulators and Docker**, which are cleaned by [their own tools](#tools-that-clean-their-own-files).
- What is already in the Trash, when you choose to empty it.

The preview names them before you clean.

Roomier never cleans by itself. The weekly scan only updates the numbers.

## Never touched, whatever the settings say

- Anything outside your home folder (apps are the one exception, below), and anything inside your home folder that is a link pointing outside it.
- Your home folder itself, its main folders (Documents, Desktop, Downloads, Pictures, Music, Movies, Library, ...) and the folders directly inside Library.
- `~/.ssh`, `~/.gnupg`, the Trash folder itself (emptying the Trash is a separate, confirmed action).
- Keychains, iCloud Drive (`Library/Mobile Documents`), cloud storage folders (`Library/CloudStorage`: Google Drive, Dropbox, OneDrive), Mail, Messages, Photos, Preferences, Accounts, Calendars, Safari, app containers (`Library/Containers`, `Library/Group Containers`), iPhone and iPad backups (`MobileSync`), Contacts, privacy settings (`com.apple.TCC`), Xcode user data.
- Anything inside a Photos, Music, TV or iMovie library. Manage those from their apps.
- Blender files (`.blend`, `.blend1`, `.blend2`, ...), EXR renders, password databases (`.kdbx`), keychain files, sparse bundles (they can hold backups).
- Cache folders that sync, accounts, purchases or security depend on (iCloud, CloudKit, Keychain, App Store, Find My, Apple Pay, Software Update and similar) are never listed.
- Folders Roomier cleans *inside* but never removes, such as `~/Library/Caches`, `~/.npm` or Xcode's DerivedData folder itself.

## Your protected folders

In first-run setup and in Settings > Safety you choose folders to protect. Nothing inside them is ever offered for removal, and neither is any folder that contains one of them. Roomier suggests folders that look like work: code projects, Blender projects, design and video files.

**Don't Suggest This Again** (right-click any item) adds it to an ignore list, also editable in Settings.

## Your own files (Largest Files, Duplicates, Downloads, the storage map)

These are your files rather than caches, so the rules are stricter. A file is protected if it is:

- in your Library or in a hidden folder (use the matching cleanup category instead),
- an app (use the Apps list),
- stored in iCloud Drive (deleting it would remove it from all your devices),
- in a folder that holds a Blender file, or one level below such a folder (renders, textures),
- part of a git project,
- a folder that is a git project, or holds one up to three levels down. A folder with more than 5,000 folders inside (too many to check quickly) is kept too.

## Project build folders (Project Junk)

`node_modules`, build output, `.build`, `DerivedData`, Python virtual environments, Rust `target`, Gradle and CocoaPods folders are offered only when:

- the folder really is build output for that project type (for example `node_modules` next to a `package.json`, `target` next to a `Cargo.toml`, a virtual environment with a `pyvenv.cfg`),
- and, if the project is a git repository, the repository has **no uncommitted changes** and git itself says the folder is **ignored**. If git isn't available or can't answer, the folder is protected.

Projects you haven't touched for 60 days (you can change it) are Safe. More recent ones, Python environments and CocoaPods folders are always Your call.

## Duplicates

- Files are compared by size, then a quick fingerprint, then a full SHA-256 of the contents. Hard links to the same file are not counted as copies.
- One copy in every group is kept. Roomier prefers the copy in Documents, then Pictures, Movies or Music, then Desktop, and Downloads last; a copy in a protected folder always wins.
- Before removing a copy, Roomier checks that the kept copy still exists and still matches, and refuses to remove every copy of a group.

## Apps

- Only apps in `/Applications` or `~/Applications` (one folder deep) can be uninstalled, and only by moving them to the Trash.
- Apple's own apps, apps in `/Applications/Utilities`, links to apps, and Roomier itself are protected.
- An app that is open can't be uninstalled until you quit it.
- The uninstall preview also lists the app's own folders in your Library, each with a checkbox: support files, caches, cookies, website data, saved window state and logs. Support files aren't ticked for you, because they can hold the app's documents and settings. Only a folder named after the app, directly inside `Application Support`, `Caches`, `HTTPStorages`, `WebKit`, `Saved Application State` or `Logs`, can go, and never one macOS uses (`com.apple.…`). App containers, group containers and preferences always stay.
- App Leftovers lists the same kinds of folders for apps that are no longer on the Mac: only when neither the app nor another app from its developer is installed, and nothing in them changed for 30 days. Support files aren't ticked for you there either.
- If macOS needs an administrator password to move the app, macOS asks for it.

## Tools that clean their own files

Some things are best removed by their own tool, so Roomier runs the tool instead of moving files:

- Homebrew: `brew cleanup --prune=all` (the size comes from its own `--dry-run`; Homebrew is told not to update or send analytics).
- Xcode simulators: `xcrun simctl delete unavailable`, and `xcrun simctl runtime delete` for simulator runtimes you choose.
  A runtime that Xcode picked for one of its SDKs (`xcrun simctl runtime match list`) is protected: Xcode's build tools can need it, also when building for a real device. If the runtime Xcode picked isn't installed, none is protected for that SDK. Roomier asks Xcode again right before removing a runtime, in case it picked that one after the scan. Each runtime shows its build number, so two runtimes of the same version can be told apart.
- Docker (only while it is running): `docker builder prune --all` for the build cache, and `docker image prune --all` for images that no container uses (always Your call). Containers and volumes are never touched, because they can hold your data.

These can't be put back, which is why simulator runtimes and Docker images are always Your call. Unavailable simulators count as Safe: the system version they need is no longer installed, so they can't run. Dry run skips them too.

## Things Roomier cannot see without Full Disk Access

macOS hides parts of your Library and the Trash from apps without Full Disk Access. Roomier never guesses about what it can't see: those folders are simply left out, and the app tells you so.

## Demo mode

`Roomier --demo` shows a made-up Mac, for screenshots and demos. It scans nothing, saves no settings or history (window sizes the system notes during a demo are put back when it quits), and a clean only shows what it would have done. It reads nothing from your Mac except app and folder icons, and which common apps are installed so their real icons show.
