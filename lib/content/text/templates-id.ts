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
          "Jadwal shift menunjukkan rencana. Untuk mencatat jam yang benar-benar dikerjakan, pakai template timesheet Excel kami.",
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
};
