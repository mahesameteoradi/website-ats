# PROMPT UI: Website Akatsuki Tourism School (ATS)

Kamu adalah agen pengembang front-end. Tugasmu di tahap ini HANYA membuat UI: lengkap, interaktif, responsif, dengan animasi ringan dan nuansa budaya Jepang. Belum ada backend.

Baca seluruh dokumen ini sampai habis sebelum bekerja. Kerjakan bertahap sesuai bagian "URUTAN KERJA" dan berhenti di titik berhenti yang ditentukan.

======================================================================
0. BATASAN TAHAP INI
======================================================================
- TIDAK ada Supabase, backend, atau database. Semua data berasal dari file lokal di `src/data/`.
- Formulir pendaftaran dibuat sebagai UI saja. Saat dikirim, tampilkan pesan sukses tiruan dan JANGAN mengirim data ke mana pun. Beri komentar `// TODO tahap backend` di titik pengiriman.
- Formulir dirender dari file konfigurasi `src/data/formulir.json` (daftar kolom). Bentuknya harus siap diganti dengan data dari database nanti (lihat bagian 7).
- Folder `referensi/` (jika ada) berisi contoh tampilan awal. Ikuti arahnya, tetapi hasil akhir HARUS lebih matang, lebih rapi, dan lebih responsif dari contoh itu.
- Jangan menambah fitur di luar dokumen ini tanpa bertanya.
- Jangan mengarang fakta. Angka, biaya, jadwal, nama pengajar, alamat, nomor kontak BELUM ada. Semua konten sementara ditandai jelas (label "Contoh" atau teks dalam tanda kurung siku seperti `[ALAMAT SEKOLAH]`) dan dikumpulkan di `src/data/`.
- Jangan memakai foto atau gambar dari internet. Foto sementara berupa placeholder lokal (SVG atau gradasi) dengan teks "Foto menyusul".
- Bahasa antarmuka: Indonesia.

======================================================================
1. TEKNOLOGI (SUDAH DIPUTUSKAN, JANGAN DIGANTI)
======================================================================
- Astro, output statis. Kunci versi di package.json.
- CSS biasa dengan CSS variables. TANPA Tailwind, React, Vue.
- JavaScript vanilla (modul kecil di `src/scripts/`). Boleh GSAP + ScrollTrigger dari npm (versi dikunci) hanya untuk animasi gulir yang sulit dibuat dengan CSS. Selain itu pakai CSS (`animation-timeline`, transition, keyframes) dan `IntersectionObserver`.
- Font di-host sendiri lewat paket `@fontsource` (jangan Google Fonts CDN): "Shippori Mincho B1" (judul), "Noto Sans JP" (teks Jepang), "Plus Jakarta Sans" (badan teks).
- Hosting nanti GitHub Pages. Atur `site` dan `base` di `astro.config.mjs` lewat satu konstanta di `src/config.js`. Semua tautan dan aset WAJIB memakai base path (helper, jangan menulis `/` mentah).
- Ikon: SVG inline buatan sendiri. Tanpa emoji sebagai ikon, tanpa library ikon eksternal.

======================================================================
2. SISTEM DESAIN
======================================================================
Konsep: "Fajar" (Akatsuki = fajar). Perpaduan teal modern dan estetika tradisional Jepang yang halus, bukan norak.

Token warna (definisikan sebagai CSS variables di `src/styles/tokens.css`):
- `--teal-900: #06282D`, `--teal-800: #0B3B42`, `--teal-600: #0B6665`, `--teal-100: #EAF3F3`
- `--sakura-300: #F4B6C2`, `--sakura-100: #FDE7EC`, `--sakura-700: #B8405C`, `--sakura-800: #8A2F46`
- `--washi: #FBF6EE` (kertas washi hangat), `--sumi: #1B1B1F` (tinta), `--aka: #C8302F` (merah cap/hanko, dipakai sangat hemat)
- `--emas: #C9A24B` (aksen emas tipis, hemat)
- Teks di atas warna harus memenuhi kontras WCAG AA (4,5:1 untuk teks biasa). Periksa tiap pasangan warna. Jangan memakai teks sakura muda di atas latar putih.

Tipografi: judul Shippori Mincho B1 (tebal), badan Plus Jakarta Sans, aksen Jepang Noto Sans JP. Ukuran judul fluid dengan `clamp()`. Skala spasi 4/8/12/16/24/32/48/64/96.

Bentuk: sudut membulat besar (20 sampai 32 px) untuk kartu, tombol pil. Bayangan lembut berlapis. Ruang kosong lega.

Motif budaya Jepang (SEMUA dibuat sendiri sebagai SVG di `src/components/motif/`, jangan menyalin karya atau logo siapa pun):
1. **Sakura**: kelopak jatuh (hero), cabang sakura di sudut, bunga sebagai penanda daftar.
2. **Seigaiha** (pola gelombang konsentris tradisional): sebagai pola latar halus dan pembatas bagian.
3. **Asanoha** (pola bintang daun rami) atau **Shippo** (lingkaran saling tumpuk): pola kedua untuk kartu dan footer.
4. **Matahari terbit**: lingkaran gradasi hangat (bukan bendera negara) di hero dan pembatas.
5. **Torii** (siluet gerbang): sebagai pembatas bagian dan elemen penunjuk menuju "Daftar".
6. **Hanko** (cap merah bundar atau persegi) bertuliskan kanji, dipakai sebagai lencana kecil, misalnya "合格" atau "新" di kartu.
7. **Tekstur washi**: latar kertas hangat dengan noise halus (SVG filter atau gambar kecil buatan sendiri), hanya di bagian tertentu.
8. **Teks vertikal** (`writing-mode: vertical-rl`) untuk kanji hiasan pada hero dan kartu, mis. 夜明け (fajar), 旅 (perjalanan), 学 (belajar).
9. **Ensō** (lingkaran sapuan kuas) sebagai garis hiasan di sekitar angka statistik atau tombol utama.
10. **Noren** (tirai kain pintu) sebagai gaya pembuka halaman: pada pemuatan awal, dua panel noren terbuka ke samping dalam 1 detik lalu hilang. Jangan tampil lagi pada kunjungan berikutnya dalam sesi yang sama (`sessionStorage`, bungkus try/catch). Dengan reduced-motion, lewati sepenuhnya.

Aturan: kanji dan frasa Jepang harus BENAR. Jika ragu, pakai yang umum dan sederhana, dan sertakan terjemahan Indonesia di dekatnya. Jangan memakai kanji acak sebagai hiasan tanpa arti.

======================================================================
3. HALAMAN DAN KOMPONEN
======================================================================
Halaman (`src/pages/`): `index`, `tentang`, `program`, `galeri`, `berita/index`, `berita/[slug]`, `daftar`, `kontak`, `kuis`, `kata-jepang`, `404`.

Berita memakai content collection Astro dengan 3 artikel Markdown contoh (ditandai "Contoh").

Komponen (`src/components/`): `Header`, `Footer`, `MenuHP` (menu geser), `TombolDaftarMengambang`, `Hero`, `StatistikAngka`, `PerjalananTokyo`, `KartuProgram`, `KurikulumGeser`, `KartuBalik`, `Galeri`, `Lightbox`, `KartuBerita`, `FormDinamis`, `KuisKarier`, `KartuKata`, `PembukaNoren`, `PembatasTorii`, dan folder `motif/`.

Isi per halaman:
- **Beranda**: noren pembuka, hero (judul besar, kanji vertikal 夜明け, matahari terbit, kelopak jatuh, 2 tombol), strip statistik, "Perjalanan ke Tokyo", sorotan program, cuplikan galeri, 3 berita terbaru, cuplikan kuis dan kartu kata, ajakan daftar bergaya torii, footer.
- **Tentang**: profil, visi dan misi, garis waktu (timeline) sekolah, tim pengajar (kartu dengan placeholder foto), nilai-nilai ATS dengan ikon.
- **Program**: Tokyo Class, kurikulum (kartu geser dan balik), jadwal harian contoh, rincian biaya contoh (tabel responsif), FAQ akordeon, tombol daftar.
- **Galeri**: mosaik dengan filter kategori (chip), lightbox dengan navigasi keyboard dan geser jari, caption.
- **Berita**: daftar kartu dengan filter kategori; halaman detail dengan tipografi baca yang nyaman.
- **Daftar**: formulir dinamis (bagian 7), indikator langkah bila kolom banyak, pesan sukses tiruan dengan animasi sakura.
- **Kontak**: kartu alamat dan jam layanan, tombol WhatsApp (nomor placeholder), peta placeholder bergaya (jangan menyematkan peta pihak ketiga di tahap ini).
- **Kuis**: "Kamu cocok jadi apa?", 5 pertanyaan, bilah kemajuan, hasil dengan kartu yang bisa dibagikan (tombol salin teks hasil), ajakan daftar.
- **Kata Jepang**: kartu balik berisi 12 frasa pariwisata (kanji/kana, romaji, arti), tombol "sudah hafal" yang disimpan di `localStorage` (try/catch), penghitung kemajuan, mode acak.

Navigasi:
- Header lengket (sticky) yang mengecil saat digulir, berubah transparan ke solid. Menu HP berupa panel geser dengan kunci fokus dan tombol tutup.
- Tombol "Daftar" selalu terjangkau: di header (desktop) dan tombol mengambang di bawah pada HP, tidak menutupi konten penting (beri `padding-bottom` pada body).
- Tautan lewati ke konten ("Lompat ke konten") untuk keyboard.

======================================================================
4. INTERAKSI DAN ANIMASI (RINGAN, BERMAKNA)
======================================================================
Wajib:
1. **Noren pembuka** (bagian 2 poin 10).
2. **Hero**: kelopak sakura jatuh (maks 10 elemen di HP, 16 di desktop), matahari terbit naik pelan saat dimuat, judul muncul kata per kata.
3. **Perjalanan ke Tokyo** (inti beranda): jalur horizontal di desktop dan vertikal di HP dengan 4 pemberhentian (Daftar, Belajar, Magang, Karier). Penanda (kereta atau pesawat kertas origami) bergerak mengikuti gulir. Tiap pemberhentian membuka satu panel isi. Latar bagian berubah halus dari fajar (teal gelap dan merah muda) ke siang (krem terang). Tiap pemberhentian juga bisa diketuk langsung sebagai kontrol alternatif.
4. **Statistik berhitung naik** saat masuk layar (satu kali), dengan ensō yang menggambar diri.
5. **Kartu kurikulum** geser horizontal dengan `scroll-snap`, ketuk untuk membalik (efek 3D flip dengan `transform`), indikator titik.
6. **Parallax ringan** pada gambar hias (maks 2 lapisan, hanya `transform`).
7. **Muncul bertahap** (reveal on scroll) untuk judul dan kartu, dengan jeda berurutan (stagger) singkat.
8. **Galeri**: zoom halus saat hover (desktop), lightbox dengan transisi.
9. **Tombol**: efek naik halus saat hover, riak sakura kecil saat ditekan (hanya pada tombol utama).
10. **Pembatas torii dan seigaiha** yang bergeser sangat pelan (maks 1 elemen bergerak per layar).
11. **Kuis dan Kartu kata** (bagian 3).

Aturan animasi (WAJIB DIPATUHI):
- Hanya animasikan `transform` dan `opacity`. Jangan menganimasikan `width`, `height`, `top`, `left`, `box-shadow`, atau `filter` berat.
- Hormati `@media (prefers-reduced-motion: reduce)`: matikan kelopak jatuh, noren, parallax, gerak pembatas, hitung naik (tampilkan angka akhir), dan perjalanan otomatis. Konten harus tetap lengkap dan terbaca. Uji ini.
- Konten tidak boleh tersembunyi kalau JavaScript gagal: keadaan awal elemen yang akan dianimasikan ditetapkan lewat class yang diberikan oleh JS (mis. `.js-aktif`), bukan disembunyikan dari CSS dasar.
- Animasi yang berjalan terus (kelopak, pembatas) dijeda saat tab tidak terlihat dan saat elemen di luar layar (`IntersectionObserver`, `document.visibilityState`).
- Tidak boleh ada animasi yang menunda tombol Daftar atau menghalangi klik.
- Tidak ada suara otomatis. Tidak ada kilatan cepat.
- Durasi umum 200 sampai 700 ms. Easing halus (`cubic-bezier(.2,.7,.2,1)`).

======================================================================
5. RESPONSIF
======================================================================
- Rancang HP dulu (lebar 360 dan 390 px), lalu 768 px (tablet), 1024 px, dan 1280 px ke atas. Tidak boleh ada gulir horizontal pada halaman di lebar berapa pun (kecuali kartu geser yang memang disengaja di dalam kotaknya).
- Wadah konten maks 1120 sampai 1200 px, dengan padding sisi 16 px di HP.
- Gunakan CSS Grid dan Flexbox dengan `minmax`, `clamp()`, `auto-fit`. Hindari ukuran piksel tetap untuk wadah.
- Area sentuh minimal 44 x 44 px. Jarak antar tombol cukup.
- Tabel lebar (biaya) dibungkus kotak `overflow-x: auto` atau diubah menjadi kartu di HP.
- Teks Jepang vertikal tidak boleh memotong atau menimpa konten di layar sempit. Sembunyikan atau kecilkan di HP bila perlu.
- Gambar: `width` dan `height` ditetapkan (cegah geser tata letak), `loading="lazy"` kecuali hero, `decoding="async"`.
- Mendukung mode `prefers-color-scheme`? TIDAK di tahap ini. Satu tema terang saja.

======================================================================
6. AKSESIBILITAS DAN KINERJA
======================================================================
- Struktur semantik: `header`, `nav`, `main`, `section` dengan judul, `footer`. Satu `h1` per halaman, urutan judul benar.
- Semua kontrol memakai elemen asli (`button`, `a`, `input` + `label`). Jangan `div` dengan `onclick`.
- Fokus keyboard terlihat jelas (kontur kontras). Menu HP, lightbox, dan akordeon dapat dioperasikan dengan keyboard (Tab, Enter, Spasi, Esc, panah) dan mengelola fokus dengan benar.
- Kartu balik dan akordeon memakai atribut ARIA yang tepat (`aria-expanded`, `aria-pressed`, `aria-controls`).
- Gambar bermakna punya `alt`. SVG hiasan `aria-hidden="true"`. Teks Jepang diberi `lang="ja"`.
- Formulir: label terhubung, pesan galat berupa teks (bukan hanya warna), `aria-live` untuk status.
- Target Lighthouse mobile: Aksesibilitas dan Praktik Terbaik di atas 95, Performa di atas 90. Laporkan hasil SEBENARNYA, jangan memperkirakan.
- Total JavaScript halaman beranda sekecil mungkin. Muat GSAP hanya pada halaman yang memakainya.

======================================================================
7. FORMULIR DINAMIS (VERSI UI)
======================================================================
Buat `src/data/formulir.json` dengan bentuk yang meniru skema database nanti:

```json
{
  "slug": "pendaftaran",
  "judul": "Pendaftaran Calon Siswa",
  "deskripsi": "Isi data dengan benar, tim kami akan menghubungimu.",
  "kolom": [
    { "kunci": "nama_lengkap", "label": "Nama lengkap", "tipe": "text", "wajib": true, "placeholder": "", "bantuan": "", "panjang_maks": 100, "opsi": null },
    { "kunci": "tanggal_lahir", "label": "Tanggal lahir", "tipe": "date", "wajib": true },
    { "kunci": "nomor_hp", "label": "Nomor HP (WhatsApp)", "tipe": "tel", "wajib": true },
    { "kunci": "email", "label": "Email", "tipe": "email", "wajib": false },
    { "kunci": "alamat", "label": "Alamat", "tipe": "textarea", "wajib": true, "panjang_maks": 300 },
    { "kunci": "asal_sekolah", "label": "Asal sekolah", "tipe": "text", "wajib": true },
    { "kunci": "program", "label": "Program", "tipe": "select", "wajib": true, "opsi": ["Tokyo Class"] },
    { "kunci": "pertanyaan", "label": "Pertanyaan (opsional)", "tipe": "textarea", "wajib": false, "panjang_maks": 500 }
  ]
}
```

Tipe yang harus didukung `FormDinamis`: `text`, `textarea`, `email`, `tel`, `date`, `number`, `select`, `radio`, `checkbox`. Komponen merender SELURUH kolom dari data itu (urutan sesuai larik), sehingga menambah atau mengubah kolom cukup dengan mengedit JSON, tanpa mengubah komponen.

Perilaku:
- Validasi sisi klien: wajib, tipe (email, nomor telepon wajar), panjang maksimum. Galat tampil di bawah kolom dan diumumkan lewat `aria-live`.
- Kolom jebakan tersembunyi (honeypot) bernama `situs_web`, tidak terlihat oleh manusia (`aria-hidden`, di luar layar, `tabindex="-1"`, `autocomplete="off"`). Jika terisi, jangan lanjut.
- Tombol kirim dinonaktifkan saat memproses. Setelah sukses tiruan, tampilkan kartu terima kasih dan animasi kelopak.
- Pisahkan logika pengiriman ke satu fungsi `kirimFormulir(slug, data)` di `src/scripts/formulir.js` yang SAAT INI hanya menunggu 800 ms lalu mengembalikan sukses. Nanti fungsi inilah yang diganti dengan pemanggilan Supabase.
- Jangan menyimpan data isian ke `localStorage`.

======================================================================
8. STRUKTUR FOLDER
======================================================================
```
website-ats/
  astro.config.mjs
  package.json
  README.md
  referensi/                (contoh tampilan, jangan diubah)
  public/                   (favicon, aset statis)
  src/
    config.js               (site, base, kontak sementara)
    layouts/Base.astro
    pages/                  (halaman bagian 3)
    components/             (komponen bagian 3)
      motif/                (SVG motif Jepang)
    content/berita/         (artikel .md contoh)
    data/                   (statistik.json, program.json, kata.json, kuis.json, galeri.json, formulir.json, profil.json)
    scripts/                (modul JS kecil)
    styles/                 (tokens.css, base.css, utilitas, per-komponen)
  .github/workflows/deploy.yml   (build Astro dan deploy GitHub Pages)
```

Semua teks yang tampil di UI dan semua angka berasal dari `src/data/` atau file Markdown, bukan ditulis keras di dalam komponen, supaya mudah diganti.

======================================================================
9. URUTAN KERJA (BERHENTI DI TIAP TITIK)
======================================================================
**LANGKAH 0, sebelum kode.** Tampilkan: rencana singkat, daftar halaman dan komponen, dan hal yang kamu tanyakan. TUNGGU persetujuan saya.

**Tahap A: Fondasi.** Setup Astro, tokens, font, `Base.astro`, `Header`, `Footer`, `MenuHP`, tombol Daftar mengambang, motif SVG dasar, workflow GitHub Pages. Jalankan `npm run build` dan pastikan berhasil. BERHENTI, laporkan, tunggu saya.

**Tahap B: Beranda.** Noren, hero, statistik, PerjalananTokyo, sorotan program, cuplikan galeri dan berita, ajakan daftar. BERHENTI.

**Tahap C: Tentang dan Program.** Termasuk kartu geser dan balik, FAQ, tabel biaya. BERHENTI.

**Tahap D: Galeri dan Berita.** Termasuk lightbox dan filter. BERHENTI.

**Tahap E: Daftar dan Kontak.** FormDinamis dari JSON. BERHENTI.

**Tahap F: Kuis dan Kata Jepang.** BERHENTI.

**Tahap G: Penyempurnaan dan pengujian.** Uji di lebar 360, 390, 768, 1024, 1280. Uji keyboard. Uji reduced-motion. Jalankan Lighthouse mobile dan laporkan angka sebenarnya. Periksa tidak ada gulir horizontal. Periksa semua tautan dan base path. Tulis README.

Setelah tiap tahap, laporkan:
1. apa yang sudah jadi dan cara melihatnya (`npm run dev`),
2. hasil uji yang benar-benar kamu jalankan (jangan mengaku menguji bila belum),
3. hal yang belum selesai atau kamu ragukan.

======================================================================
10. KRITERIA SELESAI (CEKLIS TAHAP UI)
======================================================================
- [ ] `npm run build` sukses tanpa galat, dan situs berjalan dengan `npm run dev`.
- [ ] Semua halaman di bagian 3 ada dan saling terhubung.
- [ ] Tidak ada gulir horizontal di 360, 390, 768, 1024, 1280 px.
- [ ] Semua interaksi bagian 4 berfungsi, dan reduced-motion menampilkan versi statis yang lengkap.
- [ ] Semua kontrol bisa dipakai dengan keyboard, fokus terlihat.
- [ ] Kontras warna memenuhi AA.
- [ ] Formulir dirender dari `formulir.json`; mengubah JSON mengubah formulir tanpa menyentuh komponen.
- [ ] Semua konten sementara bertanda jelas dan terpusat di `src/data/`.
- [ ] Tidak ada rahasia, kunci API, atau data pribadi di repo.
- [ ] README menjelaskan cara menjalankan, struktur, cara mengganti konten, dan daftar placeholder.

======================================================================
ATURAN AKHIR
======================================================================
- Jika instruksi tidak jelas atau bertentangan, TANYA dulu, jangan menebak.
- Jangan mengerjakan tahap berikutnya sebelum saya menyetujui tahap sekarang.
- Jangan menghapus atau menimpa isi `referensi/`.
- Jujur dalam laporan: bedakan "sudah saya uji" dari "seharusnya berfungsi".
