# Panduan Keamanan Website SDN 22 Pontianak Barat

Dokumen ini menjelaskan apa yang **bisa** dan **tidak bisa** diamankan pada
situs statis GitHub Pages, serta langkah yang sudah diterapkan di repo ini.

---

## Fakta penting: GitHub Pages selalu publik

Semua file yang di-commit ke repo publik ini dapat diunduh siapa pun:

```
https://sdn22pontianakbarat.github.io/<nama-file>
https://github.com/sdn22pontianakbarat/sdn22pontianakbarat.github.io
```

Termasuk file yang tidak ditautkan dari halaman mana pun. Karena itu:

- **Kode HTML/CSS/JS tidak bisa disembunyikan.** Browser harus menerimanya
  untuk menampilkan halaman. Minify/obfuscate hanya memperlambat, bukan
  mengamankan.
- **Jangan pernah menaruh** data siswa, NISN, alamat, rekap pegawai, password,
  API key, atau file Excel di repo ini.
- Halaman internal harus berada **di luar repo ini** (lihat bagian 3).

---

## 1. Data & riwayat Git

Status repo ini: **tidak ada** `database-sekolah.xlsx` di working tree maupun
riwayat commit. File itu hanya ada di folder sumber `sdn22-website-v2`
(di luar repo ini).

Yang sudah diterapkan:

- `.gitignore` menolak `*.xlsx`, `*.csv`, `*.zip`, `database-*`, `*.env`,
  dan folder internal.
- Folder `link/` (portal tautan pegawai) dihapus dari repo publik dan
  dipindahkan ke proyek terpisah yang dilindungi password.

Jika suatu saat file sensitif sudah terlanjur di-commit, menghapusnya dengan
commit baru **tidak cukup** — file lama tetap bisa diunduh. Bersihkan riwayat:

```bash
# Pasang git-filter-repo lebih dulu: pip install git-filter-repo
git filter-repo --path database-sekolah.xlsx --invert-paths
git push --force --all
git push --force --tags
```

Catatan:

- Force-push menulis ulang riwayat. Koordinasikan dengan kolaborator.
- Fork atau cache GitHub mungkin masih menyimpan salinan lama.
- Setelah dibersihkan, **anggap file itu sudah bocor**: ganti password/token
  yang ada di dalamnya.

---

## 2. Google Drive & Google Sheets

Tautan berikut sebelumnya tampil di halaman publik `/link/` dan sudah
diverifikasi dapat dibuka tanpa login:

| Tautan | Kondisi |
|---|---|
| `s.id/Data_Personil22` → Google Sheets Data Personil | Publik (`usp=sharing`) |
| Folder Drive **Data Siswa / 8355** | Publik (HTTP 200) |
| Folder Drive **Rekap Absen** | Publik (HTTP 200) |
| Google Sheets `database-sekolah` (di folder v2) | Publik |

Langkah wajib (dilakukan manual oleh pemilik akun Google sekolah):

1. Buka <https://drive.google.com> dengan akun sekolah.
2. Untuk **setiap** file/folder internal:
   - Klik kanan → **Share** → **General access**.
   - Ubah dari *Anyone with the link* menjadi **Restricted**.
   - Tambahkan hanya akun pegawai yang berhak (opsional: grup
     `pegawai@sdn22...`).
3. Untuk Google Sheets: **File → Share → Restricted**. Jika website perlu
   menampilkan sebagian data, gunakan template Apps Script di
   `portal-internal-sdn22/backend/Code.gs` agar spreadsheet tetap privat.
4. Hapus tautan lama yang sudah beredar di WhatsApp/grup jika memungkinkan;
   setelah diubah ke *Restricted*, tautan lama otomatis tidak bisa dibuka.

---

## 3. Halaman internal

Portal tautan pegawai (data personil, cuti, absensi, administrasi) sudah
dipindahkan ke proyek terpisah:

```
E:\WEBSITE SEKOLAH\portal-internal-sdn22
```

Portal itu memakai **Cloudflare Worker + HTTP Basic Auth** (gratis, tanpa
domain sendiri). File-nya tidak pernah masuk repo GitHub, jadi tidak bisa
diakses lewat `github.io`.

Deploy: lihat `portal-internal-sdn22/README.md`.

Catatan:

- Halaman `absensi.html` di repo ini berisi **rekap agregat** (jumlah hari,
  jumlah pegawai, total hadir) — bukan data per orang. Halaman ini diberi
  `noindex` agar tidak muncul di mesin pencari. Jika nanti diisi data
  per-pegawai, pindahkan ke portal internal.
- Halaman `guru-pegawai.html` hanya menampilkan jumlah kepala sekolah, guru,
  dan pegawai; data nama/foto personil tidak disimpan sebagai direktori publik.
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
  larang force-push).
- **Settings → Actions**: nonaktifkan workflow yang tidak dipakai.
- Hapus deploy key, webhook, atau collaborator yang tidak lagi aktif.
- Ingat: repo publik tetap bisa di-fork. Lisensi + merek sekolah adalah
  upaya hukum, bukan pencegahan teknis.

---

## Checklist cepat

- [ ] Semua folder Drive/Sheets internal sudah **Restricted**
- [ ] Portal pegawai sudah di-deploy ke Cloudflare dan password kuat
- [ ] Password portal hanya dibagikan ke pegawai
- [ ] `database-sekolah.xlsx` tidak pernah di-commit (`.gitignore` aktif)
- [ ] 2FA GitHub aktif
- [ ] Secret scanning + push protection aktif
- [ ] Branch `main` dilindungi
- [ ] Tidak ada API key/password di `data.js`, `app.js`, atau HTML
