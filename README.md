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

Steam ve Epic Games gibi başlatıcılar masaüstüne `.url` kısayolları oluşturur. Windows bu kısayolların simgelerini düzgün ölçekleyemez, bu yüzden simgeler bulanık ya da uyumsuz görünür.

IconFix bu kısayolları gerçek `.lnk` Windows kısayollarına çevirir, net ve yüksek çözünürlüklü simgeler seçmenizi sağlar ve kendi resimlerinizi `.ico` dosyasına dönüştürür. Oyunlarınız yine kendi başlatıcıları üzerinden açılır.

### Özellikler

- **Net masaüstü simgeleri:** bulanık `.url` kısayollarını gerçek `.lnk` kısayollarıyla ve çok boyutlu simgelerle (256, 64, 48, 32, 16 px) değiştirir.
- **Simge arama:** her oyun için çok sayıda yüksek çözünürlüklü simge arasından tek tıkla seçim yapın.
- **Kendi resimleriniz:** PNG, JPEG, WebP veya AVIF dosyalarınızı kullanın, IconFix bunları sizin için `.ico` dosyasına çevirir.
- **Birçok platform:** Steam, Epic Games, GOG, Ubisoft Connect, Amazon Games, EA app ve Rockstar Games. Oyunlar otomatik bulunur, başka bir oyun klasörünü de ekleyebilirsiniz.
- **Ek Özellikler:** masaüstü kısayollarındaki oku ve yönetici izni isteyen oyunlardaki UAC kalkanını kaldırın. Her seçenek geri alınabilir.
- **Koyu ve açık tema**, Türkçe ve İngilizce arayüz.
- **Otomatik güncelleme:** IconFix yeni sürümleri kendisi bulur ve tek tıkla kurar. Ayarlarınız ve simgeleriniz korunur.

### İndirme

En son sürümü **[Releases sayfasından](https://github.com/sek302/IconFix/releases/latest)** indirin:

| Dosya | Açıklama |
| --- | --- |
| `IconFix.Setup.Vx.y.z.exe` | Kurulum dosyası (önerilen) |
| `IconFix.Setup.Vx.y.z.zip` | Taşınabilir sürüm, klasöre çıkarıp `IconFix.exe` dosyasını çalıştırın |

**Gereksinimler:** Windows 10 veya 11 (64-bit). Ayrıca .NET kurmanız gerekmez.

> Uygulama yeni olduğu için Windows SmartScreen ilk açılışta uyarı gösterebilir. Devam etmek için **Ek bilgi → Yine de çalıştır**'a tıklayın.

### Nasıl kullanılır

1. IconFix'i açın. Yüklü oyunlarınız otomatik listelenir.
2. Bir oyuna tıklayın, uygun simgeler gösterilir.
3. Bir simge seçin ya da kendi resminizi yükleyin ve **Seçili İkonu Uygula**'ya basın.
4. Masaüstü kısayolu yeni simgeyle oluşturulur veya güncellenir.

İlk simge aramasında uygulama ücretsiz bir API anahtarı ister ve bunu birkaç adımda nasıl alacağınızı gösterir.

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

Hesap gerekmez. Ayarlarınız ve yüklediğiniz simgeler yalnızca bilgisayarınızda (`%APPDATA%\SteamIconManager`) saklanır. Uygulama internete sadece simge araması, oyun adlarını bulma ve güncelleme kontrolü için bağlanır. Geri bildirim yalnızca siz gönderdiğinizde iletilir.

### Geri bildirim

Bir hata mı buldunuz ya da bir fikriniz mi var? Uygulamadaki **Geri Bildirim** formunu kullanın veya bir [issue](https://github.com/sek302/IconFix/issues) açın.

---

## English

Launchers like Steam and Epic Games create `.url` desktop shortcuts that Windows struggles to scale, leaving your icons blurry or mismatched.

IconFix converts them into real `.lnk` Windows shortcuts, lets you pick crisp, high-resolution icons, and turns your own images into `.ico` files, while your games still launch through their original clients.

### Features

- **Sharp desktop icons:** replaces blurry `.url` shortcuts with real `.lnk` shortcuts and multi-size icons (256, 64, 48, 32, 16 px).
- **Icon search:** pick from many high-resolution icons for each game with a single click.
- **Your own images:** use PNG, JPEG, WebP or AVIF files; IconFix converts them to `.ico` for you.
- **Many platforms:** Steam, Epic Games, GOG, Ubisoft Connect, Amazon Games, EA app and Rockstar Games. Games are found automatically, and you can add any other game folder.
- **Extra Features:** remove the arrow from desktop shortcuts and the UAC shield from games that need administrator rights. Every option can be undone.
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

1. Open IconFix. Your installed games are listed automatically.
2. Click a game to see the available icons.
3. Pick an icon, or upload your own image, and click **Apply Selected Icon**.
4. The desktop shortcut is created or updated with the new icon.

The first time you search for icons, the app asks for a free API key and shows you how to get it in a few steps.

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

No account needed. Your settings and uploaded icons stay on your computer (`%APPDATA%\SteamIconManager`). The app only goes online for icon search, looking up game names and checking for updates. Feedback is sent only when you send it.

### Feedback

Found a bug or have an idea? Use the **Feedback** form inside the app, or open an [issue](https://github.com/sek302/IconFix/issues).

---

<div align="center">

Geliştiren / Developed by **Selami Emir KAYMAKCI**

</div>
