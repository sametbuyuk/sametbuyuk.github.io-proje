/*
 * Galatasaray sitesi - ortak JavaScript dosyası.
 * Tüm sayfalarda yüklenir; her bölüm yalnızca ilgili öğe sayfada varsa çalışır.
 */

/* ---------- Üst çubuk: arama kutusunu aç/kapat ---------- */
function aramaKutusunuAyarla() {
    const aramaBtn = document.getElementById("arama-btn");
    const aramaKutusu = document.getElementById("arama");
    if (!aramaBtn || !aramaKutusu) return;

    aramaBtn.addEventListener("click", function () {
        const acildi = aramaKutusu.classList.toggle("acik");
        aramaBtn.setAttribute("aria-expanded", String(acildi));
        if (acildi) {
            aramaKutusu.focus();
        } else {
            aramaKutusu.value = "";
            aramaSonuclariniKapat();
        }
    });
}

/* ---------- Arama / filtreleme ---------- */
function aramaSonuclariniOlustur() {
    let dropdown = document.getElementById("arama-sonuc");
    if (dropdown) return dropdown;

    dropdown = document.createElement("div");
    dropdown.id = "arama-sonuc";
    dropdown.setAttribute("role", "listbox");
    dropdown.setAttribute("aria-label", "Arama sonuçları");

    /* #social'ın hemen ardına ekle */
    const social = document.getElementById("social");
    if (social && social.parentNode) {
        social.parentNode.insertBefore(dropdown, social.nextSibling);
    } else {
        document.body.appendChild(dropdown);
    }
    return dropdown;
}

function aramaSonuclariniKapat() {
    const dropdown = document.getElementById("arama-sonuc");
    if (dropdown) {
        dropdown.classList.remove("acik");
        dropdown.replaceChildren();
    }
}

function aramaYap(sorgu) {
    const dropdown = aramaSonuclariniOlustur();

    if (sorgu.length < 2) {
        aramaSonuclariniKapat();
        return;
    }

    const kucukSorgu = sorgu.toLowerCase();
    const sonuclar = [];

    /* Haberlerde ara */
    HABERLER.forEach(function (haber) {
        const baslikEslesti = haber.baslik.toLowerCase().includes(kucukSorgu);
        const metinEslesti = (haber.paragraflar || []).some(function (p) {
            return p.metin.toLowerCase().includes(kucukSorgu);
        });
        if (baslikEslesti || metinEslesti) {
            sonuclar.push({ tur: "haber", id: haber.id, baslik: haber.baslik, gorsel: haber.gorsel });
        }
    });

    /* Oyuncularda ara */
    OYUNCULAR.forEach(function (oyuncu) {
        const eslesti =
            oyuncu.ad.toLowerCase().includes(kucukSorgu) ||
            oyuncu.mevki.toLowerCase().includes(kucukSorgu);
        if (eslesti) {
            sonuclar.push({ tur: "oyuncu", id: oyuncu.id, baslik: oyuncu.ad, gorsel: oyuncu.foto });
        }
    });

    dropdown.replaceChildren();

    if (sonuclar.length === 0) {
        const bos = document.createElement("div");
        bos.className = "arama-bos";
        bos.textContent = "Sonuç bulunamadı.";
        dropdown.appendChild(bos);
        dropdown.classList.add("acik");
        return;
    }

    sonuclar.forEach(function (sonuc) {
        const satir = document.createElement("div");
        satir.className = "arama-satir";
        satir.setAttribute("role", "option");
        satir.tabIndex = 0;

        /* Küçük görsel */
        const gorsel = document.createElement("img");
        gorsel.src = sonuc.gorsel;
        gorsel.alt = "";
        gorsel.className = "arama-gorsel";
        satir.appendChild(gorsel);

        /* Tür etiketi */
        const etiket = document.createElement("span");
        etiket.className = "arama-etiket arama-etiket-" + sonuc.tur;
        etiket.textContent = sonuc.tur === "haber" ? "Haber" : "Oyuncu";
        satir.appendChild(etiket);

        /* Başlık */
        const baslik = document.createElement("span");
        baslik.className = "arama-baslik";
        baslik.textContent = sonuc.baslik;
        satir.appendChild(baslik);

        /* Tıklama */
        satir.addEventListener("click", function () {
            aramaSonuclariniKapat();
            const aramaKutusu = document.getElementById("arama");
            if (aramaKutusu) {
                aramaKutusu.value = "";
                aramaKutusu.classList.remove("acik");
                document.getElementById("arama-btn").setAttribute("aria-expanded", "false");
            }
            if (sonuc.tur === "haber") {
                haberAc(sonuc.id);
            } else {
                oyuncuModalAc(sonuc.id);
            }
        });

        satir.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                satir.click();
            }
        });

        dropdown.appendChild(satir);
    });

    dropdown.classList.add("acik");
}

/* Arama her sayfada çalışsın: haber veya oyuncu verisi bu sayfada yüklenmediyse bir kez çek */
async function aramaVerileriniYukle() {
    try {
        if (HABERLER.length === 0) {
            const yanit = await fetch("data/haberler.json", { cache: "no-cache" });
            const veri = await yanit.json();
            HABERLER = veri.haberler || [];
        }
        if (OYUNCULAR.length === 0) {
            const yanit = await fetch("data/oyuncular.json", { cache: "no-cache" });
            const veri = await yanit.json();
            OYUNCULAR = veri.oyuncular || [];
        }
    } catch (hata) {
        console.error("Arama verileri yüklenemedi:", hata);
    }
}

function aramaFilteresiniAyarla() {
    const aramaKutusu = document.getElementById("arama");
    if (!aramaKutusu) return;

    aramaKutusu.addEventListener("input", async function () {
        await aramaVerileriniYukle();
        aramaYap(aramaKutusu.value.trim());
    });

    /* Dışarı tıklayınca kapat */
    document.addEventListener("click", function (e) {
        const dropdown = document.getElementById("arama-sonuc");
        if (!dropdown) return;
        if (!aramaKutusu.contains(e.target) && !dropdown.contains(e.target)) {
            aramaSonuclariniKapat();
        }
    });

    /* ESC ile kapat */
    aramaKutusu.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            aramaSonuclariniKapat();
            aramaKutusu.classList.remove("acik");
            document.getElementById("arama-btn").setAttribute("aria-expanded", "false");
            aramaKutusu.value = "";
        }
    });
}

/* ---------- Hamburger: mobil menü aç/kapat ---------- */
function hamburgerMenusunuAyarla() {
    const btn = document.getElementById("hamburger");
    const menu = document.getElementById("nav-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", function () {
        const acik = menu.classList.toggle("nav-acik");
        btn.setAttribute("aria-expanded", String(acik));
    });

    /* Menü dışına tıklayınca kapat */
    document.addEventListener("click", function (e) {
        if (!btn.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove("nav-acik");
            btn.setAttribute("aria-expanded", "false");
        }
    });
}

/* ---------- Kadromuz: oyuncuları JSON'dan çek, kartları oluştur, modal aç ---------- */
let OYUNCULAR = [];

function oyuncuKartlariniGoster(oyuncular) {
    const liste = document.getElementById("kadro-listesi");
    if (!liste) return;

    /* Filtre değişince önceki kartlar kaldırılır, yalnızca seçilen gruptakiler oluşturulur */
    liste.querySelectorAll(".oyuncu").forEach(function (eskiKart) {
        eskiKart.remove();
    });

    const parca = document.createDocumentFragment();

    oyuncular.forEach(function (oyuncu) {
        const kart = document.createElement("article");
        kart.className = "oyuncu";
        kart.dataset.id = String(oyuncu.id);
        kart.setAttribute("role", "button");
        kart.setAttribute("tabindex", "0");
        kart.setAttribute("aria-label", oyuncu.ad + " hakkında bilgi");

        const foto = document.createElement("img");
        foto.src = oyuncu.foto;
        foto.alt = oyuncu.ad + " fotoğrafı";
        kart.appendChild(foto);

        const isim = document.createElement("h2");
        isim.textContent = oyuncu.ad;
        kart.appendChild(isim);

        kart.addEventListener("click", function () {
            oyuncuModalAc(oyuncu.id);
        });

        kart.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                oyuncuModalAc(oyuncu.id);
            }
        });

        parca.appendChild(kart);
    });

    liste.appendChild(parca);
}

/* Kadro filtresi: mevki gruplarını listeleyen açılır seçim kutusu */
const MEVKI_GRUPLARI = ["Tümü", "Kaleci", "Defans", "Orta Saha", "Forvet"];

function gruptakiOyuncular(grup) {
    if (grup === "Tümü") return OYUNCULAR;
    return OYUNCULAR.filter(function (oyuncu) {
        return oyuncu.grup === grup;
    });
}

function kadroFiltresiniOlustur() {
    const liste = document.getElementById("kadro-listesi");
    if (!liste) return;

    const filtre = document.createElement("div");
    filtre.className = "kadro-filtre";

    const etiket = document.createElement("label");
    etiket.htmlFor = "mevki-secimi";
    const ikon = document.createElement("i");
    ikon.className = "fas fa-filter";
    etiket.append(ikon, "Mevki");
    filtre.appendChild(etiket);

    const secim = document.createElement("select");
    secim.id = "mevki-secimi";
    MEVKI_GRUPLARI.forEach(function (grup) {
        const secenek = document.createElement("option");
        secenek.value = grup;
        secenek.textContent = grup + " (" + gruptakiOyuncular(grup).length + ")";
        secim.appendChild(secenek);
    });
    secim.addEventListener("change", function () {
        oyuncuKartlariniGoster(gruptakiOyuncular(secim.value));
    });
    filtre.appendChild(secim);

    liste.prepend(filtre);
}

async function kadroYukle() {
    const liste = document.getElementById("kadro-listesi");
    const durum = document.getElementById("kadro-durum");
    if (!liste) return;

    try {
        const yanit = await fetch("data/oyuncular.json", { cache: "no-cache" });
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        const veri = await yanit.json();
        OYUNCULAR = veri.oyuncular || [];
        if (OYUNCULAR.length === 0) {
            if (durum) durum.textContent = "Kadro verisi bulunamadı.";
            return;
        }
        if (durum) durum.remove();
        liste.setAttribute("aria-busy", "false");
        kadroFiltresiniOlustur();
        oyuncuKartlariniGoster(OYUNCULAR);
    } catch (hata) {
        liste.setAttribute("aria-busy", "false");
        if (durum) {
            durum.textContent = "Kadro yüklenemedi. Sayfayı yenileyin.";
            durum.classList.add("haber-hata");
        }
        console.error("Kadro yüklenemedi:", hata);
    }
}

function oyuncuModalOlustur() {
    const overlay = document.createElement("div");
    overlay.id = "oyuncu-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Oyuncu bilgileri");

    const kutu = document.createElement("div");
    kutu.id = "oyuncu-modal";

    const kapatBtn = document.createElement("button");
    kapatBtn.id = "oyuncu-modal-kapat";
    kapatBtn.type = "button";
    kapatBtn.setAttribute("aria-label", "Kapat");
    kapatBtn.textContent = "✕";
    kapatBtn.addEventListener("click", oyuncuModalKapat);

    kutu.appendChild(kapatBtn);
    overlay.appendChild(kutu);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) oyuncuModalKapat();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") oyuncuModalKapat();
    });

    return { overlay, kutu };
}

function oyuncuModalDoldur(kutu, oyuncu) {
    const kapatBtn = kutu.querySelector("#oyuncu-modal-kapat");
    kutu.replaceChildren();
    kutu.appendChild(kapatBtn);

    /* Fotoğraf */
    const foto = document.createElement("img");
    foto.id = "oyuncu-modal-foto";
    foto.src = oyuncu.foto;
    foto.alt = oyuncu.ad + " fotoğrafı";
    kutu.appendChild(foto);

    /* Ad */
    const isim = document.createElement("h2");
    isim.id = "oyuncu-modal-isim";
    isim.textContent = oyuncu.ad;
    kutu.appendChild(isim);

    /* Bilgi satırları: bayrak · ülke, yaş, mevki, forma no */
    const bilgiler = document.createElement("div");
    bilgiler.className = "oyuncu-modal-bilgiler";

    /* Bayrak + Ülke */
    const ulkeDiv = document.createElement("div");
    ulkeDiv.className = "oyuncu-modal-bilgi";
    const bayrak = document.createElement("img");
    bayrak.src = oyuncu.bayrak;
    bayrak.alt = oyuncu.ulke + " bayrağı";
    bayrak.className = "oyuncu-modal-bayrak";
    const ulkeMetin = document.createElement("span");
    ulkeMetin.textContent = oyuncu.ulke;
    ulkeDiv.appendChild(bayrak);
    ulkeDiv.appendChild(ulkeMetin);
    bilgiler.appendChild(ulkeDiv);

    /* Yaş */
    const yasDiv = document.createElement("div");
    yasDiv.className = "oyuncu-modal-bilgi";
    const yasIkon = document.createElement("i");
    yasIkon.className = "fas fa-calendar";
    const yasMetin = document.createElement("span");
    yasMetin.textContent = oyuncu.yas + " yaş";
    yasDiv.appendChild(yasIkon);
    yasDiv.appendChild(yasMetin);
    bilgiler.appendChild(yasDiv);

    /* Mevki */
    const mevkiDiv = document.createElement("div");
    mevkiDiv.className = "oyuncu-modal-bilgi";
    const mevkiIkon = document.createElement("i");
    mevkiIkon.className = "fas fa-user";
    const mevkiMetin = document.createElement("span");
    mevkiMetin.textContent = oyuncu.mevki;
    mevkiDiv.appendChild(mevkiIkon);
    mevkiDiv.appendChild(mevkiMetin);
    bilgiler.appendChild(mevkiDiv);

    /* Forma no */
    const formaDiv = document.createElement("div");
    formaDiv.className = "oyuncu-modal-bilgi";
    const formaIkon = document.createElement("i");
    formaIkon.className = "fas fa-tshirt";
    const formaMetin = document.createElement("span");
    formaMetin.textContent = "# " + oyuncu.formaNo;
    formaDiv.appendChild(formaIkon);
    formaDiv.appendChild(formaMetin);
    bilgiler.appendChild(formaDiv);

    kutu.appendChild(bilgiler);

    /* Özet */
    const ozet = document.createElement("p");
    ozet.className = "oyuncu-modal-ozet";
    ozet.textContent = oyuncu.ozet;
    kutu.appendChild(ozet);
}

function oyuncuModalAc(id) {
    const oyuncu = OYUNCULAR.find(function (o) { return o.id === id; });
    if (!oyuncu) return;

    let overlay = document.getElementById("oyuncu-overlay");
    let kutu;

    if (!overlay) {
        const elemanlar = oyuncuModalOlustur();
        overlay = elemanlar.overlay;
        kutu = elemanlar.kutu;
    } else {
        kutu = document.getElementById("oyuncu-modal");
    }

    oyuncuModalDoldur(kutu, oyuncu);

    /* Önce display:flex yap, sonra sınıfı ekle (geçiş çalışsın) */
    overlay.style.display = "flex";
    requestAnimationFrame(function () {
        overlay.classList.add("acik");
    });

    document.body.classList.add("modal-aktif");

    const kapatBtn = kutu.querySelector("#oyuncu-modal-kapat");
    if (kapatBtn) kapatBtn.focus();
}

function oyuncuModalKapat() {
    const overlay = document.getElementById("oyuncu-overlay");
    /* Modal zaten kapalıysa bir şey yapma (ESC her basışta bu fonksiyonu çağırır) */
    if (!overlay || !overlay.classList.contains("acik")) return;
    overlay.classList.remove("acik");
    document.body.classList.remove("modal-aktif");
    overlay.addEventListener("transitionend", function () {
        overlay.style.display = "none";
    }, { once: true });
}

/* ---------- İletişim: form alanları ve gönderim ---------- */

/* Her alanın doğrulama kuralları */
const ALAN_KURALLARI = {
    ad:     { etiket: "Ad",     min: 2  },
    soyad:  { etiket: "Soyad",  min: 2  },
    eposta: { etiket: "E-posta", eposta: true },
    konu:   { etiket: "Konu" },
    mesaj:  { etiket: "Mesaj",  min: 10 },
};

function hataMesajiniGoster(alanAdi, mesaj) {
    const span = document.getElementById("hata-" + alanAdi);
    const alan = document.getElementById(alanAdi);
    if (!span || !alan) return;
    span.textContent = mesaj;
    span.classList.toggle("goster", mesaj !== "");
    alan.classList.toggle("alan-gecersiz", mesaj !== "");
    alan.classList.toggle("alan-gecerli", mesaj === "");
}

function alaniDogrula(alanAdi) {
    const kural = ALAN_KURALLARI[alanAdi];
    const alan = document.getElementById(alanAdi);
    if (!kural || !alan) return true;

    const deger = alan.value.trim();

    if (deger === "") {
        hataMesajiniGoster(alanAdi, kural.etiket + " alanı zorunludur.");
        return false;
    }
    if (kural.eposta) {
        const epRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!epRegex.test(deger)) {
            hataMesajiniGoster(alanAdi, "Geçerli bir e-posta adresi giriniz.");
            return false;
        }
    }
    if (kural.min && deger.length < kural.min) {
        hataMesajiniGoster(alanAdi, kural.etiket + " en az " + kural.min + " karakter olmalıdır.");
        return false;
    }
    hataMesajiniGoster(alanAdi, "");
    return true;
}

/* Mesaj kutusunun altında yazılan karakter sayısını gösterir (ör. 25 / 500) */
function mesajSayaciniGuncelle() {
    const mesaj = document.getElementById("mesaj");
    const sayac = document.getElementById("mesaj-sayac");
    if (!mesaj || !sayac) return;
    sayac.textContent = mesaj.value.length + " / " + mesaj.maxLength;
    sayac.classList.toggle("sayac-dolu", mesaj.value.length >= mesaj.maxLength);
}

function iletisimFormunuAyarla() {
    const form = document.getElementById("iletisim-formu");
    if (!form) return;

    /* Taslaktan gelen mesaj varsa sayaç onu da saysın diye açılışta bir kez çalışır */
    mesajSayaciniGuncelle();
    document.getElementById("mesaj").addEventListener("input", mesajSayaciniGuncelle);

    /* Alandan çıkılınca o alanı doğrula (blur) */
    Object.keys(ALAN_KURALLARI).forEach(function (alanAdi) {
        const alan = document.getElementById(alanAdi);
        if (!alan) return;
        alan.addEventListener("blur", function () {
            alaniDogrula(alanAdi);
        });
        /* Kullanıcı yazmaya başlayınca hata varsa canlı temizle */
        alan.addEventListener("input", function () {
            if (alan.classList.contains("alan-gecersiz")) {
                alaniDogrula(alanAdi);
            }
        });
    });

    form.addEventListener("submit", function (olay) {
        olay.preventDefault();

        /* Tüm alanları doğrula; hatalı olan her alanın mesajı gösterilsin */
        let hepsiGecerli = true;
        Object.keys(ALAN_KURALLARI).forEach(function (alanAdi) {
            if (!alaniDogrula(alanAdi)) hepsiGecerli = false;
        });

        if (!hepsiGecerli) return;

        /* Başarı mesajı */
        const basari = document.getElementById("form-basari");
        if (basari) {
            const ad = document.getElementById("ad").value.trim();
            const soyad = document.getElementById("soyad").value.trim();
            const konu = document.getElementById("konu").value;
            basari.textContent =
                "Sayın " + ad + " " + soyad + ", \"" + konu + "\" konulu mesajınız alınmıştır. En kısa sürede dönüş yapılacaktır.";
            basari.classList.remove("gizli");
            basari.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        form.reset();
        mesajSayaciniGuncelle();

        /* Taslağı temizle */
        localStorage.removeItem("formTaslagi");

        /* Geçerli/geçersiz sınıflarını temizle */
        Object.keys(ALAN_KURALLARI).forEach(function (alanAdi) {
            hataMesajiniGoster(alanAdi, "");
            const alan = document.getElementById(alanAdi);
            if (alan) {
                alan.classList.remove("alan-gecerli", "alan-gecersiz");
            }
        });
    });
}

/* ---------- Anasayfa: haberleri JSON'dan çek ve kartları dinamik oluştur ---------- */
let HABERLER = [];

function ilkParagraf(haber) {
    const parcalar = haber.paragraflar || [];
    const ilk = parcalar.find(function (p) {
        return p.tip === "paragraf";
    });
    if (ilk) return ilk.metin;
    return parcalar.length > 0 ? parcalar[0].metin : "";
}

function haberKartlariniGoster(haberler) {
    const liste = document.getElementById("haber-listesi");
    if (!liste) return;

    const parca = document.createDocumentFragment();

    haberler.forEach(function (haber) {
        const kart = document.createElement("article");
        kart.className = "icerik";
        kart.dataset.id = String(haber.id);

        const gorsel = document.createElement("img");
        gorsel.className = "rsm";
        gorsel.src = haber.gorsel;
        gorsel.alt = haber.altMetin || haber.baslik;
        gorsel.loading = "lazy";
        kart.appendChild(gorsel);

        const baslik = document.createElement("h5");
        baslik.textContent = haber.baslik;
        kart.appendChild(baslik);

        const meta = document.createElement("p");
        meta.className = "haber-meta";
        meta.textContent = haber.kategori + " · " + haber.tarih;
        kart.appendChild(meta);

        const ozet = document.createElement("p");
        ozet.className = "iceriktext";
        ozet.textContent = ilkParagraf(haber);
        kart.appendChild(ozet);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btndvm";
        btn.textContent = "Devamını oku";
        kart.appendChild(btn);

        kart.addEventListener("click", function () {
            haberAc(haber.id);
        });

        parca.appendChild(kart);
    });

    liste.appendChild(parca);
}

async function haberleriYukle() {
    const liste = document.getElementById("haber-listesi");
    const durum = document.getElementById("haber-durum");
    if (!liste) return;

    try {
        const yanit = await fetch("data/haberler.json", { cache: "no-cache" });
        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }
        const veri = await yanit.json();
        HABERLER = veri.haberler || [];
        if (HABERLER.length === 0) {
            if (durum) durum.textContent = "Gösterilecek haber bulunamadı.";
            return;
        }
        if (durum) durum.remove();
        liste.setAttribute("aria-busy", "false");
        haberKartlariniGoster(HABERLER);
    } catch (hata) {
        liste.setAttribute("aria-busy", "false");
        if (durum) {
            durum.textContent = "Haberler şu an yüklenemiyor. İnternet bağlantınızı kontrol edip sayfayı yenileyin.";
            durum.classList.add("haber-hata");
        }
        console.error("Haberler yüklenemedi:", hata);
    }
}

/* ---------- Haber modal overlay ---------- */

function modalOlustur() {
    /* Overlay: tıklanınca kapanır, blur arka plan */
    const overlay = document.createElement("div");
    overlay.id = "haber-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Haber detayı");

    /* İçerik kutusu */
    const kutu = document.createElement("div");
    kutu.id = "haber-modal";

    /* Kapat butonu */
    const kapatBtn = document.createElement("button");
    kapatBtn.id = "modal-kapat";
    kapatBtn.type = "button";
    kapatBtn.setAttribute("aria-label", "Haberi kapat");
    kapatBtn.textContent = "✕";
    kapatBtn.addEventListener("click", modalKapat);

    kutu.appendChild(kapatBtn);
    overlay.appendChild(kutu);
    document.body.appendChild(overlay);

    /* Overlay'in kendisine tıklayınca kapat (kutu dışı) */
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) modalKapat();
    });

    /* ESC ile kapat */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") modalKapat();
    });

    return { overlay, kutu };
}

function modalDoldur(kutu, haber) {
    /* Kapat butonunu koru, geriye kalanları temizle */
    const kapatBtn = kutu.querySelector("#modal-kapat");
    kutu.replaceChildren();
    kutu.appendChild(kapatBtn);

    /* Görsel */
    const gorsel = document.createElement("img");
    gorsel.id = "modal-gorsel";
    gorsel.src = haber.gorsel;
    gorsel.alt = haber.altMetin || haber.baslik;
    kutu.appendChild(gorsel);

    /* Başlık */
    const baslik = document.createElement("h2");
    baslik.id = "modal-baslik";
    baslik.textContent = haber.baslik;
    kutu.appendChild(baslik);

    /* Meta: kategori · tarih */
    const meta = document.createElement("p");
    meta.className = "modal-meta";
    meta.textContent = haber.kategori + " · " + haber.tarih;
    kutu.appendChild(meta);

    /* İçerik bölümü */
    const icerik = document.createElement("div");
    icerik.className = "modal-icerik";

    haber.paragraflar.forEach(function (parcasi) {
        if (parcasi.tip === "altBaslik") {
            const h4 = document.createElement("h4");
            h4.className = "modal-alt-baslik";
            h4.textContent = parcasi.metin;
            icerik.appendChild(h4);
        } else {
            const p = document.createElement("p");
            p.className = "modal-paragraf";
            p.textContent = parcasi.metin;
            icerik.appendChild(p);
        }
    });

    kutu.appendChild(icerik);
}

function modalAc(haber) {
    let overlay = document.getElementById("haber-overlay");
    let kutu;

    if (!overlay) {
        const elemanlar = modalOlustur();
        overlay = elemanlar.overlay;
        kutu = elemanlar.kutu;
    } else {
        kutu = document.getElementById("haber-modal");
    }

    modalDoldur(kutu, haber);

    /* Önce display:flex yap, sonra sınıfı ekle (geçiş çalışsın) */
    overlay.style.display = "flex";
    requestAnimationFrame(function () {
        overlay.classList.add("acik");
    });

    document.body.classList.add("modal-aktif");

    /* Odağı kapat butonuna taşı (erişilebilirlik) */
    const kapatBtn = kutu.querySelector("#modal-kapat");
    if (kapatBtn) kapatBtn.focus();
}

function modalKapat() {
    const overlay = document.getElementById("haber-overlay");
    /* Modal zaten kapalıysa bir şey yapma (ESC her basışta bu fonksiyonu çağırır) */
    if (!overlay || !overlay.classList.contains("acik")) return;
    overlay.classList.remove("acik");
    document.body.classList.remove("modal-aktif");

    /* Geçiş bitince gizle */
    overlay.addEventListener(
        "transitionend",
        function () {
            overlay.style.display = "none";
        },
        { once: true },
    );
}

function haberAc(id) {
    const haber = HABERLER.find(function (h) {
        return h.id === id;
    });
    if (!haber) return;
    modalAc(haber);
}

/* ---------- Galeri: görsele tıklayınca yeni sekme yerine modalda büyük aç ---------- */
function galeriModalOlustur() {
    const overlay = document.createElement("div");
    overlay.id = "galeri-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Galeri görseli");

    const kutu = document.createElement("figure");
    kutu.id = "galeri-modal";

    const kapatBtn = document.createElement("button");
    kapatBtn.id = "galeri-modal-kapat";
    kapatBtn.type = "button";
    kapatBtn.setAttribute("aria-label", "Görseli kapat");
    kapatBtn.textContent = "✕";
    kapatBtn.addEventListener("click", galeriModalKapat);

    const gorsel = document.createElement("img");
    gorsel.id = "galeri-modal-gorsel";

    const aciklama = document.createElement("figcaption");
    aciklama.id = "galeri-modal-aciklama";

    kutu.appendChild(kapatBtn);
    kutu.appendChild(gorsel);
    kutu.appendChild(aciklama);
    overlay.appendChild(kutu);
    document.body.appendChild(overlay);

    /* Görselin dışına tıklayınca kapat */
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) galeriModalKapat();
    });

    /* ESC ile kapat */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") galeriModalKapat();
    });

    return overlay;
}

function galeriModalAc(kaynak, altMetin) {
    let overlay = document.getElementById("galeri-overlay");
    if (!overlay) overlay = galeriModalOlustur();

    const gorsel = document.getElementById("galeri-modal-gorsel");
    gorsel.src = kaynak;
    gorsel.alt = altMetin;
    document.getElementById("galeri-modal-aciklama").textContent = altMetin;

    /* Önce display:flex yap, sonra sınıfı ekle (geçiş çalışsın) */
    overlay.style.display = "flex";
    requestAnimationFrame(function () {
        overlay.classList.add("acik");
    });

    document.body.classList.add("modal-aktif");
    document.getElementById("galeri-modal-kapat").focus();
}

function galeriModalKapat() {
    const overlay = document.getElementById("galeri-overlay");
    /* Modal zaten kapalıysa bir şey yapma (ESC her basışta bu fonksiyonu çağırır) */
    if (!overlay || !overlay.classList.contains("acik")) return;
    overlay.classList.remove("acik");
    document.body.classList.remove("modal-aktif");
    overlay.addEventListener("transitionend", function () {
        overlay.style.display = "none";
    }, { once: true });
}

function galeriyiAyarla() {
    const baglantilar = document.querySelectorAll(".galeri-listesi .link");
    baglantilar.forEach(function (baglanti) {
        baglanti.addEventListener("click", function (e) {
            /* Bağlantının görseli yeni sayfada açmasını engelle, modalda göster */
            e.preventDefault();
            const kucukGorsel = baglanti.querySelector("img");
            galeriModalAc(baglanti.href, kucukGorsel ? kucukGorsel.alt : "");
        });
    });
}

/* ---------- Kupalar: kupaları JSON'dan çek ve kartları oluştur ---------- */
function kupaKartlariniGoster(kupalar) {
    const liste = document.getElementById("kupa-listesi");
    if (!liste) return;

    kupalar.forEach(function (kupa) {
        const kart = document.createElement("article");
        kart.className = "kupa";

        /* Fotoğrafı olmayan kupada yerine ikon gösterilir */
        if (kupa.foto) {
            const foto = document.createElement("img");
            foto.className = "kupa-gorsel";
            foto.src = kupa.foto;
            foto.alt = kupa.altMetin;

            /* tabIndex sayesinde telefonda dokununca da kaynak yazısı açılır */
            const cerceve = document.createElement("figure");
            cerceve.className = "kupa-foto";
            cerceve.tabIndex = -1;
            cerceve.appendChild(foto);

            /* Fotoğrafların lisansı gereği çeken kişi ve kaynak belirtilir */
            if (kupa.fotoKaynak) {
                const kaynak = document.createElement("a");
                kaynak.className = "kupa-kaynak";
                kaynak.href = kupa.fotoAdres;
                kaynak.target = "_blank";
                kaynak.rel = "noopener";
                kaynak.textContent = "Fotoğraf: " + kupa.fotoKaynak;
                cerceve.appendChild(kaynak);
            }
            kart.appendChild(cerceve);
        } else {
            const ikon = document.createElement("i");
            ikon.className = "fas fa-trophy kupa-gorsel";
            ikon.setAttribute("aria-hidden", "true");
            kart.appendChild(ikon);
        }

        const bilgi = document.createElement("div");
        bilgi.className = "kupa-bilgi";
        kart.appendChild(bilgi);

        /* Kupa sayısı ayrıca yazılmaz, yıl listesinin uzunluğundan bulunur */
        const baslik = document.createElement("h2");
        const sayi = document.createElement("span");
        sayi.className = "kupa-sayi";
        sayi.textContent = kupa.yillar.length;
        baslik.append(sayi, " " + kupa.ad);
        bilgi.appendChild(baslik);

        const aciklama = document.createElement("p");
        aciklama.textContent = kupa.aciklama;
        bilgi.appendChild(aciklama);

        const yilListesi = document.createElement("ul");
        yilListesi.className = "kupa-yillar";
        kupa.yillar.forEach(function (yil) {
            const satir = document.createElement("li");
            satir.textContent = yil;
            yilListesi.appendChild(satir);
        });
        bilgi.appendChild(yilListesi);

        liste.appendChild(kart);
    });
}

async function kupalariYukle() {
    const liste = document.getElementById("kupa-listesi");
    const durum = document.getElementById("kupa-durum");
    if (!liste) return;

    try {
        const yanit = await fetch("data/kupalar.json", { cache: "no-cache" });
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        const veri = await yanit.json();
        durum.remove();
        kupaKartlariniGoster(veri.kupalar);
    } catch (hata) {
        durum.textContent = "Kupalar yüklenemedi. Sayfayı yenileyin.";
        durum.classList.add("haber-hata");
        console.error("Kupalar yüklenemedi:", hata);
    }
    liste.setAttribute("aria-busy", "false");
}

/* ---------- Form taslağı: localStorage ile kaydet/geri yükle ---------- */
function formTaslaginiAyarla() {
    const form = document.getElementById("iletisim-formu");
    if (!form) return;

    const ALANLAR = ["ad", "soyad", "eposta", "konu", "mesaj"];
    const ANAHTAR = "formTaslagi";

    /* Sayfa açılınca kayıtlı taslağı geri yükle */
    const kayitli = localStorage.getItem(ANAHTAR);
    if (kayitli) {
        try {
            const veri = JSON.parse(kayitli);
            ALANLAR.forEach(function (id) {
                const alan = document.getElementById(id);
                if (alan && veri[id]) {
                    alan.value = veri[id];
                }
            });
        } catch (e) {
            localStorage.removeItem(ANAHTAR);
        }
    }

    /* Her input olayında taslağı güncelle */
    ALANLAR.forEach(function (id) {
        const alan = document.getElementById(id);
        if (!alan) return;
        alan.addEventListener("input", function () {
            const veri = {};
            ALANLAR.forEach(function (k) {
                const el = document.getElementById(k);
                if (el) veri[k] = el.value;
            });
            localStorage.setItem(ANAHTAR, JSON.stringify(veri));
        });
    });
}

/* ---------- Süper Lig puan durumu: ESPN herkese açık API (anahtar gerektirmez) ---------- */
const PUAN_API_ADRESI = "https://site.web.api.espn.com/apis/v2/sports/soccer/tur.1/standings";
const GALATASARAY_ESPN_ID = "432";

/* ESPN takım adlarını Türkçe karakterli yazar; listede olmayan takımda ESPN'in adı kullanılır */
const TAKIM_ADLARI = {
    "Besiktas": "Beşiktaş",
    "Fenerbahce": "Fenerbahçe",
    "Kasimpasa": "Kasımpaşa",
    "Istanbul Basaksehir": "Başakşehir",
    "Goztepe": "Göztepe",
    "Caykur Rizespor": "Rizespor",
    "Erzurum BB": "Erzurumspor",
    "Genclerbirligi": "Gençlerbirliği",
    "Eyupspor": "Eyüpspor",
    "Amed SFK": "Amedspor",
    "AEK Athens": "AEK",
};

function takimAdiniBul(takim) {
    return TAKIM_ADLARI[takim.displayName] || takim.shortDisplayName || takim.displayName;
}

function takimLogosuOlustur(takim, boyut) {
    const logo = document.createElement("img");
    logo.src = takim.logos[0].href;
    logo.alt = takimAdiniBul(takim) + " logosu";
    logo.width = boyut;
    logo.height = boyut;
    logo.loading = "lazy";
    return logo;
}

function istatistikDegeri(istatistikler, ad) {
    const bulunan = istatistikler.find(function (s) { return s.name === ad; });
    return bulunan ? bulunan.displayValue : "-";
}

function puanTablosunuGoster(kutu, siralama) {
    const tablo = document.createElement("table");
    tablo.className = "puan-tablosu";

    const baslikSatiri = document.createElement("tr");
    [["#", "Sıra"], ["Takım", "Takım"], ["O", "Oynanan maç"], ["AV", "Averaj"], ["P", "Puan"]].forEach(function (sutun) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = sutun[0];
        th.title = sutun[1];
        baslikSatiri.appendChild(th);
    });
    const thead = document.createElement("thead");
    thead.appendChild(baslikSatiri);
    tablo.appendChild(thead);

    const tbody = document.createElement("tbody");
    siralama.forEach(function (kayit) {
        const takim = kayit.team;
        const satir = document.createElement("tr");
        if (takim.id === GALATASARAY_ESPN_ID) satir.classList.add("puan-gs");

        const sira = document.createElement("td");
        sira.textContent = istatistikDegeri(kayit.stats, "rank");
        satir.appendChild(sira);

        const takimHucre = document.createElement("td");
        takimHucre.className = "puan-takim";
        if (takim.logos && takim.logos.length > 0) {
            takimHucre.appendChild(takimLogosuOlustur(takim, 16));
        }
        const ad = document.createElement("span");
        ad.textContent = takimAdiniBul(takim);
        takimHucre.appendChild(ad);
        satir.appendChild(takimHucre);

        ["gamesPlayed", "pointDifferential", "points"].forEach(function (alan) {
            const td = document.createElement("td");
            td.textContent = istatistikDegeri(kayit.stats, alan);
            satir.appendChild(td);
        });

        tbody.appendChild(satir);
    });
    tablo.appendChild(tbody);
    kutu.appendChild(tablo);

    const kaynak = document.createElement("p");
    kaynak.className = "puan-kaynak";
    kaynak.textContent = "Kaynak: ESPN";
    kutu.appendChild(kaynak);
}

async function puanDurumunuYukle() {
    const kutu = document.getElementById("puan-durumu");
    const durum = document.getElementById("puan-durum");
    if (!kutu) return;

    try {
        const yanit = await fetch(PUAN_API_ADRESI);
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        const veri = await yanit.json();
        const sezon = veri.children && veri.children[0];
        const siralama = sezon && sezon.standings ? sezon.standings.entries : [];
        if (!siralama || siralama.length === 0) throw new Error("Puan durumu verisi boş");

        siralama.sort(function (a, b) {
            return Number(istatistikDegeri(a.stats, "rank")) - Number(istatistikDegeri(b.stats, "rank"));
        });

        if (durum) durum.remove();
        puanTablosunuGoster(kutu, siralama);
    } catch (hata) {
        if (durum) {
            durum.textContent = "Puan durumu şu an yüklenemiyor.";
            durum.classList.add("puan-hata");
        }
        console.error("Puan durumu yüklenemedi:", hata);
    } finally {
        kutu.setAttribute("aria-busy", "false");
    }
}

/* Tablet ve telefonda başlığa tıklayınca puan tablosunu aç/kapat (masaüstünde tablo hep açık) */
function puanDurumuAcKapatAyarla() {
    const kutu = document.getElementById("puan-durumu");
    const btn = document.getElementById("puan-ac-kapat");
    if (!kutu || !btn) return;

    btn.addEventListener("click", function () {
        const acik = kutu.classList.toggle("acik");
        btn.setAttribute("aria-expanded", String(acik));
    });
}

/* ---------- Anasayfa: sıradaki maç ve son maçlar (ESPN, anahtar gerektirmez) ---------- */
const MAC_API_ADRESI = "https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/" + GALATASARAY_ESPN_ID + "/schedule";
const TURKIYE_SAATI = "Europe/Istanbul";

const LIG_ADLARI = {
    "Turkish Super Lig": "Süper Lig",
    "UEFA Champions League": "Şampiyonlar Ligi",
    "UEFA Champions League Qualifying": "Şampiyonlar Ligi Elemeleri",
    "UEFA Europa League": "Avrupa Ligi",
    "UEFA Conference League": "Konferans Ligi",
};

/* Bugün ile maç günü arasındaki farkı takvim gününe göre hesaplar */
function kalanGunYazisi(macTarihi) {
    /* "sv-SE" tarihi 2027-01-15 biçiminde verir; saat atıldığı için yalnızca günler karşılaştırılır */
    const bugun = new Date(new Date().toLocaleDateString("sv-SE", { timeZone: TURKIYE_SAATI }));
    const macGunu = new Date(macTarihi.toLocaleDateString("sv-SE", { timeZone: TURKIYE_SAATI }));
    const fark = Math.round((macGunu - bugun) / (1000 * 60 * 60 * 24));

    if (fark <= 0) return "Bugün";
    if (fark === 1) return "Yarın";
    return fark + " gün kaldı";
}

/* Maçın ev sahibi ve deplasman takımını ayırır */
function macTakimlari(mac) {
    const takimlar = mac.competitions[0].competitors;
    return {
        ev: takimlar.find(function (t) { return t.homeAway === "home"; }),
        deplasman: takimlar.find(function (t) { return t.homeAway === "away"; }),
    };
}

function macBolumuOlustur(sinif, baslikYazisi) {
    const bolum = document.createElement("div");
    bolum.className = sinif;
    const baslik = document.createElement("h2");
    baslik.textContent = baslikYazisi;
    bolum.appendChild(baslik);
    return bolum;
}

function macTakimiOlustur(takim) {
    const kutu = document.createElement("div");
    kutu.className = "mac-takim";
    if (takim.logos && takim.logos.length > 0) {
        kutu.appendChild(takimLogosuOlustur(takim, 44));
    }
    const ad = document.createElement("span");
    ad.className = "mac-ad";
    ad.textContent = takimAdiniBul(takim);
    kutu.appendChild(ad);
    return kutu;
}

function siradakiMaciGoster(kutu, mac) {
    const bolum = macBolumuOlustur("mac-siradaki", "Lig ve Avrupa'da Sıradaki Maç");
    kutu.appendChild(bolum);

    const bilgi = document.createElement("p");
    bilgi.className = "mac-bilgi";

    /* Sezon arasında programda maç olmayabilir */
    if (!mac) {
        bilgi.textContent = "Açıklanmış maç bulunmuyor.";
        bolum.appendChild(bilgi);
        return;
    }

    const tarih = new Date(mac.date);
    const takimlar = macTakimlari(mac);

    const gun = document.createElement("span");
    gun.textContent = tarih.toLocaleDateString("tr-TR", { day: "numeric", month: "long", timeZone: TURKIYE_SAATI });

    /* Saati kesinleşmeyen maçlarda ESPN geçici bir saat gönderir, o saat gösterilmez */
    const saat = document.createElement("strong");
    saat.textContent = mac.timeValid
        ? tarih.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: TURKIYE_SAATI })
        : "–";

    const orta = document.createElement("div");
    orta.className = "mac-zaman";
    orta.append(gun, saat);

    const satir = document.createElement("div");
    satir.className = "mac-karsilasma";
    satir.append(macTakimiOlustur(takimlar.ev.team), orta, macTakimiOlustur(takimlar.deplasman.team));
    bolum.appendChild(satir);

    const lig = LIG_ADLARI[mac.league.name] || mac.league.name;
    bilgi.textContent = lig + " · " + kalanGunYazisi(tarih) + (mac.timeValid ? "" : " · Saat belli değil");
    bolum.appendChild(bilgi);
}

/* Sonucu Galatasaray'a göre verir: galibiyet, beraberlik, mağlubiyet */
function macSonucu(takimlar) {
    const kazanan = [takimlar.ev, takimlar.deplasman].find(function (t) { return t.winner; });
    if (!kazanan) return { harf: "B", ad: "Beraberlik", sinif: "mac-beraberlik" };
    if (kazanan.team.id === GALATASARAY_ESPN_ID) return { harf: "G", ad: "Galibiyet", sinif: "mac-galibiyet" };
    return { harf: "M", ad: "Mağlubiyet", sinif: "mac-maglubiyet" };
}

function sonMaclariGoster(kutu, maclar) {
    const bolum = macBolumuOlustur("mac-sonlar", "Son Lig ve Avrupa Maçları");
    const liste = document.createElement("ul");

    maclar.forEach(function (mac) {
        const takimlar = macTakimlari(mac);
        const sonuc = macSonucu(takimlar);
        const satir = document.createElement("li");

        const rozet = document.createElement("span");
        rozet.className = "mac-sonuc";
        rozet.classList.add(sonuc.sinif);
        rozet.textContent = sonuc.harf;
        rozet.title = sonuc.ad;

        const skor = document.createElement("strong");
        skor.textContent = takimlar.ev.score.displayValue + "-" + takimlar.deplasman.score.displayValue;

        satir.append(rozet, sonMacTakimi(takimlar.ev.team), skor, sonMacTakimi(takimlar.deplasman.team));
        liste.appendChild(satir);
    });

    bolum.appendChild(liste);
    kutu.appendChild(bolum);
}

function sonMacTakimi(takim) {
    const kutu = document.createElement("span");
    kutu.className = "mac-son-takim";
    const ad = document.createElement("span");
    ad.className = "mac-ad";
    ad.textContent = takimAdiniBul(takim);
    kutu.appendChild(ad);
    if (takim.logos && takim.logos.length > 0) {
        kutu.appendChild(takimLogosuOlustur(takim, 18));
    }
    return kutu;
}

async function maclariGetir(adres) {
    const yanit = await fetch(adres);
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    const veri = await yanit.json();
    /* Hazırlık maçları gösterilmez */
    return (veri.events || []).filter(function (mac) {
        return mac.league.name !== "Club Friendly";
    });
}

async function maclariYukle() {
    const kutu = document.getElementById("mac-kutusu");
    const durum = document.getElementById("mac-durum");
    if (!kutu) return;

    try {
        /* Oynanan ve oynanacak maçlar iki ayrı adreste; ikisi aynı anda istenir */
        const [oynananlar, oynanacaklar] = await Promise.all([
            maclariGetir(MAC_API_ADRESI),
            maclariGetir(MAC_API_ADRESI + "?fixture=true"),
        ]);

        const siradaki = oynanacaklar.find(function (mac) {
            return mac.competitions[0].status.type.state === "pre";
        });
        const sonUcMac = oynananlar.filter(function (mac) {
            return mac.competitions[0].status.type.completed;
        }).slice(0, 3);

        /* Önce ayrı bir parçada hazırlanır; veri eksikse yarım kutu görünmez */
        const parca = document.createDocumentFragment();
        siradakiMaciGoster(parca, siradaki);
        if (sonUcMac.length > 0) sonMaclariGoster(parca, sonUcMac);
        kutu.replaceChildren(parca);
    } catch (hata) {
        durum.textContent = "Maç bilgileri şu an yüklenemiyor.";
        durum.classList.add("mac-hata");
        console.error("Maçlar yüklenemedi:", hata);
    } finally {
        kutu.setAttribute("aria-busy", "false");
    }
}

/* ---------- Başlat ---------- */
aramaKutusunuAyarla();
aramaFilteresiniAyarla();
hamburgerMenusunuAyarla();
galeriyiAyarla();
formTaslaginiAyarla();
iletisimFormunuAyarla();
haberleriYukle();
kadroYukle();
kupalariYukle();
maclariYukle();
puanDurumunuYukle();
puanDurumuAcKapatAyarla();
