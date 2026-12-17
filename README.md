<div align="center">

<img src="docs/logo.png" alt="IconFix" width="128" />

# IconFix

**Oyun simgelerini düzelt · Fix your game icons**

[![Release](https://img.shields.io/github/v/release/sek302/IconFix?label=release&color=8b5cf6)](https://github.com/sek302/IconFix/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/sek302/IconFix/total?color=06b6d4)](https://github.com/sek302/IconFix/releases)
![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)
<br />
![C#](https://img.shields.io/badge/C%23-12-239120?logo=csharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-8-512bd4?logo=dotnet&logoColor=white)
![WPF](https://img.shields.io/badge/UI-WPF-5c2d91)
![AI assisted](https://img.shields.io/badge/AI--assisted-Claude-d97757)

**[🌐 Web sitesi / Website](https://sek302.github.io/IconFix/)**

[Türkçe](#türkçe) · [English](#english)

<br />

<img src="docs/screenshots/main.png" alt="IconFix" width="860" />

<br /><br />

<img src="docs/screenshots/extras.png" alt="Ek Özellikler / Extra Features" width="425" />
&nbsp;
<img src="docs/screenshots/settings.png" alt="Ayarlar / Settings" width="425" />

</div>

---

## Türkçe

Oyun simgelerini internette arayıp tek tek düzeltmekten yoruldun mu?

IconFix, masaüstündeki oyun kısayollarının küçük, bulanık ya da boş görünen simgelerini düzeltir. Oyunlarını otomatik bulur, her oyun için yüksek kaliteli simgeler sunar ve seçtiğin simgeyi tek tıkla uygular. Oyunların yine kendi başlatıcısı üzerinden açılır.

### Özellikler

- **Oyunlarını otomatik bulur:** Steam, Epic Games, GOG, Ubisoft Connect, EA app, Battle.net, Amazon Games ve Rockstar Games. Başlatıcısı olmayan oyunlar da masaüstü ve Başlat menüsü kısayollarından, sürücü taramasından ve eklediğin klasörlerden bulunur. Listede olmayan bir oyunu `.exe` dosyasını seçerek kendin ekleyebilirsin.
- **Hazır simgeler:** her oyun için IconFix Arşivi'nden ve internetten yüksek kaliteli simgeler gelir. Arşivdeki simgeler hiçbir ayar gerektirmez.
- **Kendi görsellerin:** PNG, JPEG, WebP, AVIF ve diğer biçimlerdeki resimlerini kullan, IconFix bunları senin için simgeye çevirir. Yüklediğin simgeler saklanır, sonra tekrar kullanabilirsin.
- **Net kısayollar:** kısayollar gerçek Windows `.lnk` kısayolu olarak oluşturulur, simgeler 256, 64, 48, 32 ve 16 px boyutlarını içerir. Her boyutta keskin görünür.
- **Simge stili:** simgelere yuvarlak köşe, çerçeve ve gölge ekle. Ayarı değiştirdiğinde mevcut simgeler de güncellenir.
- **Kısayol oku ve UAC kalkanı:** masaüstü kısayollarındaki oku ve yönetici izni isteyen oyunlardaki kalkan işaretini kaldır. Her seçenek geri alınabilir.
- **Kısayol klasörü:** kısayolların masaüstünde mi yoksa seçtiğin bir klasörde mi oluşturulacağına sen karar verirsin.
- **Oyun listesini düzenle:** oyunların adını değiştir, istemediklerini listeden gizle, oyun klasörünü tek tıkla aç, listeyi ada göre sırala.
- **Koyu ve açık tema**, Türkçe ve İngilizce arayüz.
- **Otomatik güncelleme:** IconFix yeni sürümleri kendisi bulur ve tek tıkla kurar. Ayarların ve simgelerin korunur.

### İndirme

En son sürümü **[Releases sayfasından](https://github.com/sek302/IconFix/releases/latest)** indir:

| Dosya | Açıklama |
| --- | --- |
| `IconFix.Setup.Vx.y.z.exe` | Kurulum dosyası (önerilen) |
| `IconFix.Setup.Vx.y.z.zip` | Taşınabilir sürüm, klasöre çıkarıp `IconFix.exe` dosyasını çalıştır |

**Gereksinimler:** Windows 10 veya 11 (64-bit). Ayrıca .NET kurman gerekmez.

> Uygulama yeni olduğu için Windows SmartScreen ilk açılışta uyarı gösterebilir. Devam etmek için **Ek bilgi → Yine de çalıştır**'a tıkla.

### Nasıl kullanılır

1. IconFix'i aç. Oyunların otomatik olarak listelenir.
2. Bir oyuna tıkla, uygun simgeler gösterilir.
3. Bir simge seç ya da kendi görselini yükle ve **Seçili İkonu Uygula**'ya bas.
4. Kısayol yeni simgeyle oluşturulur veya güncellenir.

İnternetten simge aramak için uygulama ücretsiz bir API anahtarı ister ve nasıl alacağını birkaç adımda gösterir. IconFix Arşivi ve kendi görsellerin için anahtar gerekmez.

### Teknik detaylar

- **Dil ve çatı:** C# 12, .NET 8 ve WPF (Windows Presentation Foundation).
- **Mimari:** MVVM düzeni; modeller, servisler, görünüm modelleri ve görünümler ayrı katmanlarda. Her başlatıcı ortak bir platform arayüzüyle eklenir, yeni platformlar kolayca eklenebilir.
- **Bağımlılıklar:** Görüntü dönüştürme (WebP, AVIF) için Magick.NET dışında harici paket yok.
- **Kısayollar:** Saf Windows `.lnk` kısayolları; oyun yine Steam, Epic Games gibi kendi başlatıcısı üzerinden açılır.
- **Simgeler:** Her simge 256, 64, 48, 32 ve 16 px boyutlarını içeren tek bir `.ico` dosyası olarak oluşturulur.
- **Arayüz:** Özel çerçevesiz pencere, koyu ve açık tema, anında değişen Türkçe/İngilizce dil desteği.
- **Dağıtım:** Kendi içinde .NET barındıran (self-contained) 64-bit sürüm, Inno Setup kurulumu ve GitHub Releases üzerinden otomatik güncelleme.
- **Yapay zeka destekli geliştirme:** IconFix, Anthropic'in yapay zeka asistanı Claude'un desteğiyle geliştirildi. Tasarım kararları, test ve yayın geliştiriciye aittir.

### Gizlilik

Hesap, reklam ya da kişisel veri toplama yok. Ayarların ve yüklediğin simgeler yalnızca bilgisayarında (`%APPDATA%\SteamIconManager`) saklanır. Uygulama internete simge araması, oyun adlarını bulma ve güncelleme kontrolü için bağlanır.

Uygulamayı geliştirebilmek için 1.5.0 sürümünden itibaren anonim kullanım istatistikleri ve hata raporları gönderilir. Bunlar rastgele bir kimlikle gider; adın, dosyaların, oyun klasörlerin, IP adresin ve konumun gönderilmez. İstediğin zaman **Ayarlar > Anonim kullanım istatistiklerini gönder** seçeneğiyle kapatabilirsin. Geri bildirim yalnızca sen gönderdiğinde iletilir.

Ayrıntılar için [Gizlilik Politikası](https://sek302.github.io/IconFix/privacy.html).

### Geri bildirim

Bir hata mı buldun ya da bir fikrin mi var? Uygulamadaki **Geri Bildirim** formunu kullan veya bir [issue](https://github.com/sek302/IconFix/issues) aç.

### Destek ol

IconFix ücretsizdir ve tüm özellikleri herkese açıktır. Geliştirmeye destek olmak istersen [Patreon](https://www.patreon.com/cw/sek302) üzerinden katkıda bulunabilirsin.

---

## English

Tired of searching the web for game icons and fixing them one by one?

IconFix fixes game shortcut icons that look small, blurry or blank on your desktop. It finds your games automatically, offers high-quality icons for each one, and applies the icon you choose in a single click. Your games still launch through their own launcher.

### Features

- **Finds your games automatically:** Steam, Epic Games, GOG, Ubisoft Connect, EA app, Battle.net, Amazon Games and Rockstar Games. Games without a launcher are found too, through desktop and Start menu shortcuts, a drive scan and folders you add. You can also add any missing game yourself by picking its `.exe` file.
- **Ready-made icons:** every game gets high-quality icons from the IconFix Archive and the web. Archive icons work without any setup.
- **Your own images:** use PNG, JPEG, WebP, AVIF and other image files; IconFix turns them into icons for you. Uploaded icons are kept so you can reuse them later.
- **Sharp shortcuts:** shortcuts are created as real Windows `.lnk` shortcuts, with icons that include 256, 64, 48, 32 and 16 px sizes, so they look crisp at every size.
- **Icon style:** add rounded corners, a border and a shadow to your icons. Existing icons are updated when you change the style.
- **Shortcut arrow and UAC shield:** remove the arrow from desktop shortcuts and the shield badge from games that need administrator rights. Every option can be undone.
- **Shortcut folder:** choose whether shortcuts are created on the desktop or in a folder of your choice.
- **Organize your list:** rename games, hide the ones you don't want, open a game's folder in one click, and sort the list by name.
- **Dark and light theme**, English and Turkish interface.
- **Automatic updates:** IconFix finds new versions and installs them in one click. Your settings and icons are kept.

### Download

Get the latest version from the **[Releases page](https://github.com/sek302/IconFix/releases/latest)**:

| File | Description |
| --- | --- |
| `IconFix.Setup.Vx.y.z.exe` | Installer (recommended) |
| `IconFix.Setup.Vx.y.z.zip` | Portable version, just extract and run `IconFix.exe` |

**Requirements:** Windows 10 or 11 (64-bit). No separate .NET installation is needed.

> Windows SmartScreen may show a warning the first time because the app is new and not yet widely known. Click **More info → Run anyway** to continue.

### How to use

1. Open IconFix. Your games are listed automatically.
2. Click a game to see the available icons.
3. Pick an icon, or upload your own image, and click **Apply Selected Icon**.
4. The shortcut is created or updated with the new icon.

To search for icons on the web, the app asks for a free API key and shows you how to get it in a few steps. The IconFix Archive and your own images need no key.

### Technical details

- **Language and framework:** C# 12, .NET 8 and WPF (Windows Presentation Foundation).
- **Architecture:** MVVM pattern with separate layers for models, services, view models and views. Each launcher plugs in through a shared platform interface, so new platforms are easy to add.
- **Dependencies:** no external packages except Magick.NET for image conversion (WebP, AVIF).
- **Shortcuts:** plain Windows `.lnk` shortcuts; games still start through their own launcher, such as Steam or Epic Games.
- **Icons:** every icon is built as one `.ico` file with 256, 64, 48, 32 and 16 px sizes.
- **Interface:** custom borderless window, dark and light themes, Turkish/English language switch without restarting.
- **Distribution:** self-contained 64-bit build, Inno Setup installer and automatic updates through GitHub Releases.
- **AI-assisted development:** IconFix was built with the help of Claude, the AI assistant by Anthropic. Design decisions, testing and releases are done by the developer.

### Privacy

No account, no ads and no personal data collection. Your settings and uploaded icons stay on your computer (`%APPDATA%\SteamIconManager`). The app goes online for icon search, looking up game names and checking for updates.

To help improve the app, version 1.5.0 and later send anonymous usage statistics and error reports. They are sent with a random ID; your name, files, game folders, IP address and location are never sent. You can turn this off at any time under **Settings > Send anonymous usage statistics**. Feedback is sent only when you send it.

See the [Privacy Policy](https://sek302.github.io/IconFix/privacy.html) for details.

### Feedback

Found a bug or have an idea? Use the **Feedback** form inside the app, or open an [issue](https://github.com/sek302/IconFix/issues).

### Support

IconFix is free and every feature is available to everyone. If you'd like to support development, you can do so on [Patreon](https://www.patreon.com/cw/sek302).

---

<div align="center">

Geliştiren / Developed by **Selami Emir KAYMAKCI**

</div>
