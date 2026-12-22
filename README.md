# Galatasaray Taraftar Sitesi

- **Canlı site:** https://sametbuyuk.github.io/sametbuyuk.github.io-proje/
- **GitHub deposu:** https://github.com/sametbuyuk/sametbuyuk.github.io-proje

CEN303 Web Mobil Programlama dersi final projesi. Site yalnızca HTML, CSS ve JavaScript ile hazırlanmıştır. Framework veya hazır kütüphane (Bootstrap, Tailwind, jQuery vb.) kullanılmamıştır; dışarıdan yalnızca ikonlar için Font Awesome ve yazı tipi için Google Fonts (Barlow) yüklenir.

## Sitenin amacı

Galatasaray taraftarları için hazırlanmış, çok sayfalı ve telefon/tablet/masaüstü uyumlu bir taraftar sitesidir. Ziyaretçi güncel haberleri okuyabilir, takım kadrosunu ve oyuncu bilgilerini inceleyebilir, Süper Lig puan durumunu her sayfada görebilir, kulüp tarihçesini okuyabilir ve iletişim formuyla mesaj gönderebilir.

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `index.html` | Anasayfa. En üstteki kutuda Galatasaray'ın lig ve Avrupa'daki sıradaki maçı (tarih, Türkiye saati, kalan gün) ile son üç maçının sonucu gösterilir. Haberler `data/haberler.json` dosyasından çekilip kart olarak listelenir; karta tıklayınca haberin tamamı arka planı bulanık bir pencerede (modal) açılır. |
| `kadromuz.html` | Takım kadrosu. 17 oyuncu `data/oyuncular.json` dosyasından çekilir ve açılır seçim kutusuyla mevkiye göre (Kaleci, Defans, Orta Saha, Forvet) filtrelenebilir; oyuncuya tıklayınca fotoğraf, ülke bayrağı, yaş, mevki, forma numarası ve kısa özet gösterilir. |
| `galeri.html` | Fotoğraf galerisi. Görsele tıklayınca görsel, açıklamasıyla birlikte sayfanın üstünde bir pencerede (modal) büyük açılır. |
| `kupalar.html` | Futbol takımının kazandığı kupalar. `data/kupalar.json` dosyasından çekilir; her kupa için fotoğrafı, sayısı, kısa açıklaması ve kazanıldığı yıllar gösterilir. |
| `tarihce.html` | Kulübün kuruluşu, kurucuları ve Ali Sami Yen'in "Galatasaraylılık" yazısı. |
| `iletisim.html` | İletişim formu (ad, soyad, e-posta, konu, mesaj). Mesaj kutusunun altında karakter sayacı vardır. Alanlar JavaScript ile doğrulanır, hata mesajı ilgili alanın altında çıkar, yazılanlar taslak olarak tarayıcıda saklanır. Site statik olduğu için mesaj bir sunucuya gönderilmez; başarılı gönderimde kullanıcıya onay mesajı gösterilir. |

Tüm sayfalarda ortak olanlar: üstte site içi arama (haber ve oyuncu arar), mobilde açılıp kapanan menü, Süper Lig puan durumu tablosu (masaüstünde solda hep açık; tablet ve telefonda içerik öne çıksın diye başlığa tıklayınca açılıp kapanır).

## Duyarlı (responsive) tasarım

Site masaüstü öncelikli yazılmıştır: temel stiller geniş ekran içindir, ekran daraldıkça `max-width` medya sorguları devreye girer. Tüm sayfalarda `<meta name="viewport" content="width=device-width, initial-scale=1.0">` bulunur.

| Ekran | Genişlik | Medya sorgusu (`css/style.css`) | Değişenler |
|---|---|---|---|
| Masaüstü | 1101 px ve üzeri | Yok (temel stiller) | Menü ve puan durumu solda dikey sütunda, puan tablosu hep açık. Haberler 2, kadro 4, galeri 3 sütun. |
| Küçük masaüstü | 951 – 1100 px | `@media (max-width: 1100px)` — satır 1334 | Kadro 3 sütuna iner (oyuncu kartları taşmasın diye). |
| Tablet | 601 – 950 px | `@media (max-width: 950px)` — satır 1344 | Sol sütun kalkar, menü içeriğin üstünde yatay sıralanır. Puan durumu kapalı başlar, başlığa tıklayınca açılır. Haberler 2, kadro 3, galeri 2 sütun. Banner yüksekliği 150 px. |
| Telefon | 600 px ve altı | `@media (max-width: 600px)` — satır 1469 | Menü hamburger butonuyla açılıp kapanır, ikonlar yazıların üstünde durur. Haberler tek, kadro ve galeri 2 sütun. Maç kutusunun iki bölümü alt alta gelir. Kupa kartlarında fotoğraf üste çıkar. İletişim formunda etiket ve alan alt alta. Haber penceresi ekranın ortasında açılır, uzun metin kutu içinde kaydırılır. Banner yüksekliği 110 px, üst çubuktaki arama kutusu daralır. |

Sayfalar 320 px ile 1920 px arasındaki 18 farklı genişlikte; normal hâlde, arama kutusu, puan tablosu ve mobil menü açıkken ayrı ayrı denenmiş, hiçbirinde yatay taşma olmadığı kontrol edilmiştir.

## Gereksinimlerin karşılandığı yerler

Satır numaraları teslim edilen sürüme göredir.

### HTML

| Gereksinim | Dosya / satır |
|---|---|
| En az 3 ayrı sayfa | 6 sayfa: `index.html`, `kadromuz.html`, `galeri.html`, `kupalar.html`, `tarihce.html`, `iletisim.html` |
| Tüm sayfalarda ortak gezinme menüsü | Her sayfada aynı `<nav>`, örn. `index.html` satır 37 |
| Anlamsal etiketler | `header` (`index.html` 32), `nav` (37), `section` (36), `main` (70), `footer` (78); `article` → `tarihce.html` satır 70. Haber, oyuncu ve kupa kartları da `article` olarak oluşturulur (`js/main.js` 619, 231 ve 917) |
| `meta viewport` | Tüm sayfalarda satır 5 |
| Doğrulama nitelikleri olan form | `iletisim.html`: ad `required minlength="2"` (79), soyad `required minlength="2"` (89), e-posta `type="email" required` (99), konu `select required` (109), mesaj `required minlength="10" maxlength="500"` (126) |
| Görsellerde anlamlı `alt` | `galeri.html` 69–84; JS ile oluşturulan görsellerde: oyuncu fotoğrafı (`js/main.js` 240), haber görseli (626), bayrak (391), kupa fotoğrafı (925), takım logosu (1064) |

### CSS (`css/style.css`)

| Gereksinim | Satır |
|---|---|
| Tek harici stil dosyası | Tüm sayfalar yalnızca `css/style.css` dosyasını kullanır |
| Flexbox | `#social` 63, `section` 146, `.icerik` 197, `.puan` 288 |
| CSS Grid | `.haber-listesi` 189, `.galeri-listesi` 427, `.kupa-listesi` 670, `.mac-kutusu` 776, `.kadro-listesi` 556 |
| En az iki kırılma noktası | Küçük masaüstü `@media (max-width: 1100px)` 1334, tablet `@media (max-width: 950px)` 1344, telefon `@media (max-width: 600px)` 1469 |
| Mobilde açılıp kapanan menü | `#hamburger` 1292, `#nav-menu.nav-acik` 1520 (JS: `hamburgerMenusunuAyarla()` `js/main.js` 197) |
| CSS değişkenleri (`:root`) | 6 |
| Geçiş / animasyon | `nav li a` transition 169, `.icerik` 202, modal geçişleri 1059 ve 1073, `@keyframes belir` 907, menü ikonunun çarpıya dönmesi 1323 |
| `:hover` ve `:focus` | `nav li a:hover` 177, `input:focus` / `select:focus` / `textarea:focus` 515–518, `#modal-kapat:hover, :focus` 1097–1098, `.arama-satir:hover, :focus` 1000–1001 |

### JavaScript — DOM ve olaylar (`js/main.js`)

| Gereksinim | Satır |
|---|---|
| Harici `.js`, satır içi olay yok | Tüm sayfalar `<script src="js/main.js" defer>` kullanır; HTML dosyalarında `onclick` vb. yoktur |
| `addEventListener` ile en az 3 farklı olay | `click` 12, `input` 171, `change` 296, `keydown` 186, `blur` 549, `submit` 560, `transitionend` 476; galeri görsellerinde `click` + `preventDefault` 904 |
| JSON verisinden `createElement` ile dinamik oluşturma | Haber kartları `haberKartlariniGoster()` 612, oyuncu kartları `oyuncuKartlariniGoster()` 219, kupa kartları `kupaKartlariniGoster()` 912, maç kutusu `siradakiMaciGoster()` 1226 ve `sonMaclariGoster()` 1274, puan tablosu `puanTablosunuGoster()` 1076, galeri modalı `galeriModalOlustur()` 827 |
| Arama / filtreleme | `aramaYap()` 52 (haber başlık/metni ve oyuncu ad/mevkisinde arar), mevki filtresi `kadroFiltresiniOlustur()` 274, `aramaFilteresiniAyarla()` 167 |
| `classList` ile görünüm değiştirme | Arama kutusu 13, mobil menü 203, form alanı geçerli/geçersiz 497–499, modal açma 461, puan durumu aç/kapat (tablet/telefon) `puanDurumuAcKapatAyarla()` 1160 |

### JavaScript — veri

| Gereksinim | Satır |
|---|---|
| `fetch` ve `async/await` | `kadroYukle()` 304, `haberleriYukle()` 660, `kupalariYukle()` 980, `puanDurumunuYukle()` 1129, `maclariYukle()` 1323 |
| Yükleniyor durumu | `index.html` 74 (haberler) ve 72 (maçlar), `kadromuz.html` 68 (kadro), `kupalar.html` 68 (kupalar), her sayfada puan tablosu (örn. `index.html` 66) |
| Hata durumu | `catch` blokları: `js/main.js` 322 (kadro), 679 (haberler), 991 (kupalar), 1148 (puan durumu), 1347 (maçlar); mesajlar ekranda gösterilir |
| `localStorage` | İletişim formu taslağı: `formTaslaginiAyarla()` 1000 — okuma 1008, kaydetme 1033; başarılı gönderimde silinir 587 |

### JavaScript — form

| Gereksinim | Satır |
|---|---|
| Gönderimde JS ile doğrulama (`preventDefault`) | `iletisimFormunuAyarla()` 537, `preventDefault` 561, kurallar `alaniDogrula()` 502 |
| Hata mesajı ilgili alanın yanında | `hataMesajiniGoster()` 492; her alanın altındaki `<span class="alan-hata">` (`iletisim.html` 80, 90, 100, 117, 128) |
| Başarılı gönderimde geri bildirim | `js/main.js` 577–580, `iletisim.html` 69 (`#form-basari`) |

### Güvenli kodlama

| Gereksinim | Açıklama |
|---|---|
| Kullanıcı girdisi `textContent` ile yazılır | Ekrana yazılan tüm metinler `textContent` ile yazılır (örn. başarı mesajı 577). Projede `innerHTML` kullanılmaz; içerik temizlemek için `replaceChildren()` kullanılır. |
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
| ESPN herkese açık API (anahtarsız, ücretsiz) | `https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings` | Her sayfadaki Süper Lig puan durumu tablosu — `js/main.js`, `puanDurumunuYukle()` (satır 1129) |
| ESPN herkese açık API (anahtarsız, ücretsiz) | `https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/432/schedule` (oynanacak maçlar için `?fixture=true`) | Anasayfadaki maç kutusu — `maclariYukle()` (satır 1323). ESPN Türkiye Kupası maçlarını vermediği için kutuda yalnızca lig ve Avrupa maçları vardır. |
| Yerel JSON | `data/haberler.json` | Anasayfa haberleri ve arama — `haberleriYukle()` (satır 660) |
| Yerel JSON | `data/oyuncular.json` | Kadro sayfası ve arama — `kadroYukle()` (satır 304) |
| Yerel JSON | `data/kupalar.json` | Kupalar sayfası — `kupalariYukle()` (satır 980). Kaynak: Süper Lig şampiyonlukları TFF'nin [şampiyonluk listesinden](http://www.tff.org/default.aspx?pageID=545), diğer kupaların yılları Türkçe Vikipedi'nin "Galatasaray (futbol takımı)" maddesinden alınmıştır. |

ESPN API'si anahtar istemediği için depoda gizli bilgi yoktur. Bu adresler ESPN tarafından resmî olarak belgelenmiş bir API değildir; yanıt vermezse tabloda "Puan durumu şu an yüklenemiyor.", maç kutusunda "Maç bilgileri şu an yüklenemiyor." mesajı gösterilir ve sitenin geri kalanı çalışmaya devam eder.

### Kupa fotoğraflarının kaynakları

Fotoğraflar kırpılıp küçültülerek kullanılmıştır. Başbakanlık Kupası dışındaki fotoğrafların sahibi ve kaynak bağlantısı Kupalar sayfasında fotoğrafın üzerine gelince (telefonda dokununca) de görünür.

| Kupa | Fotoğraf sahibi ve lisans | Kaynak |
|---|---|---|
| Süper Lig | Olmamisbadem, CC BY-SA 4.0 | [Bağlantı](https://commons.wikimedia.org/wiki/File:Spor_Toto_S%C3%BCper_Lig_2018-2019_Sezonu_Kupas%C4%B1.jpg) |
| Türkiye Kupası | Olmamisbadem, CC BY-SA 4.0 | [Bağlantı](https://commons.wikimedia.org/wiki/File:Ziraat_T%C3%BCrkiye_Kupas%C4%B1_2018-2019.jpg) |
| Süper Kupa | l3o_ (Flickr), CC BY-NC-SA 2.0 | [Bağlantı](https://www.flickr.com/photos/134803508@N03/48497297821) |
| UEFA Kupası | Jrmallpo RZIMTao, CC BY-SA 4.0 | [Bağlantı](https://commons.wikimedia.org/wiki/File:HK_CWB_%E9%8A%85%E9%91%BC%E7%81%A3_Causeway_Bay_%E6%99%82%E4%BB%A3%E5%BB%A3%E5%A0%B4_Times_Square_mall_void_exhibition_Juventus_Football_Club_September_2021_SS2_005.jpg) |
| UEFA Süper Kupa | Bandideux, CC BY-SA 3.0 | [Bağlantı](https://commons.wikimedia.org/wiki/File:2015_UEFA_Super_Cup_54_%28cropped%29.jpg) |
| Başbakanlık Kupası | Temsili görsel, sahibi ve lisansı bilinmiyor | İnternetten alınmıştır |

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
|---|---|---|
| Anasayfa | ![Anasayfa masaüstü](img/ekran-goruntuleri/index-masaustu.jpg) | ![Anasayfa telefon](img/ekran-goruntuleri/index-telefon.jpg) |
| Kadromuz | ![Kadromuz masaüstü](img/ekran-goruntuleri/kadromuz-masaustu.jpg) | ![Kadromuz telefon](img/ekran-goruntuleri/kadromuz-telefon.jpg) |
| Galeri | ![Galeri masaüstü](img/ekran-goruntuleri/galeri-masaustu.jpg) | ![Galeri telefon](img/ekran-goruntuleri/galeri-telefon.jpg) |
| Kupalar | ![Kupalar masaüstü](img/ekran-goruntuleri/kupalar-masaustu.jpg) | ![Kupalar telefon](img/ekran-goruntuleri/kupalar-telefon.jpg) |
| Tarihçe | ![Tarihçe masaüstü](img/ekran-goruntuleri/tarihce-masaustu.jpg) | ![Tarihçe telefon](img/ekran-goruntuleri/tarihce-telefon.jpg) |
| İletişim | ![İletişim masaüstü](img/ekran-goruntuleri/iletisim-masaustu.jpg) | ![İletişim telefon](img/ekran-goruntuleri/iletisim-telefon.jpg) |

## Şablon kullanımı

Bu proje, geçmiş yıllarda kendi tasarladığım bir web sitesi şablonu temel alınarak geliştirilmiştir. Hazır bir şablon sitesinden ya da başka birine ait bir projeden alınmış şablon kullanılmamıştır.

- **Şablondan gelenler:** Çok sayfalı HTML iskeleti ve genel sayfa düzeni (üst çubuk, banner, sol menü, içerik alanı, alt bilgi), temel renk tercihleri, tarihçe sayfasının içeriği.
- **Bu projede eklenenler ve değiştirilenler:** Haberlerin ve kadronun JSON dosyalarından `fetch` ile çekilip dinamik olarak oluşturulması, modallar, site içi arama, Süper Lig puan durumu (API), iletişim formunun JavaScript ile doğrulanması ve `localStorage` taslağı, CSS değişkenleri, Grid ve Flexbox düzenleri, telefon/tablet/masaüstü medya sorguları.

Şablonun projeye uyarlanmış ilk hâli deponun ilk commit'inde (`88aba76`) görülebilir.

## Yapay zekâ kullanımı

Projede Claude (Anthropic) yapay zekâ aracından aşağıdaki kısımlarda yararlanılmıştır:

- **Veri dosyaları:** `data/oyuncular.json` (oyuncu bilgileri ve özet metinleri) ve `data/haberler.json` (haber metinleri) dosyalarının hazırlanması ve yeni kadroya göre güncellenmesi.
- **Puan durumu bölümü:** Anahtarsız bir Süper Lig API'sinin araştırılıp bulunması (ESPN), `puanDurumunuYukle()` / `puanTablosunuGoster()` / `puanDurumuAcKapatAyarla()` fonksiyonları, tablonun CSS tasarımı ve tablet/telefonda açılıp kapanması konusunda fikir alındı.
- **Kadro filtresi ve form eklemeleri:** Kadromuz sayfasındaki mevki filtresi (`kadroFiltresiniOlustur()`, `gruptakiOyuncular()` ve `oyuncular.json` dosyasındaki `grup` alanı) ile iletişim formundaki konu alanı ve karakter sayacının (`mesajSayaciniGuncelle()`) kodu ve CSS'i.
- **Kupalar sayfası:** Kupa bilgilerinin araştırılıp `data/kupalar.json` dosyasının hazırlanması, Başbakanlık Kupası dışındaki özgür lisanslı kupa fotoğraflarının bulunması.
- **Maç kutusu:** Anasayfadaki sıradaki maç / son maçlar kutusunun API adresinin bulunması, kodu (`maclariYukle()` ve yardımcı fonksiyonları) ve CSS'i.
- **Mobil menü:** Telefondaki menü çubuğunun yeni tasarımı (çarpıya dönen ikon, ikonlu menü) ve menüde açık sayfanın işaretlenmesi.
- **Hata ayıklama:** Modal açılınca sayfanın sağa kayması, tüm sayfaların farklı ekran genişliklerinde taşma kontrolü, kapalı modalda ESC'ye basıldıktan sonra modalın yeniden açılmaması, tarayıcı önbelleği yüzünden eski verinin görünmesi ve aramanın yalnızca bazı sayfalarda çalışması sorunlarının bulunup çözüm önerilmesi.
- **Gözden geçirme:** Rapor gereksinimleriyle karşılaştırma ve kullanılmayan kod ve CSS'in temizlenmesi.


## Klasör yapısı

```
css/style.css          tek stil dosyası
js/main.js             tek JavaScript dosyası
data/haberler.json     haber verisi
data/oyuncular.json    kadro verisi
data/kupalar.json      kupa verisi
img/                   görseller (oyuncular/, bayraklar/, kupalar/, haberler/, ekran-goruntuleri/)
```

## Yerelde çalıştırma

Veriler `fetch` ile okunduğu için `index.html` dosyaya çift tıklanarak açılırsa haberler ve kadro yüklenmez. Proje VS Code **Live Server** eklentisiyle ya da proje klasöründe `python -m http.server 8000` komutu çalıştırılıp `http://localhost:8000` adresinden açılmalıdır.Yerelde test ederken `http://localhost:8000` adresi üzerinden açılarak kontrol edildi.
