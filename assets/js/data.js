/* =========================================================
   SDN 22 PONTIANAK BARAT — DATA & KONFIGURASI
   ---------------------------------------------------------
   Semua isi website diatur di file ini.
   Ubah teks/angka di sini, seluruh halaman ikut berubah.
   ========================================================= */

/* Semua gambar disimpan lokal di assets/img agar tidak ada permintaan ke
   layanan pihak ketiga saat halaman dibuka. */

/* =========================================================
   IDENTITAS SEKOLAH
   Sumber utama: assets/data/identitas.json (Pages CMS).
   Nilai di bawah ini cadangan offline.
   ========================================================= */
const SITE_CONFIG = {
  sekolah: {
    nama: "SD Negeri 22 Pontianak Barat",
    namaPendek: "SDN 22 Pontianak Barat",
    motto: "Cerdas, Berkarakter, Berbudaya",
    alamat:
      "Jl. H. Rais A. Rahman, Gg. Selamat III, Sungai Jawi Dalam, Kec. Pontianak Barat, Kota Pontianak, Kalimantan Barat 78244",
    kecamatan: "Pontianak Barat",
    kota: "Pontianak",
    provinsi: "Kalimantan Barat",
    kodePos: "78244",
    telepon: "0812-5414-9295",
    whatsapp: "6281254149295",
    email: "sdn22pontianakbarat@gmail.com",
    akreditasi: "B",
    jamLayanan: "Senin – Jumat, 07.00 – 15.30 WIB",
    tahunPelajaran: "2026/2027",
    logo: "assets/img/logo.webp",
    hero: "assets/img/foto/hero-sekolah.webp",
    visi:
      "Terwujudnya murid yang beriman dan bertakwa kepada Tuhan Yang Maha Esa, Cerdas, Berprestasi, Berkarakter, Berwawasan Lingkungan, serta berperilaku hidup sehat dan bebas narkoba sebagai wujud dimensi profil lulusan.",
    misi: [
      "Menanamkan nilai-nilai keimanan dan ketaqwaan kepada Tuhan Yang Esa.",
      "Meningkatkan kualitas pembelajaran.",
      "Mendorong dan memfasilitasi murid untuk berprestasi.",
      "Membangun karakter murid.",
      "Menumbuhkan kesadaran dan kepedulian lingkungan.",
      "Mengembangkan perilaku hidup sehat dan bebas narkoba.",
      "Mewujudkan budaya sekolah yang mencerminkan Dimensi Profil Lulusan.",
    ],
    tujuan: [
      "Pada akhir semester ganjil 2026/2027, 100% murid terbiasa berdoa sebelum dan sesudah pembelajaran, serta melaksanakan ibadah sesuai agama masing-masing.",
      "Pada akhir semester ganjil 2026/2027, 80% murid mencapai nilai minimal Kriteria Ketercapaian pada setiap mata pelajaran.",
      "Pada akhir semester ganjil 2026/2027, terbentuk minimal 3 ekstrakurikuler aktif (olahraga, seni, pramuka) dengan keikutsertaan 70% murid.",
      "Pada akhir semester ganjil 2026/2027, 80% murid membiasakan perilaku 5S (senyum, salam, sapa, sopan, santun) di lingkungan sekolah.",
      "Pada akhir semester ganjil 2026/2027, program \"Jumat Bersih\" terlaksana secara rutin setiap minggu dengan partisipasi 100% murid.",
      "Pada akhir semester ganjil 2026/2027, 100% guru menyusun rencana pembelajaran sesuai prinsip pembelajaran mendalam.",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), terlaksananya kegiatan keagamaan rutin minimal 4 kali dalam setahun (pesantren kilat, doa bersama, peringatan hari besar keagamaan).",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), sekurang-kurangnya 50% murid mengikuti lomba akademik tingkat sekolah/kecamatan.",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), 30% murid berpartisipasi dalam lomba non-akademik tingkat kecamatan/kota.",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), 70% murid aktif dalam kegiatan kepemimpinan seperti pramuka dan kegiatan kelas.",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), terwujud sekolah hijau dengan minimal 50% halaman sekolah ditanami tanaman hijau.",
      "Dalam waktu 1 tahun (akhir tahun ajaran 2026/2027), seluruh kegiatan kokurikuler terlaksana dengan lancar dan berkelanjutan.",
      "Dalam 2–3 tahun ke depan, 90% lulusan menunjukkan sikap religius (jujur, disiplin, toleran) berdasarkan observasi guru dan rapor pendidikan.",
      "Dalam 2–3 tahun ke depan, sekolah meraih minimal 2 prestasi akademik tingkat kecamatan/kota setiap tahun.",
      "Dalam 2–3 tahun ke depan, 90% lulusan menunjukkan sikap tanggung jawab, kepedulian, dan kerja sama berdasarkan penilaian sikap di rapor pendidikan.",
      "Dalam 2–3 tahun ke depan, 90% lulusan menunjukkan ketercapaian 8 dimensi Profil Pelajar Pancasila sesuai asesmen guru dan rapor pendidikan.",
    ],
    /* Sumber utama: assets/data/sambutan.json (Pages CMS). */
    sambutan: {
      kutipan:
        "Selamat datang di website resmi SD Negeri 22 Pontianak Barat. Semoga website ini menjadi jembatan informasi yang lebih terbuka, tertata, dan bermanfaat bagi seluruh warga sekolah.",
      paragraf:
        "Kami berkomitmen menghadirkan pembelajaran yang menyenangkan, aman, dan bermakna, dengan dukungan guru-guru yang terus belajar. Semoga kehadiran layanan digital ini memudahkan seluruh warga sekolah.",
      nama: "Kepala Sekolah",
      jabatan: "Kepala SD Negeri 22 Pontianak Barat",
    },
    /* Sumber utama: bagian sejarah pada assets/data/identitas.json (Pages CMS). */
    sejarah: [
      "SD Negeri 22 Pontianak Barat adalah sekolah dasar negeri di Kecamatan Pontianak Barat, Kota Pontianak, Kalimantan Barat. Sekolah menyelenggarakan pendidikan dasar enam tahun dengan menekankan pembentukan karakter, literasi, numerasi, dan pembiasaan keagamaan.",
      "Seiring berjalannya waktu, sekolah terus menata layanan akademik dan administrasi, termasuk digitalisasi presensi, publikasi kegiatan, serta keterbukaan informasi kepada orang tua dan masyarakat.",
    ],
  },

  /* Sumber utama: assets/data/statistik.json (Pages CMS). */
  statistik: {
    siswa: 392,
    laki: 206,
    perempuan: 186,
    rombel: 14,
    kepalaSekolah: 1,
    guru: 17,
    pegawai: 5,
    totalPersonil: 23,
    tingkat: 6,
  },

  rekap: {
    sumber: "Rekap fingerprint SDN 22 Pontianak Barat",
    diperbarui: "November 2026",
    2026: [
      { bulan: "Januari", hari: 20, pegawai: 24, hadir: 480 },
      { bulan: "Februari", hari: 18, pegawai: 23, hadir: 414 },
      { bulan: "Maret", hari: 17, pegawai: 22, hadir: 374 },
      { bulan: "April", hari: 21, pegawai: 22, hadir: 462 },
      { bulan: "Mei", hari: 16, pegawai: 23, hadir: 365 },
      { bulan: "Juni", hari: 20, pegawai: 23, hadir: 426 },
      { bulan: "Juli", hari: 23, pegawai: 23, hadir: 500 },
      { bulan: "Agustus", hari: 19, pegawai: 23, hadir: 436 },
      { bulan: "September", hari: 22, pegawai: 23, hadir: 506 },
      { bulan: "Oktober", hari: 22, pegawai: 22, hadir: 484 },
    ],
    2025: [
      { bulan: "September", hari: 21, pegawai: 22, hadir: 462 },
      { bulan: "Oktober", hari: 23, pegawai: 23, hadir: 520 },
      { bulan: "November", hari: 20, pegawai: 23, hadir: 460 },
      { bulan: "Desember", hari: 21, pegawai: 23, hadir: 380 },
    ],
  },

  /* Sumber utama: assets/data/embed.json (Pages CMS). */
  embeds: {
    maps: "https://www.google.com/maps?q=SDN%2022%20Pontianak%20Barat&output=embed",
    kalenderPendidikan:
      "https://script.google.com/macros/s/AKfycbw6eN0bod7b-YxijMDdnsUDeDPeT_GZJxMUirdANQUEfKbd_uP_eeFpDL7o_UZJnK8o/exec",
    kalenderSekolah:
      "https://script.google.com/macros/s/AKfycbyWmZ3a3KKgdbVXB1X582k3jYhOC5c0mElSMKKn_9oRzSossNw8DM-8_mQLLtd82vQs/exec",
  },

  /* Sumber utama: assets/data/tautan.json (Pages CMS). */
  links: {
    spmb: "https://spmb.pontianak.go.id/",
    spmbToken: "https://siswa.spmb.id/pontianak/login",
    erapor: "https://ditsd.kemendikdasmen.go.id/s/erapor2025",
    pmm: "https://guru.kemendikdasmen.go.id/",
    dapodik: "https://dapo.kemendikdasmen.go.id/",
    kalenderPendidikan:
      "https://script.google.com/macros/s/AKfycbw6eN0bod7b-YxijMDdnsUDeDPeT_GZJxMUirdANQUEfKbd_uP_eeFpDL7o_UZJnK8o/exec",
    youtube: "https://www.youtube.com/@sdn22pontianakbarat",
    instagram: "https://www.instagram.com/sdn22ponbar",
    facebook: "https://www.facebook.com/sdn22ponbar/",
    facebookPage: "https://www.facebook.com/sdn22pontianakbarat/",
    tiktok: "https://www.tiktok.com/@esdeenduaduaponba",
    kemdikdasmen: "https://www.kemendikdasmen.go.id/",
    pontianak: "https://pontianak.go.id/",
    raporPendidikan: "https://raporpendidikan.kemendikdasmen.go.id/",
    bos: "https://bos.kemendikdasmen.go.id/",
    kip: "https://kip.kemendikdasmen.go.id/",
  },

  /* Analitik opsional & ramah privasi (tanpa kuki).
     Biarkan kosong untuk menonaktifkan. Isi dengan URL count GoatCounter,
     contoh: "https://sdn22.goatcounter.com/count".
     Jika diisi, perbarui juga penjelasan di privacy.html. */
  analitik: {
    goatcounter: "https://sdn22.goatcounter.com/count",
  },

  /* Galeri foto & video.
     Sumber utama: assets/data/galeri.json (Pages CMS).
     Daftar ini cadangan offline. */
  media: [
    { jenis: "video", src: "evGm9PC0E18", poster: "assets/img/foto/literasi.webp", judul: "Menyambut Isra Mi'raj", ket: "Kegiatan keagamaan" },
    { jenis: "video", src: "u_TewnKguAw", poster: "assets/img/foto/pramuka.webp", judul: "Persari Pramuka", ket: "Ekstrakurikuler" },
    { jenis: "video", src: "R0fTYYP_yR0", poster: "assets/img/foto/projek.webp", judul: "Pembukaan Kegiatan P5", ket: "Projek Penguatan Profil Pelajar" },
    { jenis: "video", src: "6FO_z-O9LhM", poster: "assets/img/foto/karate.webp", judul: "Prestasi Karate Siswa", ket: "Prestasi non-akademik" },
    { jenis: "video", src: "Y0VJrWeMxaM", poster: "assets/img/foto/pencak-silat.webp", judul: "Latihan Pencak Silat Wekasan22", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/hero-sekolah.webp", judul: "Gedung & Halaman Sekolah", ket: "Sarana" },
    { jenis: "foto", src: "assets/img/foto/pramuka.webp", judul: "Kegiatan Pramuka", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/karate.webp", judul: "Latihan Karate", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/seni-tari.webp", judul: "Latihan Seni Tari", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/futsal.webp", judul: "Latihan Futsal", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/menyanyi-solo.webp", judul: "Pembinaan Menyanyi Solo", ket: "Ekstrakurikuler" },
    { jenis: "foto", src: "assets/img/foto/literasi.webp", judul: "Gerakan Literasi Pagi", ket: "Akademik" },
    { jenis: "foto", src: "assets/img/foto/projek.webp", judul: "Pameran Karya Projek", ket: "Akademik" },
    { jenis: "foto", src: "assets/img/foto/pencak-silat.webp", judul: "Latihan Pencak Silat", ket: "Ekstrakurikuler" },
  ],

};

/* =========================================================
   BERITA
   ---------------------------------------------------------
   SUMBER UTAMA: assets/data/berita.json (dapat diedit lewat Pages CMS
   atau langsung di GitHub). Daftar di bawah ini hanya cadangan agar
   halaman tetap tampil saat dibuka tanpa server (file://).
   ========================================================= */
let BERITA = [
  {
    slug: "gerakan-literasi-pagi",
    judul: "Gerakan Literasi Pagi Menghidupkan Budaya Baca",
    kategori: "Kegiatan Siswa",
    tanggal: "2026-11-20",
    penulis: "Tim Literasi Sekolah",
    gambar: "assets/img/foto/literasi.webp",
    ringkas:
      "Pembiasaan membaca 15 menit sebelum pembelajaran diisi dengan diskusi singkat dan pencatatan karya bacaan siswa.",
    isi: [
      "SD Negeri 22 Pontianak Barat menggelar Gerakan Literasi Pagi setiap hari Selasa hingga Kamis. Selama 15 menit sebelum pembelajaran dimulai, seluruh peserta didik membaca buku pilihan mereka, lalu menuliskan satu hal menarik yang ditemukan dalam bacaan.",
      "Kegiatan ini bukan sekadar membaca. Guru kelas memandu diskusi singkat agar siswa berani menyampaikan pendapat, menceritakan tokoh favorit, atau menghubungkan isi bacaan dengan pengalaman sehari-hari. Hasil catatan siswa ditempel pada papan literasi kelas.",
      "Kepala sekolah menyampaikan bahwa program ini bertujuan menumbuhkan kebiasaan membaca yang menyenangkan, bukan menjadi beban tugas. Dukungan buku dari perpustakaan sekolah dan pojok baca kelas menjadi bagian penting dari kegiatan.",
    ],
    tags: ["Literasi", "Kegiatan Siswa", "Pembiasaan"],
  },
  {
    slug: "pembelajaran-berbasis-projek",
    judul: "Pembelajaran Berbasis Projek Menguatkan Kolaborasi Antar Kelas",
    kategori: "Akademik",
    tanggal: "2026-11-18",
    penulis: "Koordinator Kurikulum",
    gambar: "assets/img/foto/projek.webp",
    gambarUtuh: true,
    ringkas:
      "Siswa kelas tinggi belajar melalui projek lintas mata pelajaran, mulai dari meneliti, berdiskusi, hingga mempresentasikan hasil karya.",
    isi: [
      "Pembelajaran berbasis projek kembali dilaksanakan di kelas IV, V, dan VI. Setiap kelompok memilih tema yang dekat dengan kehidupan sehari-hari, seperti pengelolaan sampah, makanan sehat, dan transportasi di lingkungan sekolah.",
      "Guru memposisikan diri sebagai fasilitator. Siswa belajar menyusun pertanyaan, mengumpulkan informasi, membagi tugas, dan menyusun laporan sederhana. Presentasi hasil projek dilakukan di depan kelas dengan media poster dan produk daur ulang.",
      "Melalui kegiatan ini, siswa berlatih berkolaborasi, berkomunikasi, dan berpikir kritis. Penilaian tidak hanya melihat hasil akhir, tetapi juga proses kerja kelompok dan refleksi yang dituliskan siswa.",
    ],
    tags: ["Akademik", "Projek", "Kolaborasi"],
  },
  {
    slug: "pameran-karya-siswa",
    judul: "Pameran Karya Siswa Merangkum Proses Belajar Satu Semester",
    kategori: "Kegiatan Siswa",
    tanggal: "2026-11-16",
    penulis: "Tim Publikasi",
    gambar: "assets/img/foto/projek.webp",
    ringkas:
      "Karya tulis, poster, dan produk daur ulang siswa dipamerkan di aula sekolah sebagai bentuk apresiasi proses belajar.",
    isi: [
      "Aula sekolah berubah menjadi ruang pameran pada pekan lalu. Berbagai karya peserta didik dipajang, mulai dari poster literasi, buku catatan projek, hingga produk kerajinan dari bahan bekas.",
      "Orang tua dan guru berkesempatan melihat langsung proses belajar siswa. Setiap stan dijaga oleh siswa yang menjelaskan karya mereka kepada pengunjung, termasuk tantangan yang dihadapi saat mengerjakan projek.",
      "Pameran ini menjadi bentuk apresiasi terhadap usaha siswa, bukan hanya hasil akhir. Sekolah berencana menjadikan pameran karya sebagai agenda rutin setiap akhir semester.",
    ],
    tags: ["Kegiatan Siswa", "Pameran", "Apresiasi"],
  },
  {
    slug: "perpustakaan-pojok-baca",
    judul: "Ruang Perpustakaan Menjadi Titik Temu Belajar dan Referensi",
    kategori: "Layanan Sekolah",
    tanggal: "2026-11-14",
    penulis: "Pengelola Perpustakaan",
    gambar: "assets/img/foto/literasi.webp",
    ringkas:
      "Penataan ulang perpustakaan menghadirkan area baca yang nyaman, koleksi buku baru, dan pojok referensi untuk tugas siswa.",
    isi: [
      "Perpustakaan sekolah ditata ulang agar lebih nyaman dan ramah anak. Rak buku disusun berdasarkan jenjang kelas, sementara area baca dilengkapi meja rendah dan karpet untuk membaca bersama.",
      "Koleksi buku cerita, buku pengetahuan, dan referensi pelajaran terus ditambah. Pojok referensi disiapkan untuk membantu siswa mengerjakan tugas projek dan laporan sederhana.",
      "Perpustakaan buka setiap hari pada jam istirahat dan setelah pembelajaran. Guru dapat mendaftarkan kelas untuk kegiatan membaca bersama atau kunjungan literasi.",
    ],
    tags: ["Layanan Sekolah", "Perpustakaan", "Literasi"],
  },
  {
    slug: "workshop-asesmen-guru",
    judul: "Workshop Guru Membahas Asesmen yang Lebih Informatif",
    kategori: "Berita Sekolah",
    tanggal: "2026-11-12",
    penulis: "Komunitas Belajar Sekolah",
    gambar: "assets/img/foto/hero-sekolah.webp",
    ringkas:
      "Guru menguatkan pemahaman tentang asesmen formatif, umpan balik, dan pemanfaatan hasil belajar untuk perbaikan pembelajaran.",
    isi: [
      "Komunitas belajar sekolah mengadakan workshop asesmen yang diikuti seluruh guru. Kegiatan membahas perbedaan asesmen formatif dan sumatif serta cara memberi umpan balik yang membantu siswa berkembang.",
      "Guru berlatih menyusun instrumen penilaian sederhana, membaca hasil asesmen, dan menentukan tindak lanjut pembelajaran. Diskusi kelompok menjadi bagian utama karena setiap kelas memiliki tantangan yang berbeda.",
      "Hasil workshop akan diterapkan secara bertahap. Sekolah mendorong guru untuk berbagi praktik baik pada pertemuan komunitas belajar berikutnya.",
    ],
    tags: ["Berita Sekolah", "Guru", "Asesmen"],
  },
  {
    slug: "persari-pramuka-2026",
    judul: "Persari Pramuka Melatih Kemandirian dan Kerja Sama",
    kategori: "Ekstrakurikuler",
    tanggal: "2026-11-08",
    penulis: "Pembina Pramuka",
    gambar: "assets/img/foto/pramuka.webp",
    ringkas:
      "Kegiatan Persari diikuti siswa penggalang dengan permainan kepramukaan, jelajah, dan aktivitas kerja sama kelompok.",
    isi: [
      "Persari Pramuka tahun ini berlangsung meriah. Peserta mengikuti kegiatan jelajah, permainan ketangkasan, dan tantangan kerja sama kelompok di lingkungan sekolah.",
      "Setiap regu belajar mengambil keputusan bersama, membagi tugas, dan saling membantu menyelesaikan tantangan. Pembina mendampingi peserta dengan menekankan nilai disiplin, tanggung jawab, dan persaudaraan.",
      "Kegiatan ditutup dengan api unggun dan refleksi. Siswa menuliskan pengalaman yang paling berkesan serta hal baru yang mereka pelajari dari teman satu regu.",
    ],
    tags: ["Ekstrakurikuler", "Pramuka", "Karakter"],
  },
  {
    slug: "peringatan-isra-miraj",
    judul: "Peringatan Isra Mi'raj Diisi Tausiyah dan Pentas Seni Islami",
    kategori: "Keagamaan",
    tanggal: "2026-11-05",
    penulis: "Koordinator Keagamaan",
    gambar: "assets/img/foto/seni-tari.webp",
    ringkas:
      "Kegiatan keagamaan sekolah menghadirkan tausiyah, pembacaan selawat, dan penampilan siswa dalam suasana khidmat.",
    isi: [
      "Peringatan Isra Mi'raj dilaksanakan di tempat ibadah sekolah. Kegiatan diawali dengan pembacaan ayat suci Al-Qur'an, selawat bersama, dan tausiyah yang disampaikan oleh narasumber.",
      "Siswa menampilkan hafalan surat pendek, puisi islami, dan lagu religi. Penampilan ini menjadi bagian dari pembinaan keberanian dan kecintaan terhadap kegiatan keagamaan.",
      "Sekolah mengucapkan terima kasih kepada orang tua dan komite yang mendukung jalannya kegiatan. Semoga pembiasaan keagamaan terus tumbuh dalam keseharian siswa.",
    ],
    tags: ["Keagamaan", "Kegiatan Sekolah", "Karakter"],
  },
  {
    slug: "kantin-sehat-jumat-bersih",
    judul: "Kantin Sehat dan Jumat Bersih Jaga Lingkungan Sekolah",
    kategori: "Layanan Sekolah",
    tanggal: "2026-10-30",
    penulis: "Tim Usaha Kesehatan Sekolah",
    gambar: "assets/img/foto/hero-sekolah.webp",
    ringkas:
      "Program kantin sehat dan kerja bakti Jumat pagi melibatkan siswa, guru, dan pengelola kantin untuk lingkungan yang lebih bersih.",
    isi: [
      "Setiap Jumat pagi, siswa dan guru melaksanakan kerja bakti membersihkan kelas, halaman, dan area sekitar sekolah. Kegiatan dibagi per kelas dengan pendampingan wali kelas.",
      "Kantin sekolah juga menerapkan menu sehat dan mengurangi kemasan plastik sekali pakai. Pengelola kantin menyediakan air minum isi ulang dan makanan yang diolah secara higienis.",
      "Program ini bertujuan membiasakan siswa peduli terhadap kebersihan dan kesehatan. Sekolah mengajak orang tua untuk mendukung pembiasaan tersebut di rumah.",
    ],
    tags: ["Layanan Sekolah", "Kesehatan", "Lingkungan"],
  },
  {
    slug: "pengumuman-jadwal-sumatif",
    judul: "Pengumuman Jadwal Penilaian Sumatif Akhir Semester",
    kategori: "Pengumuman",
    tanggal: "2026-11-22",
    penulis: "Wakil Kepala Sekolah",
    gambar: "assets/img/foto/literasi.webp",
    ringkas:
      "Penilaian sumatif akhir semester ganjil dilaksanakan 1–5 Desember 2026. Siswa diimbau menyiapkan diri dan membawa perlengkapan belajar.",
    isi: [
      "Diberitahukan kepada seluruh peserta didik bahwa Penilaian Sumatif Akhir Semester Ganjil Tahun Pelajaran 2026/2027 dilaksanakan pada 1–5 Desember 2026.",
      "Jadwal rinci per kelas akan dibagikan oleh wali kelas. Siswa diimbau hadir tepat waktu, membawa alat tulis, dan mengikuti seluruh rangkaian penilaian dengan jujur.",
      "Orang tua diharapkan mendukung kesiapan belajar siswa di rumah. Informasi lebih lanjut dapat ditanyakan kepada wali kelas masing-masing.",
    ],
    tags: ["Pengumuman", "Akademik", "Penilaian"],
  },
  {
    slug: "pengumuman-pembagian-rapor",
    judul: "Pengumuman Jadwal Pembagian Rapor Semester Ganjil",
    kategori: "Pengumuman",
    tanggal: "2026-11-21",
    penulis: "Tata Usaha",
    gambar: "assets/img/foto/projek.webp",
    ringkas:
      "Pembagian rapor semester ganjil dijadwalkan pada 19 Desember 2026 dan dihadiri orang tua/wali peserta didik.",
    isi: [
      "Pembagian rapor hasil belajar semester ganjil akan dilaksanakan pada Jumat, 19 Desember 2026. Orang tua/wali peserta didik diharapkan hadir sesuai jadwal kelas.",
      "Pada kesempatan tersebut, wali kelas akan menyampaikan perkembangan belajar siswa serta catatan tindak lanjut untuk semester berikutnya.",
      "Mohon membawa kartu identitas dan hadir tepat waktu. Terima kasih atas perhatian dan kerja sama orang tua/wali.",
    ],
    tags: ["Pengumuman", "Rapor", "Orang Tua"],
  },
  {
    slug: "pengumuman-spmb-2027",
    judul: "Informasi Awal SPMB Kota Pontianak Tahun 2027",
    kategori: "Pengumuman",
    tanggal: "2026-11-19",
    penulis: "Panitia SPMB Sekolah",
    gambar: "assets/img/foto/hero-sekolah.webp",
    ringkas:
      "Calon peserta didik baru dapat menyiapkan dokumen sejak dini. Pendaftaran dilakukan melalui portal resmi SPMB Kota Pontianak.",
    isi: [
      "Menjelang penerimaan peserta didik baru, sekolah mengimbau orang tua untuk menyiapkan dokumen seperti akta kelahiran, kartu keluarga, dan pas foto.",
      "Pendaftaran SPMB dilakukan melalui portal resmi Pemerintah Kota Pontianak. Ikuti informasi jadwal dan persyaratan dari kanal resmi Dinas Pendidikan.",
      "Sekolah tidak memungut biaya pendaftaran. Jika ada pihak yang menawarkan bantuan dengan biaya tertentu, harap berhati-hati dan konfirmasi langsung ke sekolah.",
    ],
    tags: ["Pengumuman", "SPMB", "Pendaftaran"],
  },
];

/* =========================================================
   PRESTASI
   Sumber utama: assets/data/prestasi.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let PRESTASI = [
  { kategori: "sekolah", judul: "Akreditasi Sekolah Predikat B", tingkat: "Nasional", tahun: "2026", nama: "SD Negeri 22 Pontianak Barat", ket: "Pengakuan mutu penyelenggaraan pendidikan berdasarkan penilaian akreditasi.", gambar: "assets/img/foto/hero-sekolah.webp" },
  { kategori: "sekolah", judul: "Sekolah Adiwiyata Tingkat Kota", tingkat: "Kota", tahun: "2026", nama: "Tim Adiwiyata Sekolah", ket: "Penghargaan atas komitmen sekolah dalam budaya lingkungan dan kebersihan.", gambar: "assets/img/foto/literasi.webp" },
  { kategori: "sekolah", judul: "Juara Lomba Sekolah Sehat", tingkat: "Kecamatan", tahun: "2026", nama: "Tim UKS Sekolah", ket: "Capaian pembinaan kesehatan dan kebersihan lingkungan sekolah.", gambar: "assets/img/foto/hero-sekolah.webp" },
  { kategori: "siswa", judul: "Juara 1 Karate O2SN", tingkat: "Kota", tahun: "2026", nama: "Peserta Didik Kelas VI", ket: "Prestasi non-akademik bidang olahraga karate pada Olimpiade Olahraga Siswa Nasional.", gambar: "assets/img/foto/karate.webp" },
  { kategori: "siswa", judul: "Juara 2 Lomba Menyanyi Solo", tingkat: "Kecamatan", tahun: "2026", nama: "Peserta Didik Kelas V", ket: "Penampilan olah vokal pada kegiatan festival seni pelajar.", gambar: "assets/img/foto/menyanyi-solo.webp" },
  { kategori: "siswa", judul: "Finalis Olimpiade Matematika", tingkat: "Kota", tahun: "2026", nama: "Peserta Didik Kelas VI", ket: "Peserta didik lolos babak final olimpiade matematika tingkat kota.", gambar: "assets/img/foto/literasi.webp" },
  { kategori: "guru", judul: "Guru Inovatif Pembelajaran Digital", tingkat: "Kota", tahun: "2026", nama: "Tim Guru Sekolah", ket: "Pengembangan media pembelajaran digital dan layanan informasi sekolah.", gambar: "assets/img/foto/projek.webp" },
  { kategori: "guru", judul: "Karya Praktik Baik Pembelajaran", tingkat: "Provinsi", tahun: "2026", nama: "Tim Guru Sekolah", ket: "Praktik baik pembelajaran berdiferensiasi di kelas tinggi.", gambar: "assets/img/foto/literasi.webp" },
  { kategori: "guru", judul: "Pembimbing Olimpiade Berprestasi", tingkat: "Kota", tahun: "2026", nama: "Tim Guru Sekolah", ket: "Pendampingan siswa pada olimpiade matematika tingkat kota.", gambar: "assets/img/foto/projek.webp" },
];

/* =========================================================
   EKSTRAKURIKULER
   Sumber utama: assets/data/ekskul.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let EKSKUL = [
  { nama: "Pramuka", kategori: "Kepramukaan", gambar: "assets/img/foto/pramuka.webp", video: "", ket: "Membentuk kemandirian, kedisiplinan, dan kerja sama melalui kegiatan penggalang.", jadwal: "Jumat, 15.30–17.00" },
  { nama: "Futsal", kategori: "Olahraga", gambar: "assets/img/foto/futsal.webp", ket: "Latihan rutin Senin, Selasa, dan Kamis dari jam 13.00 sampai 16.00.", jadwal: "Senin, Selasa, dan Kamis, 13.00–16.00" },
  { nama: "Pencak Silat", kategori: "Bela Diri", gambar: "assets/img/foto/pencak-silat.webp", ket: "Latihan rutin Pencak Silat Wekasan22 untuk ketangkasan dan percaya diri.", jadwal: "Sabtu, 08.00–09.00" },
  { nama: "Menyanyi Solo", kategori: "Seni", gambar: "assets/img/foto/menyanyi-solo.webp", ket: "Pembinaan olah vokal dan penampilan pada kegiatan sekolah.", jadwal: "Jumat, 15.00–16.00" },
  { nama: "Seni Tari", kategori: "Seni", gambar: "assets/img/foto/seni-tari.webp", ket: "Latihan tari tradisional dan tampil pada acara sekolah.", jadwal: "Sabtu, 09.00–10.00" },
  { nama: "Karate", kategori: "Olahraga", gambar: "assets/img/foto/karate.webp", ket: "Pembinaan bela diri karate dan persiapan kejuaraan siswa.", jadwal: "" },
];

/* =========================================================
   PROGRAM UNGGULAN
   Sumber utama: assets/data/program.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let PROGRAM = [
  { judul: "Literasi & Numerasi", tag: "Akademik", gambar: "assets/img/foto/literasi.webp", ket: "Pembiasaan membaca, menulis, dan berhitung melalui kegiatan yang dekat dengan kehidupan siswa.", label: "Budaya belajar" },
  { judul: "Projek Penguatan Profil Pelajar Pancasila", tag: "Karakter", gambar: "assets/img/foto/projek.webp", ket: "Siswa belajar melalui projek lintas mata pelajaran, berkolaborasi, dan mempresentasikan karya.", label: "Projek kolaboratif" },
  { judul: "Digital & Teknologi", tag: "Teknologi", gambar: "assets/img/foto/projek.webp", ket: "Pemanfaatan perangkat digital secara aman untuk belajar, berkarya, dan mencari informasi.", label: "Literasi digital" },
  { judul: "Pembinaan Karakter & Keagamaan", tag: "Karakter", gambar: "assets/img/foto/pramuka.webp", ket: "Pembiasaan ibadah, kesantunan, kedisiplinan, dan kepedulian terhadap lingkungan.", label: "Pembiasaan harian" },
];

/* =========================================================
   SARANA
   Sumber utama: assets/data/sarana.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let SARANA = [
  { nama: "Ruang Kelas", jumlah: "14", satuan: "Ruang", ket: "Gedung A dan B", ikon: "classroom" },
  { nama: "Perpustakaan", jumlah: "1", satuan: "Ruang", ket: "Pojok baca & referensi", ikon: "library" },
  { nama: "Tempat Ibadah", jumlah: "1", satuan: "Ruang", ket: "Kegiatan keagamaan", ikon: "mosque" },
  { nama: "UKS", jumlah: "1", satuan: "Ruang", ket: "Layanan kesehatan dasar", ikon: "health" },
  { nama: "Kantin Sehat", jumlah: "1", satuan: "Ruang", ket: "Makanan higienis", ikon: "canteen" },
  { nama: "Lapangan", jumlah: "2", satuan: "Area", ket: "Upacara & olahraga", ikon: "field" },
];

/* =========================================================
   MITRA
   Sumber utama: assets/data/mitra.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let MITRA = [
  { nama: "Dinas Pendidikan Kota Pontianak", kategori: "Institusi Pendidikan", ket: "Pembinaan mutu sekolah, pendampingan kebijakan, dan penguatan layanan pendidikan publik.", ikon: "building" },
  { nama: "Puskesmas Pontianak Barat", kategori: "Kesehatan", ket: "Edukasi kesehatan remaja, pemeriksaan berkala, dan kampanye sekolah sehat.", ikon: "health" },
  { nama: "Perpustakaan Kota Pontianak", kategori: "Literasi", ket: "Penguatan minat baca melalui kunjungan literasi dan donasi buku.", ikon: "library" },
  { nama: "Polsek Pontianak Barat", kategori: "Keamanan", ket: "Edukasi keselamatan, ketertiban, dan program sekolah ramah anak.", ikon: "shield" },
  { nama: "Universitas Tanjungpura", kategori: "Perguruan Tinggi", ket: "Pendampingan praktik mengajar, riset sederhana, dan kegiatan kampus mengajar.", ikon: "graduation" },
  { nama: "Komunitas Literasi Pontianak", kategori: "Komunitas", ket: "Kegiatan membaca bersama, pelatihan pengelolaan pojok baca, dan donasi buku.", ikon: "book" },
];

/* =========================================================
   KOMITE SEKOLAH (struktur peran)
   Sumber utama: assets/data/komite.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let KOMITE = [
  { jabatan: "Ketua Komite", tugas: "Menguatkan komunikasi strategis antara sekolah, orang tua, dan masyarakat.", ikon: "users" },
  { jabatan: "Wakil Ketua", tugas: "Mendampingi koordinasi program kemitraan dan aspirasi orang tua siswa.", ikon: "users" },
  { jabatan: "Sekretaris", tugas: "Mengelola dokumentasi rapat, agenda, dan komunikasi administrasi komite.", ikon: "file" },
  { jabatan: "Bendahara", tugas: "Mendukung tata kelola kegiatan komite secara transparan dan akuntabel.", ikon: "chart" },
  { jabatan: "Bidang Sarana", tugas: "Memberi masukan untuk pengembangan fasilitas belajar dan kenyamanan lingkungan.", ikon: "building" },
  { jabatan: "Bidang Humas", tugas: "Menjembatani informasi komite dengan orang tua, alumni, dan komunitas sekitar.", ikon: "megaphone" },
];

/* =========================================================
   AGENDA
   ========================================================= */
/* Sumber utama: assets/data/agenda.json (Pages CMS). Daftar ini cadangan offline. */
let AGENDA = [
  { mulai: "2026-11-28", selesai: "2026-11-29", judul: "Persami Pramuka", tag: "Ekstrakurikuler", lokasi: "Lingkungan sekolah", ket: "Kegiatan perkemahan Sabtu–Minggu bagi peserta didik penggalang." },
  { mulai: "2026-12-01", selesai: "2026-12-05", judul: "Penilaian Sumatif Akhir Semester", tag: "Akademik", lokasi: "Ruang kelas", ket: "Penilaian sumatif semester ganjil tahun pelajaran 2026/2027." },
  { mulai: "2026-12-12", selesai: "2026-12-12", judul: "Rapat Orang Tua/Wali Siswa", tag: "Kemitraan", lokasi: "Aula sekolah", ket: "Koordinasi perkembangan belajar dan persiapan pembagian rapor." },
  { mulai: "2026-12-19", selesai: "2026-12-19", judul: "Pembagian Rapor Semester Ganjil", tag: "Akademik", lokasi: "Ruang kelas", ket: "Orang tua/wali peserta didik diharapkan hadir sesuai jadwal kelas." },
  { mulai: "2026-12-21", selesai: "2027-01-03", judul: "Libur Semester Ganjil", tag: "Kalender", lokasi: "—", ket: "Libur semester ganjil sesuai kalender pendidikan Kota Pontianak." },
  { mulai: "2027-01-04", selesai: "2027-01-04", judul: "Awal Kegiatan Belajar Semester Genap", tag: "Kalender", lokasi: "Sekolah", ket: "Hari pertama kegiatan belajar semester genap tahun pelajaran 2026/2027." },
];

/* =========================================================
   FAQ
   ========================================================= */
/* Sumber utama: assets/data/faq.json (Pages CMS). Daftar ini cadangan offline. */
let FAQ = [
  { t: "Kapan pendaftaran SPMB dibuka?", j: "Jadwal SPMB mengikuti ketetapan Dinas Pendidikan Kota Pontianak. Pantau halaman Pengumuman dan portal resmi SPMB untuk informasi terbaru." },
  { t: "Apakah pendaftaran di sekolah dikenakan biaya?", j: "Tidak. Pendaftaran SPMB tidak dipungut biaya. Waspadai pihak yang menawarkan bantuan dengan imbalan tertentu." },
  { t: "Bagaimana cara menghubungi sekolah?", j: "Sekolah dapat dihubungi melalui WhatsApp 0812-5414-9295 atau email sdn22pontianakbarat@gmail.com pada jam layanan Senin–Jumat, 07.00–15.30 WIB." },
  { t: "Apa saja dokumen untuk pendaftaran?", j: "Umumnya akta kelahiran, kartu keluarga, pas foto, dan dokumen pendukung lain sesuai ketentuan SPMB. Siapkan salinan dan dokumen asli untuk verifikasi." },
  { t: "Bagaimana prosedur pindah sekolah?", j: "Orang tua dapat menghubungi Tata Usaha untuk informasi persyaratan dan alur perpindahan peserta didik. Proses mengikuti ketentuan Dapodik dan Dinas Pendidikan." },
  { t: "Apakah website ini menyediakan data pribadi siswa?", j: "Tidak. Website hanya menampilkan informasi publik dan data agregat. Data pribadi peserta didik dikelola melalui sistem resmi sekolah dan Dapodik." },
];

/* =========================================================
   UNDUHAN & APLIKASI
   Sumber utama: assets/data/unduhan.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let UNDUHAN = [
  { judul: "Aplikasi E-Rapor SD", jenis: "Aplikasi", ket: "Aplikasi rapor resmi Kemendikdasmen.", ukuran: "Situs resmi", link: "erapor", ikon: "file" },
  { judul: "Platform Merdeka Mengajar", jenis: "Aplikasi", ket: "Pengembangan kompetensi dan perangkat ajar guru.", ukuran: "Situs resmi", link: "pmm", ikon: "graduation" },
  { judul: "Dapodik", jenis: "Aplikasi", ket: "Data Pokok Pendidikan Kemendikdasmen.", ukuran: "Situs resmi", link: "dapodik", ikon: "database" },
  { judul: "Kalender Pendidikan", jenis: "Dokumen", ket: "Kalender pendidikan dan agenda sekolah.", ukuran: "Tautan", link: "kalenderPendidikan", ikon: "calendar" },
  { judul: "Portal SPMB Kota Pontianak", jenis: "Layanan", ket: "Pendaftaran peserta didik baru.", ukuran: "Situs resmi", link: "spmb", ikon: "link" },
];

/* =========================================================
   TAUTAN PENTING
   Sumber utama: assets/data/tautan-penting.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let TAUTAN = [
  { nama: "Kemendikdasmen", ket: "Kementerian Pendidikan Dasar dan Menengah", link: "kemdikdasmen", ikon: "building" },
  { nama: "Dapodik", ket: "Data Pokok Pendidikan", link: "dapodik", ikon: "database" },
  { nama: "SPMB Pontianak", ket: "Penerimaan peserta didik baru", link: "spmb", ikon: "users" },
  { nama: "E-Rapor SD", ket: "Aplikasi rapor resmi", link: "erapor", ikon: "file" },
  { nama: "PMM", ket: "Platform Merdeka Mengajar", link: "pmm", ikon: "graduation" },
  { nama: "Rapor Pendidikan", ket: "Evaluasi mutu pendidikan", link: "raporPendidikan", ikon: "chart" },
  { nama: "BOS", ket: "Bantuan Operasional Sekolah", link: "bos", ikon: "wallet" },
  { nama: "KIP", ket: "Kartu Indonesia Pintar", link: "kip", ikon: "card" },
];

/* Mading online.
   Sumber utama: assets/data/mading.json (Pages CMS).
   Daftar ini cadangan offline — kosong bila belum ada karya. */
let MADING = [];

/* =========================================================
   STRUKTUR ORGANISASI SEKOLAH
   Sumber utama: assets/data/struktur.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let STRUKTUR = [
  { badge: "Pimpinan", judul: "Kepala Sekolah", ket: "1 orang" },
  { badge: "Pembinaan", judul: "Guru Kelas & Wali Kelas", ket: "Pembinaan peserta didik per rombongan belajar" },
  { badge: "Pembelajaran", judul: "Guru Mata Pelajaran", ket: "PJOK, PAI, dan muatan pembelajaran lain" },
  { badge: "Layanan", judul: "Tata Usaha & Operator", ket: "Administrasi, Dapodik, dan layanan digital" },
];

/* =========================================================
   CATATAN SARANA
   Sumber utama: assets/data/catatan-sarana.json (Pages CMS).
   Daftar ini cadangan offline.
   ========================================================= */
let CATATAN_SARANA = [
  { judul: "Pojok baca kelas", ket: "Setiap kelas memiliki pojok baca untuk mendekatkan buku kepada siswa.", ikon: "book" },
  { judul: "Sarana pembelajaran digital", ket: "Perangkat pendukung untuk pembelajaran dan layanan administrasi sekolah.", ikon: "classroom" },
  { judul: "Lingkungan ramah anak", ket: "Penataan lingkungan yang bersih, aman, dan nyaman untuk belajar.", ikon: "pin" },
];

/* Pengumuman berjalan (ticker).
   Sumber utama: assets/data/pengumuman.json (Pages CMS).
   Daftar TICKER di bawah ini cadangan offline. */
const TICKER = [
  "Libur Semester Ganjil: 21 Desember 2026 – 3 Januari 2027",
  "Hari pertama semester genap: Senin, 4 Januari 2027",
  "Informasi SPMB Kota Pontianak 2027: spmb.pontianak.go.id",
];
let PENGUMUMAN = TICKER.map((teks) => ({ teks }));
