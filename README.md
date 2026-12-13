# Galatasaray Taraftar Sitesi

- **Canlı site:** https://sametbuyuk.github.io/sametbuyuk.github.io-proje/
- **GitHub deposu:** https://github.com/sametbuyuk/sametbuyuk.github.io-proje

CEN303 Web Mobil Programlama dersi final projesi. Site yalnızca HTML, CSS ve JavaScript ile hazırlanmıştır. Framework veya hazır kütüphane (Bootstrap, Tailwind, jQuery vb.) kullanılmamıştır; dışarıdan yalnızca ikonlar için Font Awesome yüklenir.

## Sitenin amacı

Galatasaray taraftarları için hazırlanmış, çok sayfalı ve telefon/tablet/masaüstü uyumlu bir taraftar sitesidir. Ziyaretçi güncel haberleri okuyabilir, takım kadrosunu ve oyuncu bilgilerini inceleyebilir, Süper Lig puan durumunu her sayfada görebilir, kulüp tarihçesini okuyabilir ve iletişim formuyla mesaj gönderebilir.

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` | Anasayfa. Haberler `data/haberler.json` dosyasından çekilip kart olarak listelenir; karta tıklayınca haberin tamamı arka planı bulanık bir pencerede (modal) açılır. |
| `kadromuz.html` | Takım kadrosu. 17 oyuncu `data/oyuncular.json` dosyasından çekilir; oyuncuya tıklayınca fotoğraf, ülke bayrağı, yaş, mevki, forma numarası ve kısa özet gösterilir. |
| `galeri.html` | Fotoğraf galerisi. Görsele tıklayınca görsel, açıklamasıyla birlikte sayfanın üstünde bir pencerede (modal) büyük açılır. |
| `tarihce.html` | Kulübün kuruluşu, kurucuları ve Ali Sami Yen'in "Galatasaraylılık" yazısı. |
| `iletisim.html` | İletişim formu. Alanlar JavaScript ile doğrulanır, hata mesajı ilgili alanın altında çıkar, yazılanlar taslak olarak tarayıcıda saklanır. Site statik olduğu için mesaj bir sunucuya gönderilmez; başarılı gönderimde kullanıcıya onay mesajı gösterilir. |

Tüm sayfalarda ortak olanlar: üstte site içi arama (haber ve oyuncu arar), mobilde açılıp kapanan menü, Süper Lig puan durumu tablosu (masaüstünde solda hep açık; tablet ve telefonda içerik öne çıksın diye başlığa tıklayınca açılıp kapanır).

## Duyarlı (responsive) tasarım

Site masaüstü öncelikli yazılmıştır: temel stiller geniş ekran içindir, ekran daraldıkça `max-width` medya sorguları devreye girer. Tüm sayfalarda `<meta name="viewport" content="width=device-width, initial-scale=1.0">` bulunur.

| Ekran | Genişlik | Medya sorgusu (`css/style.css`) | Değişenler |
|---|---|---|---|
| Masaüstü | 1101 px ve üzeri | Yok (temel stiller) | Menü ve puan durumu solda dikey sütunda, puan tablosu hep açık. Haberler 2, kadro 4, galeri 3 sütun. |
| Küçük masaüstü | 951 – 1100 px | `@media (max-width: 1100px)` — satır 973 | Kadro 3 sütuna iner (oyuncu kartları taşmasın diye). |
| Tablet | 601 – 950 px | `@media (max-width: 950px)` — satır 983 | Sol sütun kalkar, menü içeriğin üstünde yatay sıralanır. Puan durumu kapalı başlar, başlığa tıklayınca açılır. Haberler 2, kadro 3, galeri 2 sütun. Banner yüksekliği 150 px. |
| Telefon | 600 px ve altı | `@media (max-width: 600px)` — satır 1104 | Menü hamburger butonuyla açılıp kapanır. Haberler tek, kadro ve galeri 2 sütun. İletişim formunda etiket ve alan alt alta. Haber penceresi ekranın ortasında açılır, uzun metin kutu içinde kaydırılır. Banner yüksekliği 110 px, üst çubuktaki arama kutusu daralır. |

Sayfalar 320 px ile 1920 px arasındaki 18 farklı genişlikte; normal hâlde, arama kutusu, puan tablosu ve mobil menü açıkken ayrı ayrı denenmiş, hiçbirinde yatay taşma olmadığı kontrol edilmiştir.

## Gereksinimlerin karşılandığı yerler

Satır numaraları teslim edilen sürüme göredir.

### HTML

| Gereksinim | Dosya / satır |
|---|---|
| En az 3 ayrı sayfa | 5 sayfa: `index.html`, `kadromuz.html`, `galeri.html`, `tarihce.html`, `iletisim.html` |
| Tüm sayfalarda ortak gezinme menüsü | Her sayfada aynı `<nav>`, örn. `index.html` satır 36 |
| Anlamsal etiketler | `header` (`index.html` 31), `nav` (36), `section` (35), `main` (66), `footer` (71); `article` → `tarihce.html` satır 66. Haber ve oyuncu kartları da `article` olarak oluşturulur (`js/main.js` 557 ve 226) |
| `meta viewport` | Tüm sayfalarda satır 5 |
| Doğrulama nitelikleri olan form | `iletisim.html`: ad `required minlength="2"` (75), soyad `required minlength="2"` (85), e-posta `type="email" required` (95), mesaj `required minlength="10"` (105) |
| Görsellerde anlamlı `alt` | `galeri.html` 65–80; JS ile oluşturulan görsellerde: oyuncu fotoğrafı (`js/main.js` 235), haber görseli (564), bayrak (345), takım logosu (943) |

### CSS (`css/style.css`)

| Gereksinim | Satır |
|---|---|
| Tek harici stil dosyası | Tüm sayfalar yalnızca `css/style.css` dosyasını kullanır |
| Flexbox | `#social` 38, `section` 122, `.icerik` 167, `.puan` 259 |
| CSS Grid | `.haber-listesi` 159, `.galeri-listesi` 399, `.kadro-listesi` 511 |
| En az iki kırılma noktası | Küçük masaüstü `@media (max-width: 1100px)` 973, tablet `@media (max-width: 950px)` 983, telefon `@media (max-width: 600px)` 1104 |
| Mobilde açılıp kapanan menü | `#hamburger` 950, `#nav-menu.nav-acik` 1155 (JS: `hamburgerMenusunuAyarla()` `js/main.js` 197) |
| CSS değişkenleri (`:root`) | 6 |
| Geçiş / animasyon | `nav li a` transition 145, `.icerik` 172, modal geçişleri 715 ve 729, `@keyframes belir` 563 |
| `:hover` ve `:focus` | `nav li a:hover` 147, `input:focus` / `textarea:focus` 486–488, `#modal-kapat:hover, :focus` 753–754, `.arama-satir:hover, :focus` 656–657 |

### JavaScript — DOM ve olaylar (`js/main.js`)

| Gereksinim | Satır |
|---|---|
| Harici `.js`, satır içi olay yok | Tüm sayfalar `<script src="js/main.js" defer>` kullanır; HTML dosyalarında `onclick` vb. yoktur |
| `addEventListener` ile en az 3 farklı olay | `click` 12, `input` 171, `keydown` 186, `blur` 489, `submit` 500, `transitionend` 430; galeri görsellerinde `click` + `preventDefault` 842 |
| JSON verisinden `createElement` ile dinamik oluşturma | Haber kartları `haberKartlariniGoster()` 550, oyuncu kartları `oyuncuKartlariniGoster()` 219, puan tablosu `puanTablosunuGoster()` 911, galeri modalı `galeriModalOlustur()` 765 |
| Arama / filtreleme | `aramaYap()` 52 (haber başlık/metni ve oyuncu ad/mevkisinde arar), `aramaFilteresiniAyarla()` 167 |
| `classList` ile görünüm değiştirme | Arama kutusu 13, mobil menü 203, form alanı geçerli/geçersiz 450–452, modal açma 415, puan durumu aç/kapat (tablet/telefon) `puanDurumuAcKapatAyarla()` 1002 |

### JavaScript — veri

| Gereksinim | Satır |
|---|---|
| `fetch` ve `async/await` | `kadroYukle()` 259, `haberleriYukle()` 598, `puanDurumunuYukle()` 971 |
| Yükleniyor durumu | `index.html` 67 (haberler), `kadromuz.html` 64 (kadro), her sayfada puan tablosu (örn. `index.html` 62) |
| Hata durumu | `catch` blokları: `js/main.js` 276 (kadro), 617 (haberler), 990 (puan durumu); mesajlar ekranda gösterilir |
| `localStorage` | İletişim formu taslağı: `formTaslaginiAyarla()` 850 — okuma 858, kaydetme 883; başarılı gönderimde silinir 525 |

### JavaScript — form

| Gereksinim | Satır |
|---|---|
| Gönderimde JS ile doğrulama (`preventDefault`) | `iletisimFormunuAyarla()` 481, `preventDefault` 501, kurallar `alaniDogrula()` 455 |
| Hata mesajı ilgili alanın yanında | `hataMesajiniGoster()` 445; her alanın altındaki `<span class="alan-hata">` (`iletisim.html` 76, 86, 96, 106) |
| Başarılı gönderimde geri bildirim | `js/main.js` 516–519, `iletisim.html` 65 (`#form-basari`) |

### Güvenli kodlama

| Gereksinim | Açıklama |
|---|---|
| Kullanıcı girdisi `textContent` ile yazılır | Ekrana yazılan tüm metinler `textContent` ile yazılır (örn. başarı mesajı 516). Projede `innerHTML` kullanılmaz; içerik temizlemek için `replaceChildren()` kullanılır. |
| API anahtarı depoda yok | Kullanılan ESPN API'si anahtarsızdır. |

### Kod yönetimi

| Gereksinim | Açıklama |
|---|---|
| GitHub deposu ve anlamlı commit mesajları | https://github.com/sametbuyuk/sametbuyuk.github.io-proje — commit geçmişi |
| Düzenli klasör yapısı | `css/`, `js/`, `img/`, `data/` |
| Açıklayıcı adlar | Türkçe ve işlevini anlatan adlar: `haberleriYukle`, `oyuncuModalAc`, `alaniDogrula`, `puanTablosunuGoster` vb. |

## Kullanılan API

| Kaynak | Adres | Nerede kullanılıyor |
|---|---|---|
| ESPN herkese açık API (anahtarsız, ücretsiz) | `https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings` | Her sayfadaki Süper Lig puan durumu tablosu — `js/main.js`, `puanDurumunuYukle()` (satır 971) |
| Yerel JSON | `data/haberler.json` | Anasayfa haberleri ve arama — `haberleriYukle()` (satır 598) |
| Yerel JSON | `data/oyuncular.json` | Kadro sayfası ve arama — `kadroYukle()` (satır 259) |

ESPN API'si anahtar istemediği için depoda gizli bilgi yoktur. Bu adres ESPN tarafından resmî olarak belgelenmiş bir API değildir; yanıt vermezse tabloda "Puan durumu şu an yüklenemiyor." mesajı gösterilir ve sitenin geri kalanı çalışmaya devam eder.

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Anasayfa | ![Anasayfa masaüstü](img/ekran-goruntuleri/index-masaustu.jpg) | ![Anasayfa telefon](img/ekran-goruntuleri/index-telefon.jpg) |
| Kadromuz | ![Kadromuz masaüstü](img/ekran-goruntuleri/kadromuz-masaustu.jpg) | ![Kadromuz telefon](img/ekran-goruntuleri/kadromuz-telefon.jpg) |
| Galeri | ![Galeri masaüstü](img/ekran-goruntuleri/galeri-masaustu.jpg) | ![Galeri telefon](img/ekran-goruntuleri/galeri-telefon.jpg) |
| Tarihçe | ![Tarihçe masaüstü](img/ekran-goruntuleri/tarihce-masaustu.jpg) | ![Tarihçe telefon](img/ekran-goruntuleri/tarihce-telefon.jpg) |
| İletişim | ![İletişim masaüstü](img/ekran-goruntuleri/iletisim-masaustu.jpg) | ![İletişim telefon](img/ekran-goruntuleri/iletisim-telefon.jpg) |

## Şablon kullanımı

Bu proje, geçmiş yıllarda kendi tasarladığım bir web sitesi şablonu temel alınarak geliştirilmiştir. Hazır bir şablon sitesinden ya da başka birine ait bir projeden alınmış şablon kullanılmamıştır.

- **Şablondan gelenler:** Çok sayfalı HTML iskeleti ve genel sayfa düzeni (üst çubuk, banner, sol menü, içerik alanı, alt bilgi), temel renk ve yazı tipi tercihleri, tarihçe sayfasının içeriği.
- **Bu projede eklenenler ve değiştirilenler:** Haberlerin ve kadronun JSON dosyalarından `fetch` ile çekilip dinamik olarak oluşturulması, modallar, site içi arama, Süper Lig puan durumu (API), iletişim formunun JavaScript ile doğrulanması ve `localStorage` taslağı, CSS değişkenleri, Grid ve Flexbox düzenleri, telefon/tablet/masaüstü medya sorguları.

Şablonun projeye uyarlanmış ilk hâli deponun ilk commit'inde (`88aba76`) görülebilir.

## Yapay zekâ kullanımı

Projede Claude (Anthropic) yapay zekâ aracından aşağıdaki kısımlarda yararlanılmıştır:

- **Veri dosyaları:** `data/oyuncular.json` (oyuncu bilgileri ve özet metinleri) ve `data/haberler.json` (haber metinleri) dosyalarının hazırlanması ve yeni kadroya göre güncellenmesi.
- **Puan durumu bölümü:** Anahtarsız bir Süper Lig API'sinin araştırılıp bulunması (ESPN), `puanDurumunuYukle()` / `puanTablosunuGoster()` / `puanDurumuAcKapatAyarla()` fonksiyonları, tablonun CSS tasarımı ve tablet/telefonda açılıp kapanması konusunda fikir alındı.
- **Hata ayıklama:** Modal açılınca sayfanın sağa kayması, tüm sayfaların farklı ekran genişliklerinde taşma kontrolü, kapalı modalda ESC'ye basıldıktan sonra modalın yeniden açılmaması, tarayıcı önbelleği yüzünden eski verinin görünmesi ve aramanın yalnızca bazı sayfalarda çalışması sorunlarının bulunup çözüm önerilmesi.
- **Gözden geçirme:** Rapor gereksinimleriyle karşılaştırma ve kullanılmayan kod ve CSS'in temizlenmesi.


## Klasör yapısı

```
css/style.css          tek stil dosyası
js/main.js             tek JavaScript dosyası
data/haberler.json     haber verisi
data/oyuncular.json    kadro verisi
img/                   görseller (oyuncular/, bayraklar/, haberler/, ekran-goruntuleri/)
```

## Yerelde çalıştırma

Veriler `fetch` ile okunduğu için `index.html` dosyaya çift tıklanarak açılırsa haberler ve kadro yüklenmez. Proje VS Code **Live Server** eklentisiyle ya da proje klasöründe `python -m http.server 8000` komutu çalıştırılıp `http://localhost:8000` adresinden açılmalıdır.Yerelde test ederken `http://localhost:8000` adresi üzerinden açılarak kontrol edildi.
