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

/* ---------- Başlat ---------- */
aramaKutusunuAyarla();
oyuncuBilgileriniAyarla();
iletisimFormunuAyarla();
