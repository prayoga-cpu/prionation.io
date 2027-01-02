import type { SectionContent } from "./types";

// Lihat templates-en.ts. File yang sama, teks ditulis untuk pencarian berbahasa Indonesia.
export const templatesId: SectionContent = {
  "stock-inventory-template": {
    navLabel: "Template stok barang",
    seoTitle: "Template stok barang Excel gratis: masuk, keluar, otomatis · PRIONATION",
    metaDescription:
      "Download template stok barang Excel gratis dengan rumus: barang masuk dan keluar, sisa stok otomatis, dan tanda barang yang harus dipesan. Tanpa email.",
    badge: "Template · Stok",
    tldr: "File gratis ini memisahkan daftar barang dan mutasi stok. Sisa stok dan barang yang perlu dipesan dihitung otomatis. Muat 300 barang dan 2.000 mutasi, dan bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
    h1: "Template stok barang Excel gratis: barang masuk, keluar, dan sisa otomatis",
    intro: ["Kebanyakan file stok jadi salah karena satu hal: orang mengetik langsung di kolom jumlah. Di file ini, tidak ada yang mengubah jumlah. Anda mencatat barang masuk dan keluar, lalu file yang menghitung."],
    sections: [
      {
        h2: "Isi template stok barang",
        body: ["Tiga sheet, dengan tiga barang contoh yang bisa dihapus."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Barang", "Kode, nama, satuan, stok awal, batas pesan ulang", "Masuk, keluar, koreksi, stok sekarang, tindakan"],
            ["Mutasi", "Tanggal, kode barang, jenis, jumlah, catatan", "Tidak ada: ini catatan Anda"],
            ["Sepuluh pertanyaan", "Ya atau tidak", "Apakah spreadsheet masih cukup"],
          ],
        },
      },
      {
        h2: "Cara mulai dalam 20 menit",
        body: [
          "Beri kode pendek untuk setiap barang, misalnya A001, dan jangan pakai kode yang sama dua kali. Hitung barang yang ada di rak hari ini dan tulis sebagai stok awal.",
          "Tentukan batas pesan ulang: pemakaian selama menunggu kiriman, ditambah cadangan. Kalau terjual 5 bungkus per minggu dan pemasok butuh seminggu, angka 5 terlalu rendah, 8 lebih aman.",
          "Setelah itu, cukup isi sheet Mutasi: satu baris untuk barang masuk, barang keluar, kehilangan, atau koreksi. Kalau hasil hitung fisik berbeda, tambahkan baris koreksi dan jangan ubah baris lama, supaya riwayatnya tetap terlihat.",
        ],
      },
      {
        h2: "Rumus Excel untuk menghitung sisa stok",
        body: [
          "Stok sekarang = stok awal + barang masuk − barang keluar − kehilangan + koreksi. Setiap total memakai SUMIFS di sheet Mutasi, contohnya: =SUMIFS(Mutasi!D:D, Mutasi!B:B, A5, Mutasi!C:C, \"Barang masuk\"). Kalau Excel Anda memakai titik koma, ganti koma dengan titik koma.",
          "Kolom Tindakan membandingkan hasilnya dengan batas pesan ulang. Stok minus menampilkan 'Periksa hitungan': mungkin ada barang masuk yang belum dicatat.",
        ],
      },
      {
        h2: "Kapan file stok Excel tidak cukup lagi",
        body: [
          "File ini cocok untuk satu orang, satu tempat, dan beberapa ratus barang. File mulai kewalahan kalau dua orang mengubahnya di hari yang sama, kalau satu penjualan memakai beberapa bahan, atau kalau penjualan harus diketik di kasir lalu diketik lagi di file.",
          "Bandingkan dulu aplikasi stok yang sudah jadi. Kalau tidak ada yang cocok dengan cara kerja Anda, pelajari apa yang dilakukan sistem stok custom dan biayanya sebelum meminta penawaran.",
          "Saat stok mencapai batas minimum, buat pesanan dengan template purchase order Excel kami: halamannya siap cetak dan barang yang datang ikut tercatat.",
          "Kalau Anda membuat sendiri barang yang dijual, template bill of materials Excel kami mengubah pesanan menjadi daftar komponen yang harus dibeli.",
        ],
      },
    ],
    faq: [
      { q: "Apakah template ini bisa dipakai di Google Sheets?", a: "Bisa. Unggah file .xlsx ke Google Drive lalu buka dengan Google Sheets. Rumus di file stok ini ada di keduanya." },
      { q: "Bisakah lebih dari 300 barang?", a: "Bisa. Salin baris terakhir di sheet Barang ke bawah supaya rumus abu-abu ikut. Kalau mutasi lebih dari 2.000 per tahun, buat file baru setiap tahun dengan stok akhir sebagai stok awal." },
      { q: "Bisakah untuk beberapa gudang?", a: "Kurang cocok. Anda bisa memakai satu file per gudang, tetapi pindah barang berarti menulis dua baris di dua file. Itu salah satu tanda Anda butuh aplikasi stok." },
      { q: "Apakah benar gratis?", a: "Ya. Tanpa email, tanpa akun, tanpa sel terkunci. Silakan diubah sesuai kebutuhan." },
    ],
  },

  "customer-list-template": {
    navLabel: "Template data pelanggan",
    seoTitle: "Template Excel data pelanggan gratis, dengan jadwal follow up · PRIONATION",
    metaDescription:
      "Template Excel data pelanggan gratis: status, langkah berikutnya dan tanggalnya, riwayat telepon dan WhatsApp, serta follow up yang terlambat. Tanpa email.",
    badge: "Template · Pelanggan",
    tldr: "File gratis ini adalah CRM sederhana di Excel: 500 pelanggan, status untuk masing-masing, langkah berikutnya dengan tanggal, dan riwayat 2.000 telepon, WhatsApp, dan pertemuan. Satu kolom abu-abu memberi tahu siapa yang harus dihubungi pagi ini.",
    h1: "Template Excel data pelanggan gratis dengan pengingat follow up",
    intro: ["Daftar nama dan nomor telepon tidak menghasilkan penjualan. Yang membantu adalah tahu siapa yang harus dihubungi hari ini dan apa yang dibicarakan terakhir kali. File ini dibuat untuk itu."],
    sections: [
      {
        h2: "Isi template data pelanggan",
        body: ["Tiga sheet kerja dan satu halaman bantuan."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Pelanggan", "Perusahaan, kontak, status, nilai perkiraan, langkah berikutnya dan tanggal", "Tanggal kontak terakhir dan tindakan: terlambat, hari ini, minggu ini, nanti"],
            ["Riwayat", "Tanggal, kode pelanggan, cara menghubungi, isi pembicaraan", "Tidak ada: ini catatan Anda"],
            ["Ringkasan", "Tidak ada", "Jumlah pelanggan dan nilai per status, follow up yang terlambat"],
          ],
        },
      },
      {
        h2: "Cara memakainya setiap hari",
        body: [
          "Mulai dari pelanggan yang Anda hubungi bulan ini, bukan dari seluruh isi buku telepon. Pilih status untuk masing-masing: Prospek, Penawaran dikirim, Pelanggan, atau Batal.",
          "Selalu tulis langkah berikutnya dan tanggalnya, walaupun hanya 'hubungi lagi bulan Maret'. Pelanggan tanpa tanggal akan terlupakan.",
          "Setiap pagi, filter kolom Tindakan pada Terlambat dan Hari ini. Setelah menghubungi, tambahkan satu baris di Riwayat dan majukan tanggalnya.",
        ],
      },
      {
        h2: "Tiga kesalahan yang merusak data pelanggan",
        body: [
          "Perusahaan yang sama dicatat dua kali. Cari namanya dulu sebelum menambah baris, dan pakai satu kode per perusahaan.",
          "Status diisi bebas. Pilihannya sengaja dibatasi empat: kalau ada lima belas status, ringkasannya tidak bisa dibaca.",
          "Satu salinan di setiap laptop. Simpan satu file di folder bersama dan tentukan siapa yang memperbaruinya.",
          "File ini berisi data pribadi. Batasi aksesnya untuk tim Anda dan hapus data orang yang memintanya.",
        ],
      },
      {
        h2: "Kapan Excel tidak cukup lagi sebagai CRM",
        body: [
          "Pindahlah kalau beberapa sales membutuhkan file bersamaan, kalau tidak ada lagi yang mencatat telepon, atau kalau penawaran, pekerjaan, dan tagihan ada di tiga file lain.",
          "CRM siap pakai biasanya langkah berikutnya. Kalau penjualan Anda langsung menjadi pekerjaan, pengiriman, atau pengurangan stok, baca berapa biaya CRM custom dan kapan itu masuk akal.",
          "Saat ada pelanggan yang meminta harga, template penawaran harga Excel kami mencetak suratnya dan menunjukkan kapan perlu dihubungi lagi.",
          "Untuk memantau nilai penjualan dan membandingkannya dengan target, pakai template laporan penjualan sales Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Bisakah Excel dipakai sebagai CRM?", a: "Bisa, untuk satu atau dua orang dan beberapa ratus pelanggan. Excel menyimpan daftar dan tanggal dengan baik. Excel tidak mengirim pengingat, tidak mencatat pesan sendiri, dan kurang cocok untuk banyak orang sekaligus." },
      { q: "Versi Excel apa yang dibutuhkan?", a: "Excel 2019, Microsoft 365, atau yang lebih baru, karena tanggal kontak terakhir memakai fungsi MAXIFS. Google Sheets dan LibreOffice juga bisa." },
      { q: "Bagaimana memindahkan data dari file lain?", a: "Salin setiap kolom lalu tempel sebagai 'nilai saja' di kolom putih yang sesuai. Setelah itu beri kode untuk setiap perusahaan." },
      { q: "Bisakah statusnya diganti?", a: "Bisa, lewat menu Data lalu Validasi Data di kolom Status. Kalau Anda mengganti nama 'Batal', ubah juga di rumus Tindakan, karena file mengabaikan pelanggan yang batal." },
    ],
  },

  "invoice-tracker-template": {
    navLabel: "Catatan piutang Excel",
    seoTitle: "Template Excel piutang dan invoice: jatuh tempo, sisa tagihan · PRIONATION",
    metaDescription:
      "Template Excel gratis untuk catatan piutang dan invoice pelanggan: jatuh tempo, cicilan, sisa tagihan, hari telat, dan ringkasan siapa yang belum bayar.",
    badge: "Template · Pembayaran",
    tldr: "File gratis ini mengikuti invoice sampai lunas. Catat invoice satu kali, lalu setiap pembayaran. Sisa tagihan, jatuh tempo, dan hari telat dihitung otomatis, dan piutang dikelompokkan menurut umurnya. Muat 1.000 invoice dan 1.500 pembayaran.",
    h1: "Template Excel catatan piutang: mana yang lunas, mana yang telat",
    intro: ["Tagihan telat sering kali bukan tugas siapa-siapa. Lima belas menit per minggu dengan daftar yang jelas sudah cukup untuk mengubahnya, dan file ini memberi daftarnya."],
    sections: [
      {
        h2: "Isi template piutang",
        body: ["Invoice dan pembayaran ada di sheet terpisah, jadi pelanggan boleh mencicil tanpa merusak hitungan."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Invoice", "Nomor, pelanggan, tanggal, tempo, jumlah", "Dibayar, sisa, jatuh tempo, hari telat, status"],
            ["Pembayaran", "Tanggal, nomor invoice, jumlah, cara bayar", "Tidak ada: ini catatan Anda"],
            ["Ringkasan", "Nama satu pelanggan, untuk melihat sisa tagihannya", "Total ditagih, diterima, sisa, dan telat 30, 60, serta lebih dari 60 hari"],
          ],
        },
      },
      {
        h2: "Rutinitas mingguan untuk menagih",
        body: [
          "Pilih waktu tetap, misalnya Senin jam 9. Catat pembayaran yang masuk, lalu urutkan sheet Invoice menurut hari telat.",
          "Hubungi yang paling lama dulu. Tanyakan satu hal: 'Akan dibayar tanggal berapa?' Tulis jawabannya di kalender.",
          "Lihat Ringkasan. Kalau jumlah yang telat lebih dari 60 hari naik setiap bulan, masalahnya bukan satu pelanggan, tetapi tempo pembayaran atau cara Anda menagih.",
        ],
      },
      {
        h2: "Rumus menghitung hari telat",
        body: [
          "Jatuh tempo adalah tanggal invoice ditambah tempo. Hari telat adalah tanggal hari ini dikurangi jatuh tempo, hanya kalau masih ada sisa: =IF(AND(G5>0, TODAY()>H5), TODAY()-H5, 0).",
          "Karena memakai tanggal hari ini, file diperbarui setiap kali dibuka. Anda tidak perlu mengubah apa pun.",
        ],
      },
      {
        h2: "Yang tidak dilakukan file ini",
        body: [
          "File ini tidak membuat invoice atau faktur pajak, dan tidak menggantikan aplikasi akuntansi. Gunanya untuk tahu siapa yang sudah dan belum membayar.",
          "Kalau pelanggan terus bertanya 'transfer saya sudah masuk?' atau 'bisa kirim ulang invoice?', yang kurang bukan spreadsheet yang lebih bagus. Yang kurang adalah tempat untuk mengecek sendiri, seperti portal pelanggan custom.",
          "Kalau Anda juga perlu membuat invoicenya, contoh invoice Excel kami siap cetak dan punya daftar yang serupa.",
        ],
      },
    ],
    faq: [
      { q: "Bisakah mencatat cicilan?", a: "Bisa. Tambahkan satu baris per pembayaran dengan nomor invoice yang sama. Statusnya 'Dibayar sebagian' sampai lunas, atau 'Jatuh tempo' kalau tanggalnya sudah lewat." },
      { q: "Bisakah untuk mencatat utang ke pemasok?", a: "Bisa. Simpan salinan kedua dan tulis nama pemasok di kolom Pelanggan. Jangan campur piutang dan utang dalam satu file." },
      { q: "Bisakah memakai beberapa mata uang?", a: "Tidak. Pakai satu file per mata uang supaya totalnya tidak tercampur." },
      { q: "Bisakah mengirim pengingat otomatis?", a: "Tidak dari file ini. File ini memberi tahu siapa yang harus dihubungi. Pesan atau teleponnya tetap dari Anda." },
    ],
  },

  "order-tracker-template": {
    navLabel: "Template orderan Excel",
    seoTitle: "Template orderan Excel gratis: status, tanggal janji, terlambat · PRIONATION",
    metaDescription:
      "Catat pesanan pelanggan dengan template orderan Excel gratis: status, total, tanggal yang dijanjikan, sisa hari, tanda terlambat, dan rekap penjualan bulanan.",
    badge: "Template · Pesanan",
    tldr: "File gratis ini mencatat setiap pesanan dengan status dan tanggal yang dijanjikan. Sisa hari dihitung otomatis, baris menjadi merah kalau terlambat, dan ada rekap per status dan per bulan. Muat 1.500 baris.",
    h1: "Template orderan Excel gratis dengan status dan rekap bulanan",
    intro: ["Pesanan sering hilang di antara WhatsApp, telepon, dan dapur atau bengkel. Satu daftar dengan satu tanggal per pesanan menyelesaikan sebagian besar masalah, asalkan semua orang memakai daftar yang sama."],
    sections: [
      {
        h2: "Isi template orderan",
        body: ["Satu sheet untuk diisi dan satu sheet untuk dibaca."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Pesanan", "Nomor, tanggal, pelanggan, barang, jumlah, harga, tanggal janji, status", "Total, sisa hari, peringatan: terlambat, segera, tepat waktu, selesai"],
            ["Ringkasan", "Tahun", "Pesanan dan nilai per status, pesanan terlambat, rekap per bulan"],
          ],
        },
      },
      {
        h2: "Cara memakai status",
        body: [
          "Lima status sudah cukup: Baru, Diproses, Siap, Terkirim, Batal. Sepakati artinya. 'Siap' berarti siap dikirim, bukan 'hampir selesai'.",
          "Isi tanggal yang Anda janjikan ke pelanggan, bukan tanggal yang Anda harapkan. Peringatan hanya sebaik tanggal itu.",
          "Kalau satu pesanan berisi tiga barang, pakai tiga baris dengan nomor yang sama. Setiap barang bisa siap di hari yang berbeda.",
        ],
      },
      {
        h2: "Dua menit setiap pagi",
        body: [
          "Filter kolom Peringatan pada Terlambat, lalu pada Segera, artinya tiga hari atau kurang. Hubungi pelanggan sebelum tanggalnya lewat: pelanggan yang diberi tahu jarang marah.",
          "Sebulan sekali, lihat Ringkasan. Kalau jumlah 'Diproses' terus naik padahal penjualan tetap, berarti ada pekerjaan yang macet.",
        ],
      },
      {
        h2: "Kapan file orderan menjadi masalahnya",
        body: [
          "File ini terlalu kecil kalau pesanan harus disalin dari WhatsApp atau website, kalau bagian produksi mencetaknya karena tidak bisa membukanya, atau kalau pelanggan menelepon untuk bertanya pesanannya sampai mana.",
          "Tiga masalah itu punya satu sebab: pesanan ada di beberapa tempat. Sistem yang mencatat pesanan satu kali, dan pelanggan bisa mengeceknya di portal pelanggan custom, menghilangkan pekerjaan menyalin dan sebagian besar telepon.",
          "Saat pesanan dikirim, cetak template surat jalan Excel kami dan minta pelanggan menandatanganinya.",
          "Kalau Anda memproduksi sendiri, periksa tanggalnya di template jadwal produksi Excel kami sebelum berjanji.",
        ],
      },
    ],
    faq: [
      { q: "Bisakah dipakai beberapa orang sekaligus?", a: "Bisa, kalau dibuka di Google Sheets atau disimpan di OneDrive dengan Microsoft 365. Kalau hanya file biasa di folder bersama, hanya satu orang yang bisa menyimpan." },
      { q: "Bagaimana mengubah peringatan tiga hari?", a: "Di kolom Peringatan, ganti angka 3 di rumus dengan jumlah hari yang Anda mau, lalu salin selnya ke bawah." },
      { q: "Bisakah untuk rekap penjualan harian?", a: "Rekap di file ini per bulan. Untuk harian, filter kolom Tanggal, atau pakai buku kas Excel kami dengan satu baris penjualan per hari." },
      { q: "Apakah stok berkurang otomatis?", a: "Tidak. Pakai template stok barang kami untuk itu. Kedua file tidak terhubung, jadi penjualan harus dicatat di keduanya." },
    ],
  },

  "staff-roster-template": {
    navLabel: "Jadwal shift Excel",
    seoTitle: "Template jadwal shift karyawan Excel gratis, jam otomatis · PRIONATION",
    metaDescription:
      "Template jadwal shift karyawan Excel gratis untuk 30 orang dan 4 minggu. Isi jam masuk dan pulang: jam kerja, istirahat, dan biaya dihitung otomatis.",
    badge: "Template · Karyawan",
    tldr: "File gratis ini mengatur jadwal sampai 30 orang untuk empat minggu. Isi jam masuk dan pulang, termasuk shift malam lewat tengah malam. Jam kerja, istirahat, selisih dengan kontrak, dan biaya dihitung per orang.",
    h1: "Template jadwal shift karyawan Excel gratis untuk empat minggu",
    intro: ["Membuat jadwal itu mudah. Yang sulit adalah tahu di hari Kamis bahwa seseorang sudah enam jam melebihi kontrak. File ini menghitung sambil Anda menyusun."],
    sections: [
      {
        h2: "Isi template jadwal shift",
        body: ["Nama cukup ditulis satu kali di sheet Karyawan. Setiap minggu mengambilnya dari sana."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Karyawan", "Nama, posisi, jam kontrak per minggu, biaya per jam", "Tidak ada"],
            ["Minggu 1 sampai Minggu 4", "Jam masuk dan pulang, istirahat per shift", "Tanggal, jam kerja per orang, selisih dengan kontrak, jumlah orang per hari"],
            ["Total", "Tidak ada", "Jam selama empat minggu, selisih dengan kontrak, biaya"],
          ],
        },
      },
      {
        h2: "Cara mengisi satu minggu",
        body: [
          "Di Minggu 1, isi tanggal hari Senin. Tiga minggu lainnya mengikuti sendiri.",
          "Tulis jam sebagai 8:00 dan 16:30, bukan '8-16.30': Excel hanya bisa menghitung jam yang benar. Kosongkan hari libur. Shift dari 17:00 sampai 1:00 dihitung delapan jam, dikurangi istirahat.",
          "Lihat baris paling bawah sebelum jadwal dibagikan. Baris itu menghitung jumlah orang per hari, jadi hari Sabtu yang kekurangan orang langsung terlihat.",
        ],
      },
      {
        h2: "Contoh jadwal 2 shift dan 3 shift",
        body: [
          "Untuk 2 shift, pola yang umum adalah pagi 8:00 sampai 16:00 dan sore 14:00 sampai 22:00, dengan dua jam bersama di waktu ramai.",
          "Untuk 3 shift, pakai 7:00 sampai 15:00, 15:00 sampai 23:00, dan 23:00 sampai 7:00. Putar shift malam per minggu, dan beri hari libur setelah shift malam terakhir.",
          "Isi pola itu di Minggu 1, lalu salin jamnya ke minggu berikutnya dan geser satu baris supaya setiap orang bergantian.",
        ],
      },
      {
        h2: "Yang harus Anda periksa sendiri, dan kapan ganti alat",
        body: [
          "File ini tidak mengenal aturan ketenagakerjaan. File ini tidak memberi peringatan soal waktu istirahat antar shift, batas jam per minggu, atau upah lembur. Periksa sendiri sebelum jadwal dibagikan.",
          "Ganti alat kalau tukar shift hanya lewat WhatsApp dan tidak pernah masuk ke file, kalau karyawan bekerja di beberapa outlet, atau kalau jam kerja diketik ulang untuk gaji. Aplikasi jadwal siap pakai cukup untuk sebagian besar bisnis. Sistem jadwal custom masuk akal kalau pekerjaan, kendaraan, atau keahlian menentukan siapa bekerja di mana.",
          "Jadwal shift menunjukkan rencana. Untuk mencatat jam yang benar-benar dikerjakan, pakai template timesheet Excel kami.",
          "Sebelum jadwal dibagikan, cek siapa yang cuti di template cuti karyawan Excel kami.",
          "Untuk mengetahui siapa bisa menggantikan siapa sebelum mengisi jadwal, pakai template matriks kompetensi Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Bisakah lebih dari 30 karyawan?", a: "Bisa. Salin baris terakhir ke bawah di sheet Karyawan, di setiap minggu, dan di Total. Di atas 50 orang, aplikasi jadwal lebih menghemat waktu." },
      { q: "Bagaimana membuat jadwal bulan berikutnya?", a: "Simpan salinan, kosongkan jam di empat minggu, lalu isi tanggal Senin yang baru di Minggu 1. Nama dan jam kontrak tetap ada." },
      { q: "Bisakah karyawan melihat jadwal di HP?", a: "Bisa, kalau file dibuka di Google Sheets dan dibagikan sebagai 'hanya lihat'. Hapus dulu kolom biaya per jam, karena kolom itu menunjukkan biaya setiap orang." },
      { q: "Bisakah dicetak?", a: "Bisa. Setiap minggu pas di lebar satu halaman A4 mendatar." },
    ],
  },

  "cash-book-template": {
    navLabel: "Buku kas Excel",
    seoTitle: "Buku kas Excel gratis dan otomatis: masuk, keluar, saldo · PRIONATION",
    metaDescription:
      "Download buku kas Excel gratis dan otomatis: uang masuk, uang keluar, saldo setiap baris, total per bulan dan per kategori. Untuk pembukuan UMKM sederhana.",
    badge: "Template · Kas",
    tldr: "File gratis ini mencatat uang masuk dan keluar baris demi baris, dan saldonya dihitung otomatis. Total per bulan dan per kategori juga otomatis. Muat 1.500 transaksi, sekitar empat per hari selama setahun.",
    h1: "Buku kas Excel otomatis: pembukuan sederhana untuk usaha kecil",
    intro: ["Anda tidak perlu ilmu akuntansi untuk tahu ke mana uang pergi. Cukup satu baris per transaksi, ditulis di hari yang sama, dan total yang bisa dipercaya."],
    sections: [
      {
        h2: "Isi buku kas Excel",
        body: ["Satu sheet untuk diisi, dua sheet yang menghitung."],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Transaksi", "Tanggal, keterangan, kategori, cara bayar, masuk atau keluar", "Saldo setelah setiap baris"],
            ["Bulanan", "Saldo awal dan tahun", "Masuk, keluar, dan selisih per bulan serta setahun"],
            ["Kategori", "Nama kategori Anda, sampai 20", "Total setiap kategori selama setahun"],
          ],
        },
      },
      {
        h2: "Cara mengisi buku kas harian",
        body: [
          "Pertama, isi saldo awal di sheet Bulanan: uang yang ada hari ini, di laci kas atau di rekening.",
          "Lalu tulis satu baris per transaksi, di hari yang sama. Isi Masuk atau Keluar, jangan keduanya. Untuk warung atau toko, cukup satu baris penjualan per hari untuk setiap cara bayar: tunai, QRIS, transfer.",
          "Saat tutup, hitung uang di laci. Kalau berbeda dengan saldo, cari baris yang kurang malam itu juga. Seminggu kemudian tidak ada yang ingat.",
        ],
      },
      {
        h2: "Rumus saldo otomatis di Excel",
        body: [
          "Saldo = saldo awal + total masuk sampai baris ini − total keluar sampai baris ini. Di Excel: =Bulanan!$B$4+SUM(E$5:E5)-SUM(F$5:F5). Tanda dolar menahan baris pertama, jadi rumus bisa disalin ke bawah.",
          "Total per bulan memakai SUMIFS dengan dua tanggal: mulai tanggal 1 bulan itu, dan sebelum tanggal 1 bulan berikutnya.",
        ],
      },
      {
        h2: "Yang tidak bisa dilakukan buku kas",
        body: [
          "Buku kas menunjukkan arus uang, bukan laba. Barang yang dibeli hari ini mungkin baru terjual bulan depan. Untuk laporan pajak atau pinjaman bank, tanyakan ke akuntan laporan apa yang diperlukan.",
          "Buku kas juga tidak tahu untung per produk. Kalau Anda perlu melihat penjualan, stok, dan modal sekaligus, Anda butuh kasir yang terhubung dengan stok. Panduan kami tentang aplikasi kasir dan stok untuk kafe menjelaskan caranya.",
          "Buku kas menunjukkan yang sudah terjadi. Untuk melihat dua belas bulan ke depan, pakai template cash flow Excel kami.",
          "Kalau karyawan memakai uang sendiri dulu, kumpulkan struknya di template laporan pengeluaran Excel kami, bukan di buku kas.",
          "Di akhir bulan, cocokkan buku kas dengan bank memakai template rekonsiliasi bank Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apakah buku kas ini cocok untuk warung dan UMKM?", a: "Ya, untuk mencatat uang masuk dan keluar setiap hari. Satu baris penjualan per hari dan satu baris per belanja sudah cukup untuk melihat bulan mana yang untung." },
      { q: "Apa beda buku kas dan laporan laba rugi?", a: "Buku kas mencatat kapan uang bergerak. Laba rugi menghitung pendapatan dikurangi biaya dalam satu periode, termasuk yang belum dibayar. Buku kas adalah bahan untuk membuatnya." },
      { q: "Bagaimana memulai tahun baru?", a: "Simpan salinan, hapus transaksi, ganti tahun di sheet Bulanan, lalu isi saldo akhir tahun lalu sebagai saldo awal." },
      { q: "Bisakah dipakai di HP?", a: "Bisa, lewat aplikasi Google Sheets atau Excel. Mengisi satu baris per hari di HP cukup nyaman, tetapi ringkasannya lebih enak dibaca di laptop." },
    ],
  },

  // batch 3.34.0
  "purchase-order-template": {
    navLabel: "Template purchase order",
    seoTitle: "Template purchase order (PO) Excel gratis · PRIONATION",
    metaDescription:
      "Template purchase order Excel gratis: PO siap cetak atau PDF, daftar pemasok, serta catatan barang yang terlambat atau baru datang sebagian. Tanpa email.",
    badge: "Template · Pembelian",
    tldr: "File gratis ini mencetak PO dan mencatat kelanjutannya. Setiap pesanan ditulis satu kali: halaman cetak terisi dari nomornya, dan daftar PO menunjukkan mana yang sudah datang, mana yang terlambat, dan total belanja ke setiap pemasok. Muat 300 PO dan 900 baris barang.",
    h1: "Template purchase order Excel gratis dengan catatan penerimaan barang",
    intro: ["Kebanyakan template PO hanya halaman yang rapi. Seminggu kemudian tidak ada yang tahu pesanan mana yang sudah lengkap. Di file ini, halaman cetak dan catatannya ada di satu tempat."],
    sections: [
      {
        h2: "Isi template purchase order",
        body: [
          "Empat sheet yang terhubung lewat nomor PO.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["PO siap cetak", "Nomor PO", "Pemasok, alamat, sampai 20 baris, PPN, dan total"],
            ["Daftar PO", "Nomor, pemasok, tanggal, perkiraan tiba, PPN", "Total, persentase diterima, dan status"],
            ["Rincian", "Barang, jumlah, harga satuan, jumlah diterima", "Total setiap baris"],
            ["Pemasok", "Nama, alamat, email", "Total pesanan ke setiap pemasok"],
          ],
        },
      },
      {
        h2: "Cara membuat PO di Excel",
        body: [
          "Tambahkan pemasok satu kali. Di Daftar PO, ambil nomor berikutnya, pilih pemasok, dan isi perkiraan tanggal tiba.",
          "Di Rincian, tulis satu baris per barang dengan nomor itu: uraian, jumlah, dan harga sebelum PPN. Lalu buka PO siap cetak, pilih nomornya di sel B4, dan simpan sebagai PDF.",
          "Kirim lewat email atau WhatsApp dan minta pemasok mengonfirmasi harga serta tanggal secara tertulis. PO baru melindungi Anda kalau kedua pihak setuju.",
        ],
      },
      {
        h2: "Mencatat barang yang datang",
        body: [
          "Saat barang tiba, hitung dulu sebelum tanda tangan surat jalan, lalu isi jumlah diterima di Rincian. Di contoh, baru 12 dari 20 kantong kopi yang datang, jadi PO-002 berstatus Diterima sebagian.",
          "Status berubah menjadi Terlambat kalau tanggalnya lewat dan belum ada barang yang datang. Setiap Senin, urutkan menurut status dan hubungi pemasok itu lebih dulu.",
          "Cocokkan tagihan dengan PO, bukan dengan ingatan. Tiga hal harus sama: jumlah dipesan, jumlah diterima, dan harga yang disepakati.",
        ],
      },
      {
        h2: "Kapan Excel tidak cukup lagi",
        body: [
          "File ini pas kalau hanya satu orang yang membeli. Mulai berisiko saat beberapa orang memesan tanpa saling tahu, saat pembelian di atas jumlah tertentu harus disetujui, atau saat stok harus langsung bertambah ketika barang datang.",
          "Di titik itu, cari sistem yang menyatukan pesanan, penerimaan, dan stok. Halaman kami tentang sistem inventory custom dimulai dari aplikasi siap pakai dan harganya.",
          "Untuk mesin dan kendaraan yang sudah Anda miliki, template jadwal maintenance Excel kami menunjukkan mana yang perlu diservis berikutnya.",
          "Untuk memilih supplier sebelum memesan, pakai template perbandingan vendor kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja isi purchase order?", a: "Nomor unik, tanggal, data perusahaan dan pemasok, daftar barang dengan jumlah dan harga, PPN, total, alamat dan tanggal kirim, serta nama yang menyetujui." },
      { q: "Apa bedanya PO dan invoice?", a: "PO dikirim pembeli untuk memesan. Invoice dikirim pemasok untuk menagih. Mencantumkan nomor PO di invoice membuat kesalahan mudah terlihat." },
      { q: "Bisa menambahkan logo?", a: "Bisa. Di Excel, pilih Insert lalu Pictures, dan letakkan di bagian atas sheet PO siap cetak." },
      { q: "Bagaimana kalau tidak kena PPN?", a: "Isi 0% di kolom PPN untuk PO itu. Totalnya akan sama dengan jumlah sebelum pajak." },
    ],
  },

  "quote-template": {
    navLabel: "Template penawaran harga",
    seoTitle: "Template penawaran harga Excel gratis + pengingat · PRIONATION",
    metaDescription:
      "Template surat penawaran harga Excel gratis: siap cetak atau PDF, PPN dan total dihitung otomatis, plus daftar pelanggan yang perlu dihubungi lagi.",
    badge: "Template · Penawaran",
    tldr: "File gratis ini membuat surat penawaran harga dan mengingatkan Anda untuk menindaklanjutinya. Tulis rinciannya satu kali, pilih nomornya, dan halaman cetak terisi lengkap dengan PPN dan total. Setelah tujuh hari tanpa jawaban, statusnya berubah. Ringkasan menunjukkan berapa yang Anda menangkan.",
    h1: "Template penawaran harga Excel gratis, lengkap dengan pengingat",
    intro: ["Membuat penawaran baru setengah pekerjaan. Setengah lagi adalah menghubungi pelanggan di waktu yang tepat, dan di situlah banyak usaha kecil kehilangan pesanan."],
    sections: [
      {
        h2: "Isi template penawaran harga",
        body: [
          "Lima sheet yang terhubung lewat nomor penawaran.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Penawaran siap cetak", "Nomor penawaran dan syarat Anda", "Pelanggan, rincian, PPN, total, dan masa berlaku"],
            ["Penawaran", "Nomor, pelanggan, tanggal, masa berlaku, PPN, jawaban", "Total dan status"],
            ["Rincian", "Uraian, jumlah, harga satuan", "Total setiap baris"],
            ["Pelanggan", "Nama, alamat, email", "Total penawaran ke setiap pelanggan"],
            ["Ringkasan", "Tidak ada", "Jumlah dan nilai per status, persentase yang diterima"],
          ],
        },
      },
      {
        h2: "Cara membuat penawaran harga di Excel",
        body: [
          "Isi data perusahaan satu kali di sebelah kanan halaman cetak. Tambahkan pelanggan, ambil nomor berikutnya, dan tentukan masa berlaku harga, misalnya 30 hari.",
          "Tulis satu baris per pekerjaan atau barang. 'Pemasangan, setengah hari' lebih jelas daripada 'Jasa', dan pelanggan yang paham isi baris jarang menawarnya.",
          "Pilih nomor di Penawaran siap cetak, tambahkan syarat pembayaran dan uang muka, lalu simpan sebagai PDF. Kirim PDF-nya, jangan file Excel, supaya angkanya tidak bisa diubah.",
        ],
      },
      {
        h2: "Menindaklanjuti tanpa mengganggu",
        body: [
          "Statusnya berubah sendiri: Terkirim, lalu Perlu ditindaklanjuti setelah tujuh hari, lalu Kedaluwarsa. Saat pelanggan menjawab, pilih Diterima atau Ditolak.",
          "Telepon atau kirim pesan pribadi. Ajukan satu pertanyaan terbuka, misalnya 'Apa yang masih perlu dipertimbangkan?'. Harga terlalu tinggi, jadwal tidak cocok, dan rincian yang kurang jelas butuh jawaban yang berbeda.",
          "Catat alasan setiap penolakan. Setelah dua puluh penawaran, polanya terlihat, dan sering kali bukan soal harga.",
        ],
      },
      {
        h2: "Kapan butuh alat khusus",
        body: [
          "File ini cukup untuk satu orang dengan beberapa penawaran per minggu. Tidak cukup lagi kalau beberapa sales memakai harga berbeda, pelanggan ingin menyetujui secara online, atau penawaran yang disetujui harus diketik ulang menjadi pesanan dan invoice.",
          "Bandingkan dulu aplikasi penawaran dan CRM yang sudah ada. Kalau aturan harga Anda tidak cocok dengan semuanya, baca halaman kami tentang CRM custom.",
          "Kalau Anda belum yakin dengan harganya, hitung dulu dengan template hitung harga jual Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja isi surat penawaran harga?", a: "Nomor, tanggal, data Anda dan pelanggan, rincian barang atau jasa, harga satuan, PPN, total, masa berlaku, syarat pembayaran, dan tempat tanda tangan." },
      { q: "Apa bedanya penawaran dan estimasi?", a: "Penawaran adalah harga tetap untuk pekerjaan yang jelas. Estimasi adalah perkiraan yang masih bisa berubah. Tulis dengan jelas mana yang Anda kirim." },
      { q: "Bagaimana memberi nomor penawaran?", a: "Pakai urutan sederhana tanpa duplikat, misalnya PH-2027-001. Jangan mengubahnya setelah dikirim karena nomor itu menghubungkan semua sheet." },
      { q: "Berapa baris dalam satu penawaran?", a: "Halaman cetak menampilkan 20 baris. Kalau lebih, gabungkan barang kecil atau buat dua penawaran." },
    ],
  },

  "timesheet-template": {
    navLabel: "Template timesheet",
    seoTitle: "Template timesheet karyawan Excel gratis · PRIONATION",
    metaDescription:
      "Template timesheet karyawan Excel gratis: jam mulai, selesai, dan istirahat, dengan total jam per orang, per bulan, dan per proyek. Tanpa daftar.",
    badge: "Template · Jam kerja",
    tldr: "File gratis ini mencatat jam kerja dan menjumlahkannya dengan tiga cara: per orang, per bulan, dan per proyek. Isi jam mulai, selesai, dan istirahat; hitungannya otomatis, juga lewat tengah malam. Proyek menjadi oranye saat 80% jam rencana terpakai. Muat 2.500 baris untuk 40 orang.",
    h1: "Template timesheet Excel gratis: jam kerja per karyawan, bulan, dan proyek",
    intro: ["Jam kerja yang ditulis hari Jumat dari ingatan biasanya sudah salah. Timesheet yang baik cukup singkat untuk diisi hari itu juga, dan memberi Anda informasi yang berguna."],
    sections: [
      {
        h2: "Isi template timesheet",
        body: [
          "Satu sheet untuk diisi setiap hari, tiga sheet yang menjumlahkan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Jam kerja", "Tanggal, nama, proyek, mulai, selesai, istirahat", "Jam di setiap baris"],
            ["Proyek", "Nama proyek dan jam rencana", "Jam terpakai, sisa, dan persentase"],
            ["Karyawan", "Nama dan biaya per jam", "Total jam dan biaya"],
            ["Bulanan", "Tahun", "Jam setiap orang per bulan"],
          ],
        },
      },
      {
        h2: "Cara mengisinya",
        body: [
          "Mulai dari daftar karyawan dan proyek. Setelah itu nama dipilih dari daftar, jadi 'Toko Melati' dan 'Tk Melati' tidak menjadi dua proyek berbeda.",
          "Tulis satu baris per periode kerja. Orang yang pindah proyek setelah makan siang mendapat dua baris. Kerja dari 20:00 sampai 02:00 dengan istirahat 30 menit dihitung 5,5 jam.",
          "Buat proyek bernama 'Kantor' untuk membuat penawaran, perjalanan, dan beres-beres. Tanpa itu, jam yang tidak ditagih tidak terlihat, padahal sering kali itulah penyebab bulan yang sibuk tidak menghasilkan.",
        ],
      },
      {
        h2: "Yang bisa dibaca dari totalnya",
        body: [
          "Di contoh, Toko Melati sudah memakai 16 dari 40 jam rencana. Kalau pekerjaannya sudah setengah jadi, semuanya baik. Kalau baru seperempat, bicarakan dengan pelanggan sekarang, bukan di akhir.",
          "Isi biaya per jam yang sebenarnya di sheet Karyawan: gaji ditambah tunjangan dan iuran yang Anda bayar, dibagi jam kerja sebulan. File akan menunjukkan total biaya jam setiap orang.",
          "Setiap awal bulan, baca sheet Bulanan dengan satu pertanyaan: siapa yang bekerja jauh lebih banyak dari yang lain, dan kenapa?",
        ],
      },
      {
        h2: "Batas timesheet di Excel",
        body: [
          "File ini tidak menghitung upah lembur, hari libur, atau aturan istirahat, dan baris lama masih bisa diubah. Cek catatan apa yang wajib disimpan perusahaan menurut aturan ketenagakerjaan.",
          "Kalau tim bekerja di beberapa lokasi, sering lupa mengisi, atau perlu absen dari HP, aplikasi absensi lebih cocok. Kalau jam kerja harus terhubung ke jadwal, proyek, dan invoice, pertimbangkan sistem yang dibangun mengikuti alur itu.",
          "Kalau Anda juga perlu biaya material, subkontraktor, dan margin per proyek, pakai template laporan proyek Excel kami.",
          "Untuk mengubah jam itu menjadi biaya setahun, pakai kalkulator biaya kerja manual kami.",
        ],
      },
    ],
    faq: [
      { q: "Bagaimana menghitung jam kerja di Excel?", a: "Kurangi jam selesai dengan jam mulai, kalikan 24, lalu kurangi istirahat. Kalau lewat tengah malam, tambahkan satu hari ke jam selesai. Template ini melakukan keduanya." },
      { q: "Apa bedanya timesheet dan absensi?", a: "Absensi mencatat hadir atau tidak. Timesheet mencatat berapa jam dipakai dan untuk pekerjaan apa." },
      { q: "Bisa untuk menghitung gaji?", a: "Bisa sebagai dasar: file ini memberi jam per orang per bulan. Tarif, lembur, dan potongan tetap Anda hitung sendiri." },
      { q: "Bagaimana memulai tahun baru?", a: "Simpan salinan, hapus baris di Jam kerja, dan ganti tahun di sheet Bulanan. Daftar karyawan dan proyek tetap ada." },
    ],
  },

  "job-cost-tracker-template": {
    navLabel: "Template laporan proyek",
    seoTitle: "Template laporan proyek Excel gratis + jadwal · PRIONATION",
    metaDescription:
      "Template laporan proyek Excel gratis: anggaran biaya, biaya terpakai, progres, perkiraan margin, dan jadwal pekerjaan per minggu untuk kontraktor.",
    badge: "Template · Proyek",
    tldr: "File gratis ini mengikuti setiap proyek dari nilai kontrak sampai margin akhir. Anda mencatat biaya dan progres; file memperkirakan biaya akhir dan memberi peringatan sebelum anggaran habis, bukan sesudahnya. Jadwal menggambar pekerjaan per minggu. Muat 60 proyek, 1.500 biaya, dan 400 pekerjaan.",
    h1: "Template laporan proyek Excel gratis: anggaran, progres, margin, dan jadwal",
    intro: ["Banyak usaha baru tahu proyeknya untung atau rugi setelah pembayaran terakhir. Saat itu tidak ada yang bisa diubah. File ini bertanya saat proyek masih berjalan: dengan laju seperti ini, berapa biaya akhirnya?"],
    sections: [
      {
        h2: "Isi template laporan proyek",
        body: [
          "Empat sheet yang terhubung lewat kode proyek.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Proyek", "Kode, pelanggan, nilai kontrak, anggaran biaya", "Terpakai, progres, perkiraan biaya akhir, margin, status"],
            ["Biaya", "Tanggal, proyek, kategori, pemasok, jumlah", "Tidak ada: ini catatan Anda"],
            ["Pekerjaan", "Pekerjaan, siapa, mulai, hari kerja, progres", "Tanggal selesai, hari tercapai, status"],
            ["Jadwal", "Hari Senin pertama", "Satu batang per pekerjaan selama 20 minggu"],
          ],
        },
      },
      {
        h2: "Angka yang memberi peringatan lebih awal",
        body: [
          "Lihat contohnya. Renovasi toko dianggarkan Rp 95 juta dan baru terpakai Rp 64 juta, jadi terlihat aman. Tetapi pekerjaannya baru 65% selesai. Dengan laju ini biayanya akan menjadi 64 ÷ 0,65, sekitar Rp 98,5 juta: lewat anggaran, dan masih ada waktu untuk bertindak.",
          "Statusnya menulis 'Akan lewat' berwarna oranye jauh sebelum 'Lewat anggaran' berwarna merah.",
          "Ini lampu peringatan, bukan ramalan yang pasti. Material yang dibeli di hari pertama membuat minggu-minggu awal terlihat lebih buruk.",
        ],
      },
      {
        h2: "Memulai proyek pertama",
        body: [
          "Mulai dari proyek yang sedang berjalan. Isi nilai kontrak sebelum PPN dan anggaran biaya, termasuk tenaga kerja. Kalau Anda punya RAB, pakai totalnya sebagai anggaran.",
          "Bagi menjadi lima sampai sepuluh pekerjaan. Untuk setiap pekerjaan, isi tanggal mulai dan jumlah hari kerja. Tanggal selesai melewati Sabtu dan Minggu, tetapi tidak melewati hari libur nasional.",
          "Setiap Jumat, masukkan nota minggu itu, upah harian, dan progres setiap pekerjaan. Lima belas menit cukup kalau rutin.",
        ],
      },
      {
        h2: "Kapan perlu lebih dari Excel",
        body: [
          "Satu orang bisa mengelola beberapa proyek di file ini. Menjadi sulit saat tukang perlu melihat jadwal di HP, belanja dilakukan di lapangan, atau jam yang sama diketik untuk jadwal, upah, dan tagihan.",
          "Coba dulu aplikasi manajemen proyek yang sudah ada. Kalau cara kerja Anda tidak cocok, lihat apa yang bisa dilakukan sistem penjadwalan yang dibangun untuk perusahaan Anda.",
          "Kalau satu tugas harus menunggu tugas lain, template Gantt chart Excel kami menghubungkannya dan menggeser tanggalnya.",
          "Kalau margin turun di beberapa proyek berturut-turut, tulis apa yang akan berubah di template action plan Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa bedanya dengan RAB?", a: "RAB adalah rencana biaya sebelum proyek dimulai. File ini membandingkan rencana itu dengan biaya nyata selama proyek berjalan." },
      { q: "Apakah ada kurva S?", a: "Tidak. Progres dihitung per proyek dari jumlah hari pekerjaan. Jadwal menampilkan batang per minggu, bukan kurva." },
      { q: "Apakah jam kerja saya sendiri dihitung?", a: "Sebaiknya ya, seharga upah orang yang akan menggantikan Anda. Tanpa itu, proyek bisa terlihat untung hanya karena Anda bekerja gratis." },
      { q: "Bisa untuk proyek selain bangunan?", a: "Bisa. Ganti nama kategori biaya. File ini cocok untuk acara, instalasi, perbaikan, desain, atau proyek IT." },
    ],
  },

  "maintenance-log-template": {
    navLabel: "Template jadwal maintenance",
    seoTitle: "Template jadwal maintenance Excel gratis · PRIONATION",
    metaDescription:
      "Template jadwal maintenance mesin dan kendaraan Excel gratis: servis berikutnya menurut tanggal atau km, status terlambat, riwayat, dan biaya per alat.",
    badge: "Template · Perawatan",
    tldr: "File gratis ini memberi tahu mesin atau kendaraan mana yang perlu diservis berikutnya. Catat setiap servis dengan tanggal dan angka meterannya. File menghitung tanggal berikutnya, sisa jarak, dan biaya tahun ini. Muat 150 alat dan 1.500 catatan.",
    h1: "Template jadwal maintenance mesin dan kendaraan Excel gratis",
    intro: ["Mesin jarang rusak di waktu yang tepat. Catatan sederhana tidak mencegah semua kerusakan, tetapi mencegah yang terjadi karena servisnya terlupa."],
    sections: [
      {
        h2: "Isi template maintenance",
        body: [
          "Dua sheet: apa yang Anda miliki, dan apa yang sudah dikerjakan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Alat", "Kode, nama, lokasi, servis setiap berapa hari atau km", "Servis terakhir dan berikutnya, sisa jarak, status, biaya tahun ini"],
            ["Catatan", "Tanggal, kode, jenis, angka meteran, pekerjaan, biaya", "Tidak ada: ini riwayat Anda"],
          ],
        },
      },
      {
        h2: "Cara servis berikutnya dihitung",
        body: [
          "Tanggal berikutnya adalah servis terakhir ditambah jarak hari yang Anda isi. Untuk kendaraan dan mesin yang punya meteran, file juga memakai kilometer atau jam pakai. Yang tercapai lebih dulu menentukan statusnya.",
          "Di contoh, mobil pikap diservis pada 9 Maret di 48.200 km, dengan servis setiap 10.000 km atau 180 hari. Catatan perbaikan terakhir menulis 56.900 km, jadi sisanya 1.300 km. Tetapi 180 harinya sudah lewat sejak September, sehingga statusnya Terlambat.",
          "Oranye berarti servis dalam 30 hari, atau sisa jarak kurang dari 10%. Merah berarti terlambat.",
        ],
      },
      {
        h2: "Menyiapkannya dalam satu sore",
        body: [
          "Berkeliling dengan HP dan foto setiap pelat nama mesin. Beri kode pendek seperti V-01 atau M-02, lalu tulis di alatnya dengan spidol.",
          "Ambil jarak servis dari buku manual. Kalau hilang, biasanya ada di situs mereknya. Tambahkan juga AC, genset, dan APAR dengan jadwalnya sendiri. Untuk uji KIR kendaraan, buat baris terpisah.",
          "Catat setiap kunjungan teknisi, termasuk perbaikan kecil. Setelah setahun, kolom biaya menunjukkan mesin mana yang lebih baik diganti.",
        ],
      },
      {
        h2: "Kapan Excel tidak cukup lagi",
        body: [
          "Catatan di Excel bergantung pada orang yang membukanya. File tidak mengirim pesan saat tanggalnya tiba, dan teknisi di lapangan sulit menambahkan foto.",
          "Kalau Anda merawat alat milik pelanggan atau punya beberapa teknisi, lihat aplikasi maintenance. Kalau suku cadang, stok, dan kunjungan harus terhubung, baca halaman kami tentang sistem inventory custom.",
          "Untuk tahu harga setiap mesin dan siapa yang memegangnya, simpan template inventaris barang Excel kami di samping catatan ini.",
          "Untuk menyerahkan perbaikan kepada teknisi dan mendapat tanda tangan, pakai template work order Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja yang dicatat dalam maintenance?", a: "Tanggal, alat, jenis pekerjaan, apa yang dikerjakan, siapa, biaya, dan angka meteran kalau ada. Tambahkan jam berhenti kalau kerusakan menghentikan produksi." },
      { q: "Bisa untuk kendaraan operasional?", a: "Bisa, untuk armada kecil. Satu baris per kendaraan, dan catat kilometer setiap isi bensin atau perbaikan." },
      { q: "Apa itu preventive maintenance?", a: "Servis pada jarak waktu yang direncanakan, sebelum rusak. Menunggu sampai rusak sering lebih mahal karena pekerjaan lain ikut berhenti." },
      { q: "Apakah file ini mengirim pengingat?", a: "Tidak. Excel tidak bisa melakukannya sendiri. Pasang pengingat mingguan di kalender HP untuk membuka file dan mengurutkan menurut status." },
    ],
  },

  "cash-flow-forecast-template": {
    navLabel: "Template cash flow",
    seoTitle: "Template cash flow Excel gratis: proyeksi 12 bulan · PRIONATION",
    metaDescription:
      "Template cash flow Excel gratis untuk 12 bulan: memperhitungkan pelanggan yang telat bayar, saldo terendah, bulan rawan, dan tes penjualan turun.",
    badge: "Template · Arus kas",
    tldr: "File gratis ini menunjukkan berapa uang yang tersisa di akhir setiap bulan selama dua belas bulan ke depan. Pelanggan yang telat bayar ikut dihitung, bulan yang kekurangan uang diberi tanda, dan hitungan diulang dengan penjualan lebih rendah. Anda bisa bertindak sebelum uangnya habis.",
    h1: "Template cash flow Excel gratis: proyeksi arus kas 12 bulan",
    intro: ["Usaha yang untung tetap bisa kehabisan uang. Itu terjadi saat pelanggan membayar 60 hari kemudian sedangkan gaji keluar setiap bulan. Proyeksi cash flow menunjukkan lubangnya selagi masih bisa diatasi."],
    sections: [
      {
        h2: "Isi template cash flow",
        body: [
          "Dua sheet: asumsi Anda dan dua belas bulan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung otomatis"],
          rows: [
            ["Pengaturan", "Bulan pertama, saldo bank, kecepatan pelanggan membayar, saldo minimum", "Saldo terendah setahun, bulannya, dan dana yang perlu dicari"],
            ["Proyeksi", "Penjualan, uang masuk lain, sepuluh jenis biaya", "Uang diterima, total masuk dan keluar, saldo, peringatan"],
          ],
        },
      },
      {
        h2: "Cara membuat proyeksi cash flow",
        body: [
          "Mulai dari saldo bank pada tanggal 1. Lalu lihat invoice tahun lalu: berapa persen dibayar di bulan yang sama, sebulan kemudian, dua bulan kemudian? Isi persentasenya di Pengaturan.",
          "Isi penjualan di bulan penagihan. File memindahkan uangnya ke bulan saat diterima.",
          "Isi biaya di bulan uang benar-benar keluar. Sewa setahun masuk di satu bulan, THR di bulan pembayarannya, dan cicilan pinjaman dihitung penuh termasuk pokoknya.",
        ],
      },
      {
        h2: "Membaca hasilnya",
        body: [
          "Di contoh, tahun dimulai dengan Rp 90 juta di bank dan saldo minimum Rp 50 juta. Saldo aman sampai April, lalu turun ke Rp 37,5 juta di bulan Mei saat ada pembelian alat. Menunda pembelian itu beberapa bulan, atau mencicilnya, sudah menyelesaikan masalah.",
          "Baris terakhir mengulang satu tahun dengan penjualan 20% lebih rendah dan biaya yang sama. Di contoh, saldonya minus mulai Maret. Tentu Anda akan mengurangi biaya, tetapi baris ini menunjukkan berapa lama waktu Anda untuk bertindak.",
          "Dana yang perlu dicari di Pengaturan adalah angka untuk dibicarakan dengan bank atau pemodal, sebelum Anda membutuhkannya.",
        ],
      },
      {
        h2: "Menjaganya tetap berguna",
        body: [
          "Sebulan sekali, ganti proyeksi dengan angka nyata dan periksa lagi tiga bulan berikutnya. Sepuluh menit sebulan lebih berharga daripada file sempurna yang dibuat sekali saja.",
          "Kalau mengumpulkan angkanya lebih lama daripada membacanya, masalahnya bukan lagi template. Invoice, pesanan, dan pembayaran ada di tempat berbeda, dan menghubungkannya menghemat waktu setiap bulan.",
          "Berencana meminjam? Template cicilan pinjaman Excel kami memberi angka cicilan untuk dimasukkan di sini, dan template BEP Excel kami menunjukkan omzet yang dibutuhkan untuk membayarnya.",
          "Untuk membandingkan rencana dengan biaya sebenarnya, pakai template anggaran perusahaan kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa bedanya laba dan cash flow?", a: "Laba membandingkan penjualan dan biaya, kapan pun dibayar. Cash flow mengikuti uang yang masuk dan keluar. Usaha bisa untung tetapi tidak mampu membayar gaji." },
      { q: "Apa bedanya dengan buku kas?", a: "Buku kas mencatat yang sudah terjadi. Cash flow ini memperkirakan yang akan terjadi. Pakai buku kas untuk mengisi angka nyatanya." },
      { q: "Berapa bulan ke depan yang ideal?", a: "Dua belas bulan untuk gambaran besar, tiga bulan untuk rincian. Lebih jauh dari itu, tebakan lebih banyak daripada fakta." },
      { q: "Apakah PPN dihitung?", a: "Ya. Isi jumlah termasuk PPN karena itulah uang yang bergerak, lalu isi PPN yang disetor sebagai biaya tersendiri." },
    ],
  },

  // batch 3.35.0
  "invoice-template": {
    navLabel: "Contoh invoice",
    seoTitle: "Contoh invoice Excel gratis dengan daftar yang belum lunas · PRIONATION",
    metaDescription:
      "Contoh invoice Excel gratis: pilih nomor, cetak atau simpan sebagai PDF, dan lihat invoice mana yang lunas, dibayar sebagian, atau terlambat. Tanpa email.",
    badge: "Template · Penagihan",
    tldr: "File gratis ini membuat invoice dan menyimpan semuanya. Tulis rinciannya satu kali, pilih nomor invoice, lalu halaman cetak terisi dengan PPN, total, dan sisa tagihan. Daftarnya menunjukkan mana yang lunas, dibayar sebagian, atau terlambat. Muat 300 invoice dan 1.200 baris rincian.",
    h1: "Contoh invoice Excel gratis, lengkap dengan catatan siapa yang sudah bayar",
    intro: ["Kebanyakan contoh invoice hanya satu halaman yang ditimpa terus. Beberapa bulan kemudian ada empat puluh file, dan tidak ada yang tahu siapa yang belum membayar. Di sini semua invoice tetap dalam satu daftar."],
    sections: [
      {
        h2: "Apa isi contoh invoice ini?",
        body: [
          "Empat sheet kerja yang terhubung lewat nomor invoice.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Invoice siap cetak", "Nomor invoice, rekening bank Anda", "Pelanggan, sampai 20 baris, PPN, total, sisa tagihan"],
            ["Daftar invoice", "Nomor, pelanggan, tanggal, PPN, uang yang masuk", "Total dan status"],
            ["Rincian", "Uraian, jumlah, harga satuan", "Total setiap baris"],
            ["Pelanggan", "Nama, alamat, email", "Total yang sudah ditagih"],
          ],
        },
      },
      {
        h2: "Cara membuat invoice di Excel",
        body: [
          "Isi data perusahaan satu kali, di sisi kanan halaman cetak. Tambahkan pelanggan, lalu beri invoice nomor berikutnya, tanggal, dan jatuh temponya.",
          "Tulis satu baris per barang atau jasa. Buka Invoice siap cetak, pilih nomornya di sel B4, lalu simpan sebagai PDF. Kirim PDF-nya, bukan file Excel.",
          "Nomor harus berurutan. Kalau ada yang salah pada invoice yang sudah dikirim, jangan diubah: buat nota kredit dengan jumlah negatif.",
        ],
      },
      {
        h2: "Melihat siapa yang belum membayar",
        body: [
          "Saat uang masuk, tambahkan di Sudah dibayar. Di contoh, INV-003 bernilai Rp10.489.500 dan baru masuk Rp4.500.000, jadi statusnya Dibayar sebagian. INV-002 lewat jatuh tempo dan menjadi merah.",
          "Buka daftar ini setiap Senin dan hubungi yang merah lebih dulu. Pesan singkat dan sopan di minggu pertama lebih manjur daripada surat keras setelah dua bulan.",
          "Kalau Anda sudah membuat invoice di aplikasi lain dan hanya perlu memantau pembayaran, pakai template piutang kami.",
        ],
      },
      {
        h2: "Invoice Excel bukan faktur pajak",
        body: [
          "Pengusaha Kena Pajak wajib membuat faktur pajak elektronik lewat Coretax. Invoice dari Excel adalah surat tagihan dan tidak menggantikannya. Kalau Anda bukan PKP, isi PPN 0%.",
          "Angka 11% di contoh adalah beban PPN yang umum dipakai saat ini. Periksa tarif untuk barang atau jasa Anda di situs Ditjen Pajak atau tanyakan ke konsultan pajak.",
          "Kalau invoice sudah puluhan per minggu, aplikasi akuntansi lebih aman: nomornya terkunci dan pengingatnya otomatis. Sistem buatan sendiri baru masuk akal kalau invoice harus keluar langsung dari pesanan atau proyek Anda.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja yang harus ada di invoice?", a: "Nomor, tanggal, nama dan alamat kedua pihak, uraian barang atau jasa, jumlah, harga, pajak kalau ada, total, jatuh tempo, dan rekening untuk pembayaran." },
      { q: "Apa beda invoice dan kwitansi?", a: "Invoice meminta pembayaran. Kwitansi membuktikan bahwa uang sudah diterima. Buat kwitansi hanya setelah pembayaran benar-benar masuk." },
      { q: "Apakah nomornya otomatis?", a: "Tidak. Anda mengetik nomor berikutnya supaya urutannya tetap di tangan Anda. Satu seri per tahun, misalnya INV-2027-001, mudah diikuti." },
      { q: "Bisa dipakai di Google Sheets?", a: "Bisa. Unggah ke Google Drive dan buka dengan Google Sheets. Untuk PDF, pilih File, lalu Download." },
    ],
  },

  "delivery-note-template": {
    navLabel: "Surat jalan",
    seoTitle: "Template surat jalan Excel gratis siap cetak · PRIONATION",
    metaDescription:
      "Template surat jalan Excel gratis: cetak dan minta tanda tangan, bandingkan jumlah dipesan dan dikirim, lihat sisa kirim serta surat yang belum kembali.",
    badge: "Template · Pengiriman",
    tldr: "File gratis ini mencetak surat jalan dan mencatat semuanya. Isi jumlah dipesan dan jumlah yang dimuat; surat menunjukkan sisa yang masih harus dikirim. Saat lembar bertanda tangan kembali, isi tanggalnya. Yang belum ditandatangani tetap oranye. Muat 300 pengiriman dan 1.200 baris.",
    h1: "Template surat jalan Excel gratis, lengkap dengan sisa kirim",
    intro: ["Tugas surat jalan hanya satu: membuktikan apa yang sampai dan kapan. Itu hanya berguna kalau ditandatangani, dan kalau masih bisa ditemukan enam minggu kemudian saat pelanggan mempertanyakan tagihan."],
    sections: [
      {
        h2: "Apa isi template surat jalan ini?",
        body: [
          "Empat sheet kerja yang memakai nomor pengiriman yang sama.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Surat jalan siap cetak", "Nomor pengiriman", "Pelanggan, alamat, barang dikirim dan sisanya"],
            ["Pengiriman", "Nomor, pelanggan, tanggal, nomor pesanan, koli, tanggal tanda tangan", "Jumlah dan status"],
            ["Rincian", "Barang, jumlah dipesan, jumlah dikirim", "Sisa kirim"],
            ["Pelanggan", "Nama, alamat, email", "Total barang yang sudah dikirim"],
          ],
        },
      },
      {
        h2: "Cara membuat surat jalan",
        body: [
          "Buat suratnya saat barang dimuat, bukan dari daftar pesanan. Isi jumlah dipesan dan jumlah yang benar-benar masuk ke mobil. Kalau ada yang kurang, surat ini memberi tahu sebelum pelanggan.",
          "Cetak dua lembar. Satu untuk pelanggan, satu lagi kembali dengan nama, tanggal, dan tanda tangan.",
          "Harga tidak perlu ditulis di surat jalan. Orang yang menerima barang sering bukan orang yang membeli.",
        ],
      },
      {
        h2: "Setelah surat jalan kembali",
        body: [
          "Isi tanggalnya di Ditandatangani dan foto lembarnya hari itu juga. Beri nama foto sesuai nomor surat supaya cepat ditemukan.",
          "Di contoh, SJ-002 memuat dua rak yang dipesan, tetapi baru satu dikirim. Statusnya Diterima, masih kurang, dan tetap merah sampai sisanya dikirim.",
          "Kalau pelanggan menulis ada kardus rusak, catat dan jawab hari itu juga. Makin lama ditunda, makin sulit mencari tahu di mana rusaknya.",
        ],
      },
      {
        h2: "Kapan kertas mulai memperlambat",
        body: [
          "Kertas cukup untuk beberapa pengiriman sehari. Mulai berat kalau ada beberapa sopir, kalau kantor baru tahu di sore hari apa yang sudah sampai, atau kalau tagihan terlambat karena suratnya hilang.",
          "Aplikasi pengiriman memungkinkan pelanggan tanda tangan di ponsel. Kalau pengiriman juga harus memperbarui stok dan pesanan, baca halaman kami tentang sistem stok sesuai kebutuhan, yang membandingkan aplikasi jadi lebih dulu.",
          "Untuk ekspor, atau ekspedisi yang meminta berat dan ukuran, tambahkan template packing list Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa beda surat jalan dan invoice?", a: "Surat jalan mencatat barang yang diserahkan dan ditandatangani saat tiba. Invoice meminta pembayaran. Tulis nomor pesanan yang sama di keduanya supaya mudah dicocokkan." },
      { q: "Surat jalan dibuat berapa rangkap?", a: "Minimal dua: satu untuk penerima dan satu kembali ke pengirim. Banyak perusahaan menambah satu untuk gudang atau sopir." },
      { q: "Apa saja isi surat jalan?", a: "Nomor, tanggal, alamat kedua pihak, nomor pesanan, barang dan jumlahnya, jumlah koli, kendaraan, serta tempat untuk catatan, nama, dan tanda tangan." },
      { q: "Bagaimana kalau penerima menolak tanda tangan?", a: "Catat nama, jam, dan alasannya di lembar itu, foto barangnya di lokasi, lalu telepon pembeli sebelum mobil pergi." },
    ],
  },

  "expense-report-template": {
    navLabel: "Laporan pengeluaran",
    seoTitle: "Template laporan pengeluaran Excel gratis untuk kantor · PRIONATION",
    metaDescription:
      "Template laporan pengeluaran Excel gratis: struk, PPN, dan perjalanan dalam satu file, total per kategori dan karyawan, siap cetak dan ditandatangani.",
    badge: "Template · Pengeluaran",
    tldr: "File gratis ini mengumpulkan pengeluaran karyawan dan mengubahnya menjadi laporan siap tanda tangan. Satu struk satu baris; PPN dan nilai sebelum PPN dihitung. Pilih nama dan dua tanggal: laporan menjumlahkan kategori, perjalanan, dan yang masih harus diganti. Muat 1.000 struk dan 500 perjalanan.",
    h1: "Template laporan pengeluaran Excel gratis: struk, PPN, dan perjalanan",
    intro: ["Penggantian uang karyawan sering kacau karena hal sepele: struk hilang, perjalanan tidak dicatat, atau uang yang diganti dua kali. File ini dibuat untuk tiga masalah itu."],
    sections: [
      {
        h2: "Apa isi template ini?",
        body: [
          "Dua sheet untuk diisi, satu halaman cetak, dan satu daftar pengaturan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Pengeluaran", "Tanggal, nama, kategori, keperluan, jumlah, PPN", "Nilai PPN dan sebelum PPN"],
            ["Perjalanan", "Tanggal, nama, rute, jarak", "Jumlah sesuai tarif karyawan"],
            ["Laporan siap cetak", "Nama dan dua tanggal", "Total per kategori, perjalanan, dan yang harus diganti"],
            ["Daftar", "Karyawan, kategori, tarif per km", "Tidak ada: mengisi menu pilihan"],
          ],
        },
      },
      {
        h2: "Cara mengisi laporan pengeluaran",
        body: [
          "Catat setiap struk pada hari yang sama. Isi jumlah yang dibayar dan tarif PPN yang tercetak. Kalau tidak ada PPN, isi 0%.",
          "Tulis nomor baris di struknya, lalu foto. Sel oranye berarti nomornya belum diisi. Struk dari kertas termal cepat pudar, jadi fotonya penting.",
          "Untuk kendaraan pribadi, tulis rute dan keperluannya. 'Kunjungan klien, kantor ke Cimahi pulang pergi' menjawab pertanyaan sebelum ditanyakan.",
        ],
      },
      {
        h2: "Memeriksa dan mengganti uangnya",
        body: [
          "Di Laporan siap cetak, pilih nama dan bulannya. Di contoh, Ayu mengeluarkan Rp2.552.000 dan menempuh 84 km dengan tarif Rp3.000, jadi yang diganti Rp2.804.000.",
          "Karyawan tanda tangan, atasan tanda tangan, struk dilampirkan. Setelah ditransfer, pilih Ya di kolom Sudah diganti. Jumlah itu dikurangi dari laporan, sehingga tidak dibayar dua kali.",
          "Tarif per km di file hanya contoh. Tentukan tarif perusahaan sendiri dan tulis di aturan yang bisa dibaca semua orang.",
        ],
      },
      {
        h2: "Kapan perlu lebih dari Excel",
        body: [
          "File ini cocok untuk tim kecil. Aplikasi pengeluaran membaca struk dari foto dan meneruskannya ke akuntansi. Itu sepadan kalau seseorang menghabiskan setengah hari sebulan untuk mengetik ulang struk.",
          "Cari aplikasi jadi lebih dulu. Sistem khusus biasanya hanya perlu kalau pengeluaran harus ditagihkan lagi ke klien atau dihitung per proyek.",
        ],
      },
    ],
    faq: [
      { q: "Apa beda laporan pengeluaran dan buku kas?", a: "Laporan ini mencatat uang yang dibayar karyawan lebih dulu dan harus diganti. Buku kas mencatat uang kas perusahaan yang masuk dan keluar. Untuk itu, pakai buku kas Excel kami." },
      { q: "Bagaimana kalau struknya hilang?", a: "Minta salinan ke penjual. Kalau tidak bisa, buat pernyataan tertulis yang ditandatangani atasan, dan batasi jumlahnya dalam aturan perusahaan." },
      { q: "Bagaimana menghitung PPN dari struk?", a: "Bagi total dengan satu ditambah tarif, lalu kurangkan hasilnya dari total. File menghitungnya di setiap baris." },
      { q: "Bisa untuk uang muka perjalanan?", a: "Bisa dicatat, tetapi tidak dihitung otomatis. Kurangi sendiri uang muka dari jumlah yang harus diganti, dan tulis di laporan cetak." },
    ],
  },

  "leave-tracker-template": {
    navLabel: "Cuti karyawan",
    seoTitle: "Template cuti karyawan Excel 2027 gratis dengan sisa cuti · PRIONATION",
    metaDescription:
      "Template cuti karyawan Excel 2027 gratis: pengajuan, hari kerja tanpa hari libur, sisa cuti setiap orang, dan kalender siapa yang sedang cuti. Tanpa email.",
    badge: "Template · Karyawan",
    tldr: "File gratis ini mencatat cuti karyawan untuk 2027 atau tahun lain. Satu pengajuan satu baris: file menghitung hari kerja, melewati hari libur, dan menunjukkan berapa rekan yang sudah cuti. Sisa cuti dan kalender empat minggu terisi sendiri. Muat 40 karyawan dan 800 pengajuan.",
    h1: "Template cuti karyawan Excel 2027: pengajuan, sisa cuti, dan kalender",
    intro: ["Yang sulit bukan menghitung hari. Yang sulit adalah menjawab 'boleh cuti minggu itu?' tanpa membuka tiga kalender. File ini menaruh jawabannya di samping pengajuan."],
    sections: [
      {
        h2: "Apa isi template cuti ini?",
        body: [
          "Empat sheet. Anda paling sering bekerja di yang pertama.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Pengajuan", "Nama, jenis, hari pertama dan terakhir, jawaban Anda", "Hari kerja, status, orang lain yang cuti"],
            ["Saldo cuti", "Tahun, jatah, sisa tahun lalu", "Diambil, menunggu, sisa, hari sakit"],
            ["Kalender", "Satu hari Senin", "Siapa yang cuti selama empat minggu"],
            ["Hari libur", "Hari libur nasional dan cuti bersama", "Tidak ada: dikeluarkan dari hitungan"],
          ],
        },
      },
      {
        h2: "Menyiapkan file untuk 2027",
        body: [
          "Isi hari libur lebih dulu. Untuk 2027, pemerintah menetapkan 18 hari libur nasional dan 8 hari cuti bersama lewat SKB tiga menteri. Salin tanggalnya dari pengumuman resmi.",
          "Lalu isi jatah setiap orang. Undang-undang menetapkan cuti tahunan paling sedikit 12 hari kerja setelah bekerja 12 bulan terus-menerus. Perusahaan boleh memberi lebih.",
          "Tulis juga aturan Anda dalam satu paragraf: berapa hari sebelumnya harus mengajukan, berapa orang boleh cuti bersamaan, dan apakah cuti bersama memotong jatah tahunan.",
        ],
      },
      {
        h2: "Menjawab pengajuan",
        body: [
          "Tambahkan pengajuannya dan lihat Orang lain cuti sebelum menjawab. Di contoh, Bagus minta 7 sampai 13 Januari; Ayu dan Citra tidak masuk di sebagian tanggal itu, jadi angkanya 2.",
          "Pengajuan yang belum dijawab tetap oranye. Jawab cepat, terutama menjelang Lebaran, karena tiket mudik tidak menunggu.",
          "Kalender hanya menampilkan cuti yang disetujui. Cetak setiap Jumat dan tempel di tempat yang terlihat.",
        ],
      },
      {
        h2: "Yang tidak dihitung file ini",
        body: [
          "File menghitung hari penuh dari Senin sampai Jumat. Kalau Sabtu juga hari kerja, atau ada cuti setengah hari, rumusnya perlu disesuaikan. Aturan rinci tetap mengikuti perjanjian kerja atau peraturan perusahaan.",
          "Kalau karyawan lebih dari empat puluh, atau ada beberapa atasan yang menyetujui, aplikasi HR lebih praktis. Kalau cuti harus cocok dengan jadwal shift dan lokasi kerja, baca halaman kami tentang sistem penjadwalan.",
          "Untuk mencatat siapa yang benar-benar masuk setiap hari, pakai template absensi karyawan Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Bagaimana menghitung hari cuti di Excel?", a: "Pakai fungsi NETWORKDAYS dengan hari pertama, hari terakhir, dan daftar hari libur. Sabtu dan Minggu dilewati. Template ini memakainya di setiap baris." },
      { q: "Kapan karyawan baru berhak cuti tahunan?", a: "Menurut undang-undang, setelah bekerja 12 bulan terus-menerus. Perusahaan boleh memberi lebih awal kalau tertulis dalam aturan atau perjanjian." },
      { q: "Apakah cuti bersama memotong cuti tahunan?", a: "Di perusahaan swasta, pelaksanaannya diatur perusahaan. Tulis keputusan Anda dengan jelas. Kalau tidak memotong, masukkan tanggalnya di Hari libur supaya tidak dihitung." },
      { q: "Bisa dipakai lagi tahun 2028?", a: "Bisa. Salin file, ganti tahun di Saldo cuti, ganti hari libur, dan kosongkan pengajuan. Sisa cuti menjadi sisa tahun lalu, kalau aturan Anda mengizinkan." },
    ],
  },

  "gantt-chart-template": {
    navLabel: "Gantt chart",
    seoTitle: "Template Gantt chart Excel gratis dengan tugas terhubung · PRIONATION",
    metaDescription:
      "Template Gantt chart Excel gratis: isi tugas dan hari kerja, hubungkan ke tugas sebelumnya, lalu lihat jadwal per hari, minggu, atau bulan. Tanpa macro.",
    badge: "Template · Proyek",
    tldr: "File gratis ini menggambar Gantt chart dari daftar tugas biasa. Beri setiap tugas jumlah hari kerja dan tugas yang harus selesai dulu; tanggal dan batangnya mengikuti. Ubah satu durasi, semua yang sesudahnya ikut bergeser. Muat 150 tugas, tampilan harian, mingguan, atau bulanan.",
    h1: "Template Gantt chart Excel gratis: tugas terhubung bergeser otomatis",
    intro: ["Banyak Gantt chart di Excel diwarnai dengan tangan. Bagus di hari pertama, salah di minggu kedua. Di file ini batangnya berupa rumus, jadi gambarnya berubah kalau rencananya berubah."],
    sections: [
      {
        h2: "Apa isi template ini?",
        body: [
          "Dua sheet: satu untuk mengisi, satu untuk melihat.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Tugas", "Tugas, siapa, tanggal mulai atau tugas sebelumnya, hari kerja, progres", "Tanggal mulai dan selesai, status"],
            ["Gantt chart", "Hari pertama dan langkahnya", "Batang setiap tugas di 24 kolom"],
          ],
        },
      },
      {
        h2: "Cara membuat Gantt chart di Excel",
        body: [
          "Tulis tugas sesuai urutannya. Sepuluh sampai tiga puluh sudah cukup. 'Pengerjaan' terlalu umum; 'Pasang meja kasir' bisa dicek.",
          "Isi tanggal hanya untuk tugas yang tidak bisa mulai lebih awal. Untuk yang lain, isi nomor tugas yang harus selesai dulu. Tugas itu mulai di hari kerja berikutnya.",
          "Perkirakan dalam hari kerja bersama orang yang mengerjakan. Sisakan beberapa hari cadangan sebelum tanggal akhir, di satu tempat saja.",
        ],
      },
      {
        h2: "Membaca grafiknya",
        body: [
          "Di contoh, memesan bahan butuh delapan hari kerja. Pengerjaan baru bisa mulai 31 Desember dan uji coba mulai 21 Januari. Pembukaan ditetapkan 15 Februari, jadi masih ada cadangan lebih dari dua minggu.",
          "Hijau berarti selesai, oranye berarti rencana. Di daftar, tugas menjadi merah kalau tanggal selesainya lewat dan belum tuntas.",
          "Ubah langkah dari 7 menjadi 1 untuk melihat per hari, atau 30 untuk rencana dua tahun.",
        ],
      },
      {
        h2: "Batasannya, dan langkah berikutnya",
        body: [
          "Setiap tugas hanya bisa menunggu satu tugas lain yang letaknya di atas. Akhir pekan dilewati, hari libur nasional tidak. Kalau batasan ini mengganggu, aplikasi manajemen proyek lebih cocok daripada spreadsheet yang makin rumit.",
          "Untuk memantau biaya juga, pakai template laporan proyek Excel kami. Kalau jadwal harus sampai ke ponsel tim lapangan, baca halaman kami tentang sistem penjadwalan.",
          "Kalau Anda menjalankan beberapa proyek sekaligus, template tracking project Excel kami menunjukkan proyek mana yang bermasalah.",
        ],
      },
    ],
    faq: [
      { q: "Apa itu Gantt chart?", a: "Grafik dengan satu baris per tugas dan waktu dari kiri ke kanan. Batangnya menunjukkan kapan tugas mulai dan selesai, serta mana yang berjalan bersamaan." },
      { q: "Apa bedanya dengan kurva S?", a: "Gantt chart menunjukkan jadwal setiap tugas. Kurva S menunjukkan progres total proyek dibandingkan rencana. Proyek konstruksi sering memakai keduanya." },
      { q: "Apakah Excel punya Gantt chart bawaan?", a: "Tidak ada jenis grafik khusus. Biasanya orang mengubah grafik batang atau mewarnai sel. Template ini memakai rumus tanpa macro." },
      { q: "Bisa dipakai di Google Sheets?", a: "Bisa. Rumus dan warnanya jalan di sana, dan beberapa orang bisa memperbarui progres bersamaan." },
    ],
  },

  "asset-register-template": {
    navLabel: "Inventaris barang",
    seoTitle: "Template inventaris barang Excel gratis untuk kantor · PRIONATION",
    metaDescription:
      "Template inventaris barang Excel gratis: siapa memegang apa, harga beli, nilai sekarang, garansi yang segera habis, dan barang yang setahun belum dicek.",
    badge: "Template · Aset",
    tldr: "File gratis ini mencatat semua barang milik usaha: komputer, kendaraan, mesin, furnitur, dan peralatan. Terlihat siapa yang memegang, harganya, perkiraan nilainya sekarang, dan peringatan kalau garansi habis dalam 60 hari. Muat 500 barang dalam 20 kategori.",
    h1: "Template inventaris barang Excel gratis: siapa memegang apa dan nilainya",
    intro: ["Tanya siapa yang membawa bor yang bagus, dan tiga orang saling menunjuk. Daftar inventaris menjawabnya. Daftar ini juga berguna untuk asuransi, saat kehilangan, dan saat karyawan berhenti."],
    sections: [
      {
        h2: "Apa isi template inventaris ini?",
        body: [
          "Satu daftar panjang dan satu halaman total.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Inventaris", "Kode, barang, kategori, siapa atau di mana, tanggal, harga, umur pakai, garansi, terakhir dicek, kondisi", "Penyusutan per tahun, nilai sekarang, peringatan"],
            ["Per kategori", "Kategori Anda", "Jumlah, harga beli, dan nilai sekarang"],
          ],
        },
      },
      {
        h2: "Cara membuat daftar inventaris kantor",
        body: [
          "Berkeliling dengan ponsel, ruangan demi ruangan. Foto label atau nomor serinya, beri kode, dan tempel stiker.",
          "Tentukan harga minimum supaya daftarnya tetap berguna. Tetap catat barang yang mudah hilang atau menyimpan data, seperti ponsel dan laptop.",
          "Tulis nama orang untuk barang yang berpindah, dan tempat untuk yang diam. Saat seseorang berhenti, saring namanya: itulah daftar barang yang harus dikembalikan.",
        ],
      },
      {
        h2: "Arti nilai sekarang",
        body: [
          "File membagi harga secara merata selama umur pakai. Di contoh, mobil boks Rp270 juta dengan umur lima tahun turun Rp54 juta per tahun. Setelah lima tahun nilainya nol di file, walau masih jalan.",
          "Ini membantu merencanakan: jumlahkan barang yang nilainya habis tahun depan, dan Anda punya perkiraan anggaran penggantian.",
          "Angka ini bukan penyusutan untuk pajak. Aturan pajak punya kelompok dan umur sendiri; serahkan ke akuntan Anda.",
        ],
      },
      {
        h2: "Kalau daftar saja tidak cukup",
        body: [
          "Daftar ini bergantung pada orang yang melapor saat barang berpindah. Dengan alat yang dipakai bergantian atau ratusan barang, memindai kode dengan ponsel lebih cocok. Aplikasi jadi sudah bisa melakukannya.",
          "Kalau mesinnya juga perlu dirawat, tambahkan template jadwal maintenance Excel kami. Kalau aset, stok, dan proyek harus terhubung, baca halaman kami tentang sistem stok sesuai kebutuhan.",
          "Kalau beberapa orang memakai mobil atau mesin yang sama, template jadwal booking Excel kami menandai booking bentrok dengan warna merah.",
        ],
      },
    ],
    faq: [
      { q: "Apa beda inventaris dan stok barang?", a: "Inventaris adalah barang yang dipakai, seperti laptop atau mobil. Stok dibeli untuk dijual atau dihabiskan. Untuk stok, pakai template stok barang kami." },
      { q: "Bagaimana membuat kode inventaris?", a: "Pakai yang singkat: huruf kategori dan nomor urut, misalnya K-001 untuk komputer. Jangan masukkan nama ruangan, karena barang bisa berpindah." },
      { q: "Seberapa sering harus dicek?", a: "Minimal setahun sekali, dan dua kali untuk peralatan dan elektronik. Barang yang setahun belum dicek menjadi merah." },
      { q: "Bagaimana dengan barang yang dijual?", a: "Pilih Dijual atau dibuang, jangan hapus barisnya. Totalnya turun, tetapi catatannya tetap ada untuk akuntan." },
    ],
  },

  "sales-tracker-template": {
    navLabel: "Laporan penjualan sales",
    seoTitle: "Template laporan penjualan sales Excel gratis + dashboard · PRIONATION",
    metaDescription:
      "Template laporan penjualan sales Excel gratis: prospek, tahap, aksi berikutnya, dashboard penjualan per bulan terhadap target, dan hasil setiap sales.",
    badge: "Template · Penjualan",
    tldr: "File gratis ini mengikuti setiap peluang penjualan dari kontak pertama sampai closing. Isi nilai, tahap, dan tanggal aksi berikutnya; dashboard menunjukkan yang masih terbuka, penjualan per bulan dibanding target, dan hasil setiap sales. Muat 800 prospek dan 20 sales.",
    h1: "Template laporan penjualan sales Excel gratis dengan dashboard",
    intro: ["Penjualan jarang hilang saat bertemu pelanggan. Biasanya hilang karena sesudahnya tidak ada kabar. Karena itu kolom terpenting di file ini bukan nilainya, melainkan tanggal aksi berikutnya."],
    sections: [
      {
        h2: "Apa isi template ini?",
        body: [
          "Satu sheet untuk diisi, satu untuk dibaca, satu untuk diatur.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Prospek", "Pelanggan, sales, nilai, tahap, tanggal, aksi berikutnya", "Peluang, nilai tertimbang, peringatan"],
            ["Dashboard", "Tahun", "Prospek per tahap, penjualan per bulan, hasil per sales"],
            ["Pengaturan", "Tahap dan peluangnya, nama sales, target bulanan", "Tidak ada: mengisi sheet lain"],
          ],
        },
      },
      {
        h2: "Cara mencatat penjualan di Excel",
        body: [
          "Tambah satu baris begitu percakapan menjadi peluang, dengan nilai perkiraan. Pindahkan tahap hanya kalau memang terjadi sesuatu: 'Penawaran terkirim' berarti pelanggan sudah menerimanya.",
          "Akhiri setiap telepon dengan menyepakati langkah berikutnya, lalu isi tanggalnya. Merah berarti hari ini atau terlambat. Oranye berarti belum ada rencana, dan itu lebih buruk.",
          "Kalau sudah selesai, isi tanggal sebenarnya dan pilih Menang atau Kalah. Prospek mati yang dibiarkan menutupi yang masih hidup.",
        ],
      },
      {
        h2: "Membaca dashboard",
        body: [
          "Di contoh, ada tiga prospek terbuka senilai Rp181.500.000. Setelah dikalikan peluangnya, nilainya Rp87.750.000. Angka kedua yang dipakai untuk merencanakan, karena tidak semuanya akan jadi.",
          "Peluang di Pengaturan hanya titik awal. Setelah enam bulan, hitung berapa penawaran yang menang dan pakai angka Anda sendiri.",
          "November mencapai 140% dari target, bulan lain kosong. Kalau penjualan Anda sedikit tetapi besar, lihat per tiga bulan.",
        ],
      },
      {
        h2: "Dari file ke CRM",
        body: [
          "File cukup kalau satu atau dua orang yang menjual. Mulai menyulitkan kalau dua sales menghubungi pelanggan yang sama, atau kalau chat dan catatan tersebar di ponsel masing-masing.",
          "Coba CRM jadi lebih dulu; beberapa punya paket gratis untuk tim kecil. Kalau cara jualan Anda tidak cocok dengan semuanya, halaman kami tentang CRM sesuai kebutuhan menjelaskan pilihan dan biayanya.",
          "Untuk memantau penjualan bersama angka lain, seperti tagihan dan keterlambatan, pakai template dashboard KPI Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja isi laporan penjualan?", a: "Minimal: penjualan yang jadi dibanding target, prospek yang masih terbuka, nilai tertimbangnya, dan tingkat menang setiap sales. File ini menghitung semuanya." },
      { q: "Apa itu nilai tertimbang?", a: "Nilai dikali peluang menang. Prospek Rp90 juta dengan peluang 70% dihitung Rp63 juta. Berguna untuk seluruh daftar, bukan untuk satu prospek." },
      { q: "Apakah bisa untuk penjualan harian toko?", a: "Kurang cocok. File ini untuk penjualan yang butuh beberapa kali kontak. Untuk toko, catat kas harian di buku kas Excel atau pakai aplikasi kasir." },
      { q: "Bisa mengganti nama tahap?", a: "Bisa, di Pengaturan. Empat tahap pertama bebas diganti. Menang dan Kalah harus tetap di dua baris terakhir karena dashboard mencarinya di sana." },
    ],
  },

  "loan-amortization-template": {
    navLabel: "Cicilan pinjaman",
    seoTitle: "Template cicilan pinjaman Excel gratis: bunga dan pokok · PRIONATION",
    metaDescription:
      "Template cicilan pinjaman Excel gratis: angsuran per bulan, bunga dan pokok sampai 360 kali, serta bunga yang dihemat kalau membayar lebih setiap bulan.",
    badge: "Template · Keuangan",
    tldr: "File gratis ini menghitung cicilan pinjaman per bulan dan menunjukkan, baris demi baris, berapa untuk bunga dan berapa untuk pokok. Isi bayar lebih per bulan untuk melihat bunga yang dihemat dan kapan lunas. Bisa sampai 360 cicilan dengan bunga efektif tetap.",
    h1: "Template cicilan pinjaman Excel gratis: bunga, pokok, dan bayar lebih",
    intro: ["Sebelum tanda tangan untuk mobil atau mesin, ada dua pertanyaan penting: berapa biaya sebenarnya, dan apa yang terjadi kalau saya bisa membayar sedikit lebih? File ini menjawab keduanya."],
    sections: [
      {
        h2: "Apa isi template ini?",
        body: [
          "Dua sheet. Anda hanya mengisi yang pertama.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Pinjaman", "Jumlah, bunga per tahun, jumlah cicilan, tanggal pertama, bayar lebih", "Cicilan, total bunga, bunga yang dihemat, tanggal lunas"],
            ["Jadwal cicilan", "Tidak ada", "Cicilan, bunga, pokok, dan sisa pinjaman setiap bulan"],
          ],
        },
      },
      {
        h2: "Cara membaca tabel angsuran",
        body: [
          "Di contoh, pinjaman Rp300 juta selama 60 bulan dengan bunga efektif 11% setahun. Cicilannya sekitar Rp6.522.727 per bulan. Di bulan pertama, Rp2.750.000 adalah bunga dan sisanya membayar pokok.",
          "Bagian bunga mengecil setiap bulan karena dihitung dari sisa pinjaman. Itulah sebabnya membayar lebih di awal paling menghemat.",
          "Cicilan terakhir sedikit berbeda karena menutup pembulatan dari cicilan sebelumnya.",
        ],
      },
      {
        h2: "Bunga flat dan bunga efektif",
        body: [
          "File ini memakai bunga efektif dengan cicilan tetap, yang sering disebut anuitas. Banyak leasing menawarkan bunga flat, yaitu bunga yang dihitung dari pinjaman awal sampai lunas. Angkanya terlihat kecil, tetapi biayanya jauh lebih besar.",
          "Jangan memasukkan bunga flat ke file ini. Minta bunga efektifnya, atau cocokkan cicilan yang ditawarkan dengan cicilan di file sampai ketemu bunga yang sama.",
          "Bayar lebih Rp1 juta per bulan di contoh menurunkan total bunga dari sekitar Rp91,4 juta menjadi Rp75,1 juta dan melunasi sepuluh bulan lebih cepat. Tanyakan dulu penalti pelunasan dipercepat.",
        ],
      },
      {
        h2: "Yang tidak termasuk",
        body: [
          "Biaya admin, provisi, asuransi, dan notaris tidak dihitung. Saat membandingkan dua tawaran, minta total semua biaya, bukan hanya bunganya.",
          "File ini untuk bunga tetap. Kalau bunganya mengambang, buat salinan baru setiap kali berubah, mulai dari sisa pinjaman hari itu.",
          "Untuk melihat apakah usaha sanggup membayar cicilannya, masukkan ke template cash flow Excel kami.",
        ],
      },
    ],
    faq: [
      { q: "Rumus cicilan di Excel apa?", a: "Fungsi PMT: bunga dibagi dua belas, jumlah bulan, dan jumlah pinjaman. Template ini menulis perhitungan yang sama dan menambahkan jadwalnya." },
      { q: "Apakah seluruh cicilan termasuk biaya usaha?", a: "Tidak. Umumnya hanya bunganya yang menjadi biaya. Pokok mengurangi utang. Tetapi uang di rekening berkurang sebesar seluruh cicilan." },
      { q: "Bisa untuk KPR?", a: "Bisa untuk masa bunga tetap, sampai 30 tahun. Setelah bunganya berubah, hitung ulang dari sisa pokok." },
      { q: "Bisa untuk pembiayaan syariah?", a: "Tidak langsung. Murabahah memakai margin yang disepakati, bukan bunga atas sisa pinjaman. Minta jadwal angsuran resmi dari bank Anda." },
    ],
  },

  "break-even-template": {
    navLabel: "Hitung BEP",
    seoTitle: "Template BEP Excel gratis: hitung titik impas usaha · PRIONATION",
    metaDescription:
      "Template BEP Excel gratis: omzet yang dibutuhkan per bulan dan per hari buka, margin setiap produk, dan tes kalau harga turun atau sewa naik. Tanpa email.",
    badge: "Template · Keuangan",
    tldr: "File gratis ini menunjukkan berapa penjualan yang dibutuhkan untuk menutup biaya, per bulan dan per hari buka. Isi biaya tetap, lalu harga dan biaya setiap produk. Kolom kedua menguji harga turun atau sewa naik sebelum Anda memutuskan. Muat 100 produk dan 40 jenis biaya.",
    h1: "Template BEP Excel gratis: berapa yang harus terjual setiap hari?",
    intro: ["'Ramai terus, tapi uangnya tidak ada' biasanya bisa dijelaskan dalam satu halaman. BEP, atau titik impas, adalah omzet saat Anda tidak untung dan tidak rugi."],
    sections: [
      {
        h2: "Apa isi template BEP ini?",
        body: [
          "Dua sheet data dan satu halaman jawaban.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Hasil", "Hari buka dan perubahan yang ingin diuji", "BEP per bulan dan per hari, laba, ruang sebelum rugi"],
            ["Produk", "Harga, biaya per unit, penjualan per bulan", "Margin setiap produk dan totalnya"],
            ["Biaya tetap", "Sewa, gaji, asuransi, aplikasi…", "Total per bulan"],
          ],
        },
      },
      {
        h2: "Cara menghitung BEP",
        body: [
          "Pertama, tulis yang tetap dibayar walau toko tutup. Bagi tagihan tahunan dengan dua belas. Masukkan juga gaji wajar untuk Anda sendiri: usaha yang bertahan karena pemiliknya tidak digaji belum mencapai BEP.",
          "Lalu isi biaya untuk satu penjualan: bahan, suku cadang, kemasan, biaya QRIS atau kartu, ongkos kirim. Sewa dan gaji jangan dihitung lagi.",
          "File membagi biaya tetap dengan persentase margin. Di contoh, biaya tetap Rp39 juta dan margin 71% menghasilkan BEP sekitar Rp54,8 juta per bulan, atau Rp2,49 juta per hari untuk 22 hari buka.",
        ],
      },
      {
        h2: "Menguji keputusan lebih dulu",
        body: [
          "Kolom ketiga menjawab 'bagaimana kalau'. Di contoh, harga turun 5%, biaya bahan naik 5%, dan biaya tetap naik 10%. Laba turun dari Rp10,9 juta menjadi sekitar Rp2,5 juta per bulan, padahal tidak ada kejadian besar.",
          "Coba satu perubahan dalam satu waktu untuk tahu mana yang paling berpengaruh. Sering kali harga, karena diskon langsung memotong margin.",
          "Tempel angka hariannya di dinding. 'Hari ini perlu Rp2,49 juta' lebih mudah dikejar daripada target tahunan.",
        ],
      },
      {
        h2: "Yang perlu diperhatikan",
        body: [
          "Perhitungan ini menganggap komposisi penjualan tetap. Kalau produk bermargin kecil makin laku, omzet yang dibutuhkan ikut naik. Perbarui jumlahnya setiap tiga bulan.",
          "BEP tidak menunjukkan kapan uang masuk. Usaha di atas BEP tetap bisa kehabisan kas, jadi pakai bersama template cash flow Excel kami.",
          "Kalau mengumpulkan angkanya butuh sehari setiap bulan karena penjualan, pembelian, dan gaji ada di tempat berbeda, menghubungkannya layak dipertimbangkan.",
          "Kalau satu produk tampak terlalu kecil untungnya, periksa dengan kalkulator harga jual kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa rumus BEP?", a: "BEP dalam rupiah adalah biaya tetap dibagi persentase margin. BEP dalam unit adalah biaya tetap dibagi margin per unit, yaitu harga jual dikurangi biaya per unit." },
      { q: "Apa beda biaya tetap dan biaya variabel?", a: "Biaya tetap tidak berubah walau tidak ada penjualan, seperti sewa. Biaya variabel muncul setiap ada penjualan, seperti bahan dan kemasan." },
      { q: "Apa beda BEP dan balik modal?", a: "BEP melihat apakah usaha menutup biayanya setiap bulan. Balik modal melihat berapa lama laba mengembalikan modal awal. Usaha bisa sudah BEP tetapi belum balik modal." },
      { q: "Apakah cicilan pinjaman termasuk biaya tetap?", a: "Hanya bunganya. Pokok pinjaman masuk ke perhitungan kas, jadi catat di cash flow." },
    ],
  },
};
