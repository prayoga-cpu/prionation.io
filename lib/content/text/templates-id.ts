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
};
