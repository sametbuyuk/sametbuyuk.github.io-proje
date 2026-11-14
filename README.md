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
| `kadromuz.html` | Futbolcu kadrosu — oyuncu ismine tıklayınca bilgi çubuğu açılıp kapanır |
| `galeri.html` | Görsel galerisi |
| `tarihce.html` | Kulüp tarihçesi |
| `iletisim.html` | İletişim formu |

## Klasör yapısı

```
css/     stil dosyası (style.css)
js/      JavaScript dosyası (main.js)
img/     görseller (oyuncular/, bayraklar/, haberler/)
data/    JSON veri dosyası (haberler.json)
```

## Kullanılan API

Harici API kullanılmamıştır. Veri kaynağı olarak projede yer alan `data/haberler.json` dosyası `fetch` + `async/await` ile okunmaktadır.

---

## Gereksinimlerin karşılandığı yerler

### HTML

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| H1 | En az 3 ayrı sayfa | ✅ | `index.html`, `kadromuz.html`, `galeri.html`, `tarihce.html`, `iletisim.html` — 5 sayfa |
| H2 | Tüm sayfalarda ortak gezinme menüsü | ✅ | Her `.html` dosyasında `<nav>` ile aynı menü |
| H3 | Anlamsal etiketler: `header`, `nav`, `main`, `section`, `article`, `footer` | ⚠️ | `header/nav/main/section/footer` tüm sayfalarda mevcut; `article` → haber kartları `js/main.js`'te `createElement("article")` ile oluşturuluyor (index.html); `kadromuz.html` oyuncu kartları henüz `div` |
| H4 | `meta viewport` etiketi | ✅ | Tüm `.html` dosyaları — `<head>` bölümü |
| H5 | Doğrulama nitelikli form (`required`, `type="email"`, `minlength`) | ❌ | `iletisim.html` — form alanlarında henüz `required` / `type="email"` / `minlength` yok |
| H6 | Görsellerde anlamlı `alt` metni | ⚠️ | Haber kartları: `js/main.js` — JSON'daki `altMetin` alanından `textContent` ile dolduruldu ✅; `kadromuz.html` oyuncu görselleri: hepsi `"profile-img"` ❌; banner ve galeri görselleri boş ❌ |

### CSS

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| C1 | Tek harici stil dosyası | ✅ | `css/style.css` |
| C2 | Flexbox kullanımı | ✅ | `css/style.css` — `.icerik`, `.oyuncu`, `.puan`, `.bar`, `#haber-modal` vb. |
| C3 | CSS Grid kullanımı | ✅ | `css/style.css` — `.haber-listesi { display: grid; grid-template-columns: repeat(2,1fr) }` |
| C4 | En az 2 kırılma noktalı medya sorgusu (telefon, tablet, masaüstü) | ❌ | `css/style.css` — henüz `@media` sorgusu yok |
| C5 | Mobilde açılıp kapanan menü | ❌ | Henüz hamburger menü yok |
| C6 | CSS değişkenleri (`:root`) | ❌ | Henüz `:root` tanımlanmadı; renkler sabit yazılı |
| C7 | En az bir geçiş (`transition`) veya animasyon | ✅ | `css/style.css` — `nav li a`, `.rsm`, `.icerik`, `#haber-overlay`, `@keyframes belir` |
| C8 | `:hover` ve `:focus` durumları | ✅ | `css/style.css` — `nav li a:hover`, `.icerik:hover`, `#modal-kapat:hover`, `#modal-kapat:focus`, `input:hover`, `input:focus` vb. |

### JavaScript — DOM ve Olaylar

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| J1 | Harici `.js` dosyası, HTML içinde satır içi olay yok | ✅ | `js/main.js` (`defer` ile yüklenir); hiçbir `.html`'de `onclick` vb. yok |
| J2 | `addEventListener` ile en az 3 farklı olay | ✅ | `js/main.js` — `click` (arama ikonu, haber kartı, modal kapat, overlay), `blur` (form alanı), `submit` (iletişim formu), `keydown` (ESC) |
| J3 | JSON/diziden `createElement` ile dinamik oluşturma | ✅ | `js/main.js` — `haberKartlariniGoster()` ve `modalDoldur()` fonksiyonları |
| J4 | Arama veya filtreleme | ❌ | Arama kutusu açılıyor ama filtreleme henüz yazılmadı |
| J5 | `classList` ile görünüm değiştirme | ✅ | `js/main.js` — `#arama.acik`, `#haber-overlay.acik`, `body.modal-aktif`, `.bar.gizli` |

### JavaScript — Veri

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| V1 | `fetch` + `async/await` ile veri çekme | ✅ | `js/main.js` — `haberleriYukle()` fonksiyonu |
| V2 | Yükleniyor durumunun ekranda gösterilmesi | ✅ | `js/main.js` + `css/style.css` — `#haber-durum` ⏳ kartı |
| V3 | Hata durumunun ekranda gösterilmesi | ✅ | `js/main.js` + `css/style.css` — `#haber-durum.haber-hata` ⚠️ kartı |
| V4 | `localStorage` ile en az bir bilginin saklanması | ❌ | Henüz yazılmadı (tema tercihi veya favori haber planlanıyor) |

### JavaScript — Form

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| F1 | `preventDefault` ile JavaScript doğrulaması | ✅ | `js/main.js` — `iletisimFormunuAyarla()` → `olay.preventDefault()` |
| F2 | Hata mesajlarının ilgili alanın **yanında** gösterilmesi | ❌ | `js/main.js` — hatalar şu an `window.alert()` ile gösteriliyor; inline mesaj yok |
| F3 | Başarılı gönderimde kullanıcıya geri bildirim | ⚠️ | `js/main.js` — `window.alert()` ile bildirim var; sayfa içi (inline) geri bildirim değil |

### Güvenli Kodlama

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| G1 | Kullanıcı girdisi `textContent` ile yazılır, `innerHTML` ile değil | ✅ | `js/main.js` — tüm dinamik içerik (haber kartları, modal içeriği) `textContent` kullanır |
| G2 | API anahtarı herkese açık depoya konmaz | ✅ | Harici API kullanılmıyor; veri kaynağı `data/haberler.json` |

### Kod Yönetimi

| # | Gereksinim | Durum | Dosya / Satır |
|---|---|---|---|
| K1 | GitHub deposu | ✅ | https://github.com/sametbuyuk/sametbuyuk.github.io-proje |
| K2 | Düzenli ve anlamlı commit mesajları | ✅ | Git geçmişine bakınız |
| K3 | Düzenli klasör yapısı (`css/`, `js/`, `img/`) | ✅ | Proje kök dizini |
| K4 | Açıklayıcı değişken ve fonksiyon adları | ✅ | `js/main.js` — `haberleriYukle`, `haberKartlariniGoster`, `modalDoldur`, `modalAc`, `modalKapat` vb. |

---

## Özet: Eksik Kalanlar

| Öncelik | Madde |
|---|---|
| ❌ | CSS: `:root` değişkenleri |
| ❌ | CSS: 2 medya sorgusu + mobil hamburger menü |
| ❌ | HTML: `iletisim.html` form doğrulama nitelikleri (`required`, `type="email"`, `minlength`) |
| ❌ | HTML: `kadromuz.html` oyuncu görselleri ve diğer sayfalardaki boş `alt` metinleri |
| ❌ | JS: Arama / filtreleme |
| ❌ | JS: `localStorage` kullanımı |
| ❌ | JS: Form hata mesajları inline (alanın yanında) + başarı geri bildirimi inline |

---

## Ekran görüntüleri


## Yapay zekâ kullanım beyanı

