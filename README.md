# Website Akatsuki Tourism School (ATS) — Tahap UI

Situs statis berbasis Astro untuk Akatsuki Tourism School (ATS) dengan konsep desain **"Fajar" (Akatsuki)** — perpaduan warna teal modern dan motif budaya Jepang yang halus.

> **Status:** Tahap UI statis (belum terhubung ke backend/database). Seluruh data dan angka sementara ditandai jelas sebagai `Contoh` atau berada di dalam tanda kurung siku `[...]`.

## Cara Menjalankan

```powershell
npm install
npm run dev
```

Buka URL lokal yang ditampilkan di terminal (dengan base path `/website-ats/`).

Untuk membuat build statis siap produksi:

```powershell
npm run build
npm run preview
```

## Struktur Folder Utama

- `src/config.js` — Satu tempat untuk mengatur `site`, `base`, dan helper `withBase()`.
- `astro.config.mjs` — Membaca `site` dan `base` dari `src/config.js`.
- `src/styles/` — `tokens.css` (palet warna, tipografi, spasi) dan `base.css`.
- `src/layouts/Base.astro` — Layout utama, font lokal (`@fontsource`), skip-link, header, menu HP, footer, dan tombol Daftar mengambang.
- `src/components/` — Komponen UI modular, termasuk folder `motif/` untuk SVG budaya Jepang buatan sendiri.
- `src/pages/` — Halaman: Beranda (`index`), `tentang`, `program`, `galeri`, `berita/`, `daftar`, `kontak`, `kuis`, `kata-jepang`, dan `404`.
- `src/data/` — Seluruh teks, angka contoh, dan konfigurasi formulir (`profil.json`, `beranda.json`, `statistik.json`, `program.json`, `tentang.json`, `galeri.json`, `formulir.json`, `kuis.json`, `kata.json`).
- `src/content/berita/` — Artikel berita dalam format Markdown (content collection Astro).
- `src/scripts/` — Modul JavaScript vanilla (`navigasi.js`, `animasi.js`, `formulir.js`).
- `.github/workflows/deploy.yml` — Workflow otomatis build dan deploy ke GitHub Pages.

## Cara Mengganti Konten & Konfigurasi

1. **Domain & Base Path GitHub Pages**: Ubah `site` dan `base` hanya di `src/config.js`. Jika nanti memakai domain sendiri, ubah `base` menjadi `"/"`.
2. **Teks & Data**: Edit file JSON terkait di `src/data/`.
3. **Kolom Formulir Pendaftaran**: Edit `src/data/formulir.json`. Komponen `FormDinamis.astro` merender seluruh kolom secara otomatis (mendukung properti opsional `"bagian"` untuk pengelompokan).
4. **Integrasi Backend Formulir**: Ganti fungsi simulasi `kirimFormulir(slug, data)` di `src/scripts/formulir.js` (ditandai komentar `// TODO tahap backend`).
5. **Artikel Berita**: Tambah atau ubah file `.md` di `src/content/berita/`.

## Daftar Placeholder yang Perlu Diganti Sebelum Rilis

- `src/config.js`: `USERNAME` pada `https://USERNAME.github.io`
- `src/data/profil.json`: `[ALAMAT SEKOLAH]`, `[JAM LAYANAN]`, `[NOMOR WHATSAPP]` (`whatsappNomor` & `whatsappTampil`), `[EMAIL RESMI]`
- `src/data/statistik.json`: Angka dan label contoh statistik
- `src/data/program.json`: Rincian modul, jadwal harian contoh, nominal biaya contoh (`[BIAYA MENYUSUL]`), serta FAQ contoh
- `src/data/tentang.json`: Garis waktu tahun (`[TAHUN 1]`, dst.), nama dan foto tim pengajar (`[NAMA PENGAJAR ...]`)
- `src/data/galeri.json` & kartu berita/pengajar: Foto placeholder lokal (`Foto menyusul`)
- `src/content/berita/*.md`: 3 artikel contoh bertanda `[Contoh]`
- `src/pages/kontak.astro`: Placeholder peta lokasi (`[PETA MENYUSUL]`)
