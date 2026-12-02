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

1. GitHub'da yeni bir depo aç (ör. `ahmetgedik67.github.io` — kullanıcı sitesi olacaksa).
2. Bu klasörün içeriğini depoya gönder:
   ```bash
   cd site
   git init
   git add .
   git commit -m "Kişisel site"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADI/DEPO_ADI.git
   git push -u origin main
   ```
3. Depo → **Settings → Pages** → *Source*: `Deploy from a branch` → Branch: `main`, klasör: `/ (root)` → **Save**.
4. Birkaç dakika içinde site yayında olur:
   - `KULLANICI_ADI.github.io/DEPO_ADI/` (proje sitesi), veya
   - `KULLANICI_ADI.github.io/` (depo adı `KULLANICI_ADI.github.io` ise)

> Not: Alt sayfalar birbirine **göreli** bağlantılarla (`hakkimda.html`) bağlıdır, bu yüzden hem
> kullanıcı sitesinde hem proje sitesinde (`/depo/` altında) sorunsuz çalışır.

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
