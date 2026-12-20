# Website SDN 22 Pontianak Barat

Website resmi **SD Negeri 22 Pontianak Barat**, Kecamatan Pontianak Barat, Kota Pontianak.
Tampilan modern bertema putih–merah dengan struktur konten: berita, profil sekolah,
akademik, galeri, informasi, dan kontak.

Seluruh isi website diatur dari **satu file data**: `assets/js/data.js`.
Tidak perlu build tool, framework, atau database. Cukup unggah ke GitHub Pages.

---

## 1. Halaman

| File | Isi |
|---|---|
| `index.html` | Beranda: hero, statistik, sorotan berita, berita terbaru, layanan cepat, sarana, warga sekolah, sambutan, program, ekstrakurikuler, prestasi, mitra, galeri foto/video, unduhan, komite, statistik kunjungan, mading |
| `berita.html` | Daftar berita dengan filter kategori & pencarian. Detail artikel: `berita.html?slug=...` |
| `profil.html` | Identitas sekolah, visi & misi, tujuan, struktur organisasi, data siswa, sarana, komite |
| `guru-pegawai.html` | Jumlah kepala sekolah, guru, dan pegawai |
| `akademik.html` | Program unggulan, agenda + kalender pendidikan (filter status & otomatis Akan datang/Selesai), prestasi (tab + pencarian), ekstrakurikuler (filter kategori) |
| `galeri.html` | Tab galeri foto & video dengan filter album, kanal resmi |
| `informasi.html` | Pengumuman, unduhan/aplikasi (filter jenis + pencarian), FAQ, mading online, buku tamu, pengaduan, tautan penting (pencarian) |
| `kontak.html` | Alamat, telepon/WhatsApp, email, jam layanan, formulir kontak, peta lokasi, media sosial |
| `privacy.html` | Kebijakan privasi dan penjelasan layanan pihak ketiga |
| `panduan.html` | Panduan internal staf (noindex): Google Search Console bergambar, Pages CMS, aturan konten, dan kendala umum |
| `404.html` | Halaman tidak ditemukan |
| `live-tv.html` | Halaman Live TV mandiri (tidak ditautkan dari navigasi) |

---

## 2. Struktur folder

```
.
├─ index.html
├─ berita.html
├─ profil.html
├─ guru-pegawai.html
├─ akademik.html
├─ galeri.html
├─ informasi.html
├─ kontak.html
├─ privacy.html
├─ 404.html
├─ live-tv.html
├─ robots.txt
├─ sitemap.xml
├─ .pages.yml                Konfigurasi Pages CMS (semua konten halaman)
├─ .nojekyll                  Wajib untuk GitHub Pages
├─ README.md
├─ SECURITY.md
└─ assets/
   ├─ css/style.css           Seluruh tampilan, responsif, dan gaya cetak
   ├─ css/fonts.css           @font-face font lokal
   ├─ fonts/*.woff2           Font Plus Jakarta Sans (self-host)
   ├─ data/berita.json        SUMBER UTAMA berita & pengumuman artikel (Pages CMS)
   ├─ data/pengumuman.json    SUMBER UTAMA teks ticker pengumuman beranda (Pages CMS)
   ├─ data/agenda.json        SUMBER UTAMA agenda sekolah (Pages CMS)
   ├─ data/faq.json           SUMBER UTAMA FAQ (Pages CMS)
   ├─ data/visi-misi.json     SUMBER UTAMA visi, misi, tujuan (Pages CMS)
   ├─ data/prestasi.json      SUMBER UTAMA prestasi sekolah/siswa/guru (Pages CMS)
   ├─ data/ekskul.json        SUMBER UTAMA ekstrakurikuler (Pages CMS)
   ├─ data/program.json       SUMBER UTAMA program unggulan (Pages CMS)
   ├─ data/sarana.json        SUMBER UTAMA sarana sekolah (Pages CMS)
   ├─ data/mitra.json         SUMBER UTAMA mitra sekolah (Pages CMS)
   ├─ data/komite.json        SUMBER UTAMA struktur komite sekolah (Pages CMS)
   ├─ data/galeri.json        SUMBER UTAMA galeri foto & video (Pages CMS)
   ├─ data/unduhan.json       SUMBER UTAMA unduhan & aplikasi (Pages CMS)
   ├─ data/identitas.json     SUMBER UTAMA identitas sekolah + paragraf profil (Pages CMS)
   ├─ data/sambutan.json      SUMBER UTAMA sambutan kepala sekolah (Pages CMS)
   ├─ data/statistik.json     SUMBER UTAMA statistik siswa & personil (Pages CMS)
   ├─ data/tautan.json        SUMBER UTAMA tautan resmi & media sosial (Pages CMS)
   ├─ data/embed.json         SUMBER UTAMA peta & kalender tersemat (Pages CMS)
   ├─ data/tautan-penting.json SUMBER UTAMA kartu tautan penting (Pages CMS)
   ├─ data/mading.json        SUMBER UTAMA mading online (Pages CMS)
   ├─ data/struktur.json      SUMBER UTAMA kartu struktur organisasi (Pages CMS)
   ├─ data/catatan-sarana.json SUMBER UTAMA catatan sarana profil (Pages CMS)
   ├─ js/data.js              Konfigurasi situs + cadangan offline semua data
   ├─ js/app.js               Header/footer, renderer, dan interaksi
   └─ img/
      ├─ foto/*.webp          Foto dokumentasi sekolah
      ├─ panduan/*.svg        Ilustrasi panduan Google Search Console & Pages CMS
      ├─ logo.webp            Logo sekolah
      ├─ og-cover.jpg         Gambar pratinjau media sosial (1200x630)
      └─ *.svg                Ilustrasi bawaan
```

---

## 3. Menjalankan di komputer

Buka `index.html` langsung, atau jalankan server lokal agar semua tautan dan
embed berperilaku normal:

```bash
python -m http.server 8787
```

Lalu buka <http://localhost:8787/>.

---

## 4. Mengubah isi website

Semua konten ada di `assets/js/data.js`.

| Variabel | Isi |
|---|---|
| `SITE_CONFIG.sekolah` | Cadangan offline; sumber utama `assets/data/identitas.json` (identitas + profil) dan `sambutan.json` (sambutan) |
| `SITE_CONFIG.statistik` | Cadangan offline; sumber utama `assets/data/statistik.json` |
| `SITE_CONFIG.rekap` | Rekap absensi agregat per bulan, dikelompokkan per tahun (diatur di `assets/js/data.js`) |
| `SITE_CONFIG.embeds` | Cadangan offline; sumber utama `assets/data/embed.json` |
| `SITE_CONFIG.links` | Cadangan offline; sumber utama `assets/data/tautan.json` |
| `SITE_CONFIG.media` | Cadangan offline galeri; sumber utama `assets/data/galeri.json` |
| `BERITA` | Cadangan offline artikel; sumber utama `assets/data/berita.json` |
| `PENGUMUMAN` / `TICKER` | Cadangan offline ticker; sumber utama `assets/data/pengumuman.json` |
| `AGENDA` | Cadangan offline agenda; sumber utama `assets/data/agenda.json` |
| `FAQ` | Cadangan offline FAQ; sumber utama `assets/data/faq.json` |
| `SITE_CONFIG.sekolah.visi/misi/tujuan` | Cadangan offline; sumber utama `assets/data/visi-misi.json` |
| `PRESTASI`, `EKSKUL`, `PROGRAM`, `SARANA`, `MITRA`, `KOMITE` | Cadangan offline; sumber utama `assets/data/prestasi.json`, `ekskul.json`, `program.json`, `sarana.json`, `mitra.json`, `komite.json` |
| `UNDUHAN` | Cadangan offline; sumber utama `assets/data/unduhan.json` |
| `TAUTAN` | Cadangan offline; sumber utama `assets/data/tautan-penting.json` |
| `MADING` | Cadangan offline; sumber utama `assets/data/mading.json` |
| `STRUKTUR`, `CATATAN_SARANA` | Cadangan offline; sumber utama `assets/data/struktur.json`, `assets/data/catatan-sarana.json` |

### Menambah berita (lewat Pages CMS — tanpa menyentuh kode)

Data berita & pengumuman utama ada di **`assets/data/berita.json`** dan dapat
disunting lewat formulir web gratis [Pages CMS](https://app.pagescms.org)
(konfigurasi: `.pages.yml`).

1. Buka <https://app.pagescms.org> → **Sign in with GitHub** → pilih repositori
   `sdn22pontianakbarat/sdn22pontianakbarat.github.io`, branch `main`.
2. Pilih menu **Berita & Pengumuman** di sidebar.
3. Klik **Add entry** untuk berita baru, atau pilih berita yang ada untuk
   menyunting. Isi judul, kategori, tanggal, penulis, ringkasan, paragraf isi,
   dan tag.
4. Pada kolom **Foto Utama**, unggah foto (WebP/JPG/PNG, maks. 3 MB). Foto
   otomatis disimpan ke `assets/img/foto/` di repo.
5. Klik **Save** — Pages CMS membuat 1 commit ke branch `main`, lalu GitHub
   Pages otomatis memperbarui situs dalam 1–2 menit.

Catatan:
- Staf yang membantu menyunting perlu akun GitHub dan ditambahkan sebagai
  collaborator repo (GitHub → **Settings → Collaborators → Add people**).
- Jangan mengubah `slug` berita yang sudah terbit agar tautan lama tidak rusak.
- Tanpa Pages CMS, berkas `assets/data/berita.json` juga bisa disunting
  langsung di GitHub. Daftar `BERITA` di `assets/js/data.js` hanyalah cadangan
  agar halaman tetap tampil saat dibuka tanpa server (`file://`).

### Menambah berita secara manual (cadangan)

Simpan foto ke `assets/img/foto/` (format WebP disarankan), lalu isi `gambar`
dengan path lokal. Semua gambar disajikan dari server sendiri agar tidak ada
permintaan ke layanan pihak ketiga.

```js
{
  slug: "judul-artikel-unik",
  judul: "Judul Artikel",
  kategori: "Berita Sekolah",       // atau "Pengumuman", "Akademik", dll.
  tanggal: "2026-11-24",
  penulis: "Nama Penulis",
  gambar: "assets/img/foto/nama-file.webp",
  gambarUtuh: true,                // opsional: tampilkan foto utuh tanpa dipotong
  ringkas: "Ringkasan satu paragraf.",
  isi: ["Paragraf pertama.", "Paragraf kedua."],
  tags: ["Kegiatan", "Sekolah"],
}
```

Berita berkategori **Pengumuman** otomatis muncul di halaman `informasi.html`,
daftar berita, dan kartu sorotan beranda. Untuk teks berjalan (ticker) di bagian
atas beranda, gunakan menu **Pengumuman Berjalan (Ticker)** di Pages CMS.

### Menyunting konten halaman lewat Pages CMS

Selain **Berita & Pengumuman**, semua menu berikut tersedia di sidebar
[Pages CMS](https://app.pagescms.org) tanpa perlu akun atau langkah tambahan:

| Menu di Pages CMS | Isi yang diubah | File di repo | Tampil di |
|---|---|---|---|
| **Pengumuman Berjalan (Ticker)** | Teks pengumuman yang berjalan di atas | `assets/data/pengumuman.json` | Bagian atas `index.html` |
| **Agenda Sekolah** | Nama kegiatan, kategori, tanggal mulai/selesai, lokasi, keterangan | `assets/data/agenda.json` | `akademik.html#agenda` (diurutkan otomatis; status Akan datang/Berlangsung/Selesai mengikuti tanggal hari ini, dapat disaring) |
| **FAQ (Pertanyaan Umum)** | Pertanyaan & jawaban | `assets/data/faq.json` | `informasi.html#faq` |
| **Visi, Misi & Tujuan** | Visi (1 kotak teks), Misi (daftar), Tujuan (daftar) | `assets/data/visi-misi.json` | `profil.html#visi` |
| **Prestasi Sekolah** | Prestasi sekolah/siswa/guru, tingkat, tahun, peraih, foto | `assets/data/prestasi.json` | Beranda & `akademik.html#prestasi` (tab Sekolah/Siswa/Guru) |
| **Ekstrakurikuler** | Nama, kategori, foto, deskripsi, jadwal | `assets/data/ekskul.json` | Beranda & `akademik.html#ekskul` |
| **Program Unggulan** | Nama program, kategori, foto, deskripsi, label | `assets/data/program.json` | Beranda & `akademik.html#program` |
| **Sarana Sekolah** | Nama sarana, jumlah, satuan, keterangan, ikon | `assets/data/sarana.json` | Beranda & `profil.html#sarana` |
| **Mitra Sekolah** | Nama mitra, kategori, bentuk kerja sama, ikon | `assets/data/mitra.json` | Beranda |
| **Komite Sekolah** | Jabatan/bidang, uraian tugas, ikon | `assets/data/komite.json` | Beranda & `profil.html#komite` |
| **Galeri Foto & Video** | Jenis media (foto/video YouTube), judul, keterangan, gambar, ID/tautan YouTube | `assets/data/galeri.json` | Beranda & `galeri.html` |
| **Unduhan & Aplikasi** | Nama, jenis, keterangan, label ukuran, tujuan tautan, ikon | `assets/data/unduhan.json` | Beranda & `informasi.html#unduhan` |
| **Identitas Sekolah** | Nama, nama pendek, motto, alamat, kontak, akreditasi, jam layanan, tahun pelajaran, logo, foto hero, paragraf profil/sejarah | `assets/data/identitas.json` | Semua halaman (header/footer/profil/kontak) & beranda |
| **Sambutan Kepala Sekolah** | Kutipan pembuka, paragraf pendukung, nama & jabatan penanda tangan | `assets/data/sambutan.json` | Beranda (bagian Sambutan Kepala Sekolah) |
| **Statistik Sekolah** | Jumlah siswa (L/P), rombel, kepala sekolah, guru, pegawai, total personil, tingkat | `assets/data/statistik.json` | Beranda, `profil.html#siswa`, `guru-pegawai.html` |
| **Tautan Resmi & Media Sosial** | URL SPMB, E-Rapor, PMM, Dapodik, BOS, KIP, kalender, media sosial, dll. | `assets/data/tautan.json` | Kontak, footer, tombol SPMB, unduhan & tautan penting |
| **Peta & Kalender Tersemat** | URL peta Google Maps & kalender pendidikan | `assets/data/embed.json` | `kontak.html#lokasi` & `akademik.html` |
| **Tautan Penting (Portal)** | Kartu portal: nama, keterangan, tujuan tautan, ikon | `assets/data/tautan-penting.json` | `informasi.html#tautan` |
| **Mading Online** | Karya warga sekolah: judul, isi, nama pena/inisial | `assets/data/mading.json` | `informasi.html#mading` |
| **Struktur Organisasi** | Label, nama peran/bagian, keterangan | `assets/data/struktur.json` | `profil.html#struktur` |
| **Catatan Sarana** | Judul catatan, keterangan, ikon | `assets/data/catatan-sarana.json` | `profil.html#sarana` |

Cara pakai: pilih menu → ubah isi atau **Add entry** untuk menambah → **Save**.
Perubahan diterbitkan otomatis ke GitHub Pages dalam 1–2 menit. Untuk menghapus
satu baris (mis. agenda yang sudah lewat), buka entri tersebut lalu klik ikon
tempat sampah. Semua file JSON tersebut juga bisa disunting langsung di GitHub.

**Panduan bergambar** untuk staf tersedia di halaman
[`panduan.html`](panduan.html) (tidak diindeks Google dan tidak masuk sitemap):
langkah mengirim `sitemap.xml` dan meminta pengindeksan beranda di Google Search
Console, panduan singkat Pages CMS, peta menu, aturan konten, dan solusi kendala
umum. Ilustrasinya tersimpan lokal di `assets/img/panduan/`.

Catatan khusus:
- **Galeri**: pilih jenis **Foto** atau **Video YouTube**. Kolom **Gambar** wajib
  diisi (foto utama untuk Foto, gambar sampul untuk Video). Untuk video, isi
  kolom **ID atau Tautan YouTube**; kosongkan untuk foto. Video diputar melalui
  `youtube-nocookie.com` dan hanya dimuat setelah pengunjung menekan tombol putar.
- **Unduhan**: pilih **Tujuan Tautan** dari daftar tautan resmi. Bila perlu tautan
  lain, isi **Tautan Langsung (opsional)** dengan alamat lengkap `https://...`.
- **Prestasi**: pilihan **Kelompok Prestasi** menentukan tab tempat entri tampil
  (Prestasi Sekolah, Prestasi Siswa, atau Prestasi Guru).
- **Identitas Sekolah**: nomor WhatsApp diisi angka saja dengan awalan `62`
  (contoh `6281254149295`); bila diawali `0`, situs otomatis mengubahnya menjadi
  `62`. Logo disimpan di `assets/img/` lewat pustaka media **Logo Sekolah**.
- **Tautan Resmi & Media Sosial**: tautan SPMB (`https://spmb.pontianak.go.id/`)
  harus tetap diisi dan hanya diubah bila ada ketentuan baru dari dinas. Semua
  tautan harus alamat lengkap yang diawali `https://`.
- **Peta & Kalender Tersemat**: isi dengan alamat URL (bukan kode HTML
  `<iframe>`). Peta & kalender baru dimuat setelah pengunjung menekan tombol.
- **Mading Online**: jangan mencantumkan data pribadi peserta didik; gunakan
  inisial atau nama pena bila perlu.
- Foto yang diunggah lewat Pages CMS otomatis tersimpan di `assets/img/foto/`
  (WebP/JPG/PNG, maks. 3 MB) tanpa CDN pihak ketiga.

### Menambah foto/video galeri secara manual (cadangan)

Jika tidak memakai Pages CMS, sunting `assets/data/galeri.json` (sumber utama)
atau `SITE_CONFIG.media` di `assets/js/data.js` (cadangan offline):

```json
{ "jenis": "video", "judul": "Nama Kegiatan", "ket": "Keterangan", "gambar": "/assets/img/foto/sampul.webp", "video": "ID_YOUTUBE" },
{ "jenis": "foto",  "judul": "Foto Kegiatan", "ket": "Keterangan", "gambar": "/assets/img/foto/nama-file.webp" }
```

- `video` menerima ID YouTube atau tautan `youtu.be`/`watch?v=`.
- `gambar` menerima file lokal di `assets/img/foto/`.
- Semua gambar disajikan dari server sendiri agar tidak ada permintaan ke
  layanan pihak ketiga.

### Memperbarui rekap absensi

Edit `SITE_CONFIG.rekap`. Kunci tahun mengikuti tahun berjalan:

```js
rekap: {
  sumber: "Rekap kehadiran pegawai",
  diperbarui: "November 2026",
  2026: [
    { bulan: "Januari", hari: 20, pegawai: 24, hadir: 480 },
    // ...
  ],
},
```

`hari` = jumlah hari efektif, `pegawai` = jumlah pegawai tercatat,
`hadir` = total kehadiran dalam bulan tersebut. Rekap ini hanya ditampilkan
sebagai data agregat; data per orang tidak dipublikasikan.

### Mengubah jumlah personil

Jumlah kepala sekolah, guru, dan pegawai diatur pada `SITE_CONFIG.statistik`
di `assets/js/data.js`. Situs hanya menampilkan jumlah per kategori, tanpa
foto, NIP, atau data pribadi personil.

---

## 5. Privasi & layanan pihak ketiga

- **Semua gambar dan font disajikan lokal.** Tidak ada CDN gambar/font pihak
  ketiga yang dimuat saat halaman dibuka.
- **Embed hanya dimuat setelah persetujuan.** Peta Google Maps dan kalender
  Apps Script menampilkan placeholder dengan tombol *Muat konten eksternal*.
- **YouTube memakai `youtube-nocookie.com`** agar kuki pelacakan tidak dipasang
  sebelum video diputar.
- **Formulir** (kontak, buku tamu, pengaduan) mengirim pesan melalui WhatsApp;
  data tidak disimpan di server. Setiap formulir menampilkan tautan ke
  `privacy.html`.
- **Tanpa akun, tanpa analitik iklan.** Statistik kunjungan dihitung per
  perangkat menggunakan `localStorage` dan bukan analitik lintas pengunjung.
- **Analitik (GoatCounter, tanpa kuki).** `SITE_CONFIG.analitik.goatcounter` di
  `assets/js/data.js` berisi URL hitungan
  [GoatCounter](https://www.goatcounter.com) (gratis untuk non-komersial, tanpa
  kuki). Skrip dimuat dari `gc.zgo.at`, menghormati sinyal *Do Not Track*, dan
  penjelasannya tercantum di `privacy.html`. Kosongkan nilainya untuk
  menonaktifkan analitik.
- **SEO teknis.** Setiap halaman memuat `canonical`, Open Graph, Twitter Card,
  dan `sitemap.xml`; beranda memuat data terstruktur `School` (JSON-LD) dan
  halaman detail berita memuat `NewsArticle`.

---

## 6. Publikasi ke GitHub Pages

Repositori: `sdn22pontianakbarat/sdn22pontianakbarat.github.io` — branch `main`, folder root.

1. Unggah seluruh isi folder (bukan folder pembungkusnya), termasuk semua
   halaman `.html`, folder `assets/`, `robots.txt`, `sitemap.xml`, dan `.nojekyll`.
2. Commit ke branch `main`.
3. Tunggu 1–2 menit, lalu buka <https://sdn22pontianakbarat.github.io/>.
4. Jika halaman lama masih tampil, lakukan *hard refresh* (Ctrl + F5) atau cek
   **Settings → Pages** memastikan source = `Deploy from a branch`, branch `main`,
   folder `/ (root)`.

> Pastikan file `.nojekyll` ikut terunggah. File ini mencegah GitHub Pages
> memproses situs dengan Jekyll dan menjaga folder `assets/` tetap tersaji
> apa adanya.

---

## 7. Lisensi & kredit

- Konten sekolah: SD Negeri 22 Pontianak Barat.
- Foto dokumentasi: koleksi SD Negeri 22 Pontianak Barat.
- Ilustrasi bawaan: SVG internal proyek.
- Font: Plus Jakarta Sans (SIL Open Font License), disimpan lokal.
- Dibangun tanpa framework, hanya HTML, CSS, dan JavaScript vanilla.
- Hak cipta penuh diatur di [`LICENSE`](LICENSE) — tidak boleh disalin/dipakai
  tanpa izin tertulis.

---

## 8. Keamanan

Repo ini **publik**. Jangan pernah mengunggah data siswa, rekap pegawai,
file Excel/CSV, atau password ke sini. Panduan lengkap ada di
[`SECURITY.md`](SECURITY.md).

- Portal data internal berada di proyek terpisah yang dilindungi autentikasi.
- `database-sekolah.xlsx` dan file data lain diblokir oleh `.gitignore`.
- Folder Google Drive/Sheets internal harus diatur ke **Restricted**.
- Halaman `live-tv.html` tidak ditautkan dari navigasi dan diblokir di `robots.txt`.
