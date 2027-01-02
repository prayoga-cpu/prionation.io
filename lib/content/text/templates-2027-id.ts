import type { SectionContent } from "./types";

// Templates added in v3.39.0. Same shape and rules as templates-id.ts.
export const templates2027Id: SectionContent = {
  "project-tracker-template": {
    navLabel: "Template tracking project Excel",
    seoTitle: "Template tracking project Excel gratis: tugas dan deadline · PRIONATION",
    metaDescription:
      "Template Excel gratis untuk memantau proyek: setiap tugas dengan penanggung jawab dan tenggat, progres per proyek, dan keterlambatan berwarna merah. Tanpa email.",
    badge: "Template · Proyek",
    tldr: "File gratis ini memantau sampai 40 proyek dan 500 tugas. Anda mencatat setiap tugas, siapa yang mengerjakan, dan kapan selesai. File menampilkan progres tiap proyek, proyek yang perlu diperhatikan, dan siapa yang punya tugas terbanyak. Bisa dibuka di Excel, Google Sheets, dan LibreOffice.",
    h1: "Template tracking project Excel gratis untuk beberapa proyek sekaligus",
    intro: ["Banyak daftar proyek ditinggalkan karena tidak ada yang tahu baris mana yang harus dilihat. File ini langsung menjawab tiga hal: apa yang terlambat, proyek mana yang bermasalah, dan siapa yang terlalu sibuk."],
    sections: [
      {
        h2: "Isi template tracking project",
        body: [
          "Tiga sheet kerja dan satu halaman bantuan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Proyek", "Proyek, penanggung jawab, tenggat", "Tugas, selesai, terlambat, progres, status"],
            ["Tugas", "Proyek, tugas, orang, prioritas, tenggat, progres", "Sisa hari dan status"],
            ["Tim", "Nama anggota tim", "Tugas terbuka, terlambat, selesai dalam 7 hari"],
          ],
        },
      },
      {
        h2: "Siap dipakai dalam lima belas menit",
        body: [
          "Mulai dari proyek dan tim. Sheet tugas mengambil daftar dari sana, jadi nama selalu ditulis sama.",
          "Lalu tambahkan tugas. Buat cukup kecil agar selesai dalam satu minggu. “Buat ulang website” adalah proyek, “tulis halaman kontak” adalah tugas.",
          "Progres cukup kira-kira: 0%, 50%, atau 100%. Di contoh, proyek website menunjukkan 50% dengan satu tugas terlambat. Statusnya perlu perhatian, walaupun tenggatnya masih sebulan lagi.",
        ],
      },
      {
        h2: "Rapat Senin sepuluh menit",
        body: [
          "Buka Proyek dan baca hanya baris merah dan oranye. Satu pertanyaan per baris: apa yang menghambat?",
          "Lalu buka Tim. Kalau hampir semua keterlambatan ada pada satu orang, masalahnya beban kerja, bukan orangnya. Pindahkan satu tugas atau satu tanggal.",
          "Tenggat yang sudah mundur tiga kali biasanya menyembunyikan keputusan yang belum diambil siapa pun. Tulis keputusan itu sebagai tugas, dengan nama.",
        ],
      },
      {
        h2: "Kapan file bersama tidak cukup lagi",
        body: [
          "File ini cocok bila satu orang yang memperbaruinya. Masalah mulai muncul saat banyak orang mengubahnya, atau saat klien menelepon untuk menanyakan progres.",
          "Untuk proyek dengan anggaran biaya, pakai template biaya proyek kami. Kalau tugas saling bergantung, template Gantt chart menggeser tanggalnya untuk Anda.",
        ],
      },
    ],
    faq: [
      { q: "Apakah bisa dipakai bersama tim?", a: "Bisa, lewat Google Sheets atau OneDrive. Buat satu aturan: setiap orang hanya mengubah tugasnya sendiri. Tidak ada pemberitahuan saat ada perubahan, jadi rapat Senin tetap perlu." },
      { q: "Bagaimana progres proyek dihitung?", a: "Rata-rata progres semua tugasnya. Satu tugas selesai dan satu belum dimulai menghasilkan 50%." },
      { q: "Apakah ada Gantt chart?", a: "Tidak. File ini adalah daftar tugas per proyek. Template Gantt chart kami yang terpisah menggambar jadwal dan menghubungkan tugas." },
    ],
  },

  "production-schedule-template": {
    navLabel: "Template jadwal produksi Excel",
    seoTitle: "Template jadwal produksi Excel gratis dengan beban kerja · PRIONATION",
    metaDescription:
      "Template jadwal produksi Excel gratis: pesanan per stasiun kerja dan per hari, sisa jam kerja, dan hari yang kelebihan beban berwarna merah sebelum Anda berjanji.",
    badge: "Template · Produksi",
    tldr: "File gratis ini merencanakan apa yang dibuat, di stasiun kerja mana, dan hari apa. Jumlah pesanan diubah menjadi jam kerja memakai kecepatan dan waktu persiapan Anda, lalu beban 14 hari ditampilkan untuk maksimal 10 stasiun. Merah berarti pekerjaan melebihi jam yang ada. Muat 500 pesanan dan 100 produk.",
    h1: "Template jadwal produksi Excel gratis, lengkap dengan beban tiap stasiun kerja",
    intro: ["Jadwal produksi gagal kalau hanya menulis jumlah tanpa jam kerja. Sepuluh meja dan sepuluh rak tidak sama lamanya, dan pelanggan baru tahu setelah tanggalnya lewat."],
    sections: [
      {
        h2: "Isi template jadwal produksi",
        body: [
          "Daftar pesanan, daftar produk, dan papan beban kerja.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Pesanan", "Nomor, produk, jumlah, stasiun, hari, jumlah jadi", "Sisa jam, progres, status"],
            ["Beban", "Stasiun dan jam kerja per hari, tanggal awal", "Jam terencana per stasiun selama 14 hari"],
            ["Produk", "Unit per jam, waktu persiapan dalam menit", "Tidak ada: dipakai sheet lain"],
          ],
        },
      },
      {
        h2: "Mengubah pesanan menjadi jam kerja",
        body: [
          "Ukur satu produksi nyata tiap produk: berapa lama menyiapkan mesin atau oven, lalu berapa unit selesai dalam satu jam. Perkiraan hampir selalu terlalu optimis.",
          "Di contoh, 24 kursi dengan kecepatan 2 per jam butuh 12 jam, ditambah 30 menit persiapan. Stasiun perakitan bekerja 8 jam sehari. Hari itu menjadi merah karena 12,5 jam tidak muat.",
          "Kalau satu produk melewati tiga stasiun, buat tiga baris dengan nomor pesanan yang sama. Setiap stasiun punya harinya sendiri.",
        ],
      },
      {
        h2: "Lihat papan beban sebelum menjanjikan tanggal",
        body: [
          "Ketik tanggal awal di B3 dan baca barisnya. Hijau berarti muat. Oranye berarti lebih dari 80% hari itu terpakai. Merah berarti terlalu banyak.",
          "Sengaja sisakan ruang di beberapa hari. Kerusakan mesin, karyawan sakit, dan pesanan mendadak akan mengisinya.",
          "Di akhir hari, ketik jumlah yang benar-benar jadi. Sisa jam berkurang, dan pesanan yang terlambat menjadi merah keesokan harinya.",
        ],
      },
      {
        h2: "Untuk bakery, bengkel, dan percetakan",
        body: [
          "Stasiun bisa berupa mesin, oven, meja kerja, atau orang. Bakery bisa menulis “oven” dan “pembentukan adonan”, dengan jumlah roti per jam sebagai kecepatan.",
          "Kalau jadwal bergantung pada stok bahan, pakai bersama template bill of materials kami. File itu menunjukkan komponen yang kurang sebelum pesanan masuk ke produksi.",
        ],
      },
    ],
    faq: [
      { q: "Apakah file ini memindahkan pesanan secara otomatis?", a: "Tidak. File menunjukkan kelebihan beban dan Anda yang memilih apa yang dipindah. Penjadwalan otomatis butuh aturan prioritas, alat, dan orang yang tidak bisa ditebak rumus." },
      { q: "Apakah cocok untuk bakery?", a: "Cocok. Pakai oven dan meja kerja sebagai stasiun, dan jumlah roti atau loyang per jam sebagai kecepatan. Satu baris per produk per hari." },
      { q: "Apa itu perencanaan kapasitas?", a: "Membandingkan jam kerja yang direncanakan dengan jam yang tersedia di satu stasiun. Sheet Beban menampilkannya selama 14 hari." },
    ],
  },

  "vendor-comparison-template": {
    navLabel: "Template perbandingan vendor Excel",
    seoTitle: "Template perbandingan vendor Excel: skor dan biaya 3 tahun · PRIONATION",
    metaDescription:
      "Template perbandingan vendor dan supplier Excel gratis: nilai empat vendor dengan kriteria Anda, gugurkan yang tidak memenuhi syarat, bandingkan biaya 3 tahun.",
    badge: "Template · Pembelian",
    tldr: "File gratis ini membandingkan sampai empat vendor dengan maksimal 40 kriteria. Anda memberi bobot pada tiap kriteria, nilai 0 sampai 5 untuk tiap vendor, dan menandai yang wajib. File menghitung skor, biaya tiga tahun, dan kesimpulan. Sepuluh kriteria untuk memilih software bisnis sudah tersedia.",
    h1: "Template perbandingan vendor Excel gratis, dengan skor berbobot dan biaya sebenarnya",
    intro: ["Yang menang sering kali demo terbaik, bukan pilihan terbaik. Menulis kebutuhan sebelum melihat demo adalah perlindungan paling murah."],
    sections: [
      {
        h2: "Isi template perbandingan vendor",
        body: [
          "Anda mengisi dua sheet dan membaca jawabannya di sheet ketiga.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Hasil", "Nama vendor, maksimal empat", "Skor, syarat wajib yang gagal, biaya tiga tahun, peringkat, kesimpulan"],
            ["Nilai", "Kriteria, wajib atau tidak, bobot, nilai 0 sampai 5", "Merah bila syarat wajib tidak terpenuhi"],
            ["Biaya", "Setiap biaya: sekali, per bulan, atau per tahun", "Total selama tiga tahun"],
          ],
        },
      },
      {
        h2: "Tulis kriteria sebelum demo pertama",
        body: [
          "Mulai dari sepuluh kriteria di file, yang ditulis untuk memilih software. Hapus yang tidak penting dan tambahkan milik Anda. Untuk supplier barang, pikirkan waktu kirim, minimum order, dan retur.",
          "Batasi yang wajib. Lebih dari empat, semua vendor gugur dan Anda akhirnya mengabaikan aturan itu.",
          "Minta demo dengan contoh Anda sendiri: satu pesanan nyata, termasuk pengecualiannya. Beri nilai saat demo berlangsung, bukan besoknya.",
        ],
      },
      {
        h2: "Kenapa yang termurah bisa kalah",
        body: [
          "Di contoh, vendor B paling murah: 91.400.000 untuk tiga tahun. Vendor itu gugur karena tidak bisa mengekspor semua data Anda.",
          "Vendor C mendapat 79% dengan biaya 140.400.000. Vendor A mendapat 74% dengan biaya 132.400.000. Selisih 8.000.000 adalah harga lima poin itu. Anda yang menentukan apakah sepadan.",
          "Baris biaya yang kosong adalah pertanyaan untuk vendor, bukan angka nol. Biaya pemasangan, pemindahan data, dan perubahan paling sering tidak ditulis di penawaran.",
        ],
      },
      {
        h2: "Kalau tidak ada vendor yang cocok",
        body: [
          "Kalau semua gagal di syarat wajib yang sama, mungkin masalahnya bukan vendornya. Mungkin cara kerja Anda memang tidak ada di produk siap pakai.",
          "Bandingkan satu kolom lagi: sistem yang dibuat khusus untuk kebutuhan itu. Panduan kami tentang ERP atau software custom menjelaskan kapan itu layak, dan kapan tidak.",
          "Untuk menyaring tiga produk dengan cepat, mulai dari alat perbandingan software kami.",
        ],
      },
    ],
    faq: [
      { q: "Bagaimana cara kerja skor berbobot?", a: "Setiap nilai dikalikan bobot kriterianya. Totalnya dibagi nilai maksimal, jadi vendor dengan nilai 5 di semua kriteria mendapat 100%." },
      { q: "Bisa untuk membandingkan ERP atau CRM?", a: "Bisa. Sepuluh kriteria di file ditulis untuk software bisnis. Tambahkan pekerjaan yang harus dilakukan software di perusahaan Anda, satu per baris." },
      { q: "Berapa vendor yang sebaiknya dibandingkan?", a: "Tiga biasanya cukup, maksimal empat. Lebih dari itu, gugurkan dulu yang tidak memenuhi syarat wajib sebelum minta demo." },
    ],
  },

  "kpi-dashboard-template": {
    navLabel: "Template dashboard KPI Excel",
    seoTitle: "Template dashboard KPI Excel gratis: target dan tren bulanan · PRIONATION",
    metaDescription:
      "Template dashboard KPI Excel gratis: satu angka per bulan untuk tiap indikator, selisih dengan target berwarna, perubahan, dan rata-rata. Tanpa makro dan email.",
    badge: "Template · Manajemen",
    tldr: "File gratis ini memantau sampai 30 KPI selama 12 bulan. Anda mengetik target, lalu satu angka per bulan. Pilih bulannya, dan setiap KPI tampil dengan target, perubahan dari bulan lalu, rata-rata, dan warna. Tanpa makro, dan bisa diunduh tanpa email.",
    h1: "Template dashboard KPI Excel gratis, diisi sepuluh menit per bulan",
    intro: ["Dashboard berguna kalau mengubah apa yang Anda lakukan hari Senin. Banyak yang gagal karena menampilkan empat puluh angka tanpa satu pun target."],
    sections: [
      {
        h2: "Isi template dashboard KPI",
        body: [
          "Satu sheet untuk diisi, satu untuk dibaca.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Dashboard", "Bulan, dari 1 sampai 12", "Target, bulan ini, perubahan, rata-rata, status"],
            ["Angka", "Nama KPI, arah, target, satu angka per bulan", "Tidak ada: dipakai dashboard"],
          ],
        },
      },
      {
        h2: "Lima sampai delapan KPI, bukan tiga puluh",
        body: [
          "Untuk setiap angka, tanyakan: kalau buruk, siapa melakukan apa? Kalau jawabannya tidak ada, hapus angka itu.",
          "Gabungkan hasil dan penyebab. Omzet menceritakan bulan lalu. Pesanan tepat waktu dan lamanya membalas penawaran memberi gambaran bulan depan.",
          "File berisi enam contoh untuk usaha kecil: omzet, pelanggan baru, pesanan tepat waktu, keluhan, tagihan belum dibayar, dan hari tidak masuk.",
        ],
      },
      {
        h2: "Membaca warnanya",
        body: [
          "Hijau: target tercapai. Oranye: kurang dari 10% dari target. Merah: lebih jauh. Untuk keluhan atau tagihan, lebih kecil lebih baik, dan file membalik aturannya.",
          "Di contoh, omzet Maret 431 juta melampaui target 420 juta. Namun tagihan belum dibayar naik ke 82 juta dengan target 60 juta. Penjualan terlihat bagus sementara uangnya belum masuk.",
          "Satu bulan merah adalah pertanyaan. Tiga bulan berturut-turut adalah masalah yang perlu masuk ke action plan.",
        ],
      },
      {
        h2: "Dari mana angkanya",
        body: [
          "Bagian yang lama bukan dashboard-nya, tetapi mengumpulkan angka dari kasir, pembukuan, dan tiga file lain.",
          "Kalau butuh lebih dari satu jam per bulan, atau dua orang mendapat hasil berbeda, dashboard yang terhubung ke sistem Anda mulai layak dipertimbangkan.",
        ],
      },
    ],
    faq: [
      { q: "KPI apa yang cocok untuk usaha kecil?", a: "Omzet, margin, pesanan tepat waktu, tagihan belum dibayar, dan pelanggan baru sudah mencakup sebagian besar usaha. Tambahkan satu yang khas, misalnya barang terbuang untuk bakery." },
      { q: "Apakah dashboard ini diperbarui otomatis?", a: "Tidak. Anda mengetik satu angka per bulan. Pembaruan otomatis butuh koneksi ke kasir, pembukuan, atau sistem pesanan." },
      { q: "Apakah ada grafiknya?", a: "Tidak ada. Setiap baris menunjukkan target, perubahan, dan warna dalam satu halaman. Untuk grafik, pilih satu baris di sheet Angka lalu sisipkan grafik." },
    ],
  },

  "work-order-template": {
    navLabel: "Template work order Excel",
    seoTitle: "Template work order Excel gratis: surat perintah kerja · PRIONATION",
    metaDescription:
      "Template work order Excel gratis: surat perintah kerja siap cetak dan ditandatangani, plus daftar pekerjaan dengan keterlambatan, jam kerja, dan biaya suku cadang.",
    badge: "Template · Lapangan",
    tldr: "File gratis ini mencetak surat perintah kerja dari sebuah daftar. Pilih nomor pekerjaan dan halamannya terisi: pelanggan, alamat, pekerjaan, teknisi, tenggat, dengan tempat untuk suku cadang, jam, dan tanda tangan. Daftarnya memuat 500 pekerjaan dan menunjukkan keterlambatan per teknisi.",
    h1: "Template work order Excel gratis: surat perintah kerja dan daftar pekerjaan",
    intro: ["Work order kertas berguna di lokasi, lalu hilang di mobil. Daftarnyalah yang menjaga agar jam kerja, suku cadang, dan tagihannya tidak ikut hilang."],
    sections: [
      {
        h2: "Isi template work order",
        body: [
          "Satu halaman untuk dicetak dan dua untuk memantau.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Surat kerja", "Nomor pekerjaan", "Pelanggan, alamat, pekerjaan, teknisi, tenggat"],
            ["Daftar", "Satu baris per pekerjaan, lalu jam dan suku cadang setelah selesai", "Selesai, terlambat, hari ini, atau terbuka"],
            ["Teknisi", "Nama teknisi", "Pekerjaan terbuka, terlambat, selesai, jam, suku cadang"],
          ],
        },
      },
      {
        h2: "Dari telepon sampai tanda tangan",
        body: [
          "Catat setiap permintaan di Daftar saat itu juga, walaupun belum ada tanggalnya. Pekerjaan yang hanya ada di ingatan adalah yang terlupakan.",
          "Pilih nomornya di Surat kerja, lalu cetak atau simpan sebagai PDF.",
          "Di lokasi, teknisi menulis suku cadang, jam kerja, dan hasilnya. Pelanggan menandatangani. Tanda tangan itu menyelesaikan sebagian besar perdebatan soal tagihan.",
        ],
      },
      {
        h2: "Menulis pekerjaan dengan jelas",
        body: [
          "Tulis masalah dan hasil yang diminta, bukan cara memperbaikinya: “pintu oven tidak rapat, harus tahan 250 derajat”. Teknisi yang memilih caranya.",
          "Tambahkan hal yang mencegah kunjungan kedua: tipe alat, lantai, kode pintu, dan siapa yang dicari.",
          "Di contoh, satu pekerjaan dengan tenggat 28 Desember belum punya tanggal selesai. Pekerjaan itu tampil terlambat di Daftar dan pada baris teknisinya.",
        ],
      },
      {
        h2: "Dari surat kerja ke tagihan",
        body: [
          "Seminggu sekali, saring Daftar untuk pekerjaan selesai dan cocokkan dengan tagihan. Saat kertas bergerak lambat, ada pekerjaan selesai yang tidak pernah ditagih.",
          "Untuk alat yang perlu servis berkala, pakai template jadwal maintenance kami. File itu menunjukkan tanggal servis berikutnya.",
        ],
      },
    ],
    faq: [
      { q: "Apa saja yang harus ada di work order?", a: "Nomor, pelanggan dan alamat, pekerjaan, siapa yang mengerjakan, tenggat, suku cadang, jam kerja, dan tanda tangan. Template ini memuat semuanya." },
      { q: "Bisakah teknisi mengisinya di ponsel?", a: "Kurang nyaman. Kirim PDF untuk dibaca di lokasi, lalu ketik hasilnya di Daftar. Mengisi langsung di ponsel membutuhkan aplikasi." },
      { q: "Apa bedanya work order dan penawaran harga?", a: "Penawaran memberi tahu harga sebelum pelanggan setuju. Work order memberi tahu tim Anda apa yang harus dikerjakan sesudahnya." },
    ],
  },

  "action-plan-template": {
    navLabel: "Template action plan Excel",
    seoTitle: "Template action plan Excel gratis: target, tugas, PIC · PRIONATION",
    metaDescription:
      "Template action plan (rencana aksi) Excel gratis: tiga sampai lima target terukur, tindakan untuk tiap target, PIC dan tenggat, dengan keterlambatan berwarna merah.",
    badge: "Template · Manajemen",
    tldr: "File gratis ini menghubungkan setiap target dengan tindakan untuk mencapainya. Target punya angka awal, angka tujuan, dan tenggat. Tindakan punya satu orang dan satu tanggal. File menunjukkan berapa bagian target yang tercapai dan tindakan yang terlambat. Muat 20 target dan 300 tindakan.",
    h1: "Template action plan Excel gratis: target, tindakan, nama, dan tanggal",
    intro: ["Rencana bulan Januari jarang gagal karena targetnya buruk. Rencana gagal karena di bulan Maret tidak ada yang ingat siapa harus mengerjakan apa."],
    sections: [
      {
        h2: "Isi template action plan",
        body: [
          "Dua sheet, agar rencananya tetap mudah dibaca.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Target", "Target, ukuran, awal, tujuan, angka sekarang, tenggat", "Bagian yang tercapai, jumlah tindakan, selesai, terlambat, status"],
            ["Tindakan", "Target, tindakan, orang, mulai, tenggat, tanggal selesai", "Sisa hari dan status"],
          ],
        },
      },
      {
        h2: "Menulis target yang bisa diukur",
        body: [
          "“Meningkatkan layanan” tidak bisa diperiksa. “Membalas permintaan harga dalam 2 hari, bukan 5” bisa. Tulis angka hari ini, karena tanpa angka itu tidak ada yang tahu apakah Anda maju.",
          "Tiga sampai lima target cukup untuk usaha kecil. File muat 20, tetapi itu bukan saran.",
          "Di contoh, waktu balasan turun dari 5 hari menjadi 4, dengan tujuan 2. Targetnya tercapai 33%.",
        ],
      },
      {
        h2: "Satu tindakan, satu nama, satu tanggal",
        body: [
          "Tindakan yang dipegang dua orang tidak dipegang siapa pun. Pilih satu; yang lain membantu.",
          "Mulai dengan kata kerja dan hasil yang terlihat: “buat daftar harga”, bukan “urus soal harga”.",
          "Kalau semua tindakan selesai dan angkanya tidak berubah, berarti tindakannya salah. Lebih baik tahu di bulan Maret daripada Desember.",
        ],
      },
      {
        h2: "Lima belas menit setiap minggu",
        body: [
          "Lihat hanya baris merah dan oranye. Tindakan yang terlambat punya tiga jalan: selesaikan minggu ini, ubah tanggalnya, atau batalkan. Tulis yang mana.",
          "Perbarui kolom angka sekarang sebulan sekali. Untuk memantau angka yang sama sepanjang tahun, pakai template dashboard KPI kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa bedanya action plan dan project tracker?", a: "Action plan dimulai dari target dan angka yang harus berubah. Project tracker dimulai dari pekerjaan yang harus diserahkan. Yang pertama untuk memutuskan, yang kedua untuk memantau pekerjaan besar." },
      { q: "Bagaimana menulis tindakan yang baik?", a: "Kata kerja, hasil yang terlihat, satu nama, dan satu tanggal. Kalau butuh lebih dari sebulan, pecah menjadi beberapa tindakan." },
      { q: "Bisa dicetak?", a: "Bisa. Kedua sheet dicetak mendatar, selebar satu halaman A4." },
    ],
  },

  "price-calculator-template": {
    navLabel: "Template hitung harga jual Excel",
    seoTitle: "Cara menghitung harga jual di Excel: template HPP gratis · PRIONATION",
    metaDescription:
      "Template Excel gratis untuk menghitung HPP dan harga jual: bahan, tenaga kerja, biaya overhead, margin, dan PPN. Tunjukkan produk yang dijual rugi.",
    badge: "Template · Keuangan",
    tldr: "File gratis ini menghitung harga jual untuk maksimal 100 produk atau jasa. Bahan, waktu kerja, dan bagian biaya overhead dijumlahkan, lalu margin dan biaya kartu ditambahkan. Hasilnya dibandingkan dengan harga Anda sekarang, produk yang rugi menjadi merah, dan daftar harga siap dicetak.",
    h1: "Template hitung HPP dan harga jual Excel gratis, sampai margin sebenarnya",
    intro: ["Banyak usaha kecil menentukan harga dengan menggandakan biaya bahan. Cara itu berhasil sampai ada produk yang butuh satu jam kerja."],
    sections: [
      {
        h2: "Isi template harga jual",
        body: [
          "Isi biaya sekali, lalu satu baris per produk.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Harga", "Bahan, menit kerja, margin yang diinginkan, harga sekarang", "HPP, harga yang disarankan, margin sebenarnya, status"],
            ["Daftar harga", "Tidak ada", "Daftar harga rapi termasuk pajak, siap cetak"],
            ["Pengaturan", "Biaya satu jam, overhead, jam produktif, PPN, biaya kartu", "Overhead per jam kerja"],
          ],
        },
      },
      {
        h2: "Cara menghitung harga jual",
        body: [
          "HPP = bahan + waktu kerja + bagian overhead. Overhead adalah sewa, listrik, asuransi, dan software. Bagi dengan jam yang benar-benar dipakai untuk produksi, bukan semua jam yang digaji.",
          "Harga sebelum pajak = HPP dibagi (1 - margin - biaya kartu). Margin 35% berarti 35% dari harga jual, bukan 35% ditambahkan ke biaya. Keduanya sering tertukar.",
          "Di contoh, overhead 16.000.000 untuk 320 jam menambah 50.000 pada setiap jam kerja. PPN yang dipakai contoh adalah 11%; ubah sesuai tarif yang berlaku untuk usaha Anda.",
        ],
      },
      {
        h2: "Produk yang diam-diam merugikan",
        body: [
          "Bingkai foto di contoh dijual 90.000 dan terlihat baik-baik saja. Setelah waktu kerja dan bagian sewa dihitung, HPP-nya 96.667. Setiap penjualan merugi.",
          "Produk merah punya empat jalan: harga naik, waktu lebih singkat, bahan lebih murah, atau berhenti dijual. Ada yang layak dipertahankan karena menarik pembeli, tetapi itu harus menjadi pilihan.",
          "Ukur waktu kerja sekali saja dengan ponsel. Hampir semua orang memperkirakan terlalu singkat.",
        ],
      },
      {
        h2: "Yang tidak diketahui kalkulator",
        body: [
          "File ini memberi harga yang Anda butuhkan, bukan harga yang mau dibayar pelanggan. Bandingkan dengan tiga pesaing sebelum mencetak daftar.",
          "Kalau harga berubah di setiap pesanan karena ukuran, pilihan, atau jumlah, daftar tetap tidak cukup. Biasanya di titik itulah perusahaan meminta alat penawaran harga sendiri.",
          "Untuk mencoba satu harga tanpa membuka file, pakai kalkulator harga jual kami.",
        ],
      },
    ],
    faq: [
      { q: "Apa bedanya margin dan markup?", a: "Margin adalah laba sebagai bagian dari harga jual. Markup adalah laba sebagai bagian dari biaya. Barang dengan biaya 60 dan harga 100 punya margin 40% dan markup 67%. File ini memakai margin." },
      { q: "Bagaimana menentukan harga jasa?", a: "Isi bahan dengan nol dan ketik menit kerjanya, termasuk perjalanan. Biaya per jam dan overhead menghitung sisanya." },
      { q: "Bisa untuk usaha jual beli barang?", a: "Bisa. Isi harga beli di kolom bahan, lalu menit untuk menerima, menyimpan, dan menjual satu barang." },
    ],
  },

  "business-budget-template": {
    navLabel: "Template anggaran perusahaan Excel",
    seoTitle: "Template anggaran perusahaan Excel: budget vs realisasi · PRIONATION",
    metaDescription:
      "Template anggaran perusahaan Excel gratis untuk 12 bulan: rencana pendapatan dan biaya, realisasi di sebelahnya, selisih sejak Januari, dan laba tiap bulan.",
    badge: "Template · Keuangan",
    tldr: "File gratis ini memuat anggaran setahun dengan maksimal 50 baris. Anda mengetik rencana, lalu angka sebenarnya setiap akhir bulan. Pilih bulannya dan file menunjukkan selisih bulan itu dan sejak Januari, dengan warna merah bila meleset lebih dari 5%, serta laba per bulan.",
    h1: "Template anggaran perusahaan Excel gratis: rencana, realisasi, dan selisihnya",
    intro: ["Anggaran yang ditulis di Januari dan dibuka lagi di Desember hanya kenangan. Yang berguna adalah membandingkan setiap bulan, selagi masih bisa diubah."],
    sections: [
      {
        h2: "Isi template anggaran",
        body: [
          "Empat sheet: dua untuk diisi, dua untuk dibaca.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Perbandingan", "Bulan, dari 1 sampai 12", "Anggaran, realisasi, dan selisih, bulan ini dan sejak Januari"],
            ["Anggaran", "Baris pendapatan dan biaya, satu angka per bulan", "Total setahun"],
            ["Realisasi", "Satu angka sebenarnya per baris per bulan", "Total setahun"],
            ["Setahun", "Tidak ada", "Pendapatan, biaya, dan laba tiap bulan"],
          ],
        },
      },
      {
        h2: "Menyusun anggaran",
        body: [
          "Mulai dari pembukuan tahun lalu. Salin setiap baris, lalu ubah yang akan berbeda: sewa naik, karyawan baru, pelanggan yang pergi.",
          "Taruh biaya di bulan pembayarannya. Asuransi yang dibayar bulan Maret masuk ke Maret, bukan dibagi dua belas.",
          "Hati-hati dengan pendapatan. Kalau penjualan belum pasti, jangan dihitung. Kejutan baik lebih mudah diurus daripada kekurangan.",
        ],
      },
      {
        h2: "Membaca selisihnya",
        body: [
          "Lihat selisih sejak Januari, bukan hanya bulan ini. Satu tagihan terlambat membuat satu bulan terlihat bagus dan bulan berikutnya buruk.",
          "Di contoh, pembelian mencapai 240 juta setelah dua bulan dari anggaran 220 juta, sementara penjualan online 22 juta di atas rencana. Penjualan naik, pembelian ikut naik: baris merah itu bukan kesalahan, tetapi anggarannya perlu diperbarui.",
          "Listrik 14 juta dari anggaran 12 juta, dan penjualan tidak menjelaskannya. Di situlah Anda perlu bertindak.",
        ],
      },
      {
        h2: "Anggaran, arus kas, dan pembukuan",
        body: [
          "Anggaran menunjukkan apakah Anda akan untung. Anggaran tidak menunjukkan apakah uangnya ada di hari gajian: untuk itu pakai template cash flow kami.",
          "Angka ini untuk mengelola usaha. Laporan keuangan dari akuntan Anda tetap diperlukan.",
        ],
      },
    ],
    faq: [
      { q: "Angka diisi dengan atau tanpa PPN?", a: "Tanpa PPN kalau usaha Anda mengkreditkan PPN. Kalau tidak, isi jumlah yang benar-benar dibayar." },
      { q: "Selisih berapa yang masih wajar?", a: "File memberi warna oranye sampai 5% dan merah di atasnya. Untuk baris kecil, 5% tidak berarti banyak, jadi lihat juga jumlah uangnya." },
      { q: "Seberapa sering diperbarui?", a: "Isi realisasi sebulan sekali. Tinjau anggarannya setiap tiga bulan, dan simpan salinan versi pertama." },
    ],
  },

  "attendance-sheet-template": {
    navLabel: "Template absensi karyawan Excel",
    seoTitle: "Template absensi karyawan Excel gratis: jam dan terlambat · PRIONATION",
    metaDescription:
      "Template absensi karyawan Excel gratis: jam masuk, jam pulang, jam kerja, menit terlambat, sakit, izin, dan cuti per orang per bulan, plus daftar hadir siap cetak.",
    badge: "Template · Tim",
    tldr: "File gratis ini mencatat siapa yang masuk, jam datang, dan jam pulang. Jam kerja dihitung setelah dikurangi istirahat, menit terlambat dihitung otomatis, lalu hari hadir, tidak hadir, sakit, dan cuti dijumlahkan per orang per bulan. Ada halaman untuk tanda tangan. Muat 50 orang dan 1.500 baris.",
    h1: "Template absensi karyawan Excel gratis, dengan keterlambatan dan daftar tanda tangan",
    intro: ["Merekap absensi dari buku tulis di akhir bulan makan satu malam, dan selalu berakhir dengan perdebatan tentang hari Selasa tertentu. Kalau diketik setiap hari, cukup dua menit."],
    sections: [
      {
        h2: "Isi template absensi",
        body: [
          "Catatan harian, rekap bulan, dan satu halaman untuk dicetak.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Catatan", "Tanggal, nama, status, masuk, pulang, istirahat", "Jam kerja dan menit terlambat"],
            ["Rekap bulan", "Tanggal awal bulan, nama, jam masuk yang ditentukan", "Hari hadir, terlambat, tidak hadir, sakit, cuti, jam"],
            ["Lembar tanda tangan", "Tanggal", "Daftar nama dengan tempat tanda tangan"],
          ],
        },
      },
      {
        h2: "Cara memakainya",
        body: [
          "Di Rekap bulan, ketik nama tim dan jam masuk masing-masing. Keterlambatan dihitung dari jam itu.",
          "Di Catatan, tambahkan satu baris per orang per hari. Tulis jam seperti 8:30. Kalau tidak masuk, pilih statusnya dan kosongkan jamnya.",
          "Shift malam bisa dihitung: dari 22:00 sampai 6:00 dengan istirahat 30 menit menjadi 7,5 jam.",
        ],
      },
      {
        h2: "Apa yang terlihat dari rekap bulan",
        body: [
          "Cari pola, bukan satu hari. Karyawan yang selalu terlambat hari Senin mungkin punya masalah transportasi yang selesai dengan mengubah jadwal.",
          "Di contoh, satu orang datang 8:12 untuk jadwal 8:00. Barisnya menunjukkan 12 menit terlambat berwarna merah, dan rekap menjumlahkannya.",
          "Sebelum memotong gaji karena terlambat, periksa aturan ketenagakerjaan serta perjanjian kerja Anda. File ini hanya menghitung menit.",
        ],
      },
      {
        h2: "Absensi, timesheet, atau jadwal shift?",
        body: [
          "File ini menjawab “siapa yang masuk?”. Untuk mengetahui jam dipakai di proyek mana, pakai timesheet. Untuk merencanakan minggu depan, pakai jadwal shift.",
          "File yang bisa diubah semua orang adalah bukti yang lemah. Simpan lembar yang ditandatangani, dan periksa berapa lama harus disimpan.",
        ],
      },
    ],
    faq: [
      { q: "Bagaimana menghitung jam kerja di Excel?", a: "Jam pulang dikurangi jam masuk, dikurangi istirahat. File juga menghitung shift yang selesai setelah tengah malam." },
      { q: "Bisakah karyawan absen sendiri?", a: "Hanya di halaman cetak. File tidak bisa memeriksa siapa yang mengetik dan jam berapa." },
      { q: "Berapa karyawan yang bisa dicatat?", a: "50 orang dan 1.500 baris. Dengan 20 orang dan 22 hari kerja, cukup untuk sekitar tiga bulan. Setelah itu mulai salinan baru." },
    ],
  },

  "packing-list-template": {
    navLabel: "Template packing list Excel",
    seoTitle: "Template packing list Excel gratis: berat, CBM, koli · PRIONATION",
    metaDescription:
      "Contoh packing list Excel gratis: jumlah koli, isi, berat bersih dan kotor, volume CBM, dan berat volumetrik yang dipakai ekspedisi. Siap cetak untuk ekspor.",
    badge: "Template · Pengiriman",
    tldr: "File gratis ini membuat packing list untuk satu pengiriman dengan maksimal 100 baris. Ketik isi setiap jenis koli, berat, dan ukurannya. File menjumlahkan koli, barang, berat bersih, berat kotor, dan volume, serta menghitung berat volumetrik yang sering ditagih ekspedisi. Kedua halaman siap cetak.",
    h1: "Template packing list Excel gratis, berat dan volume dihitung otomatis",
    intro: ["Kiriman yang tertahan di bea cukai, atau tagihan kirim dua kali lipat dari perkiraan, sering berawal dari packing list yang diisi pada menit terakhir."],
    sections: [
      {
        h2: "Isi template packing list",
        body: [
          "Satu sheet untuk barang, satu untuk pengiriman.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Packing list", "Barang, kode, koli, isi, berat, ukuran", "Total barang, berat bersih dan kotor, meter kubik"],
            ["Pengiriman", "Pengirim, penerima, pesanan, ekspedisi, angka pembagi", "Total, berat volumetrik, berat yang mungkin ditagih"],
          ],
        },
      },
      {
        h2: "Berat bersih, kotor, dan volumetrik",
        body: [
          "Berat bersih adalah barangnya saja. Berat kotor menambah kardus, pengisi, dan palet. Berat kotor yang lebih kecil dari berat bersih menjadi merah karena pasti salah ketik.",
          "Berat volumetrik mengubah ukuran menjadi kilogram: volume dalam sentimeter kubik dibagi angka dari ekspedisi. 5000 dan 6000 sering dipakai. Tanyakan angka ekspedisi Anda.",
          "Di contoh, semua koli beratnya 157,2 kg tetapi volumenya 2,178 m³. Dibagi 5000, hasilnya 436 kg, dan ekspedisi biasanya menagih yang lebih besar. Membongkar kursi sebelum dikemas menghemat lebih banyak daripada diskon.",
        ],
      },
      {
        h2: "Yang harus ada di packing list",
        body: [
          "Nomor dan tanggal, pengirim, penerima, nomor pesanan atau invoice, jumlah koli, isi, berat, dan ukuran. Beri nomor pada setiap koli dan tulis tanda yang sama di luarnya.",
          "Untuk ekspor, jumlah dan nama barang harus sama persis dengan commercial invoice. Tanyakan kepada forwarder Anda apa lagi yang diminta negara tujuan.",
          "Masukkan satu salinan ke koli yang ditandai, berikan satu ke sopir, dan kirim satu ke pembeli.",
        ],
      },
      {
        h2: "Packing list atau surat jalan?",
        body: [
          "Surat jalan membuktikan barang yang diterima, dan penerima menandatanganinya. Packing list memberi tahu ekspedisi dan bea cukai isi setiap koli. Banyak pengiriman butuh keduanya, dan kami punya template untuk masing-masing.",
        ],
      },
    ],
    faq: [
      { q: "Apakah packing list sama dengan invoice?", a: "Tidak. Invoice menunjukkan harga dan meminta pembayaran. Packing list menunjukkan koli, berat, dan ukuran, tanpa harga." },
      { q: "Bagaimana menghitung CBM?", a: "Panjang x lebar x tinggi dalam sentimeter, dibagi 1.000.000, menjadi meter kubik satu koli. File mengalikannya dengan jumlah koli." },
      { q: "Bisa dicetak di kertas A4?", a: "Bisa. Kedua sheet dicetak mendatar, selebar halaman." },
    ],
  },

  "bill-of-materials-template": {
    navLabel: "Template bill of materials Excel",
    seoTitle: "Template bill of materials (BOM) Excel gratis: biaya produk · PRIONATION",
    metaDescription:
      "Template bill of materials (BOM) Excel gratis: komponen dan susut per produk, biaya satu unit, jumlah yang bisa dibuat dari stok, dan komponen yang harus dibeli.",
    badge: "Template · Produksi",
    tldr: "File gratis ini mendaftar komponen setiap produk yang Anda buat, termasuk susutnya. File menunjukkan biaya komponen satu unit, berapa unit yang bisa dibuat dari stok, dan apa yang harus dibeli untuk rencana Anda. Muat 100 produk, 300 komponen, dan 1.000 baris.",
    h1: "Template bill of materials Excel gratis: biaya produk dan komponen yang harus dibeli",
    intro: ["Sekrup yang kurang biasanya ketahuan saat meja sudah setengah jadi. Bill of materials memajukan penemuan itu ke hari perencanaan."],
    sections: [
      {
        h2: "Isi template bill of materials",
        body: [
          "Tiga sheet yang dihubungkan kode komponen.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Produk", "Produk, jumlah yang akan dibuat", "Biaya komponen, jumlah yang bisa dibuat, status"],
            ["Bahan per produk", "Produk, komponen, jumlah untuk satu unit, susut", "Biaya, kebutuhan rencana, unit yang mungkin"],
            ["Komponen", "Kode, komponen, supplier, harga, stok", "Kebutuhan, yang harus dibeli, biaya pembelian"],
          ],
        },
      },
      {
        h2: "Membuat BOM pertama",
        body: [
          "Ambil satu produk jadi dan catat semua isinya, termasuk lem, kemasan, dan label. Komponen kecil menghentikan produksi sama pastinya dengan yang besar.",
          "Ketik jumlah untuk satu unit dan susutnya. Papan yang dipotong dengan sisa 10% berbiaya 10% lebih mahal, dan di situ margin sering hilang.",
          "Di contoh, komponen satu meja jati berbiaya sekitar 986.650 sebelum ongkos kerja.",
        ],
      },
      {
        h2: "Apa yang bisa dibuat hari ini?",
        body: [
          "Untuk setiap komponen, file membagi stok dengan kebutuhan satu unit. Hasil terkecil yang menentukan.",
          "Contohnya merencanakan 10 meja. Papan dan pernisnya cukup, tetapi 30 kaki meja hanya cukup untuk 7 unit. Sheet Komponen menulisnya dengan jelas: beli 10 kaki.",
          "Setiap produk dibandingkan dengan seluruh stok. Kalau dua produk memakai komponen yang sama, percayai kolom yang harus dibeli, karena kolom itu menjumlahkan keduanya.",
        ],
      },
      {
        h2: "Satu tingkat, dan batasnya",
        body: [
          "BOM ini satu tingkat: produk terdiri dari komponen. Kalau satu komponen juga dirakit sendiri, ketik bagian-bagiannya langsung di produk.",
          "Untuk menambah ongkos kerja dan overhead, bawa biaya komponen ke template harga jual kami. Untuk tanggal dan mesin, pakai jadwal produksi.",
        ],
      },
    ],
    faq: [
      { q: "Apa itu bill of materials?", a: "Daftar lengkap komponen dan jumlah yang dibutuhkan untuk membuat satu unit produk. Sering disingkat BOM." },
      { q: "Bagaimana menghitung susut bahan?", a: "Ketik persentase di sebelah jumlahnya. Susut 10% pada 1,2 m² dihitung sebagai 1,32 m² di biaya dan pembelian." },
      { q: "Apakah stok saya ikut berubah?", a: "Tidak. Ketik stok di sheet Komponen. Template stok barang kami mencatat barang masuk dan keluar." },
    ],
  },

  "bank-reconciliation-template": {
    navLabel: "Template rekonsiliasi bank Excel",
    seoTitle: "Template rekonsiliasi bank Excel gratis: cari selisihnya · PRIONATION",
    metaDescription:
      "Contoh rekonsiliasi bank Excel gratis: tempel rekening koran dan pembukuan, lihat baris yang cocok, yang belum tercatat, dan asal selisih saldonya.",
    badge: "Template · Keuangan",
    tldr: "File gratis ini membandingkan rekening koran dengan pembukuan Anda, sampai 500 baris di tiap sisi. Baris dengan referensi dan jumlah yang sama dicocokkan, yang hilang di salah satu sisi ditampilkan, dan selisih kedua saldo dijelaskan. Kalau selisihnya nol, bulan itu selesai.",
    h1: "Template rekonsiliasi bank Excel gratis yang menemukan baris yang hilang",
    intro: ["Bank menunjukkan satu saldo, pembukuan menunjukkan saldo lain, dan keduanya benar. Selisihnya ada di beberapa baris, dan tugasnya adalah menemukannya."],
    sections: [
      {
        h2: "Isi template rekonsiliasi bank",
        body: [
          "Dua daftar dan satu halaman jawaban.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Hasil", "Kedua saldo akhir", "Saldo yang disesuaikan, selisih, baris yang perlu diperiksa"],
            ["Bank", "Baris dari rekening koran", "Cocok, atau belum ada di pembukuan"],
            ["Pembukuan", "Baris dari pembukuan Anda", "Cocok, atau belum masuk bank"],
          ],
        },
      },
      {
        h2: "Rekonsiliasi satu bulan, langkah demi langkah",
        body: [
          "Unduh rekening koran dan tempel barisnya di Bank. Lakukan hal yang sama untuk Pembukuan. Uang keluar ditulis minus di kedua sisi.",
          "Beri setiap baris referensi yang ada di kedua sisi: nomor invoice, cek, atau setoran. Tanpa itu, file hanya bisa memintanya.",
          "Ketik kedua saldo akhir di Hasil. File menyesuaikan masing-masing dengan baris yang belum ada, lalu membandingkannya.",
        ],
      },
      {
        h2: "Membaca contohnya",
        body: [
          "Bank menunjukkan 56.419.000 dan pembukuan 59.804.000. Dua baris belum masuk bank: pembayaran 4.600.000 dan invoice 7.800.000. Biaya bank 185.000 belum dicatat di pembukuan.",
          "Setelah disesuaikan, kedua sisi menjadi 59.619.000 dan selisihnya nol. Yang tersisa hanya mencatat biaya banknya.",
          "Dua pembayaran yang sama tidak tertukar: kalau bank punya satu dan pembukuan dua, yang kedua ditandai.",
        ],
      },
      {
        h2: "Kalau selisihnya tidak hilang",
        body: [
          "Selisih yang habis dibagi 9 sering berarti dua angka tertukar. Cari juga setengah dari selisih, tanda satu jumlah ditulis di arah yang salah. Lalu periksa saldo awal.",
          "Setoran kartu dan QRIS adalah jebakan yang umum: bank menerima penjualan dikurangi biaya. Catat penjualan dan biayanya sebagai dua baris, dan setoran sebagai satu jumlah.",
          "Kalau rekonsiliasi butuh lebih dari setengah hari per bulan, pekerjaan ini bisa diotomatiskan.",
        ],
      },
    ],
    faq: [
      { q: "Seberapa sering rekonsiliasi bank dilakukan?", a: "Paling tidak sebulan sekali. Setiap minggu kalau pembayarannya banyak, karena kesalahan lebih mudah dicari di antara 50 baris daripada 500." },
      { q: "Kenapa baris yang ada di kedua sisi tidak cocok?", a: "Referensi atau jumlahnya berbeda. Cari spasi tambahan, nol yang hilang, atau selisih kecil. Keduanya harus sama persis." },
      { q: "Apakah ini menggantikan software akuntansi?", a: "Tidak. File ini memeriksa rekening bank. Akuntan Anda tetap membutuhkan pembukuannya." },
    ],
  },

  "skills-matrix-template": {
    navLabel: "Template matriks kompetensi Excel",
    seoTitle: "Template matriks kompetensi karyawan Excel gratis · PRIONATION",
    metaDescription:
      "Template matriks kompetensi (skill matrix) Excel gratis: siapa bisa mengerjakan apa, keahlian yang hanya dikuasai satu orang, dan sertifikat yang akan habis.",
    badge: "Template · Tim",
    tldr: "File gratis ini menunjukkan siapa bisa melakukan apa, dari 0 (belum bisa) sampai 4 (bisa melatih), untuk 40 orang dan 12 keahlian. Anda menentukan berapa orang yang dibutuhkan, dan file menunjukkan mana yang aman dan mana yang berisiko. Satu sheet memantau pelatihan dan mengingatkan 60 hari sebelum sertifikat habis.",
    h1: "Template matriks kompetensi Excel gratis: lihat di mana satu orang sakit bisa menghentikan kerja",
    intro: ["Setiap usaha kecil punya satu pekerjaan yang hanya dikuasai satu orang. Biasanya baru ketahuan di hari orang itu sakit."],
    sections: [
      {
        h2: "Isi template matriks kompetensi",
        body: [
          "Tiga sheet, diisi sekali dan ditinjau dua kali setahun.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Keahlian", "Keahlian, jumlah orang yang dibutuhkan", "Mandiri, sedang belajar, status"],
            ["Matriks", "Nama, jabatan, tingkat 0 sampai 4", "Jumlah keahlian yang dikuasai tiap orang"],
            ["Pelatihan", "Pelatihan, tanggal rencana, tanggal selesai, berlaku sampai", "Direncanakan, terlambat, berlaku, perlu diperpanjang, habis"],
          ],
        },
      },
      {
        h2: "Memilih dua belas keahlian",
        body: [
          "Tulis hal yang akan menghentikan usaha kalau besok tidak ada yang bisa: membuka toko, menjalankan gaji, mengemudikan mobil, menyalakan ulang server. Lewati yang bisa dipelajari dalam satu jam.",
          "Tentukan berapa orang yang dibutuhkan. Dua adalah aturan yang baik untuk pekerjaan harian: satu bisa cuti saat yang lain sakit.",
        ],
      },
      {
        h2: "Menentukan tingkat tanpa menyinggung",
        body: [
          "Jelaskan bahwa matriks ini tentang pekerjaan, bukan nilai seseorang. 0: belum bisa. 1: sedang belajar. 2: dengan bantuan. 3: mandiri. 4: bisa melatih.",
          "Minta setiap orang menilai diri sendiri, lalu sepakati bersama. Tingkat yang ditentukan sendirian di kantor sering salah dan selalu tidak disukai.",
          "Di contoh, hanya satu orang yang bisa mengemudikan mobil tanpa bantuan, padahal butuh dua. Orang lain sudah di tingkat 2: beberapa jam latihan lebih murah daripada merekrut.",
        ],
      },
      {
        h2: "Sertifikat yang ada masa berlakunya",
        body: [
          "Pertolongan pertama, keamanan pangan, listrik, forklift: beberapa sertifikat punya masa berlaku. Ketik tanggal habisnya, dan barisnya menjadi oranye 60 hari sebelumnya.",
          "Periksa masa berlaku yang benar untuk bidang Anda. File mengingatkan tanggalnya, tetapi tidak mengetahui aturannya.",
        ],
      },
    ],
    faq: [
      { q: "Apa itu matriks kompetensi?", a: "Tabel dengan orang di baris dan keahlian di kolom. Tabel ini menunjukkan siapa bisa melakukan apa, dan di mana usaha bergantung pada satu orang." },
      { q: "Seberapa sering diperbarui?", a: "Dua kali setahun, dan setiap ada karyawan masuk, keluar, atau selesai pelatihan." },
      { q: "Bisa lebih dari 12 keahlian?", a: "Tidak di file ini. Buat satu salinan per tim atau lokasi. Matriks dengan 40 kolom berhenti dibaca orang." },
    ],
  },

  "booking-schedule-template": {
    navLabel: "Template jadwal booking Excel",
    seoTitle: "Template jadwal booking Excel gratis, anti bentrok · PRIONATION",
    metaDescription:
      "Template jadwal booking Excel gratis untuk ruangan, kendaraan, dan alat: booking bentrok berwarna merah, tampilan per jam, dan total jam serta uang per bulan.",
    badge: "Template · Jadwal",
    tldr: "File gratis ini mencatat booking ruangan, kendaraan, mesin, atau meja. Kalau dua booking bertabrakan, kedua barisnya menjadi merah. Tampilan harian menunjukkan apa yang kosong tiap jam, dari pukul 8 sampai 21, dan setiap bulan jam serta uangnya dijumlahkan. Muat 15 ruang atau alat dan 1.000 booking.",
    h1: "Template jadwal booking Excel gratis yang menandai booking bentrok",
    intro: ["Dua orang, satu mobil, Senin jam sepuluh. Kalender bersama menunjukkan bentroknya kalau ada yang melihat. File ini menunjukkannya walaupun tidak ada yang melihat."],
    sections: [
      {
        h2: "Isi template jadwal booking",
        body: [
          "Satu daftar untuk diisi dan dua tampilan.",
        ],
        table: {
          head: ["Sheet", "Yang Anda isi", "Yang dihitung"],
          rows: [
            ["Booking", "Tanggal, mulai, selesai, ruang atau alat, pelanggan, telepon", "Jam, jumlah uang, booking bentrok"],
            ["Harian", "Tanggal yang ingin dilihat", "Yang terpakai, jam demi jam"],
            ["Ruang dan alat", "Nama, dan harga per jam bila ada", "Jam dan uang bulan ini"],
          ],
        },
      },
      {
        h2: "Bagaimana bentrok ditemukan",
        body: [
          "Setiap baris dibandingkan dengan booking lain untuk ruang atau alat yang sama di hari yang sama. Kalau waktunya bertabrakan, kedua baris menjadi merah.",
          "Booking yang berurutan tidak masalah: di contoh, ruangan berganti pelanggan pukul 11:00 tanpa peringatan. Mobilnya dipakai 8:00 sampai 12:00 dan 10:00 sampai 14:00, jadi kedua barisnya merah.",
          "Kalau perlu waktu untuk membersihkan atau mengisi bensin, masukkan ke jam selesai.",
        ],
      },
      {
        h2: "Menjawab “kosong tidak?” lewat telepon",
        body: [
          "Biarkan sheet Harian terbuka dan ketik tanggalnya. Kotak berarti terpakai. Jam kosong langsung terlihat untuk semua ruang dan alat.",
          "Tulis nomor telepon pelanggan di daftar. Saat ada perubahan, Anda perlu menghubunginya.",
        ],
      },
      {
        h2: "Kalau pelanggan ingin booking sendiri",
        body: [
          "File ini cukup selama satu orang yang menjawab permintaan. File tidak bisa online, menerima uang muka, atau mengirim konfirmasi.",
          "Untuk janji temu sederhana, coba dulu alat booking siap pakai. Beberapa punya paket gratis. Sistem sendiri layak saat aturannya khas milik Anda, misalnya alat dengan operator atau harga per musim.",
        ],
      },
    ],
    faq: [
      { q: "Apakah cocok untuk restoran atau hotel?", a: "Untuk beberapa meja atau satu ruangan, ya. Hotel menghitung per malam dan restoran per sesi, jadi pakai alat yang dibuat untuk itu." },
      { q: "Bisakah beberapa orang mencatat booking?", a: "Bisa, lewat Google Sheets atau OneDrive. Semua orang melihat baris merahnya, tetapi tidak ada yang mencegah dua orang menulis bersamaan." },
      { q: "Bagaimana dengan sewa mobil beberapa hari?", a: "Tambahkan satu baris per hari. Booking yang melewati tengah malam butuh dua baris: sampai 23:59, lalu mulai 0:00." },
    ],
  },
};
