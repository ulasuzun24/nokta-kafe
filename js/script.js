// 1. Ürünler Dizisi (Dizi ve Nesne Kullanımı)
const urunler = [
  { ad: "Türk Kahvesi", kategori: "kahve", fiyat: "75 ₺", aciklama: "Geleneksel közde pişmiş bol köpüklü kahve." },
  { ad: "Caffe Latte", kategori: "kahve", fiyat: "110 ₺", aciklama: "Espresso ve kadifemsi sıcak sütün uyumu." },
  { ad: "Iced Americano", kategori: "kahve", fiyat: "100 ₺", aciklama: "Buz gibi ferahlatıcı double shot espresso." },
  { ad: "San Sebastian Cheesecake", kategori: "tatli", fiyat: "155 ₺", aciklama: "Akışkan kıvamlı, belçika çikolata soslu." },
  { ad: "Tiramisu", kategori: "tatli", fiyat: "140 ₺", aciklama: "Mascarpone peyniri ve espresso ile hazırlanmış." },
  { ad: "Brownie", kategori: "tatli", fiyat: "130 ₺", aciklama: "İçi nemli, bol bitter çikolatalı sıcak kek." }
];

// 2. Menü Sayfası Listeleme ve Filtreleme Fonksiyonu
const menuAlani = document.getElementById("menuListesi");
if (menuAlani) {
  function menuyuGoster(secilenKategori) {
    menuAlani.innerHTML = "";

    const filtrelenen = urunler.filter(urun =>
      secilenKategori === "hepsi" || urun.kategori === secilenKategori
    );

    filtrelenen.forEach(urun => {
      menuAlani.innerHTML += `
        <article class="card">
          <h3>${urun.ad}</h3>
          <p>${urun.aciklama}</p>
          <span class="fiyat">${urun.fiyat}</span>
        </article>
      `;
    });
  }

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      menuyuGoster(btn.dataset.kategori);
    });
  });

  menuyuGoster("hepsi");
}

// 3. Rezervasyon Formu Doğrulama
const form = document.getElementById("rezervasyonForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const ad = document.getElementById("adSoyad").value.trim();
    const tel = document.getElementById("telefon").value.trim();
    const tarih = document.getElementById("tarih").value;
    const kisi = document.getElementById("kisiSayisi").value;
    const mesajKutusu = document.getElementById("mesajKutusu");

    mesajKutusu.hidden = false;

    if (ad === "" || tel.length < 10 || tarih === "" || kisi === "") {
      mesajKutusu.textContent = "Lütfen tüm alanları eksiksiz ve doğru doldurunuz!";
      mesajKutusu.className = "mesaj hata";
    } else {
      mesajKutusu.textContent = `Teşekkürler ${ad}! ${tarih} tarihi için ${kisi} kişilik rezervasyonunuz alındı.`;
      mesajKutusu.className = "mesaj basari";
      form.reset();
    }
  });
}