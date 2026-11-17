# Galatasaray Taraftar Sitesi

- **Canlı site:** _(GitHub Pages adresi yayına alınınca buraya yazılacak)_
- **GitHub deposu:** https://github.com/sametbuyuk/sametbuyuk.github.io-proje

CEN303 Web ve Mobil Programlama dersi final projesi. Yalnızca HTML, CSS ve JavaScript ile hazırlanmıştır; framework veya jQuery gibi kütüphane kullanılmamıştır. Yalnızca ikonlar için Font Awesome (PDF'in izin verdiği ikon kütüphanesi) kullanılmıştır.

## Sitenin amacı

Galatasaray hakkında haberler, kadro, galeri, kulüp tarihçesi ve iletişim formu sunan çok sayfalı, duyarlı bir taraftar sitesi.

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` | Anasayfa — haberler `data/haberler.json`'dan `fetch` ile çekilip dinamik kart olarak listelenir; karta tıklayınca blur overlay modal açılır |
| `kadromuz.html` | Futbolcu kadrosu — `data/oyuncular.json`'dan çekilir; oyuncuya tıklayınca bilgi modali açılır |
| `galeri.html` | Görsel galerisi |
| `tarihce.html` | Kulüp tarihçesi |
| `iletisim.html` | İletişim formu — JS ile doğrulama, inline hata mesajları, form taslağı localStorage'da saklanır |

## Klasör yapısı

```
css/     stil dosyası (style.css)
js/      JavaScript dosyası (main.js)
img/     görseller (oyuncular/, bayraklar/, haberler/)
data/    JSON veri dosyaları (haberler.json, oyuncular.json)
```

## Kullanılan API

- **ESPN herkese açık API (anahtarsız):** `https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings` — tüm sayfalarda sol taraftaki Süper Lig puan durumu tablosu bu adresten `fetch` + `async/await` ile çekilir (`js/main.js` → `puanDurumunuYukle()`). API anahtarı gerektirmez, bu yüzden depoda gizli bilgi yoktur. Resmî olarak belgelenmiş bir API olmadığından yanıt vermezse kutuda hata mesajı gösterilir.
- **Yerel JSON:** `data/haberler.json` ve `data/oyuncular.json` dosyaları `fetch` + `async/await` ile okunur.

---

## Gereksinimlerin karşılandığı yerler

### HTML

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| H1 | En az 3 ayrı sayfa | ✅ | `index.html`, `kadromuz.html`, `galeri.html`, `tarihce.html`, `iletisim.html` — 5 sayfa |
| H2 | Tüm sayfalarda ortak gezinme menüsü | ✅ | Her `.html` dosyasında `<nav>` ile aynı menü |
| H3 | Anlamsal etiketler: `header`, `nav`, `main`, `section`, `article`, `footer` | ✅ | `header/nav/main/section/footer` tüm sayfalarda; `article` → `tarihce.html` içerik bölümü (statik) ve haber kartları `js/main.js` `haberKartlariniGoster()` ve oyuncu kartları `oyuncuKartlariniGoster()` ile `createElement("article")` |
| H4 | `meta viewport` etiketi | ✅ | Tüm `.html` dosyaları — `<head>` bölümü |
| H5 | Doğrulama nitelikli form (`required`, `type="email"`, `minlength`) | ✅ | `iletisim.html` — `ad` (required, minlength="2"), `soyad` (required, minlength="2"), `eposta` (type="email", required), `mesaj` (required, minlength="10") |
| H6 | Görsellerde anlamlı `alt` metni | ✅ | Haber kartları: `js/main.js` `haberKartlariniGoster()` — JSON'daki `altMetin`; galeri: `galeri.html`; tarihçe: `tarihce.html`; bannerlar: tüm sayfalarda |

### CSS

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| C1 | Tek harici stil dosyası | ✅ | `css/style.css` |
| C2 | Flexbox kullanımı | ✅ | `css/style.css` — `#social`, `.icerik`, `.oyuncu`, `.puan`, `#haber-modal`, `.arama-satir` vb. |
| C3 | CSS Grid kullanımı | ✅ | `css/style.css` — `.haber-listesi`, `.kadro-listesi`, `.galeri-listesi` |
| C4 | En az 2 kırılma noktalı medya sorgusu | ✅ | `css/style.css` — `@media (max-width: 950px)` ve `@media (max-width: 600px)` |
| C5 | Mobilde açılıp kapanan menü | ✅ | `css/style.css` + `js/main.js` — `hamburgerMenusunuAyarla()`, `#hamburger`, `#nav-menu.nav-acik` |
| C6 | CSS değişkenleri (`:root`) | ✅ | `css/style.css` — satır 6: `--renk-kirmizi`, `--renk-sari`, `--renk-arka`, `--renk-beyaz`, `--renk-golge`, `--yari-cerceve`, `--gecis` |
| C7 | En az bir geçiş (`transition`) veya animasyon | ✅ | `css/style.css` — `nav li a`, `.rsm`, `.icerik`, `#haber-overlay`, `#oyuncu-overlay`, `@keyframes belir` |
| C8 | `:hover` ve `:focus` durumları | ✅ | `css/style.css` — `nav li a:hover`, `.icerik:hover`, `#modal-kapat:hover/focus`, `.arama-satir:hover/focus`, `input:focus` vb. |

### JavaScript — DOM ve Olaylar

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| J1 | Harici `.js` dosyası, HTML içinde satır içi olay yok | ✅ | `js/main.js` (`defer` ile yüklenir); hiçbir `.html`'de `onclick` vb. yok |
| J2 | `addEventListener` ile en az 3 farklı olay | ✅ | `js/main.js` — `click`, `blur`, `submit`, `input`, `keydown` |
| J3 | JSON/diziden `createElement` ile dinamik oluşturma | ✅ | `js/main.js` — `haberKartlariniGoster()`, `oyuncuKartlariniGoster()`, `modalDoldur()`, `oyuncuModalDoldur()`, `aramaYap()` |
| J4 | Arama veya filtreleme | ✅ | `js/main.js` — `aramaYap()`: haber başlıkları/metinleri ve oyuncu adları/mevkileri üzerinde canlı filtreleme; sonuçlar `#arama-sonuc` dropdown ile gösterilir |
| J5 | `classList` ile görünüm değiştirme | ✅ | `js/main.js` — `#arama.acik`, `#arama-sonuc.acik`, `#haber-overlay.acik`, `#oyuncu-overlay.acik`, `body.modal-aktif`, `#nav-menu.nav-acik` |

### JavaScript — Veri

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| V1 | `fetch` + `async/await` ile veri çekme | ✅ | `js/main.js` — `haberleriYukle()` (`data/haberler.json`), `kadroYukle()` (`data/oyuncular.json`) ve `puanDurumunuYukle()` (ESPN API) |
| V2 | Yükleniyor durumunun ekranda gösterilmesi | ✅ | `js/main.js` + `css/style.css` — `#haber-durum` ⏳ kartı ve `#kadro-durum` ⏳ kartı |
| V3 | Hata durumunun ekranda gösterilmesi | ✅ | `js/main.js` + `css/style.css` — `.haber-hata` ⚠️ kartı; her iki fetch'te `try/catch` |
| V4 | `localStorage` ile en az bir bilginin saklanması | ✅ | `js/main.js` — `formTaslaginiAyarla()`: form alanları her `input` olayında `formTaslagi` anahtarıyla kaydedilir; başarılı gönderimde temizlenir |

### JavaScript — Form

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| F1 | `preventDefault` ile JavaScript doğrulaması | ✅ | `js/main.js` — `iletisimFormunuAyarla()` → `olay.preventDefault()` |
| F2 | Hata mesajlarının ilgili alanın **yanında** gösterilmesi | ✅ | `js/main.js` — `hataMesajiniGoster()`: her alanın altındaki `<span class="alan-hata">` |
| F3 | Başarılı gönderimde kullanıcıya geri bildirim | ✅ | `js/main.js` — `#form-basari` div'i sayfada gösterilir |

### Güvenli Kodlama

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| G1 | Kullanıcı girdisi `textContent` ile yazılır, `innerHTML` ile değil | ✅ | `js/main.js` — tüm dinamik içerik `textContent` ile yazılır; içerik temizleme `replaceChildren()` ile yapılır, projede `innerHTML` kullanılmaz |
| G2 | API anahtarı herkese açık depoya konmaz | ✅ | Kullanılan ESPN API'si anahtarsızdır; depoda anahtar yok |

### Kod Yönetimi

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| K1 | GitHub deposu | ✅ | https://github.com/sametbuyuk/sametbuyuk.github.io-proje |
| K2 | Düzenli ve anlamlı commit mesajları | ✅ | Git geçmişine bakınız |
| K3 | Düzenli klasör yapısı (`css/`, `js/`, `img/`, `data/`) | ✅ | Proje kök dizini |
| K4 | Açıklayıcı değişken ve fonksiyon adları | ✅ | `js/main.js` — `haberleriYukle`, `haberKartlariniGoster`, `modalDoldur`, `modalAc`, `kadroYukle`, `oyuncuKartlariniGoster`, `aramaYap` vb. |

---

## Özet: Tüm zorunlu gereksinimler karşılandı ✅

---

## Ekran görüntüleri

_(Proje tamamlandıktan sonra telefon ve masaüstü görünümleri eklenecek.)_
