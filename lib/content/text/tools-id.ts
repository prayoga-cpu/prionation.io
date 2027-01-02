import type { SectionContent } from "./types";

// Free online tools for owners (v3.39.0), under /frameworks.
export const toolsId: SectionContent = {
  "selling-price-calculator": {
    navLabel: "Kalkulator harga jual",
    seoTitle: "Kalkulator harga jual online: HPP, margin, dan harga · PRIONATION",
    metaDescription:
      "Kalkulator harga jual gratis. Isi bahan, menit kerja, dan overhead: lihat HPP setiap produk, harga yang sebaiknya dipasang, dan produk yang ternyata rugi.",
    badge: "Alat gratis · Harga",
    tldr: "Isi bahan dan menit kerja untuk maksimal lima produk, lalu biaya per jam dan overhead Anda. Kalkulator menunjukkan HPP, harga yang memberi margin yang Anda inginkan, dan apakah harga sekarang untung. Gratis, tanpa email, dan tidak ada yang disimpan.",
    h1: "Kalkulator harga jual: HPP setiap produk, dan harga yang sebaiknya dipasang",
    intro: ["Menggandakan biaya bahan melupakan biaya terbesar di banyak usaha kecil: waktu. Kalkulator ini memasukkan kembali waktu kerja dan sewa."],
    sections: [
      {
        h2: "Cara harga dihitung",
        body: [
          "Pertama, satu jam kerja mendapat bagian overhead. Dengan overhead 16.000.000 dan 320 jam produktif, setiap jam menanggung tambahan 50.000. Jam kerja 110.000 sebenarnya berbiaya 160.000.",
          "Lalu HPP: bahan, ditambah menit kerja dengan biaya per jam itu. Di contoh, bingkai foto butuh bahan 30.000 dan 25 menit. HPP-nya 96.667, tetapi dijual 90.000.",
          "Terakhir, harga: HPP dibagi (1 - margin). Margin 35% berarti 35% dari harga jual, bukan 35% ditambahkan ke biaya.",
        ],
      },
      {
        h2: "Dua angka yang sering salah",
        body: [
          "Jam produktif. Hitung jam yang dijual atau dipakai untuk membuat barang, bukan semua jam yang digaji. Bersih-bersih, telepon, dan perjalanan itu nyata, tetapi tidak ada pelanggan yang membayarnya langsung.",
          "Menit per produk. Ukur sekali, dari mulai sampai beres-beres. Perkiraan hampir selalu terlalu singkat.",
        ],
      },
      {
        h2: "Apa yang dilakukan dengan baris merah",
        body: [
          "Naikkan harga, hemat waktu, cari bahan lebih murah, atau berhenti menjualnya. Kalau produk rugi itu menarik pembeli, pertahankan dengan sadar dan ambil margin dari produk lain.",
          "Jangan menaikkan semua sekaligus. Mulai dari produk yang paling merugikan dalam sebulan: rugi per unit dikali jumlah terjual.",
        ],
      },
      {
        h2: "Kalau lima produk tidak cukup",
        body: [
          "Template hitung harga jual Excel kami yang gratis memuat 100 produk, menambahkan PPN dan biaya kartu, serta mencetak daftar harga. Kalau produk Anda dirakit dari komponen, hitung dulu bahannya dengan template bill of materials Excel kami.",
          "Kalau setiap pesanan punya ukuran, pilihan, atau jumlah sendiri, harga harus dihitung saat pelanggan menunggu. Itu pekerjaan alat penawaran harga kecil milik Anda sendiri.",
        ],
      },
    ],
    faq: [
      { q: "Apa bedanya margin dan markup?", a: "Margin adalah laba sebagai bagian dari harga jual. Markup adalah laba sebagai bagian dari biaya. Biaya 60 yang dijual 100 berarti margin 40% dan markup 67%. Kalkulator ini memakai margin." },
      { q: "Harga diisi dengan atau tanpa PPN?", a: "Tanpa PPN kalau usaha Anda mengkreditkan PPN. Pakai dasar yang sama di semua kolom agar marginnya benar." },
      { q: "Bisa untuk jasa?", a: "Bisa. Isi bahan dengan nol dan ketik menit kerjanya, termasuk perjalanan." },
    ],
  },

  "manual-work-cost-calculator": {
    navLabel: "Kalkulator biaya kerja manual",
    seoTitle: "Kalkulator biaya kerja manual: jam dan uang per tahun · PRIONATION",
    metaDescription:
      "Kalkulator gratis: jumlahkan tugas manual tim setiap minggu, lihat jam dan biayanya per tahun, dan berapa lama sebuah sistem balik modal.",
    badge: "Alat gratis · Waktu",
    tldr: "Tulis maksimal lima tugas manual tiap minggu, dengan jumlah orang dan jamnya. Kalkulator memberi jam dan biaya per tahun, bagian yang bisa dihilangkan sistem menurut perkiraan Anda, dan berapa bulan sampai harga penawaran balik modal. Gratis, tanpa email, tidak ada yang disimpan.",
    h1: "Kalkulator biaya kerja manual: harga mengetik ulang dan menagih dalam setahun",
    intro: ["Empat jam seminggu terdengar sedikit. Untuk dua orang selama setahun, itu lebih dari dua bulan kerja satu orang. Alat ini menunjukkannya sebelum Anda meminta penawaran."],
    sections: [
      {
        h2: "Cara mengisinya",
        body: [
          "Pilih tugas yang muncul setiap minggu: menyalin pesanan, menagih pembayaran, membuat laporan yang sama, menjawab “pesanan saya sampai mana?”.",
          "Tanyakan lamanya kepada orang yang mengerjakan, dan lihat sekali kalau bisa. Atasan sering memperkirakan terlalu rendah karena hanya melihat hasilnya.",
          "Untuk biaya per jam, pakai biaya orang itu bagi perusahaan, termasuk BPJS dan tunjangan, bukan hanya gaji bersih.",
        ],
      },
      {
        h2: "Membaca hasilnya",
        body: [
          "Di contoh, tiga tugas memakan 13 jam seminggu. Selama 48 minggu menjadi 624 jam, dan dengan 40.000 per jam biayanya 24.960.000 setahun.",
          "Bagian yang bisa dihilangkan sistem adalah perkiraan Anda. Mulai dari 50%. Tetap harus ada yang memeriksa, memutuskan, dan mengurus pengecualian, jadi 100% tidak pernah benar.",
          "Balik modal membandingkan harga penawaran dengan penghematan setahun. Hosting dan pemeliharaan belum dihitung, jadi tambahkan saat membandingkan penawaran nyata.",
        ],
      },
      {
        h2: "Kapan otomatisasi tidak layak",
        body: [
          "Kalau seluruh daftar hanya berbiaya kecil, perbaiki dulu cara kerjanya. Satu file bersama dengan aturan jelas sering menghilangkan separuh pekerjaan secara gratis.",
          "Kalau tugasnya akan segera berubah, tunggu. Mengotomatiskan proses yang ditinggalkan enam bulan lagi membuang uang.",
          "Kalau ada aplikasi siap pakai yang cocok, beli saja. Panduan kami tentang biaya software custom menjelaskan di mana batasnya.",
        ],
      },
      {
        h2: "Langkah berikutnya",
        body: [
          "Ambil baris termahal dan tulis langkah-langkahnya, satu per baris. Halaman itu adalah brief terbaik untuk developer, dan cukup untuk panggilan pertama dengan kami.",
          "Kalau belum yakin dengan jamnya, catat dua minggu normal dengan template timesheet Excel kami sebelum memutuskan.",
        ],
      },
    ],
    faq: [
      { q: "Biaya per jam berapa yang dipakai?", a: "Biaya setahun orang itu, termasuk BPJS dan tunjangan, dibagi jam yang benar-benar dikerjakan. Kalau tidak tahu, tanyakan akuntan Anda." },
      { q: "Apakah penghematan sama dengan laba?", a: "Tidak. Anda baru untung kalau waktunya dipakai untuk pekerjaan lain yang berguna, atau kalau tidak perlu merekrut. Anggap dulu sebagai waktu luang." },
      { q: "Apakah angka saya disimpan?", a: "Tidak. Perhitungannya berjalan di browser Anda. Kami hanya menghitung bahwa alat ini dipakai, bukan apa yang Anda ketik." },
    ],
  },

  "software-comparison-tool": {
    navLabel: "Alat perbandingan software",
    seoTitle: "Bandingkan 3 software bisnis online: alat skor gratis · PRIONATION",
    metaDescription:
      "Alat perbandingan software gratis: nilai tiga software sesuai kebutuhan usaha Anda, tandai yang wajib, lalu lihat mana yang menang dan mana yang gugur.",
    badge: "Alat gratis · Memilih",
    tldr: "Tulis nama tiga software, daftarkan maksimal delapan hal yang harus bisa dilakukan, lalu beri nilai 0 sampai 5. Syarat wajib dengan nilai di bawah 3 menggugurkan software itu. Alat ini menunjukkan siapa yang menang dan alasannya. Gratis, tanpa email, dan tidak ada vendor yang membayar untuk tampil.",
    h1: "Alat perbandingan software: nilai tiga produk sesuai kebutuhan Anda",
    intro: ["Situs perbandingan menyusun peringkat untuk semua orang. Usaha Anda punya tiga atau empat kebutuhan yang menentukan segalanya, dan hanya Anda yang tahu."],
    sections: [
      {
        h2: "Cara memakainya",
        body: [
          "Tulis kebutuhan sebelum melihat satu produk pun. Jelaskan pekerjaannya, bukan fiturnya: “menyiapkan pengiriman hari Sabtu dalam satu daftar” lebih jelas daripada “modul logistik”.",
          "Cukup dua atau tiga syarat wajib. Lalu beri nilai saat demo, dengan pesanan nyata dari usaha Anda. Fitur yang hanya diceritakan tanpa diperlihatkan bernilai maksimal 2.",
        ],
      },
      {
        h2: "Cara skor dihitung",
        body: [
          "Setiap nilai dikalikan tingkat kepentingannya: 1, 2, atau 3. Totalnya dibagi nilai maksimal.",
          "Syarat wajib di bawah 3 menggugurkan software, berapa pun totalnya. Di contoh, Software B punya nilai bagus tetapi tidak bisa mengekspor data Anda. Software itu gugur, karena pindah nanti akan lebih mahal daripada lisensinya.",
        ],
      },
      {
        h2: "Yang tidak terlihat di skor",
        body: [
          "Harga. Minta biaya lengkap tiga tahun dari setiap vendor: lisensi, pemasangan, pemindahan data, pelatihan, dan perubahan. Panduan kami tentang biaya ERP mencantumkan baris yang sering terlupakan.",
          "Orangnya. Hubungi layanan bantuan sekali dengan pertanyaan nyata sebelum tanda tangan, dan catat berapa lama jawabannya.",
        ],
      },
      {
        h2: "Kalau semuanya gugur",
        body: [
          "Periksa dulu syarat wajibnya. Kadang itu hanya kebiasaan yang bisa diubah dalam seminggu.",
          "Kalau memang nyata, bandingkan satu pilihan lagi: sistem yang dibuat untuk kebutuhan itu saja, di samping alat yang Anda pertahankan. Template perbandingan vendor kami memuat empat vendor, 40 kriteria, dan biayanya, jadi semuanya bisa dilihat berdampingan.",
        ],
      },
    ],
    faq: [
      { q: "Bisa untuk membandingkan ERP atau CRM?", a: "Bisa. Semua jenis software cocok karena kriterianya Anda tulis sendiri." },
      { q: "Apakah Anda merekomendasikan produk di sini?", a: "Tidak. Alat ini hanya tahu apa yang Anda ketik, dan tidak ada yang membayar kami untuk tampil. Kami membuat sistem custom, jadi kami punya kepentingan: karena itu alat ini menyarankan membeli kalau ada produk yang cocok." },
      { q: "Berapa kriteria yang sebaiknya dipakai?", a: "Lima sampai delapan. Lebih dari itu, kriteria kecil menutupi dua atau tiga yang penting." },
    ],
  },

  // v3.40.0
  "safety-stock-calculator": {
    navLabel: "Kalkulator safety stock",
    seoTitle: "Kalkulator safety stock dan reorder point gratis · PRIONATION",
    metaDescription: "Kalkulator safety stock gratis: isi penjualan harian, hari terlaris, dan lead time untuk mendapat safety stock, titik pemesanan, dan kapan harus memesan.",
    badge: "Alat gratis · Stok",
    tldr: "Isi penjualan per hari, hari terlaris, lead time biasa, dan lead time terlama. Kalkulator memberi safety stock, jumlah stok saat Anda harus memesan, dan sisa harinya. Bisa untuk lima produk, tanpa email, dan tidak ada yang disimpan.",
    h1: "Kalkulator safety stock dan reorder point",
    intro: [
      "Pesan terlambat, rak kosong. Pesan terlalu cepat, uang mengendap di gudang. Dua angka per produk menjawabnya: safety stock dan reorder point."
    ],
    sections: [
      {
        h2: "Dua rumusnya",
        body: [
          "Safety stock = (hari terlaris × lead time terlama) − (penjualan rata-rata × lead time biasa). Ini menutup minggu yang buruk, saat penjualan naik dan supplier terlambat.",
          "Reorder point = (penjualan rata-rata × lead time biasa) + safety stock. Saat stok turun ke angka itu, pesan.",
          "Contohnya: kopi terjual 12 bungkus per hari, 20 di hari terlaris. Pengiriman 5 hari, paling lama 8. Safety stock = 160 − 60 = 100 bungkus, dan reorder point 160. Dengan stok 140, pesanan sudah terlambat."
        ]
      },
      {
        h2: "Kapan memakai service level",
        body: [
          "Kalau Anda punya data penjualan harian beberapa bulan, metode kedua menahan lebih sedikit stok. Rumusnya mengalikan tiga hal: faktor service level, standar deviasi penjualan harian, dan akar kuadrat dari lead time.",
          "Faktornya 1,28 untuk 90%, 1,65 untuk 95%, 2,05 untuk 98%, dan 2,33 untuk 99%. Di Excel, fungsi STDEV menghitung standar deviasi.",
          "Metode ini menganggap penjualan menyebar merata di sekitar rata-rata dan lead time stabil. Untuk produk musiman atau supplier yang sering terlambat, pakai metode sederhana."
        ]
      },
      {
        h2: "Kesalahan yang membuat hasilnya salah",
        body: [
          "Menghitung hari saat stok kosong sebagai hari tanpa penjualan. Rata-rata turun, lalu stok habis lagi.",
          "Memakai satu pesanan luar biasa sebagai hari terlaris. Keluarkan, dan tangani pesanan seperti itu terpisah.",
          "Memakai lead time yang dijanjikan supplier. Ukur dari pesan sampai masuk rak pada lima pengiriman terakhir."
        ]
      },
      {
        h2: "Kalau lima produk tidak cukup",
        body: [
          "Template stok gratis kami di Excel memuat daftar lengkap, dengan mutasi dan peringatan per produk.",
          "Batas sebuah file: seseorang harus mengetik setiap penjualan. Kalau kasir, toko online, dan gudang mengubah stok yang sama, sistem stok custom membaca semuanya dan menghitung reorder point setiap hari."
        ]
      }
    ],
    faq: [
      {
        q: "Berapa safety stock yang baik?",
        a: "Tidak ada satu angka. Tergantung seberapa besar penjualan naik turun dan seberapa terlambat supplier. Produk yang stabil dan selalu datang tepat waktu hampir tidak perlu."
      },
      {
        q: "Seberapa sering dihitung ulang?",
        a: "Setiap tiga bulan, dan sebelum musim ramai. Juga saat supplier mengubah lead time."
      },
      {
        q: "Bisa untuk bahan baku?",
        a: "Bisa. Pakai jumlah yang dipakai per hari, bukan yang terjual."
      }
    ]
  },
  "sku-generator": {
    navLabel: "Generator SKU",
    seoTitle: "Generator SKU online gratis untuk produk dan varian · PRIONATION",
    metaDescription: "Generator SKU gratis: ketik produk, warna, dan ukuran, lalu dapatkan kode pendek dan unik untuk setiap varian, siap disalin ke Excel. Tanpa akun.",
    badge: "Alat gratis · Stok",
    tldr: "Ketik kategori, produk, dan sampai dua varian seperti warna dan ukuran. Generator membuat satu kode pendek untuk setiap kombinasi, dan memanjangkan kode kalau ada yang sama. Menampilkan sampai 50 kode, siap disalin ke Excel. Gratis, tanpa email.",
    h1: "Generator SKU: satu kode jelas untuk setiap produk dan varian",
    intro: [
      "SKU yang baik memberi tahu isi kotak tanpa perlu komputer. Ini generator untuk membuatnya, beserta aturan agar kodenya tetap berguna bertahun-tahun."
    ],
    sections: [
      {
        h2: "Cara kode dibuat",
        body: [
          "Setiap bagian memakai tiga huruf pertama, tanpa aksen: Kemeja, Oxford, Biru, M menjadi KEM-OXF-BIR-M.",
          "Kalau dua kata awalnya sama, kodenya memanjang sampai berbeda. Merah dan Merah Muda menjadi MERAH dan MERAHM, tidak pernah MER dua kali.",
          "Urutannya dari umum ke rinci: kategori, produk, varian pertama, varian kedua. Saat diurutkan di spreadsheet, produk yang sama tetap berkumpul."
        ]
      },
      {
        h2: "Lima aturan agar kode awet",
        body: [
          "Buat pendek: di bawah 16 karakter, supaya muat di label dan mudah dibacakan.",
          "Pakai huruf, angka, dan satu pemisah. Tanpa spasi dan garis miring.",
          "Jangan diawali nol. Excel menghapusnya saat membaca kode sebagai angka.",
          "Jangan masukkan yang berubah: harga, supplier, rak, atau tahun.",
          "Jangan pakai ulang kode produk yang sudah dihentikan. Invoice lama masih merujuk ke sana."
        ]
      },
      {
        h2: "SKU, barcode, dan nomor seri",
        body: [
          "SKU milik Anda: Anda yang menentukan, untuk stok sendiri. Nomor barcode (EAN) mengenali produk di semua toko dan didapat lewat GS1. Nomor seri mengenali satu barang saja.",
          "SKU boleh dicetak sebagai barcode untuk dipakai di dalam usaha. Untuk masuk ke banyak jaringan ritel, Anda juga butuh nomor GS1."
        ]
      },
      {
        h2: "Menyimpan daftarnya",
        body: [
          "Tempel kode ke template stok gratis kami, satu baris per kode, dengan jumlah dan batas pemesanan.",
          "Kalau beberapa orang menambah produk setiap minggu, suatu hari dua orang akan membuat kode yang sama. Sistem stok custom mencegahnya dengan membuat kode sendiri, dan bisa sekaligus mencetak label."
        ]
      }
    ],
    faq: [
      {
        q: "Apakah ada format SKU resmi?",
        a: "Tidak. Setiap usaha memilih sendiri. Yang penting setiap kode unik dan dibuat dengan cara yang sama."
      },
      {
        q: "Bisa dipakai di Tokopedia, Shopee, atau Shopify?",
        a: "Kodenya hanya berisi huruf, angka, dan pemisah pilihan Anda, jadi bisa ditempel ke kolom SKU varian."
      },
      {
        q: "Bagaimana kalau kombinasinya lebih dari 50?",
        a: "Halaman ini menampilkan 50 yang pertama. Buat per kategori atau per produk."
      }
    ]
  },
  "invoice-generator": {
    navLabel: "Buat invoice online",
    seoTitle: "Buat invoice online gratis: PDF, tanpa daftar · PRIONATION",
    metaDescription: "Buat invoice dan penawaran online gratis: isi data, baris, dan pajak, lalu simpan sebagai PDF. Tanpa akun, tanpa watermark, data tetap di browser Anda.",
    badge: "Alat gratis · Invoice",
    tldr: "Isi data usaha, pelanggan, dan sampai sepuluh baris dengan persen pajaknya. Halaman ini menghitung total, lalu Anda cetak atau simpan sebagai PDF. Bisa juga untuk penawaran. Tanpa akun dan watermark, dan data Anda tidak keluar dari browser.",
    h1: "Buat invoice online gratis, langsung jadi PDF",
    intro: [
      "Anda butuh satu invoice rapi hari ini, bukan langganan. Isi halaman ini, simpan PDF-nya, lalu kirim."
    ],
    sections: [
      {
        h2: "Isi sebuah invoice",
        body: [
          "Yang umum: nomor unik, tanggal, nama dan alamat usaha, nama dan alamat pelanggan, keterangan barang atau jasa, jumlah, harga satuan, pajak, dan total.",
          "Tambahkan jatuh tempo dan nomor rekening. Dua hal ini paling sering terlupa, dan paling sering membuat pembayaran terlambat.",
          "Invoice ini bukan faktur pajak. Kalau usaha Anda PKP, faktur pajak tetap dibuat lewat sistem Direktorat Jenderal Pajak."
        ]
      },
      {
        h2: "Cara total dihitung",
        body: [
          "Setiap baris dihitung dulu, lalu pajak dihitung sekali per tarif dari jumlah barisnya.",
          "Contohnya: 1.500.000 ditambah 3 jam × 200.000 menjadi 2.100.000. Pajak di contoh ini 0%, jadi totalnya sama. Isi persen pajak hanya kalau usaha Anda memungutnya."
        ]
      },
      {
        h2: "Penomoran tanpa salah",
        body: [
          "Pakai satu urutan tanpa lompat dan tanpa kembar: INV-2027-001, INV-2027-002. Halaman ini tidak mengingat nomor terakhir, jadi catat.",
          "Jangan ubah invoice yang sudah dikirim. Batalkan, lalu buat yang baru."
        ]
      },
      {
        h2: "Kalau halaman ini tidak cukup lagi",
        body: [
          "Lebih dari beberapa invoice per minggu, waktunya habis untuk hal lain: mencari nomor terakhir, mengecek siapa yang sudah bayar, menagih. Template pelacak invoice gratis kami di Excel membantu untuk satu orang.",
          "Kalau invoice berasal dari pesanan, pengiriman, atau jam kerja, sistem milik Anda bisa membuatnya dari data itu, mengirimnya, dan menagih yang terlambat."
        ]
      }
    ],
    faq: [
      {
        q: "Benar-benar gratis?",
        a: "Ya. Tanpa akun, tanpa masa percobaan, tanpa watermark. Kami membuat software bisnis custom, dan lewat halaman ini sebagian pemilik usaha mengenal kami."
      },
      {
        q: "Apakah Anda melihat data pelanggan saya?",
        a: "Tidak. Dokumennya dibuat dan dicetak oleh browser Anda. Kami hanya menghitung bahwa alat ini dipakai."
      },
      {
        q: "Bisa diubah lagi nanti?",
        a: "Tidak. Tidak ada yang disimpan, jadi kotaknya kosong saat halaman dibuka lagi. Simpan PDF-nya, atau pakai template invoice Excel gratis kalau ingin file yang bisa diubah."
      }
    ]
  },
};
