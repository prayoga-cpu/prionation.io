import type { SectionContent } from "./types";

// See systems-en.ts for the rules on prices and proof.
export const systemsId: SectionContent = {
  "custom-crm": {
    navLabel: "CRM custom",
    seoTitle: "Jasa pembuatan CRM custom: biaya 2027, beli atau bangun · PRIONATION",
    metaDescription:
      "Biaya CRM custom di 2027, harga Salesforce dan HubSpot, kalkulator perbandingan tiga tahun, dan kapan Anda sebaiknya tidak membuat CRM sendiri.",
    badge: "Sistem · Pelanggan dan penjualan",
    tldr: "Beli CRM jika penjualan Anda mengikuti jalur umum: prospek, telepon, penawaran, tanda tangan. Bangun sendiri jika data pelanggan harus menjalankan pekerjaan setelah penjualan, dan tim Anda masih memakai spreadsheet di samping CRM untuk itu. Dua agensi yang harganya kami periksa memulai versi pertama dari $12.000 sampai $15.000, ditambah 15 sampai 20% per tahun untuk pemeliharaan.",
    h1: "CRM custom untuk bisnis Anda: berapa biayanya dan kapan perlu dibuat",
    intro: [
      "Kebanyakan perusahaan yang meminta CRM custom sebenarnya sudah membayar CRM. Tim berhenti memakainya karena tidak cocok dengan cara kerja sebenarnya, sehingga informasi kembali ke spreadsheet dan WhatsApp.",
      "Halaman ini membantu Anda memutuskan dengan angka: berapa harga CRM siap pakai, berapa biaya CRM custom, dan kapan membuat sendiri adalah keputusan yang salah.",
    ],
    sections: [
      {
        h2: "Apa yang bisa dilakukan CRM custom",
        body: [
          "CRM siap pakai bagus untuk kontak, peluang penjualan, pengingat, dan email. Jika hanya itu kebutuhan Anda, beli saja.",
          "CRM custom sepadan ketika data pelanggan harus menjalankan pekerjaan Anda sendiri: harga mengikuti aturan Anda, penawaran yang disetujui menjadi pekerjaan dengan tanggal dan penanggung jawab, stok dipesan, pelanggan melihat statusnya, dan faktur dikirim ke tool akuntansi. Tidak ada yang mengetik pelanggan yang sama dua kali.",
          "Gambar di atas adalah daftar pelanggan Epidom, produk kami sendiri. Pelanggan disimpan di kasir, sehingga total belanja, jumlah pesanan, dan kunjungan terakhir terisi sendiri. Itulah perbedaan yang perlu dicari: datanya terisi dari pekerjaan sehari-hari.",
        ],
      },
      {
        h2: "Biaya CRM custom di 2027",
        body: [
          "Ini harga yang dipublikasikan perusahaan lain, dibaca pada 30 Desember 2026. Ini bukan harga kami. Kami memberi harga tetap setelah demo yang berfungsi, karena harga bergantung pada data Anda dan tool yang dihubungkan.",
          "Pemeliharaan adalah biaya yang sering tidak disebut dalam penawaran. Kedua agensi menyebut 15 sampai 20% dari biaya pembuatan setiap tahun. Minta secara tertulis, bersama biaya hosting, sebelum membandingkan.",
        ],
        table: {
          head: ["Pilihan", "Harga yang dipublikasikan", "Yang perlu ditambahkan"],
          rows: [
            ["CRM custom, versi pertama (SolGuruz)", "$12.000 sampai $20.000, untuk sekitar 10 pengguna", "15 sampai 20% per tahun untuk pemeliharaan, dan hosting $500 sampai $2.000 per bulan"],
            ["CRM custom, versi sederhana (Galaxy Weblinks)", "$15.000 sampai $40.000", "15 sampai 20% per tahun untuk pemeliharaan"],
            ["Salesforce Starter Suite", "$25 per pengguna per bulan", "Pengaturan dan waktu penyesuaian"],
            ["Salesforce Pro Suite", "$100 per pengguna per bulan, ditagih tahunan", "Pengaturan dan waktu penyesuaian"],
            ["HubSpot Sales Hub Professional", "$90 sampai $100 per pengguna per bulan", "Biaya onboarding $1.500, sekali"],
          ],
        },
      },
      {
        h2: "Kapan sebaiknya tidak membuat CRM",
        body: [
          "Jangan membuat jika pemakainya kurang dari sepuluh orang, jika proses penjualan Anda masih berubah setiap bulan, atau jika belum ada yang benar-benar mencoba CRM siap pakai. Langganan lebih murah dan bisa dipakai minggu ini.",
          "Jangan membuat untuk mendapatkan fitur yang sudah dijual semua orang: kampanye email, rekaman telepon, skor prospek. Anda akan membayar untuk menirunya, dengan hasil yang lebih lemah.",
          "Jangan membuat untuk memperbaiki masalah disiplin. Jika tim tidak mencatat telepon hari ini, software baru tidak akan mengubahnya. Mulailah dengan template data pelanggan gratis kami di Excel, dan lihat apakah kebiasaannya bertahan sebulan.",
        ],
      },
      {
        h2: "Lima tanda CRM Anda sudah tidak cukup",
        body: [
          "Ada spreadsheet di samping CRM, dan spreadsheet itulah yang dipercaya orang.",
          "Setelah penjualan, seseorang mengetik ulang data pelanggan ke tool lain untuk menjadwalkan pekerjaan atau membuat faktur.",
          "Anda membayar lisensi untuk orang yang hanya perlu melihat satu layar.",
          "Aturan harga Anda tidak muat di tool penawaran, sehingga setiap penawaran diperiksa manual.",
          "Pertanyaan sederhana seperti 'pelanggan mana yang menunggu kita hari ini?' butuh lebih dari satu menit untuk dijawab.",
          "Dua atau tiga tanda ini sudah cukup untuk membandingkan pilihan custom, no-code, atau siap pakai dengan serius.",
        ],
      },
      {
        h2: "Sistem pelanggan yang kami bangun",
        body: [
          "The Lead Agent bekerja dengan agen properti di Australia. Pencarian prospek dan pengaturan janji temu dikerjakan manual, dan setiap agen baru menambah kalender serta tindak lanjut yang harus dikoordinasikan. Kami membangun platform web milik perusahaan itu, dengan satu data bersama untuk setiap prospek, dari kontak pertama sampai janji temu.",
          "Pelajarannya berlaku untuk tim penjualan mana pun: sepakati dulu arti 'memenuhi syarat' dan 'terjadwal' sebelum mengotomatiskan. Jika tiga orang memberi tiga jawaban, software hanya akan menyebarkan kebingungan lebih cepat.",
        ],
      },
      {
        h2: "Cara mulai tanpa mempertaruhkan anggaran",
        body: [
          "Tulis satu alur, dari permintaan baru sampai faktur dibayar: siapa mengerjakan setiap langkah dan di mana dicatat. Pembuat brief software gratis kami memberi Anda halaman itu dalam file Word.",
          "Lalu uji. Dalam Blueprint Sprint dua minggu (€300), kami memetakan data dan tool Anda lalu membangun demo yang berfungsi untuk satu alur itu. Anda mencobanya bersama tim sebelum memutuskan pembangunan penuh, dan €300 itu dihitung sebagai bagian dari biayanya.",
        ],
      },
    ],
    faq: [
      {
        q: "Berapa biaya pembuatan CRM custom?",
        a: "Dua agensi yang mempublikasikan harga memulai versi pertama dari $12.000 (SolGuruz) dan $15.000 (Galaxy Weblinks), dibaca pada 30 Desember 2026. Tambahkan 15 sampai 20% per tahun untuk pemeliharaan, ditambah hosting. Jumlah tool yang dihubungkan dan kondisi data Anda paling memengaruhi harga.",
      },
      {
        q: "Apakah CRM custom lebih murah daripada Salesforce atau HubSpot?",
        a: "Jarang untuk tim kecil. Sepuluh lisensi seharga $100 per bulan menjadi $36.000 selama tiga tahun, mendekati biaya versi pertama custom dengan pemeliharaannya, belum termasuk hosting. Custom mulai unggul jika banyak orang memakainya sedikit-sedikit, atau jika CRM menggantikan tool lain dan berjam-jam mengetik ulang. Kalkulator di halaman ini menghitungnya dengan angka Anda.",
      },
      {
        q: "Berapa lama pembuatannya?",
        a: "SolGuruz menyebut 4 sampai 8 minggu untuk versi pertama, Galaxy Weblinks 2 sampai 4 bulan. Kami mulai dengan sprint dua minggu yang menghasilkan demo yang berfungsi, lalu memberi harga tetap dan tanggal untuk versi pertama.",
      },
      {
        q: "Bisakah kontak kami dipindahkan dari CRM lama atau Excel?",
        a: "Bisa. Perkirakan ada data ganda dan kolom yang artinya berubah dari tahun ke tahun. Membersihkannya adalah bagian dari pekerjaan dan harus tercantum dalam penawaran.",
      },
      {
        q: "Siapa pemilik CRM setelah selesai?",
        a: "Anda. Kode, akun, dan data atas nama Anda, sehingga Anda bisa berganti pemasok tanpa kehilangan riwayat pelanggan.",
      },
      {
        q: "Bisakah CRM custom terhubung ke software akuntansi kami?",
        a: "Biasanya bisa, jika software itu menyediakan koneksi. Tetap pakai software akuntansinya: CRM cukup mengirim data faktur, bukan menggantikannya.",
      },
    ],
  },

  "custom-inventory-system": {
    navLabel: "Sistem stok custom",
    seoTitle: "Aplikasi stok barang custom: harga dan kapan perlu dibuat · PRIONATION",
    metaDescription:
      "Harga Zoho Inventory dan inFlow, biaya sistem stok custom, dan cara mengetahui mana yang cocok untuk gudang atau toko Anda.",
    badge: "Sistem · Stok dan gudang",
    tldr: "Catat stok di Excel selama hanya satu orang yang memperbaruinya, beli aplikasi stok jika beberapa orang memindahkan barang, dan bangun sistem custom hanya jika stok Anda mengikuti aturan yang tidak dikenal aplikasi itu: resep, batch, beberapa lokasi, atau barang yang sudah dijanjikan untuk suatu pekerjaan. Satu agensi mempublikasikan $90.000 ke atas untuk sistem inventaris custom, jadi uji satu alur dulu sebelum berkomitmen.",
    h1: "Aplikasi stok barang: mulai dari Excel, beli, atau buat sendiri",
    intro: [
      "Stok menjadi salah tanpa suara. Dua orang menjual barang terakhir, kiriman diterima tetapi tidak dicatat, lalu hitungannya dibetulkan manual hari Jumat.",
      "Di bawah ini ada template Excel gratis untuk stok kecil, harga aplikasi inventaris utama, dan tes jujur untuk mengetahui apakah Anda perlu sistem sendiri.",
    ],
    sections: [
      {
        h2: "Template Excel gratis dan kemampuannya",
        body: [
          "Template ini punya tiga sheet. Di Barang, Anda mencatat apa yang disimpan dan batas untuk memesan ulang. Di Mutasi, Anda menulis satu baris untuk setiap barang masuk, barang keluar, kehilangan, atau koreksi. Jumlah stok dihitung otomatis, dan barang di bawah batas diberi tanda.",
          "Aturan yang membuatnya berhasil: jangan pernah mengetik langsung di jumlah stok. Tulis mutasi. Saat hitungan salah, Anda bisa melihat penyebabnya.",
          "Sheet terakhir berisi sepuluh pertanyaan yang memberi tahu kapan file ini sudah terlalu kecil untuk pekerjaannya.",
        ],
      },
      {
        h2: "Kapan Excel sudah tidak cukup",
        body: [
          "Dua orang perlu memperbarui stok pada saat yang sama. Penjualan dan stok ada di file yang berbeda. Anda menjual sesuatu yang dibuat dari barang lain, sehingga satu penjualan seharusnya mengurangi lima baris. Stok ada di lebih dari satu tempat. Atau pelanggan mendengar 'ya, ada' padahal tidak.",
          "Pada titik itu, rumus tambahan tidak akan membantu. Masalahnya bukan lagi hitungan, tetapi beberapa orang yang harus berbagi satu data yang benar.",
        ],
      },
      {
        h2: "Beli atau bangun: harga yang dipublikasikan",
        body: [
          "Harga dibaca di halaman masing-masing perusahaan pada 30 Desember 2026. Tidak ada yang merupakan harga kami.",
          "Selisihnya memang besar. Aplikasi inventaris dipakai bersama oleh ribuan perusahaan. Jika ada yang cocok, beli saja.",
        ],
        table: {
          head: ["Pilihan", "Harga yang dipublikasikan", "Cocok jika"],
          rows: [
            ["Template Excel kami", "Gratis", "Satu orang memperbarui satu stok"],
            ["Zoho Inventory", "$29 sampai $249 per bulan, ditagih tahunan", "Anda membeli dan menjual kembali barang, dengan 2 sampai 7 pengguna"],
            ["inFlow Inventory", "$99 sampai $699 per bulan, ditagih tahunan", "Beberapa orang memindahkan stok, dengan barcode dan pesanan pembelian"],
            ["Sistem custom (Cleveroad)", "$90.000 sampai $300.000 lebih", "Aturan stok adalah pembeda bisnis Anda"],
          ],
        },
      },
      {
        h2: "Empat kasus ketika sistem custom masuk akal",
        body: [
          "Anda mengolah barang yang disimpan. Dengan resep, paket, atau batch produksi, satu penjualan memakai beberapa barang dalam jumlah berbeda.",
          "Stok sudah dijanjikan sebelum keluar. Proyek, penyewaan, atau pengiriman memesan barang untuk tanggal tertentu, dan yang penting adalah apa yang tersedia Selasa depan.",
          "Stok, penjualan, dan staf adalah satu pekerjaan. Orang di kasir menjual, menerima, dan menghitung, dan tidak akan membuka tiga tool untuk itu.",
          "Aplikasi yang Anda coba masih butuh spreadsheet di sampingnya. Jika cara mengakalinya memakan waktu lebih lama daripada waktu yang dihemat, Anda sudah membayar software custom, dalam bentuk gaji.",
        ],
      },
      {
        h2: "Cara kami membangun stok di Epidom",
        body: [
          "Epidom adalah produk kami sendiri, dipakai setiap hari oleh 12 kafe, toko roti, dan restoran. Gambar di atas menunjukkan layar stoknya, dengan data contoh.",
          "Setiap produk punya cara stok sendiri. Croissant yang dipanggang per batch mengurangi jumlah yang sudah dihitung. Latte yang dibuat saat dipesan mengambil susu, kopi, dan gelas dari resepnya. Setiap perubahan melewati satu daftar mutasi: pembelian, produksi, penjualan, penyesuaian, limbah, atau retur. Pemeriksaan setiap malam membandingkan saldo, sehingga selisih ditemukan sebelum pemilik menyadarinya.",
          "Layar ini juga menunjukkan yang salah. Jika barang terjual melebihi jumlah yang dihitung, barang itu ditandai, bukan disembunyikan. Angka minus yang jujur lebih berguna daripada angka rapi yang salah.",
        ],
      },
      {
        h2: "Mulai dari satu alur",
        body: [
          "Sistem gudang lengkap adalah proyek besar. Satu alur tidak. Pilih yang paling merugikan Anda, misalnya 'kiriman datang dan stok benar lima menit kemudian'.",
          "Blueprint Sprint (€300, dua minggu) mengubah alur itu menjadi demo yang berfungsi dengan barang Anda sendiri. Jika ternyata aplikasi siap pakai lebih cocok, kami akan mengatakannya, dan Anda hanya mengeluarkan €300, bukan setahun.",
        ],
      },
    ],
    faq: [
      {
        q: "Apakah template Excel stok barang ini benar-benar gratis?",
        a: "Ya. File langsung terunduh, tanpa email dan tanpa formulir. Bisa dibuka di Excel, Google Sheets, dan LibreOffice, dan semuanya boleh Anda ubah.",
      },
      {
        q: "Berapa biaya pembuatan sistem stok atau gudang custom?",
        a: "Cleveroad, agensi yang mempublikasikan harganya, menyebut $90.000 sampai $300.000 lebih, dengan $90.000 sampai $120.000 untuk versi dasar (dibaca 30 Desember 2026). Lingkup yang lebih kecil lebih murah: satu alur di satu lokasi berbeda jauh dengan sistem gudang.",
      },
      {
        q: "Bisakah Excel mencatat stok barang masuk dan keluar?",
        a: "Bisa, untuk satu orang dan satu tempat. Catat setiap mutasi dan biarkan rumus menghitung jumlahnya, seperti di template kami. Cara ini berhenti berhasil jika beberapa orang mengubah file bersamaan atau satu penjualan memakai beberapa barang.",
      },
      {
        q: "Bisakah sistem custom memakai pemindai barcode?",
        a: "Bisa. Kebanyakan pemindai bekerja seperti keyboard, dan kamera ponsel juga bisa membaca kode. Uji dengan label Anda sendiri saat demo, karena hasil cetak dan pencahayaan lebih sering bermasalah daripada software-nya.",
      },
      {
        q: "Bagaimana jika internet mati?",
        a: "Itu pilihan rancangan yang harus dibuat sejak awal. Kasir Epidom tetap bisa menjual saat offline dan mengirim data penjualan ketika koneksi kembali. Sistem stok bisa melakukan hal yang sama jika direncanakan sejak hari pertama.",
      },
      {
        q: "Kami punya toko roti atau restoran. Perlu sistem sendiri?",
        a: "Kemungkinan tidak. Lihat dulu produk yang dibuat untuk bisnis makanan, termasuk Epidom buatan kami. Custom masuk akal untuk dapur pusat, penjualan grosir, atau beberapa merek.",
      },
    ],
  },

  "custom-scheduling-system": {
    navLabel: "Sistem jadwal custom",
    seoTitle: "Aplikasi jadwal dan booking custom: kapan perlu dibuat · PRIONATION",
    metaDescription:
      "Aplikasi booking mulai sekitar €12 per bulan, jadi mengapa membuat sendiri? Harga Calendly, Deputy, dan SimplyBook, serta aturan yang membuat custom sepadan.",
    badge: "Sistem · Jadwal dan booking",
    tldr: "Jika Anda memesan satu orang untuk satu slot, atau mengatur shift di satu lokasi, beli saja tool-nya: harga yang dipublikasikan mulai sekitar €12 per bulan untuk booking dan $5 per orang per bulan untuk shift. Bangun sistem jadwal sendiri jika satu booking harus memeriksa beberapa hal sekaligus, seperti orang, kendaraan, keahlian, dan waktu perjalanan, dan satu kesalahan merugikan Anda satu hari kerja.",
    h1: "Aplikasi jadwal dan booking custom: kapan layak dibuat",
    intro: [
      "Jadwal terlihat mudah sampai pengecualian datang: teknisi yang hanya bersertifikat untuk satu mesin, mobil yang sudah keluar, pelanggan yang hanya bisa pagi.",
      "Kebanyakan bisnis sebaiknya membeli tool jadwal. Halaman ini menunjukkan yang mana, berapa harganya, dan daftar pendek alasan untuk membuat sendiri.",
    ],
    sections: [
      {
        h2: "Pertama, kenali jenis jadwal Anda",
        body: [
          "Janji temu: pelanggan memilih slot kosong dengan seseorang. Tool booking mengerjakan ini dengan baik.",
          "Shift: Anda menentukan siapa bekerja kapan, dan staf melakukan absensi. Tool jadwal staf mengerjakan ini dengan baik.",
          "Pekerjaan lapangan: satu pekerjaan butuh orang, peralatan, tempat, dan durasi, dan jadwalnya bergeser jika ada yang terlambat. Di sinilah tool siap pakai mulai kewalahan, dan dari sinilah kebanyakan permintaan custom berasal.",
        ],
      },
      {
        h2: "Berapa harga tool siap pakai",
        body: [
          "Harga dibaca di halaman masing-masing perusahaan pada 30 Desember 2026. Jika salah satunya cocok untuk kasus Anda, ambil saja: bisa berjalan minggu ini. Untuk satu tim di satu tempat, template jadwal shift Excel gratis kami mungkin sudah cukup.",
        ],
        table: {
          head: ["Tool", "Harga yang dipublikasikan", "Dibuat untuk"],
          rows: [
            ["Calendly", "$10 sampai $16 per pengguna per bulan", "Pertemuan dengan satu orang atau tim"],
            ["SimplyBook.me", "€11,90 sampai €49,90 per bulan, ditagih tahunan", "Layanan yang dipesan online oleh pelanggan"],
            ["Deputy", "$5 sampai $9 per orang per bulan", "Shift dan absensi"],
            ["Skello", "Mulai €79 per bulan", "Jadwal staf di Prancis"],
          ],
        },
      },
      {
        h2: "Lima aturan yang sulit bagi tool siap pakai",
        body: [
          "Satu booking butuh dua hal atau lebih yang kosong bersamaan, misalnya orang, ruangan, dan mesin.",
          "Durasinya bergantung pada pekerjaan: kunjungan yang sama butuh satu jam untuk satu pelanggan dan empat jam untuk yang lain.",
          "Perjalanan antara dua pekerjaan ikut dihitung, sehingga satu jam kosong belum tentu benar-benar kosong.",
          "Booking punya harga, uang muka, atau kontrak, dan jadwal harus berhenti jika salah satunya belum ada.",
          "Jika satu pekerjaan mundur, yang lain harus bergeser, dan pelanggan harus diberi tahu.",
          "Satu aturan masih bisa diakali. Tiga aturan, setiap hari, adalah pekerjaan penuh waktu bagi seseorang di kantor Anda.",
        ],
      },
      {
        h2: "Yang sudah kami bangun",
        body: [
          "Epidom, produk kami untuk kafe dan restoran, punya jadwal staf seperti pada gambar di atas, ditampilkan dengan data contoh. Manajer menempatkan blok shift, menerbitkan jadwal seminggu, dan staf melakukan absensi. Kehadiran, jam kerja, dan lembur berasal dari data yang sama, sehingga tidak ada yang mengetik ulang.",
          "Expeditop, marketplace transportasi Prancis yang kami bangun, menjadwalkan hal lain: pengiriman. Pengangkut menjawab permintaan dengan harga, kendaraan, dan slot waktu, lalu pelanggan memilih satu. Pekerjaan berbayar yang belum punya sopir setelah 48 jam diteruskan otomatis, tidak menunggu di kotak masuk seseorang.",
          "Keduanya hampir tidak punya layar yang sama, dan itulah intinya: bentuk jadwal mengikuti bisnis di baliknya.",
        ],
      },
      {
        h2: "Yang perlu diputuskan sebelum ada kode",
        body: [
          "Aturan mana yang tidak boleh dilanggar, dan mana yang boleh diabaikan manajer. Siapa yang boleh memindahkan booking. Apa yang disampaikan ke pelanggan, dan kapan. Apa yang terjadi saat seseorang sakit.",
          "Tulis semuanya dalam satu halaman. Jika Anda tidak bisa menjawab pertanyaan terakhir, jadwal Anda hanya ada di kepala satu orang, dan itulah risiko yang sebenarnya.",
        ],
      },
      {
        h2: "Uji dengan hari tersulit Anda",
        body: [
          "Jangan menguji sistem jadwal dengan minggu yang mudah. Ambil hari terburuk bulan lalu dan lihat apakah sistem bisa menyelamatkannya.",
          "Begitulah kami memakai Blueprint Sprint: dua minggu dan €300 untuk demo yang berfungsi, diisi dengan satu hari nyata Anda. Blueprint dan demonya tetap milik Anda, lanjut atau tidak.",
        ],
      },
    ],
    faq: [
      {
        q: "Berapa biaya pembuatan sistem booking custom?",
        a: "Kami tidak menemukan harga publik yang kami percaya untuk kasus ini, jadi kami tidak menyebut angka. Harganya mengikuti jumlah aturan, tool yang dihubungkan, dan perangkat yang dipakai. Kami memberi harga tetap setelah sprint dua minggu seharga €300 yang menghasilkan demo yang berfungsi.",
      },
      {
        q: "Apakah Calendly atau SimplyBook.me cukup untuk bisnis kecil?",
        a: "Sering kali cukup. Jika pelanggan memesan satu orang untuk durasi yang sudah pasti, mulailah dari sana. Cari yang lain hanya jika satu booking harus memeriksa beberapa hal sekaligus.",
      },
      {
        q: "Bisakah staf melihat jadwal di ponsel?",
        a: "Bisa, dan isinya sebaiknya sedikit saja: hari ini, pekerjaan berikutnya, dan satu tombol. Layar seperti itu dipakai. Salinan kecil dari layar kantor tidak.",
      },
      {
        q: "Bisakah mengirim pengingat lewat WhatsApp atau SMS?",
        a: "Bisa, lewat penyedia pesan yang menagih per pesan. Tentukan dulu pesan yang penting: pengingat sehari sebelumnya dan pemberitahuan jika ada perubahan biasanya cukup.",
      },
      {
        q: "Bisakah menghitung rute terbaik?",
        a: "Perhitungan rute adalah masalah khusus yang sudah diselesaikan tool yang ada. Sistem custom sebaiknya terhubung ke salah satunya, bukan membuat ulang.",
      },
      {
        q: "Bisakah kami mulai dari jadwal Excel kami?",
        a: "Bisa. File itu menunjukkan aturan yang sebenarnya, termasuk yang tidak pernah ditulis. Bawa apa adanya, lengkap dengan warna dan catatannya.",
      },
    ],
  },

  "custom-client-portal": {
    navLabel: "Portal pelanggan custom",
    seoTitle: "Portal pelanggan custom: biaya, fitur, dan alternatifnya · PRIONATION",
    metaDescription:
      "Apa yang harus ada di portal pelanggan, harga SuiteDash, Softr, dan Assembly, biaya portal custom, dan portal nyata yang kami bangun untuk Expeditop.",
    badge: "Sistem · Pelanggan online",
    tldr: "Portal pelanggan sepadan jika pelanggan terus menanyakan hal yang sama: pesanan saya sampai mana, boleh minta fakturnya, dulu sepakatnya apa? Jika Anda hanya berbagi file dan faktur dengan beberapa klien, pakai portal siap pakai, mulai sekitar $19 per bulan. Bangun sendiri jika pelanggan harus bertindak di dalam proses Anda: meminta penawaran, menyetujuinya, membayar, dan memantau pekerjaan.",
    h1: "Portal pelanggan custom: isinya apa, dan kapan perlu dibuat sendiri",
    intro: [
      "Hitung pesan yang dijawab tim Anda kemarin yang hanya menanyakan sesuatu sudah sampai mana. Angka itu adalah alasan untuk punya portal pelanggan.",
      "Halaman ini membahas isi portal, pilihan siap pakai beserta harganya, dan portal yang kami bangun, tempat pelanggan memesan, membayar, dan memantau pengiriman mereka.",
    ],
    sections: [
      {
        h2: "Yang sebenarnya diinginkan pelanggan",
        body: [
          "Status pesanan mereka, dengan bahasa sederhana, tanpa menelepon.",
          "Dokumen mereka: penawaran, faktur, bukti pengiriman, kontrak.",
          "Satu hal yang harus dilakukan berikutnya: setuju, bayar, pilih tanggal, atau kirim file yang kurang.",
          "Cara bertanya yang tetap terhubung dengan pesanan yang benar.",
          "Selain empat hal ini, semuanya bisa menunggu versi kedua. Kebanyakan portal gagal karena dibuka dengan dashboard yang tidak diminta siapa pun.",
        ],
      },
      {
        h2: "Portal siap pakai dan harganya",
        body: [
          "Harga dibaca pada 30 Desember 2026 di halaman masing-masing perusahaan. Baris terakhir adalah perkiraan sebuah agensi untuk portal custom. Tidak ada yang merupakan harga kami.",
        ],
        table: {
          head: ["Pilihan", "Harga yang dipublikasikan", "Cocok jika"],
          rows: [
            ["SuiteDash", "$19 sampai $99 per bulan, bukan per pengguna", "Anda berbagi file, faktur, dan tugas dengan klien"],
            ["Softr", "Mulai $19 per bulan, ditagih tahunan", "Data Anda sudah ada di Airtable atau tabel serupa"],
            ["Assembly", "Mulai $39 per bulan, ditagih tahunan", "Anda menjalankan perusahaan jasa dan ingin ruang klien yang siap pakai"],
            ["Portal custom (perkiraan ScienceSoft)", "Mulai $70.000", "Pelanggan memesan, membayar, dan memantau di dalam proses Anda sendiri"],
          ],
        },
      },
      {
        h2: "Kapan sebaiknya membuat sendiri",
        body: [
          "Portal harus mengubah sesuatu di operasional Anda. Saat pelanggan menyetujui penawaran, pekerjaan dibuat, sopir dipesan, atau stok dikunci.",
          "Harga Anda dihitung, bukan diambil dari daftar.",
          "Orang yang berbeda melihat hal yang berbeda: pelanggan, pemasok, dan tim Anda melihat pesanan yang sama dari tiga sisi.",
          "Jika portal Anda hanya menampilkan file dan faktur, jangan membuatnya. Pakai yang sudah jadi. Kalau di kantor belum ada daftar yang rapi, mulailah dari situ: template orderan Excel dan template catatan piutang kami gratis.",
        ],
      },
      {
        h2: "Portal yang kami bangun: Expeditop",
        body: [
          "Expeditop adalah marketplace transportasi di Prancis. Pelanggan menjelaskan barang yang perlu dipindahkan dalam satu kalimat, diketik atau diucapkan, lalu formulir terisi sendiri untuk diperiksa. Pengangkut menjawab dengan harga, kendaraan, dan slot waktu. Pelanggan membandingkan, bisa mengusulkan harga lain, dan baru membayar saat menyetujui penawaran.",
          "Setelah itu, tempat yang sama memuat pesan, pelacakan, foto penjemputan dan pengantaran, serta kuitansi. Gambar di atas berasal dari akun demo dengan nama fiktif.",
          "Platform ini menggantikan sistem di Airtable dan n8n, dan kami merilis sekitar 70 pembaruan antara 23 September dan 26 November 2026. Di balik portal, tim tetap memegang kendali: setiap berkas pengangkut diperiksa orang sebelum penawaran pertama.",
        ],
      },
      {
        h2: "Tiga kesalahan yang perlu dihindari",
        body: [
          "Meminta kata sandi terlalu cepat. Biarkan pelanggan membuka satu pesanan dari tautan aman sebelum diminta membuat akun.",
          "Menampilkan istilah internal Anda. 'Menunggu alokasi' tidak berarti apa-apa bagi pelanggan. 'Kami sedang memilih sopir Anda' jelas.",
          "Membangun portal sebelum sistem di baliknya. Jika tim Anda masih memperbarui spreadsheet secara manual, portal hanya menampilkan kabar lama ke lebih banyak orang.",
        ],
      },
      {
        h2: "Versi pertama dalam satu layar",
        body: [
          "Mulai dengan satu halaman per pesanan: sekarang di mana, berikutnya apa, satu tombol. Kirim ke sepuluh pelanggan dan hitung telepon yang berkurang.",
          "Dalam Blueprint Sprint, kami membangun halaman itu sebagai demo yang berfungsi dengan pesanan Anda sendiri, dalam dua minggu, seharga €300. Anda akan tahu apakah portal lengkap layak dibuat, dan berapa seharusnya biayanya.",
        ],
      },
    ],
    faq: [
      {
        q: "Berapa biaya pembuatan portal pelanggan custom?",
        a: "ScienceSoft, yang mempublikasikan perkiraannya, menyebut titik awal $70.000 untuk portal pelanggan (dibaca 30 Desember 2026). Versi pertama yang terbatas pada status pesanan dan dokumen adalah proyek yang lebih kecil. Kami memberi harga tetap setelah sprint €300 dan demo yang berfungsi.",
      },
      {
        q: "Apa cara termurah untuk punya portal pelanggan?",
        a: "Tool siap pakai. SuiteDash mulai $19 per bulan tanpa biaya per pengguna, dan Softr $19 per bulan jika ditagih tahunan. Keduanya cukup untuk file, faktur, dan tugas sederhana.",
      },
      {
        q: "Apakah pelanggan benar-benar memakai portal?",
        a: "Mereka memakai portal yang menjawab lebih cepat daripada telepon. Kirim mereka langsung ke pesanannya dari email atau pesan, jangan disuruh mencari halaman login.",
      },
      {
        q: "Bisakah portal memakai nama dan domain kami?",
        a: "Bisa. Portal custom berjalan di domain Anda dengan merek Anda. Beberapa tool siap pakai juga menawarkannya, sering kali di paket yang lebih mahal.",
      },
      {
        q: "Amankah menampilkan pesanan dan faktur secara online?",
        a: "Ya, jika setiap pelanggan hanya bisa membuka datanya sendiri dan pemeriksaan itu dilakukan di server untuk setiap halaman. Tanyakan kepada pemasok bagaimana mereka mengujinya.",
      },
      {
        q: "Bisakah pelanggan membayar di portal?",
        a: "Bisa. Expeditop menerima pembayaran lewat Stripe saat pelanggan menyetujui penawaran. Data kartu tetap di penyedia pembayaran, tidak pernah di sistem Anda.",
      },
    ],
  },
};
