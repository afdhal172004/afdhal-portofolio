# Portofolio Afdhal: Web, Konten & Digital Marketing

Website portofolio pribadi untuk melamar posisi web & multimedia, konten kreator, atau digital marketing.
Source code website ini terpisah dari source code tema WordPress Harum Jaya 2026.

## Cara menjalankan

Website ini statis, jadi tidak perlu instalasi, build, atau database.

**Cara cepat:** klik dua kali `index.html` untuk membukanya di browser.

**Lewat server lokal** (disarankan agar perilakunya sama dengan saat di hosting):

```bash
cd Portfolio_Afdhal_Web_Developer
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

**Publikasi:** unggah seluruh isi folder ini ke hosting statis gratis, misalnya GitHub Pages, Netlify, atau Cloudflare Pages. Tidak ada langkah build.

## Struktur

```
Portfolio_Afdhal_Web_Developer/
├── index.html                    # beranda: hero, tentang, skills, proyek, pengalaman, pendidikan, sertifikat, kontak
├── studi-kasus-harum-jaya.html   # studi kasus lengkap proyek utama
├── assets/video/                # walkthrough Harum Jaya (MP4) + 4 video TAYA
├── files/CV_Afdhal.pdf           # CV untuk tombol "Unduh CV"
└── assets/
    ├── css/style.css             # satu stylesheet, berbasis design token, mendukung mode gelap
    ├── js/main.js                # menu mobile, tombol salin email, penanda menu aktif
    ├── fonts/                    # IBM Plex Sans & Mono (woff2 lokal, lisensi SIL OFL)
    └── img/                      # semua gambar dalam format WebP
```

## Teknologi

- HTML5 semantik: `header`, `nav`, `main`, `section`, `article`, `figure`.
- CSS kustom tanpa framework: grid, flex, `clamp()`, `prefers-color-scheme`, dan `prefers-reduced-motion`.
- JavaScript murni (vanilla), tanpa library.
- Gambar WebP dengan `srcset`, `loading="lazy"`, serta `width` dan `height` eksplisit.
- Font disimpan lokal (self-hosted) dengan `preload`.
- SEO dasar: meta description, Open Graph, dan JSON-LD `Person`.
- Aksesibilitas dasar: skip link, `:focus-visible`, `aria-expanded` pada menu, dan teks alt di semua gambar.

PDF portofolio dibuat dari `sumber_pdf/portofolio.html`, lalu dicetak ke A4 dengan Chromium (Playwright).

## Fokus peran (satu situs)

- `index.html`: semua peran.
- `index.html?fokus=web`: Web & Multimedia.
- `index.html?fokus=konten`: Konten Kreator.
- `index.html?fokus=marketing`: Digital Marketing.

Parameter `fokus` mengubah headline dan urutan bagian lewat atribut `data-fokus` di elemen `<html>`, tanpa halaman duplikat.

## Informasi yang masih perlu dilengkapi atau dikonfirmasi

1. **Peran di TAYA.** Pemilik produk adalah Arifantaya. Pastikan rumusan "menyusun materi promosi" sudah sesuai. Kalau poster dan packshot dibuat dengan bantuan AI, sebutkan.
2. **Instagram @pt.harumjaya.** Tambahkan 2–3 gambar dari presentasi rencana Instagram jika ingin bagian itu lebih visual.
3. **CV.** Samakan tanggal sertifikat PTIPD (14 Juli 2026) dan nama instansi PKL (Sekretariat Daerah Kota Banda Aceh), lalu tambahkan Canva, CapCut, dan akun @modifin.id.
4. **LinkedIn.** Belum ada. Tambahkan di bagian Kontak jika sudah dibuat.

## Catatan kejujuran

- Proyek Harum Jaya 2026 adalah personal project berupa prototype lokal yang belum dideploy. Kode temanya ditulis oleh asisten AI (Claude) berdasarkan brief, aturan, dan tinjauan Afdhal. Pembagian peran ini dicantumkan terbuka di studi kasus.
- Semua foto di screenshot Harum Jaya adalah ilustrasi DEMO, bukan dokumentasi asli perusahaan.
- Tidak ada angka penjualan, komisi, pengikut, atau statistik performa yang diklaim.
