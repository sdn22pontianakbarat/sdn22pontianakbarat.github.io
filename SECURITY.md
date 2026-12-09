# Panduan Keamanan Website SDN 22 Pontianak Barat

Dokumen ini menjelaskan apa yang **bisa** dan **tidak bisa** diamankan pada
situs statis GitHub Pages, langkah yang sudah diterapkan, dan checklist yang
perlu dijalankan pemilik akun.

---

## Fakta penting: GitHub Pages selalu publik

Semua file yang di-commit ke repo publik ini dapat diunduh siapa pun, termasuk
file yang tidak ditautkan dari halaman mana pun:

```
https://sdn22pontianakbarat.github.io/<nama-file>
https://github.com/sdn22pontianakbarat/sdn22pontianakbarat.github.io
```

Karena itu:

- **Kode HTML/CSS/JS tidak bisa disembunyikan.** Browser harus menerimanya
  untuk menampilkan halaman. Minify/obfuscate hanya memperlambat, bukan
  mengamankan.
- **Jangan pernah menaruh** data siswa, NISN, NIP, alamat, rekap pegawai,
  password, API key, atau file Excel di repo ini.
- Halaman internal harus berada **di luar repo ini** (lihat bagian 3).

---

## 1. Data & riwayat Git

Status repo ini: **tidak ada** file database sekolah di working tree. File
data internal hanya disimpan di luar repo ini.

Yang sudah diterapkan:

- `.gitignore` menolak `*.xlsx`, `*.csv`, `*.zip`, `database-*`, `*.env`, dan
  folder internal.
- Portal tautan pegawai tidak lagi berada di repo publik.
- Data NIP, nama lengkap, dan pendidikan personil sudah dihapus dari
  `assets/js/data.js`; halaman publik hanya menampilkan jumlah agregat.

Jika suatu saat file sensitif sudah terlanjur di-commit, menghapusnya dengan
commit baru **tidak cukup** — file lama tetap bisa diunduh. Bersihkan riwayat:

```bash
# Pasang git-filter-repo lebih dulu: pip install git-filter-repo
git filter-repo --path database-sekolah.xlsx --invert-paths
git push --force --all
git push --force --tags
```

Untuk menghapus string tertentu (NIP, nama, path lokal, tautan lama) dari
seluruh riwayat, gunakan `--replace-text` dengan file pola:

```bash
git filter-repo --replace-text patterns.txt
```

Catatan:

- Force-push menulis ulang riwayat. Koordinasikan dengan kolaborator.
- Fork atau cache GitHub mungkin masih menyimpan salinan lama.
- Commit lama yang sudah tidak dirujuk **masih bisa dibuka lewat URL
  `github.com/<owner>/<repo>/commit/<sha>`** sampai GitHub menjalankan
  pembersihan. Minta penghapusan cache secara tertulis melalui
  <https://support.github.com> (menu *Private information removal*).
- Setelah dibersihkan, **anggap data itu sudah bocor**: beri tahu pihak
  terkait, dan perkuat akses akun Google serta GitHub sekolah.

---

## 2. Google Drive & Google Sheets

Tautan data internal tidak boleh dibuka tanpa login. Langkah wajib (dilakukan
manual oleh pemilik akun Google sekolah):

1. Buka <https://drive.google.com> dengan akun sekolah.
2. Untuk **setiap** file/folder internal:
   - Klik kanan → **Share** → **General access**.
   - Ubah dari *Anyone with the link* menjadi **Restricted**.
   - Tambahkan hanya akun pegawai yang berhak.
3. Untuk Google Sheets: **File → Share → Restricted**. Jika website perlu
   menampilkan sebagian data, gunakan backend Apps Script agar spreadsheet
   tetap privat.
4. Hapus tautan lama yang sudah beredar di WhatsApp/grup jika memungkinkan;
   setelah diubah ke *Restricted*, tautan lama otomatis tidak bisa dibuka.
5. Tinjau izin Apps Script: pastikan endpoint publik hanya mengembalikan data
   yang memang untuk publik, dan operasi tulis memerlukan autentikasi admin.

---

## 3. Halaman internal

Portal data pegawai (data personil, cuti, absensi, administrasi) dijalankan
sebagai proyek terpisah di luar repo ini, dengan autentikasi di sisi server.

Ketentuan:

- Jangan menaruh halaman ber-login palsu (hanya JavaScript) di repo publik;
  siapa pun dapat membaca kode dan melewatinya.
- Halaman publik hanya boleh memuat data agregat.
- `live-tv.html` memanggil endpoint Apps Script publik. Endpoint itu hanya
  boleh mengembalikan data yang memang untuk publik. Untuk data internal,
  tambahkan token/allowlist atau pindahkan ke backend ber-login.

---

## 4. Lisensi & akun GitHub

- `LICENSE` sudah ditambahkan: hak cipta penuh, tidak boleh disalin/dipakai
  tanpa izin. Ini memberi dasar hukum, bukan perlindungan teknis.
- Aktifkan **2FA** di akun GitHub organisasi/sekolah.
- **Settings → Code security**: aktifkan *Secret scanning* dan
  *Push protection* (gratis untuk repo publik).
- **Settings → Branches**: lindungi branch `main` (wajib pull request,
  larang force-push, wajib status check bila ada).
- **Settings → Actions**: nonaktifkan workflow yang tidak dipakai.
- Hapus deploy key, webhook, atau collaborator yang tidak lagi aktif.
- Ingat: repo publik tetap bisa di-fork. Lisensi + merek sekolah adalah
  upaya hukum, bukan pencegahan teknis.

---

## Checklist cepat

- [ ] Semua folder Drive/Sheets internal sudah **Restricted**
- [ ] Portal pegawai berjalan di luar repo publik dengan autentikasi server
- [ ] Password portal hanya dibagikan ke pegawai
- [ ] File database sekolah tidak pernah di-commit (`.gitignore` aktif)
- [ ] Riwayat Git sudah dibersihkan dari NIP, nama, dan path lokal
- [ ] 2FA GitHub aktif
- [ ] Secret scanning + push protection aktif
- [ ] Branch `main` dilindungi
- [ ] Dependabot aktif (`.github/dependabot.yml`)
- [ ] Tidak ada API key/password di `data.js`, `app.js`, atau HTML
- [ ] Tidak ada tautan pemendek (s.id, bit.ly, tinyurl) ke dokumen internal
- [ ] `robots.txt` memblokir halaman internal dan `sitemap.xml` sudah benar
