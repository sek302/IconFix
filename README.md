<div align="center">

<img src="docs/logo.png" alt="IconFix" width="128" />

# IconFix

**Fix your game icons**

[![Release](https://img.shields.io/github/v/release/sek302/IconFix?label=release&color=8b5cf6)](https://github.com/sek302/IconFix/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/sek302/IconFix/total?color=06b6d4)](https://github.com/sek302/IconFix/releases)
![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)
<br />
![C#](https://img.shields.io/badge/C%23-12-239120?logo=csharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-8-512bd4?logo=dotnet&logoColor=white)
![WPF](https://img.shields.io/badge/UI-WPF-5c2d91)
![AI assisted](https://img.shields.io/badge/AI--assisted-Claude-d97757)

<a href="https://github.com/sek302/IconFix/releases/latest"><img src="docs/assets/btn-download.svg" alt="Download" width="210" height="52" /></a>&nbsp;&nbsp;
<a href="https://sek302.github.io/IconFix/"><img src="docs/assets/btn-website.svg" alt="Website" width="210" height="52" /></a>

<br />

<img src="docs/screenshots/main.png" alt="IconFix main window" width="860" />

<br /><br />

<img src="docs/screenshots/extras.png" alt="Extra Features" width="425" />
&nbsp;
<img src="docs/screenshots/settings.png" alt="Settings" width="425" />

</div>

---

Tired of searching the web for game icons and fixing them one by one?

IconFix fixes game shortcut icons that look small, blurry or blank on your desktop. It finds your games automatically, offers high-quality icons for each one, and applies the icon you choose in a single click. Your games still launch through their own launcher.

## Features

- **Finds your games automatically:** Steam, Epic Games (including the new launcher), GOG, Ubisoft Connect, EA app, Battle.net, Amazon Games and Rockstar Games. Games without a launcher are found too, through desktop and Start menu shortcuts, a drive scan and folders you add. You can also add any missing game yourself by picking its `.exe` file.
- **Three icon sources:**
  - **IconFix Archive:** a curated collection of icons hosted in this repository. No setup needed.
  - **SteamGridDB Archive:** the community icon database, available with a free API key.
  - **Upload from PC:** use PNG, JPG/JPEG, ICO, WebP or AVIF images; IconFix turns them into icons for you. Uploaded icons are kept for each game, so you can reuse them later.
- **Sharp shortcuts:** shortcuts are created as real Windows `.lnk` shortcuts, with icons that include 256, 64, 48, 32 and 16 px sizes, so they look crisp at every size.
- **Icon style:** add rounded corners, a border and a shadow to your icons. Existing icons are updated when you change the style.
- **Extra Features:**
  - Remove the arrow from desktop shortcuts.
  - Remove the UAC shield from games that need administrator rights.
  - Hide shortcut names so only the icons remain on your desktop.
  - Every option can be turned off to restore the original look.
- **Shortcut folder:** choose whether shortcuts are created on the desktop or in a folder of your choice.
- **Organize your list:** rename games, hide the ones you don't want, open a game's folder in one click, and sort the list by name.
- **Achievements:** a collection of badges to unlock while you use IconFix. They are just for fun and do not unlock any feature.
- **Six languages:** English, Turkish, German, Spanish, French and Portuguese (Brazil). IconFix starts in your Windows language and you can switch at any time inside the app.
- **Dark and light theme.**
- **Automatic updates:** IconFix finds new versions and installs them in one click. Your settings and icons are kept.

## Download

Get the latest version from the **[Releases page](https://github.com/sek302/IconFix/releases/latest)**:

| File | Description |
| --- | --- |
| `IconFix.Setup.Vx.y.z.exe` | Installer (recommended) |
| `IconFix.Setup.Vx.y.z.zip` | Portable version, just extract and run `IconFix.exe` |

The installer opens in your Windows language. Updates install silently from inside the app; the portable version replaces itself with the new files.

**Requirements:** Windows 10 or 11 (64-bit). No separate .NET installation is needed.

> Windows SmartScreen may show a warning the first time because the app is new and not yet widely known. Click **More info → Run anyway** to continue.

## How to use

1. Open IconFix. Your games are listed automatically.
2. Click a game to see the available icons.
3. Pick an icon, or upload your own image, and click **Apply Selected Icon**.
4. The shortcut is created or updated with the new icon.

To use the SteamGridDB Archive, the app asks for a free API key and shows you how to get it in a few steps. The IconFix Archive and your own images need no key.

## Technical details

- **Language and framework:** C# 12, .NET 8 and WPF (Windows Presentation Foundation).
- **Architecture:** MVVM pattern with separate layers for models, services, view models and views. Each launcher plugs in through a shared platform interface, so new platforms are easy to add.
- **Dependencies:** no external packages except Magick.NET for image conversion (WebP, AVIF).
- **Shortcuts:** plain Windows `.lnk` shortcuts; games still start through their own launcher, such as Steam or Epic Games.
- **Icons:** every icon is built as one `.ico` file with 256, 64, 48, 32 and 16 px sizes.
- **Interface:** custom borderless window, dark and light themes, and six interface languages that switch without restarting.
- **Distribution:** self-contained 64-bit build, Inno Setup installer and automatic updates through GitHub Releases.
- **AI-assisted development:** IconFix was built with the help of Claude, the AI assistant by Anthropic. Design decisions, testing and releases are done by the developer.

## Privacy

No account, no ads and no personal data collection. Your settings, your API key and your uploaded icons stay on your computer (`%APPDATA%\SteamIconManager`). The app goes online for icon search, looking up game names and checking for updates.

To help improve the app, anonymous usage statistics and error reports are sent. They are sent with a random ID; your name, files, game folders, IP address and location are never sent. You can turn this off at any time under **Settings > Send anonymous usage statistics**. Feedback is sent only when you send it.

See the [Privacy Policy](https://sek302.github.io/IconFix/privacy.html) for details.

## Feedback

Found a bug or have an idea? Use the **Feedback** form inside the app, or open an [issue](https://github.com/sek302/IconFix/issues).

## Support

IconFix is free and every feature is available to everyone. If you'd like to support development, you can do so on [Patreon](https://www.patreon.com/cw/sek302).

---

<div align="center">

<a href="https://alternativeto.net/software/iconfix/about/?utm_source=badge&utm_medium=referral" target="_blank"><img src="https://alternativeto.net/static/badges/badge-wide-dark.svg" alt="IconFix | AlternativeTo" width="406" height="77"></a>

Developed by **Selami Emir KAYMAKCI**

</div>
