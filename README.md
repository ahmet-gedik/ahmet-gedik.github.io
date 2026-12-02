# ahmetgedik — kişisel site

Bilişim Teknolojileri öğretmeni **Ahmet Gedik** için hazırlanmış statik site.
Framework yok; sadece HTML + CSS + birkaç satır JavaScript. GitHub Pages'te doğrudan yayınlanır.

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa — hero, öne çıkanlar, projeler, zaman çizelgesi, son haberler |
| `hakkimda.html` | Özgeçmiş, künye, uzmanlıklar, kariyer çizelgesi |
| `projelerimiz.html` | SDS-GÖZCÜ, HAYATNET, Güneş Odak + diğer çalışmalar |
| `basarilar.html` | Kronolojik başarı çizelgesi (en eski → en yeni) + 8 fotoğraflık galeri |
| `dersler.html` | Anaokulundan 8. sınıfa ders içerikleri, araçlar, kulüp etkinlikleri |
| `haberler.html` | 7 ayrı haber (en eski → en yeni) |
| `iletisim.html` | E-posta, X, Instagram, LinkedIn, konum |

## Yerel önizleme

```bash
cd site
python -m http.server 8123
```

Sonra tarayıcıda: <http://127.0.0.1:8123>

## GitHub Pages'te yayınlama

Site **kullanıcı sitesi** olarak, kök adreste yayınlanır:

> **https://ahmet-gedik.github.io/**

Bunun için depo adı tam olarak `ahmet-gedik.github.io` olmak zorundadır (GitHub'ın kuralı budur;
başka bir ad verilirse adres `https://ahmet-gedik.github.io/DEPO_ADI/` şeklinde alt yola düşer).

Depo: `https://github.com/ahmet-gedik/ahmet-gedik.github.io` — **public**.

### Ayarlar

| Ayar | Değer |
|---|---|
| Kaynak | `Deploy from a branch` |
| Dal | `main` |
| Klasör | `/ (root)` |

İlk yayından sonra güncelleme yalnızca `git push` ile yapılır; Pages her push'ta kendini yeniler.

### Elle kurmak gerekirse

```bash
cd site
git remote add origin https://github.com/ahmet-gedik/ahmet-gedik.github.io.git
git push -u origin main
```

Sonra depo → **Settings → Pages** → Branch: `main`, klasör: `/ (root)` → **Save**.

> Not: Sayfalar birbirine **göreli** bağlantılarla (`hakkimda.html`) bağlıdır; kök adreste de
> alt yolda da sorunsuz çalışır.

## Güncelleme

- **Yeni haber:** `haberler.html` içine mevcut `<article class="article">` bloklarından birini kopyalayıp
  tarih, başlık, görsel ve metni değiştir. Sıralama en eski → en yeni olduğu için yeni haberi **en alta** ekle.
- **Yeni başarı:** `basarilar.html` içindeki `<ol class="timeline">` listesinin sonuna `<li>` ekle.
- **Görsel:** `assets/img/` klasörüne koy, aynı adla `src` ver. 900–1200 px genişlik yeterli.
- **Renk/boşluk:** tüm tasarım `assets/css/style.css` içindeki `:root` değişkenlerinde tanımlı.

## Notlar

- Yazı tipleri Google Fonts'tan (Manrope + Inter) yüklenir; internet yoksa sistem yazı tipine düşer.
- Fotoğraflar `arsiv/02-gorseller/` klasöründen seçilmiştir; kişisel veri (TC kimlik no, adres, telefon)
  sitede **yer almaz**.
