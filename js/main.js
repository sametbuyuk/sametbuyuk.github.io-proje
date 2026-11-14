/*
 * Galatasaray sitesi - ortak JavaScript dosyası.
 * Tüm sayfalarda yüklenir; her bölüm yalnızca ilgili öğe sayfada varsa çalışır.
 */

/* ---------- Üst çubuk: arama kutusunu aç/kapat ---------- */
function aramaKutusunuAyarla() {
    const aramaIkonu = document.querySelector(".fa-search");
    const aramaKutusu = document.getElementById("arama");
    if (!aramaIkonu || !aramaKutusu) return;

    aramaIkonu.addEventListener("click", function () {
        aramaKutusu.classList.toggle("acik");
    });
}

/* ---------- Kadromuz: oyuncu isimlerine tıklayınca bilgi çubuklarını aç/kapat ---------- */
function oyuncuBilgileriniAyarla() {
    const isimler = document.querySelectorAll(".oyuncu h2");
    const cubuklar = document.querySelectorAll(".oyuncu .bar");
    if (isimler.length === 0) return;

    isimler.forEach(function (isim) {
        isim.addEventListener("click", function () {
            cubuklar.forEach(function (cubuk) {
                cubuk.classList.toggle("gizli");
            });
        });
    });
}

/* ---------- İletişim: form alanları ve gönderim ---------- */
const ALAN_ETIKETLERI = {
    ad: "adınızı",
    soyad: "soyadınızı",
    mesaj: "mesajınızı",
};

function eksikAlanlariBul(form) {
    return Object.keys(ALAN_ETIKETLERI).filter(function (alanAdi) {
        return form.elements[alanAdi].value.trim() === "";
    });
}

function iletisimFormunuAyarla() {
    const form = document.getElementById("iletisim-formu");
    if (!form) return;

    // Alandan çıkılınca kenarlık rengini değiştir
    form.querySelectorAll("input[type=text], textarea").forEach(function (alan) {
        alan.addEventListener("blur", function () {
            alan.classList.add("doldu");
        });
    });

    form.addEventListener("submit", function (olay) {
        olay.preventDefault();

        const eksikler = eksikAlanlariBul(form);
        if (eksikler.length === Object.keys(ALAN_ETIKETLERI).length) {
            window.alert("Hiçbir şey girmediniz");
        } else if (eksikler.length > 0) {
            const metin = eksikler
                .map(function (alanAdi) {
                    return ALAN_ETIKETLERI[alanAdi];
                })
                .join(" ve ");
            window.alert(metin + " giriniz");
        } else {
            window.alert(
                "Sayın " +
                    form.elements.ad.value.trim() +
                    " " +
                    form.elements.soyad.value.trim() +
                    " mesajınız alınmıştır",
            );
            form.reset();
            form.querySelectorAll(".doldu").forEach(function (alan) {
                alan.classList.remove("doldu");
            });
        }
    });
}

/* ---------- Anasayfa: haberleri JSON'dan çek ve kartları dinamik oluştur ---------- */
let HABERLER = [];
let SECILI_HABER_ID = null;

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
        const yanit = await fetch("data/haberler.json");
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
    kutu.innerHTML = "";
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
    SECILI_HABER_ID = haber.id;

    /* Odağı kapat butonuna taşı (erişilebilirlik) */
    const kapatBtn = kutu.querySelector("#modal-kapat");
    if (kapatBtn) kapatBtn.focus();
}

function modalKapat() {
    const overlay = document.getElementById("haber-overlay");
    if (!overlay) return;
    overlay.classList.remove("acik");
    document.body.classList.remove("modal-aktif");
    SECILI_HABER_ID = null;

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

/* ---------- Başlat ---------- */
aramaKutusunuAyarla();
oyuncuBilgileriniAyarla();
iletisimFormunuAyarla();
haberleriYukle();
