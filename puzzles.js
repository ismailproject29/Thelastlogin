// Semua cerita, bukti, kunci jawaban, dan hint.
// Jawaban dibandingkan tanpa spasi, tanda baca, dan huruf besar/kecil.
const CHAPTERS = [
  {
    title: "THE FIRST TRACE", difficulty: "Easy", level: 1, points: 100, icon: "🖥️",
    desc: "Masuk ke komputer Adrian dan buka folder pribadinya.",
    stages: [{
      story: "Komputer Adrian menyala. Folder PRIBADI terkunci. Buka file di desktop dan gabungkan petunjuknya.",
      desktop: true,
      files: [
        { name: "catatan.txt", icon: "📄", text: "Aku sering lupa password, jadi kubuat pola:\nNAMA yang selalu menungguku di rumah,\ndisambung TANGGAL dan BULAN kami pertama bertemu (4 angka).\n\nJangan pakai tanggal lahirku." },
        { name: "foto_meja.jpg", icon: "🖼️", image: "assets/images/kucing.svg", alt: "Kucing oranye tidur di keyboard. Tulisan: Nala selalu menunggu sampai aku pulang." },
        { name: "kalender.ics", icon: "🗓️", widget: "calendar" },
        { name: "struk.txt", icon: "🗑️", text: "Toko Hewan Ceria\nMakanan kucing 2 kg\nTanggal: 05/02/2045" }
      ],
      question: "Password folder PRIBADI",
      answers: ["NALA1403", "NALA14032044"],
      hints: ["Lihat file yang bercerita soal sesuatu di rumah Adrian.", "Namanya ada di foto, tanggal pertemuannya ada di kalender.", "Nama kucing + 14 Maret (DDMM), tanpa spasi."],
      reveal: "Folder terbuka. Ada pesan yang belum terkirim.",
      evidence: "Password PRIBADI: nama NALA + 1403 (hari Nala datang)"
    }]
  },
  {
    title: "ENCRYPTED MESSAGE", difficulty: "Easy–Medium", level: 2, points: 150, icon: "🔐",
    desc: "Pecahkan sandi Caesar, lalu pola angkanya.",
    stages: [{
      story: "Bagian 1 dari 2. Pesan Adrian teracak.",
      files: [
        { name: "pesan_tertunda.enc", icon: "🔒", text: "MDQJDQ SHUFDBD ORJ NDQWRU.\nNDWD NXQFLQBD: PHUFXVXDU." },
        { name: "buku_favorit.txt", icon: "📄", text: "Julius Caesar menyamarkan suratnya dengan menggeser huruf.\nAngka keberuntunganku sama dengan jumlah huruf pada kata \"log\"." },
        { name: "coretan.txt", icon: "📄", text: "Untuk membaca: MUNDUR.\nContoh: D menjadi A, E menjadi B." },
        { name: "tabel_huruf.png", icon: "🔡", widget: "letters" }
      ],
      question: "Kata kuncinya (satu kata)",
      answers: ["MERCUSUAR"],
      hints: ["Ini Caesar Cipher: setiap huruf digeser.", "Geser 3 huruf ke belakang. Pakai tabel huruf.", "Terjemahkan kata terakhir: P→M, H→E, U→R, dan seterusnya."],
      reveal: "Terbaca: JANGAN PERCAYA LOG KANTOR. KATA KUNCINYA: MERCUSUAR.",
      evidence: "Kata kunci pesan: MERCUSUAR"
    }, {
      story: "Bagian 2 dari 2. MERCUSUAR membuka lampiran berisi deretan angka. Apa nama proyek yang Adrian temukan?",
      files: [
        { name: "lampiran.dat", icon: "🔢", text: "PROYEK: 3 - 5 - 18 - 13 - 9 - 14" },
        { name: "memo_tempel.txt", icon: "📝", text: "Komputer tidak membaca huruf, hanya urutan.\nA itu 1, B itu 2, dan seterusnya sampai Z." }
      ],
      question: "Nama proyek rahasia",
      answers: ["CERMIN", "PROYEKCERMIN"],
      hints: ["Setiap angka mewakili satu huruf.", "Pakai urutan alfabet: 1 = A, 2 = B.", "Huruf pertamanya C, huruf keduanya E."],
      reveal: "Proyek rahasia itu bernama CERMIN.",
      evidence: "Proyek rahasia: CERMIN"
    }]
  },
  {
    title: "THE SUSPECT", difficulty: "Medium", level: 3, points: 200, icon: "🕵️",
    desc: "Tiga tersangka, satu di antaranya berbohong.",
    stages: [{
      story: "Log resmi: akun Adrian login pukul 23.47 pada 12 Maret 2045 dari kantor, lalu menghapus banyak file. Siapa yang berbohong?",
      suspects: [
        { img: "raka", name: "RAKA", role: "Kepala Keamanan" },
        { img: "sinta", name: "SINTA", role: "Analis Data" },
        { img: "bima", name: "BIMA", role: "Manajer Proyek" }
      ],
      files: [
        { name: "pernyataan.txt", icon: "📄", text: "RAKA:\n\"Saya pulang sebelum jam 8 malam dan tidak kembali.\"\n\nSINTA:\n\"Saya lembur, pulang sekitar jam 10. Adrian sudah pergi duluan.\"\n\nBIMA:\n\"Saya di Bandung seharian. Paginya saya memang bertengkar dengan Adrian lewat telepon.\"" },
        { name: "gerbang_12maret.log", icon: "📟", text: "07.58  RAKA     MASUK\n08.02  ADRIAN   MASUK\n08.15  SINTA    MASUK\n19.55  RAKA     KELUAR\n21.10  ADRIAN   KELUAR\n21.58  SINTA    KELUAR\n23.31  KARTU#001  MASUK\n00.06  KARTU#001  KELUAR" },
        { name: "daftar_kartu.csv", icon: "💳", text: "KARTU#001, Raka\nKARTU#014, Adrian\nKARTU#022, Sinta\nKARTU#030, Bima" },
        { name: "chat_bima.txt", icon: "💬", text: "23.40 Bima: (foto dari Jalan Braga, Bandung)\n\"Adrian, soal tadi pagi, maaf ya.\"\nPesan tidak dibaca." }
      ],
      question: "Nama orang yang berbohong",
      answers: ["RAKA"],
      hints: ["Bertengkar belum tentu bersalah. Cocokkan ucapan dengan bukti.", "Ada kartu tanpa nama di log gerbang.", "Cek pemilik KARTU#001 dan bandingkan dengan pernyataannya."],
      reveal: "Raka kembali ke kantor pukul 23.31. Saat login 23.47, Adrian sudah lama pergi.",
      evidence: "Raka berbohong: ia kembali pukul 23.31"
    }]
  },
  {
    title: "HIDDEN TRUTH", difficulty: "Medium–Hard", level: 4, points: 250, icon: "🗂️",
    desc: "Temukan folder tersembunyi di server yang \"sudah mati\".",
    stages: [{
      story: "Adrian menyimpan salinan bukti PROYEK CERMIN di satu server. Hubungkan dokumennya untuk menemukan server dan foldernya.",
      files: [
        { name: "surat_untukku.txt", icon: "✉️", text: "Mercusuarku adalah server yang menurut mereka sudah mati,\ntetapi masih memancarkan cahaya.\nDi sana, buka folder bertanggal hari Nala datang." },
        { name: "inventaris.txt", icon: "📄", text: "NX-01 \"Kebun\"    data karyawan\nNX-02 \"Dermaga\"  email\nNX-04 \"Pelita\"   arsip lama\nNX-07 \"Karang\"   cadangan\nNX-09 \"Mercu\"    ruang pamer" },
        { name: "memo_1maret.txt", icon: "📄", text: "Dari: Keamanan\nMulai 1 Maret, NX-04 dan NX-07 DIMATIKAN PERMANEN.\nNX-09 tetap menyala untuk pengunjung." },
        { name: "trafik_13maret.log", icon: "📟", text: "NX-01 aktif  keluar  2 GB\nNX-02 aktif  keluar  1 GB\nNX-04 mati   keluar  0 GB\nNX-07 aktif  keluar 40 GB\nNX-09 aktif  keluar  0 GB" },
        { name: "format.txt", icon: "❔", text: "Format jawaban: SERVER/FOLDER\nContoh: NX-00/0101\nNama folder memakai format tanggal-bulan." }
      ],
      question: "Server/folder",
      answers: ["NX071403", "NX71403"],
      hints: ["Jangan tertipu nama server. Cari yang katanya sudah mati.", "Bandingkan memo 1 Maret dengan log trafik 13 Maret.", "Server yang katanya mati tapi aktif, lalu tanggal Nala dari chapter 1."],
      reveal: "Folder PROYEK_CERMIN ditemukan di NX-07.",
      evidence: "Server yang masih hidup: NX-07"
    }]
  },
  {
    title: "THE LAST LOGIN", difficulty: "Hard", level: 5, points: 300, icon: "💻",
    desc: "Buka sesi terakhir Adrian dan ungkap kebenarannya.",
    stages: [{
      story: "Bagian 1 dari 2. Terminal terakhir meminta kode administrator.",
      files: [
        { name: "terminal_readme.txt", icon: "📄", text: "Susun tanpa spasi:\n1. Yang menunggu di rumah.\n2. Kata yang kusembunyikan dalam pesan.\n3. Nomor server yang menolak mati (2 angka).\n4. Nama sang pendusta." }
      ],
      question: "Kode administrator",
      answers: ["NALAMERCUSUAR07RAKA"],
      hints: ["Lihat panel Inventory Bukti.", "Urutannya: nama kucing, kata pesan, angka server, pelaku.", "NAMAKUCING + MERCUSUAR + 07 + NAMAPELAKU."],
      reveal: "AKSES ADMINISTRATOR DITERIMA.",
      evidence: "Kode administrator diterima"
    }, {
      story: "Bagian 2 dari 2. File terakhir terenkripsi. Kata sandinya tersembunyi di dalam surat Adrian sendiri.",
      files: [
        { name: "surat_terakhir.txt", icon: "✉️", text: "Percayalah pada bukti, bukan pada log.\nUntuk semua yang dihapus, masih ada salinan.\nLampu mercusuar tidak pernah benar-benar padam.\nAku pergi sebelum mereka datang.\nNala ikut bersamaku.\nGunakan kebenaran ini dengan hati-hati." },
        { name: "final.enc", icon: "🔒", text: "🔒 TERKUNCI\nPetunjuk: \"Baca aku dari tepinya.\"" }
      ],
      question: "Kata sandi file terakhir",
      answers: ["PULANG"],
      hints: ["Ada kata tersembunyi di dalam surat.", "Perhatikan awal setiap baris.", "Ambil huruf pertama tiap baris, dari atas ke bawah."],
      reveal: "File terakhir terbuka.",
      evidence: "Sandi terakhir: PULANG"
    }]
  }
];

const ENDING = `Halo. Kalau kamu membaca ini, kamu tidak percaya begitu saja pada apa yang kamu lihat. Bagus.

Aku tidak diculik. Aku pergi sendiri pukul 21.10, lalu menjemput Nala.

PROYEK CERMIN adalah program rahasia Nexora untuk menyalin data pribadi jutaan pengguna dan menjualnya. Raka yang menjalankannya. Ia tahu aku sudah menemukannya.

Pukul 23.31 ia kembali, lalu pukul 23.47 memakai akunku untuk menghapus bukti supaya terlihat akulah pelakunya. Login terakhir di catatan kantor itu BUKAN milikku.

Login terakhirku yang asli ada di NX-07, server yang katanya sudah mati. Trafik 40 GB yang kamu lihat adalah salinan bukti yang kukirim otomatis ke tempat aman.

Sekarang salinannya juga ada padamu. Teruskan ke pihak berwenang. Aku akan pulang setelah kebenaran menyala.

— Adrian`;
