/* ===== DATABASE PORTOFOLIO =====
   Semua isi website ada di sini. Ubah data di file ini,
   lalu tampilkan di porto.html lewat JavaScript. */

const database = {
  // ----- Informasi dasar -----
  situs: {
    judul: "Alfian Mahendra Andriansyah | Portofolio",
    namaLengkap: "Alfian Mahendra Andriansyah",
    namaLogo: "Alfian Mahendra .A",
    bahasa: "id"
  },

  // ----- Menu navigasi -----
  menu: [
    { teks: "Profil", tautan: "#tentang" },
    { teks: "Proyek", tautan: "#proyek" },
    { teks: "Layanan", tautan: "#layanan" },
    { teks: "Kontak", tautan: "#kontak" }
  ],

  // ----- Sampul (halaman pembuka) -----
  cover: {
    judul: "Portfolio",
    label: "Desain Grafis",
    menu: [
      { teks: "Mulai", tautan: "#tentang" },
      { teks: "Lihat proyek", tautan: "#proyek" },
      { teks: "Layanan", tautan: "#layanan" },
      { teks: "Kontak", tautan: "#kontak" }
    ]
  },

  // ----- Bagian utama (hero) -----
  hero: {
    sapaan: "Halo, saya",
    namaSorot: "Alfian Mahendra Andriansyah",
    profesi: "pembuat website.",
    deskripsi: "Saya mahasiswa Desain Grafis. Saya suka membuat halaman yang rapi, cepat, dan mudah dipakai.",
    tombol: [
      { teks: "Lihat proyek saya", tautan: "#proyek", gaya: "utama" },
      { teks: "Hubungi saya", tautan: "#kontak", gaya: "garis" }
    ]
  },

  // ----- Tentang saya -----
  tentang: {
    judul: "Tentang saya",
    foto: "./gambar/fotoprofile.png",
    altFoto: "Foto Budi Santoso",
    kota: "Surabaya",
    paragraf: [
      "Saya tinggal di Surabaya dan mulai belajar ngoding tahun ini. Saya memulai dari HTML dan CSS, lalu sekarang mendalami JavaScript.",
      "Di luar ngoding, saya suka membaca, main game, dan olahraga."
    ],
    hobi: ["Membaca", "Main game", "Olahraga"],
    pendidikan: [
      { periode: "Saat ini", nama: "Mahasiswa Desain Grafis", detail: "Surabaya" }
    ],
    pengalaman: [
      { judul: "Belajar web development", detail: "HTML, CSS, dan JavaScript sejak tahun ini" },
      { judul: "3 proyek web", detail: "Halaman profil, to-do list, landing page" }
    ],
    // Isi persen dengan kemampuanmu yang sebenarnya (0-100)
    bahasa: [
      { nama: "Indonesia", persen: 100 },
      { nama: "Inggris", persen: 50 }
    ]
  },

  // ----- Keahlian -----
  keahlian: {
    judul: "Keahlian",
    daftar: ["HTML", "CSS", "JavaScript", "Git", "Desain responsif"],
    // CONTOH: ganti dengan software desain yang kamu kuasai dan levelmu (0-100)
    software: [
      { nama: "Photoshop", level: 70 },
      { nama: "Illustrator", level: 60 },
      { nama: "Figma", level: 65 },
      { nama: "CorelDRAW", level: 50 }
    ]
  },

  // ----- Proyek -----
  proyek: {
    judul: "Rekap Proyek",
    daftar: [
      {
        id: 1,
        judul: "Halaman Profil",
        deskripsi: "Halaman perkenalan diri pertama saya, dibuat dengan HTML dan CSS.",
        gambar: "./gambar/mobil.jpg",
        altGambar: "Tampilan halaman profil",
        tautan: "proyek.html?id=1",
        kategori: "Web Design",
        detail: "Ini proyek pertama saya saat mulai belajar web. Halaman ini memperkenalkan diri saya dalam satu halaman sederhana, dan dari sinilah saya belajar dasar struktur HTML serta penataan tampilan dengan CSS.",
        fitur: ["Struktur halaman dengan HTML", "Penataan tampilan dengan CSS", "Perkenalan diri dalam satu halaman"],
        // Opsional, tambahkan kalau ada: demo: "https://alamat-demo", kode: "https://github.com/akunmu/repo",
        // Opsional (studi kasus): peran: "...", tahun: "2026", masalah: "...", proses: ["...", "..."], hasil: "...",
        // dan galeri: [{ gambar: "./gambar/x.jpg", alt: "..." }]
        // Opsional: rasio gambar di galeri utama: "1 / 1" (kotak), "16 / 9" (lebar), "4 / 5" (poster, bawaan), "9 / 16" (story)
        // Opsional: perbandingan, gambar harus berukuran sama: sebelum: { gambar: "./gambar/a.jpg", alt: "..." }, sesudah: { gambar: "./gambar/b.jpg", alt: "..." }
        teknologi: ["HTML", "CSS"]
      },
      {
        id: 2,
        judul: "To-Do List",
        deskripsi: "Aplikasi daftar tugas sederhana. Tugas bisa ditambah, dicentang, dan dihapus.",
        gambar: "https://placehold.co/600x320?text=Proyek+2",
        altGambar: "Tampilan aplikasi to-do list",
        rasio: "16 / 9",
        tautan: "proyek.html?id=2",
        kategori: "UI Design",
        detail: "Aplikasi daftar tugas untuk mencatat hal yang perlu dikerjakan. Proyek ini melatih saya memakai JavaScript untuk mengubah isi halaman saat pengguna berinteraksi.",
        fitur: ["Menambah tugas baru", "Mencentang tugas yang sudah selesai", "Menghapus tugas"],
        teknologi: ["HTML", "CSS", "JavaScript"]
      },
      {
        id: 3,
        judul: "Landing Page Warung",
        deskripsi: "Halaman promosi untuk warung makan, lengkap dengan menu dan tombol pesan lewat WhatsApp.",
        gambar: "https://placehold.co/600x320?text=Proyek+3",
        altGambar: "Tampilan landing page",
        rasio: "16 / 9",
        tautan: "proyek.html?id=3",
        kategori: "Promosi",
        detail: "Halaman promosi untuk sebuah warung makan. Pengunjung bisa melihat menu lalu memesan langsung lewat WhatsApp.",
        fitur: ["Daftar menu warung", "Tombol pesan lewat WhatsApp", "Halaman promosi satu halaman"],
        teknologi: ["HTML", "CSS"]
      },
      {
        // CONTOH: ganti judul, deskripsi, dan gambar dengan karyamu yang sebenarnya
        id: 4,
        judul: "Poster Event Kampus",
        deskripsi: "Poster promosi acara kampus dengan fokus pada tipografi dan komposisi warna.",
        gambar: "https://placehold.co/600x750?text=Proyek+4",
        altGambar: "Tampilan poster event kampus",
        tautan: "proyek.html?id=4",
        kategori: "Poster",
        detail: "Poster untuk mempromosikan sebuah acara kampus. Proyek ini melatih saya menata judul, informasi acara, dan warna supaya mudah dibaca dari jauh.",
        fitur: ["Judul besar yang mudah dibaca", "Informasi acara tertata rapi", "Palet warna yang konsisten"],
        peran: "Desain poster",
        tahun: "2026",
        masalah: "Poster acara kampus sering terlalu ramai sehingga informasi penting (nama acara, tanggal, tempat) sulit ditemukan dari jauh.",
        proses: ["Mengumpulkan informasi dan menentukan hal yang paling penting", "Membuat beberapa sketsa tata letak", "Memilih huruf dan palet warna", "Merapikan dan menyiapkan berkas cetak"],
        hasil: "Poster dengan judul yang langsung terbaca dan informasi yang tertata jelas.",
        sebelum: { gambar: "https://placehold.co/900x600/444444/ffffff?text=Sebelum", alt: "Poster sebelum diperbaiki" },
        sesudah: { gambar: "https://placehold.co/900x600/2b3bff/ffffff?text=Sesudah", alt: "Poster setelah diperbaiki" },
        teknologi: ["Tipografi", "Warna", "Layout"]
      },
      {
        // CONTOH: ganti judul, deskripsi, dan gambar dengan karyamu yang sebenarnya
        id: 5,
        judul: "Logo UMKM",
        deskripsi: "Logo sederhana dan mudah diingat untuk usaha kecil, lengkap dengan pilihan warna.",
        gambar: "https://placehold.co/600x750?text=Proyek+5",
        altGambar: "Tampilan desain logo UMKM",
        tautan: "proyek.html?id=5",
        kategori: "Branding",
        detail: "Desain logo untuk sebuah usaha kecil. Proyek ini melatih saya membuat bentuk yang sederhana, mudah dikenali, dan tetap jelas saat dikecilkan.",
        fitur: ["Logo utama dan versi ikon", "Pilihan palet warna", "Terbaca jelas di ukuran kecil"],
        teknologi: ["Logo", "Warna", "Tipografi"]
      }
    ]
  },

  // ----- Layanan (CONTOH: sesuaikan dengan yang kamu tawarkan) -----
  layanan: {
    judul: "Layanan",
    daftar: [
      // Tambahkan harga: "Rp500.000" kalau mau menampilkan harga mulai dari
      { judul: "Logo & Identitas", deskripsi: "Logo dan panduan warna untuk usaha atau komunitasmu.", waktu: "5-7 hari" },
      { judul: "Poster & Media Sosial", deskripsi: "Poster, feed, dan story yang konsisten untuk promosi.", waktu: "2-4 hari" },
      { judul: "Website & Landing Page", deskripsi: "Halaman promosi yang rapi, cepat, dan nyaman dibuka di HP.", waktu: "5-10 hari" },
      { judul: "Desain UI", deskripsi: "Tampilan aplikasi atau situs yang mudah dipakai.", waktu: "5-10 hari" }
    ]
  },

  // ----- Proses kerja (CONTOH: sesuaikan dengan caramu bekerja) -----
  proses: {
    judul: "Proses kerja",
    langkah: [
      { judul: "Brief", deskripsi: "Kita bahas kebutuhan, target audiens, dan tenggat waktu." },
      { judul: "Riset & sketsa", deskripsi: "Saya mengumpulkan referensi dan membuat beberapa sketsa awal." },
      { judul: "Desain & revisi", deskripsi: "Sketsa terpilih dikembangkan, lalu direvisi bersama sampai pas." },
      { judul: "Final & serah terima", deskripsi: "Berkas final dikirim dalam format yang siap dipakai." }
    ]
  },

  // ----- Kontak -----
  kontak: {
    judul: "Mari bekerja sama",
    deskripsi: "Punya proyek atau sekadar ingin berkenalan? Kirim email, saya balas secepatnya.",
    email: "alfianmahendra17@email.com",
    teksTombol: "Kirim email",
    penutup: "Terima kasih",
    status: "Terbuka untuk proyek freelance",
    budget: ["Di bawah Rp500 ribu", "Rp500 ribu - Rp1 juta", "Rp1 juta - Rp3 juta", "Di atas Rp3 juta", "Belum tahu"],
    // Ganti nomor dengan nomor WhatsApp-mu, format internasional tanpa + (contoh: 6281234567890)
    whatsapp: { nomor: "62800000000", pesan: "Halo Alfian, saya melihat portofoliomu." },
    sosmed: [
      { nama: "GitHub", tautan: "https://github.com/" },
      { nama: "LinkedIn", tautan: "https://www.linkedin.com/" },
      { nama: "Instagram", tautan: "https://www.instagram.com/" },
      { nama: "Behance", tautan: "https://www.behance.net/" },
      { nama: "Dribbble", tautan: "https://dribbble.com/" }
    ]
  },

  // ----- CV (taruh file PDF di folder yang sama; hapus bagian ini kalau belum ada) -----
  cv: { teks: "Unduh CV", berkas: "cv.pdf" },

  // ----- Portofolio PDF (taruh file di folder yang sama; hapus bagian ini kalau belum ada) -----
  portofolioPdf: { teks: "Unduh portofolio (PDF)", berkas: "portofolio.pdf" },

  // ----- Sertifikat & penghargaan (CONTOH: ganti dengan milikmu; hapus bagian ini kalau belum ada) -----
  sertifikat: [
    { judul: "Juara 1 Lomba Desain Poster", kategori: "Lomba", deskripsi: "Penghargaan desain poster tingkat kampus.", gambar: "./gambar/sertifikat1.jpg" },
    { judul: "Sertifikat Dasar Web Development", kategori: "Kursus", deskripsi: "Menyelesaikan kelas HTML, CSS, dan JavaScript.", gambar: "./gambar/sertifikat2.jpg" }
  ],

  // ----- Tampilan porto.html (warna aksen oranye seperti referensi) -----
  tampilan: { aksen: "#ff6a00" },

  // ----- Footer -----
  footer: {
    teks: "Dibuat dengan HTML, CSS, dan JavaScript."
  },

  // ----- Warna tema -----
  tema: {
    bg: "#04060A",
    kartu: "#0D121A",
    teks: "#E6EAF0",
    teksLembut: "#9AA5B4",
    aksen: "#BFD9F5",
    sorot: "#0E4A7A",
    merah: "#B3122A"
  }
};
