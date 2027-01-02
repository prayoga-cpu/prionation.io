import type { LocalePages } from "./types";
import { guides2027Id } from "./guides-2027-id";
import { systemsId } from "./systems-id";
import { toolsId } from "./tools-id";
import { templatesId } from "./templates-id";
import { templates2027Id } from "./templates-2027-id";

export const pagesId: LocalePages = {
  common: {
    backToHome: "← Kembali ke beranda",
    faqTitle: "Pertanyaan yang sering diajukan",
    ctaTitle: "Mulai dengan Blueprint Sprint",
    ctaBody:
      "Dua minggu. €300. Blueprint, roadmap, dan demo yang berfungsi dan bisa Anda coba. €300 itu dipotong dari biaya proyek Anda, dan Anda bisa berhenti setelah sprint.",
    ctaButton: "Mulai dengan €300",
    midCtaText: "Ingin melihatnya pada spreadsheet atau proses Anda sendiri? Blueprint Sprint berakhir dengan demo yang berfungsi dalam dua minggu.",
    midCtaLink: "Mulai dengan Blueprint Sprint",
    anchorLabel: "Rekayasa produk AI",
  },

  frameworks: {
    ...toolsId,
    "ai-build-vs-buy-calculator": {
      navLabel: "Kalkulator build vs buy",
      seoTitle: "Bangun atau beli AI? Kalkulator gratis 6 pertanyaan · PRIONATION",
      metaDescription:
        "Enam faktor (biaya, volume, kekhususan, sensitivitas data, tool yang ada, jangka waktu) untuk memutuskan: bangun AI custom, beli SaaS, atau gabungkan keduanya.",
      badge: "Kerangka · Build vs buy",
      tldr: "Keputusan build-vs-buy untuk AI bermuara pada enam variabel: berapa biaya alur kerja, volumenya, seberapa spesifik ke bisnis Anda, sensitivitas data, perkakas yang ada, dan horizon waktu. Kerangka ini mengubahnya menjadi rekomendasi jelas — bangun, beli, atau hibrida — alih-alih firasat.",
      h1: "AI build vs buy: kerangka keputusan untuk operator mid-market",
      intro: [
        "Setiap operator yang menghadapi keputusan AI menanyakan hal yang sama: membangun yang khusus, membeli produk SaaS, atau menggabungkan keduanya? Jawaban yang salah mahal di kedua arah — build khusus untuk masalah generik memboroskan modal; SaaS untuk pembeda inti membatasi potensi Anda.",
        "Kerangka ini menyederhanakan keputusan menjadi enam masukan dan logika sederhana untuk menimbangnya. Inilah penalaran yang diterapkan PRIONATION dalam Blueprint Sprint, dibuat eksplisit.",
      ],
      sections: [
        {
          h2: "Cara menggunakannya",
          body: [
            "Nilai alur kerja Anda terhadap enam masukan di bawah, dengan jujur. Tujuannya bukan angka presisi melainkan arah: sebagian besar keputusan menjadi jelas begitu variabelnya dinamai. Bila dua masukan menarik ke arah berlawanan, penentunya hampir selalu spesifisitas — seberapa unik alur kerja itu bagi cara Anda bersaing.",
            "Perlakukan hasilnya sebagai awal percakapan pelingkupan, bukan vonis. Sinyal 'bangun' tetap butuh Blueprint Sprint untuk memastikan hambatannya nyata dan ruang lingkupnya berbatas.",
          ],
        },
        {
          h2: "Enam masukan",
          body: [
            "1) Biaya tahunan alur kerja — biaya penuh menjalankannya saat ini, termasuk orang. 2) Volume bulanan — seberapa sering dijalankan. 3) Spesifisitas — seberapa khas ke bisnis Anda dibanding tugas generik. 4) Sensitivitas data — apakah data boleh keluar lingkungan Anda. 5) Perkakas yang ada — apakah SaaS sudah menutup sebagian besar. 6) Horizon waktu — berapa lama Anda akan bergantung padanya.",
            "Biaya tinggi, volume tinggi, spesifisitas tinggi, dan data sensitif mendorong ke build. Spesifisitas rendah dan opsi SaaS kuat mendorong ke beli. Horizon panjang menaikkan imbal hasil sebuah build; horizon pendek mendukung membeli.",
          ],
        },
        {
          h2: "Logika keputusan",
          body: [
            "Beli ketika alur kerja generik, terlayani baik oleh SaaS matang, dan bukan sumber keunggulan kompetitif — jangan membangun infrastruktur komoditas. Bangun ketika alur kerja khas ke cara Anda bersaing, mahal, bervolume tinggi, atau dibatasi data yang tak boleh keluar lingkungan Anda, dan Anda akan bergantung padanya bertahun-tahun.",
            "Pilih hibrida ketika intinya generik tetapi mil terakhirnya milik Anda: beli lapisan komoditas, bangun lapisan pembeda tipis di atasnya. Sebagian besar kemenangan AI mid-market adalah hibrida — nilainya ada di 20% yang khas bagi operasi Anda.",
          ],
        },
        {
          h2: "Apa yang dilakukan dengan hasilnya",
          body: [
            "Hasil 'beli' berarti langkah berikutnya adalah pemilihan vendor, bukan proyek dengan PRIONATION. Kami akan mengatakannya. Hasil 'bangun' atau 'hibrida' berarti langkah berikutnya adalah Blueprint Sprint dua minggu seharga €300: blueprint dan roadmap di minggu pertama, demo yang berfungsi dan bisa Anda coba di minggu kedua, dan setelah demo, harga tetap untuk MVP Launch.",
            "Bagaimanapun, kerangka ini berhasil jika menghentikan Anda membangun yang seharusnya dibeli, atau membeli yang seharusnya dibangun.",
          ],
        },
        {
          h2: "Bagaimana keenam masukan saling menukar bobot",
          body: [
            "Masukan-masukan ini bukan daftar periksa untuk dijumlahkan; mereka berinteraksi, dan justru pada interaksi itulah sebagian besar keputusan benar-benar ditentukan. Biaya dan volume saling menumpuk — alur kerja yang mahal tiap dijalankan dan terus-menerus berjalan membenarkan sebuah build yang tak akan dibenarkan oleh salah satunya saja. Spesifisitas dan sensitivitas data saling menguatkan ke arah yang sama: alur kerja yang khas bagi cara Anda beroperasi biasanya juga alur kerja yang datanya enggan Anda serahkan ke pihak ketiga. Bila beberapa masukan menunjuk ke arah yang sama, jawabannya jarang meragukan, dan Anda tak butuh kerangka ini untuk melihatnya.",
            "Kasus yang sulit adalah konflik. Alur kerja berbiaya tinggi dan bervolume tinggi tetapi tetap generik — klasifikasi dokumen massal, misalnya — menggoda operator ke arah build padahal produk SaaS matang akan melayaninya dengan modal sepersekian. Di sini volume adalah pengalih perhatian; spesifisitas adalah variabel yang seharusnya menang. Konflik sebaliknya adalah alur kerja bervolume rendah tetapi sangat spesifik di jantung cara Anda bersaing: volume rendah menentang investasi, tetapi jika alur kerja itu keunggulan Anda, membangunnya tetap dapat dibela bahkan pada skala sederhana. Aturan jujurnya: spesifisitas dan relevansi kompetitif memecah seri; biaya dan volume mengukur besarnya hadiah setelah arahnya sudah ditetapkan.",
            "Horizon waktu adalah pengali yang berada di bawah semua ini. Horizon panjang menaikkan imbal hasil tiap masukan yang berpihak pada build, karena build adalah biaya tetap yang diamortisasi selama bertahun-tahun sedangkan lisensi SaaS adalah biaya berulang yang tak pernah berhenti. Alur kerja yang sama bisa terbaca 'buy' pada horizon dua tahun dan 'build' pada horizon lima tahun, tanpa ada yang lain berubah. Sebelum menilai apa pun, putuskan dengan jujur berapa lama Anda akan bergantung pada alur kerja itu — salah pada satu masukan ini menyimpangkan setiap pembacaan lainnya.",
          ],
        },
        {
          h2: "Skenario nyata di mana aturan sederhana berlaku — dan di mana ia menyesatkan",
          body: [
            "Pertimbangkan tiga alur kerja untuk melihat logikanya bekerja. Pertama, triase dukungan pelanggan yang mengarahkan tiket ke antrean yang tepat: generik, terlayani baik oleh perkakas matang, bukan sumber keunggulan. Setiap masukan menunjuk ke beli, dan membangunnya berarti menghabiskan modal untuk meniru komoditas. Kedua, mesin penetapan harga atau penawaran yang menyandikan aturan yang tak dimiliki kompetitor mana pun, berjalan di atas data yang tak bisa Anda ekspos, yang akan Anda andalkan bertahun-tahun: spesifisitas, sensitivitas data, dan horizon semuanya selaras ke build, dan biaya kesalahan dengan perkakas generik bersifat struktural, bukan sekadar operasional. Inilah kasus-kasus bersih yang dinamai kerangka ini dengan cepat.",
            "Kasus yang mendidik adalah yang ketiga, di mana aturan sederhana menyesatkan. Bayangkan alur kerja yang tampak generik di permukaan — peringkasan dokumen — tetapi yang nilainya sepenuhnya bersemayam pada bagaimana bahasa domain Anda, konvensi format Anda, dan sistem hilir Anda membentuk keluarannya. Nilai secara naif dan 'spesifisitas rendah' mendorong Anda membeli; sebuah peringkas SaaS lalu menangani 80% tugas dan gagal pada 20% yang sebenarnya penting, karena 20% itulah intinya. Inilah jebakan hibrida klasik. Perbaikannya adalah menilai spesifisitas pada bagian alur kerja yang menciptakan nilai, bukan pada labelnya yang terdengar generik. Sebagian besar build mid-market yang seharusnya hibrida salah dibaca tepat di sini.",
            "Pola menyesatkan kedua adalah alur kerja bersensitivitas data tinggi yang oleh operator secara refleks ditandai 'build'. Sensitivitas memang mendorong ke build, tetapi catatan jujurnya: sebagian vendor SaaS kini menawarkan penyebaran yang patuh, dalam wilayah, dan satu-penyewa yang menjaga data dalam batas yang dapat diterima. Jika produk matang dapat memenuhi kendala residensi dan akses Anda, sensitivitas saja tidak menentukan — ia menjadi kriteria pemilihan vendor alih-alih pemicu build. Perlakukan sensitivitas data sebagai filter ketat atas opsi beli mana yang layak, dan sebagai sinyal build hanya setelah tak ada opsi beli yang patuh yang lolos filter itu.",
          ],
        },
        {
          h2: "Cara paling umum operator menyalahgunakan kerangka ini",
          body: [
            "Penyalahgunaan pertama adalah menilai secara aspiratif alih-alih jujur. Operator menandai spesifisitas sebagai 'tinggi' karena mereka ingin alur kerja itu menjadi pembeda, bukan karena memang demikian. Disiplin yang dituntut kerangka ini sama dengan disiplin yang dituntut sebuah Blueprint Sprint: gambarkan alur kerja sebagaimana ia benar-benar berjalan hari ini, dengan biaya nyatanya dan keunikannya yang nyata, bukan sebagai narasi strategis yang Anda inginkan. Alur kerja yang Anda harap eksklusif tetaplah komoditas jika kompetitor bisa membeli kemampuan yang sama besok. Penilaian aspiratif adalah cara perusahaan meyakinkan diri untuk membangun apa yang sudah dipecahkan pasar.",
            "Penyalahgunaan kedua adalah memakai kerangka ini untuk memutuskan apakah membangun sama sekali, alih-alih apa yang dibangun lebih dulu. Keluarannya adalah arah untuk satu alur kerja bernama — bukan vonis atas strategi AI Anda. Operator yang menjalankan kerangka ini sekali, mendapat sinyal 'build', lalu memesan platform yang meluas ke mana-mana telah melewatkan langkah yang justru ada untuk ditegakkan kerangka ini: membatasi keputusan pada satu alur kerja yang biaya, volume, dan spesifisitasnya benar-benar bisa Anda sebutkan. Jika Anda tak bisa menyebut satu alur kerja yang Anda nilai, kerangka ini tak punya apa pun untuk dikerjakan, dan langkah berikut yang tepat adalah Blueprint Sprint untuk menemukan hambatan — bukan sebuah build.",
            "Penyalahgunaan ketiga adalah memperlakukan hasilnya sebagai permanen. Keputusan 'buy' yang dibuat ketika tak ada keunggulan spesifik adalah benar pada hari ia dibuat dan bisa berhenti benar saat alur kerja menjadi sentral dalam cara Anda bersaing. Kerangka ini adalah potret sesaat, bukan kebijakan tetap. Batas jujurnya: ia memberi tahu Anda keputusan yang tepat berdasarkan biaya, volume, spesifisitas, dan horizon hari ini — dan tak berkata apa pun tentang kapan masukan-masukan itu akan bergeser cukup jauh untuk mengubah jawabannya, yang menjadi pokok bagian berikutnya.",
          ],
        },
        {
          h2: "Apa yang mengubah jawaban seiring waktu",
          body: [
            "Hasil build-vs-buy punya masa berlaku, karena masukan di baliknya bergerak. Volume bertumbuh: alur kerja yang berjalan beberapa ratus kali sebulan saat Anda membeli lisensi SaaS per kursi atau per panggilan bisa, pada skala, berbiaya lebih besar dalam biaya lisensi daripada biaya build secara langsung — momen klasik ketika sebuah 'buy' diam-diam menjadi 'build'. Pantau belanja berulang terhadap biaya sistem yang dimiliki, diamortisasi selama sisa masa pakainya; ketika garisnya berpotongan, keputusan awal bukan lagi yang tepat, sebaik apa pun ia ketika dibuat.",
            "Spesifisitas juga bergeser, biasanya ke satu arah. Alur kerja yang Anda beli sebagai komoditas cenderung menumpuk aturan, pengecualian, dan integrasi Anda sendiri hingga tak lagi generik dalam arti apa pun — Anda pada dasarnya telah membangun ulang sistem khusus di dalam produk orang lain, membayar sewa atas lapisan yang telah menjadi unik milik Anda. Inilah sinyal untuk meninjau ulang opsi hibrida: teruskan membeli inti komoditas jika masih ada, tetapi bawa lapisan pembeda ke dalam tempat Anda mengendalikannya. Pemicunya bukan tanggal di kalender; ia adalah momen ketika konfigurasi SaaS Anda mulai tampak seperti logika eksklusif.",
            "Perubahan eksternal juga menggeser jawaban, dan ia bergerak ke dua arah. Kemampuan yang membenarkan sebuah build tahun lalu bisa menjadi komoditas begitu vendor matang mengirimkannya secara bawaan, mengubah build yang masuk akal menjadi pemeliharaan yang tak perlu lagi Anda tanggung. Sebaliknya juga terjadi: vendor menghentikan sebuah produk, menaikkan harga, atau gagal memenuhi persyaratan kepatuhan Anda yang mengetat, dan sebuah 'buy' yang sudah mapan terbuka kembali. Disiplin praktisnya adalah menjalankan ulang kerangka ini pada alur kerja AI signifikan Anda kira-kira setahun sekali, dan segera pada setiap perubahan mendadak dalam volume, dalam cara alur kerja membedakan Anda, atau dalam lanskap vendor. Keputusan ini murah untuk ditinjau ulang dan mahal untuk dibiarkan basi.",
          ],
        },
      ],
      faq: [
        {
          q: "Kapan membangun AI khusus alih-alih membeli SaaS?",
          a: "Bangun ketika alur kerja khas ke cara Anda bersaing, mahal atau bervolume tinggi, atau dibatasi data yang tak boleh keluar lingkungan Anda — dan Anda akan bergantung padanya bertahun-tahun. Beli ketika generik dan terlayani baik oleh SaaS matang.",
        },
        {
          q: "Apa itu pendekatan AI hibrida?",
          a: "Membeli lapisan komoditas dan hanya membangun lapisan pembeda tipis di atasnya. Sebagian besar kemenangan AI mid-market adalah hibrida, karena nilainya ada di bagian kecil alur kerja yang khas bagi operasi Anda.",
        },
        {
          q: "Bagaimana sensitivitas data memengaruhi keputusan?",
          a: "Jika data tak boleh keluar lingkungan Anda karena alasan kepatuhan atau kompetisi, itu mendorong kuat ke build, karena infrastruktur yang dimiliki menjaga data di akun Anda alih-alih melewati SaaS pihak ketiga.",
        },
        {
          q: "Apakah hasil 'bangun' berarti harus merekrut insinyur?",
          a: "Tidak selalu. Build bisa dikirim oleh pod ramping berharga tetap lalu diserahkan ke tim Anda — lihat model biaya pod vs rekrut. Keputusan build terpisah dari keputusan perekrutan.",
        },
        {
          q: "Apa langkah berikutnya setelah kerangka ini?",
          a: "Jika hasilnya bangun atau hibrida, Blueprint Sprint dua minggu menghasilkan blueprint, roadmap, dan demo yang berfungsi, lalu harga MVP Launch tetap diberikan. Jika beli, langkah berikutnya adalah pemilihan vendor — dan kami akan mengatakannya terus terang.",
        },
        {
          q: "Dua masukan saya menunjuk ke build dan dua ke buy — bagaimana memecah serinya?",
          a: "Biarkan spesifisitas dan relevansi kompetitif menentukan arahnya, lalu biarkan biaya dan volume mengukur besarnya hadiah. Jika alur kerja benar-benar khas bagi cara Anda bersaing, condonglah ke build bahkan saat volume sederhana; jika generik, condonglah ke beli bahkan saat biaya tinggi. Biaya dan volume memberi tahu Anda seberapa berharga keputusan itu, bukan ke arah mana ia seharusnya pergi.",
        },
        {
          q: "Bisakah satu alur kerja sebagian build dan sebagian buy?",
          a: "Ya — itulah kasus hibrida, dan ia adalah jawaban menang yang paling umum di mid-market. Beli inti komoditas di mana produk matang melayaninya, dan bangun hanya lapisan tipis yang khas bagi operasi Anda. Disiplinnya adalah menilai spesifisitas pada bagian alur kerja yang menciptakan nilai, bukan pada labelnya yang terdengar generik, agar Anda tak membeli perkakas yang gagal pada 20% yang penting.",
        },
        {
          q: "Seberapa sering kita harus menjalankan ulang keputusan ini?",
          a: "Kira-kira setahun sekali untuk alur kerja AI signifikan mana pun, dan segera pada perubahan mendadak: lonjakan volume, pergeseran dalam cara alur kerja membedakan Anda, atau pergerakan lanskap vendor. Masukannya bergeser — belanja lisensi berulang naik, perkakas yang dibeli menumpuk logika Anda sendiri, vendor mengirim atau menghentikan kemampuan. Keputusan yang sudah mapan bisa diam-diam menjadi keliru, dan murah untuk ditinjau ulang.",
        },
        {
          q: "Data kami sensitif — apakah itu otomatis berarti build?",
          a: "Tidak otomatis. Sensitivitas data adalah filter ketat atas opsi beli mana yang layak, bukan pemicu build dengan sendirinya. Sebagian vendor matang menawarkan penyebaran yang patuh, dalam wilayah, dan satu-penyewa yang menjaga data dalam batas yang dapat diterima. Terapkan sensitivitas sebagai filter lebih dulu; perlakukan sebagai sinyal build hanya setelah tak ada opsi beli yang patuh yang lolos darinya.",
        },
      ],
    },

    "pod-vs-hire-cost-model": {
      navLabel: "Model biaya pod vs rekrut",
      seoTitle: "Rekrut insinyur AI atau pakai tim luar? Biaya sebenarnya · PRIONATION",
      metaDescription:
        "Gaji, tunjangan, rekrutmen, masa adaptasi, dan risiko salah rekrut: biaya penuh insinyur AI internal dibandingkan tim luar berharga tetap, lengkap dengan kalkulator.",
      badge: "Kerangka · Pod vs rekrut",
      tldr: "Membandingkan pod PRIONATION dengan rekrutan AI internal hanya berdasarkan tarif harian itu menyesatkan. Perbandingan jujur mencakup gaji, tunjangan, rekrutmen, waktu adaptasi, dan risiko salah rekrut. Pada satu build terdefinisi, pod berharga tetap hampir selalu lebih murah dan cepat; selama bertahun-tahun, tim internal akhirnya menang. Model ini menunjukkan di mana batasnya.",
      h1: "Pod vs rekrut: biaya sebenarnya membangun AI",
      intro: [
        "Naluri kita membandingkan harga pod dengan gaji insinyur lalu menyimpulkan merekrut lebih murah. Perbandingan itu mengabaikan sebagian besar biaya nyata sebuah rekrutan dan seluruh risikonya.",
        "Model ini memaparkan biaya penuh tiap jalur agar perbandingannya jujur — dan menunjukkan jawabannya sepenuhnya bergantung pada horizon waktu Anda.",
      ],
      sections: [
        {
          h2: "Cara menggunakannya",
          body: [
            "Pilih skenario yang sesuai: satu build terdefinisi, aliran pekerjaan AI berkelanjutan, atau ketidakpastian di antaranya. Lalu baca biaya penuh tiap jalur, bukan angka utamanya. Keputusan jarang soal harga per hari; ia soal risiko, kecepatan, dan seberapa banyak pekerjaan AI yang sebenarnya Anda punya.",
            "Model ini mengasumsikan konteks mid-market — gaji Eropa atau AS, satu alur kerja bernilai tinggi — dan dimaksudkan untuk membingkai keputusan, bukan menggantikan penawaran.",
          ],
        },
        {
          h2: "Biaya penuh sebuah rekrutan",
          body: [
            "Insinyur AI senior bukan sekadar gajinya. Biaya penuh menambahkan pajak dan tunjangan pemberi kerja, biaya rekrutmen atau berbulan-bulan waktu pendiri, perangkat dan perkakas, serta tiga hingga enam bulan adaptasi sebelum produktif. Lalu risikonya: salah rekrut di bidang langka yang sulit dinilai bisa memakan setahun tanpa apa pun terkirim.",
            "Secara tahunan, satu rekrutan AI senior di UE atau AS mencapai jauh ke enam digit dalam biaya penuh — sebelum mengirim apa pun, dan dengan asumsi rekrutannya berhasil.",
          ],
        },
        {
          h2: "Biaya penuh sebuah pod",
          body: [
            "Pod PRIONATION adalah harga tetap untuk build terdefinisi — MVP Launch satu bulan, dihargai setelah demo — dengan tim senior kecil, eval, dan telemetri termasuk. Tidak ada rekrutmen, tidak ada adaptasi, tidak ada risiko mutu rekrut — metodologi dan harga tetap menyerap variansi.",
            "Imbangannya, pod dihargai per proyek. Untuk aliran pekerjaan AI yang berkelanjutan dan terbuka, biaya berulang pod akhirnya melampaui biaya tim internal yang sudah beradaptasi.",
          ],
        },
        {
          h2: "Di mana batasnya",
          body: [
            "Untuk satu atau dua build terdefinisi, pod menang jelas: lebih cepat, lebih murah setelah risiko dan adaptasi dihitung, dan Anda menyimpan kodenya. Untuk peta jalan AI permanen bervolume tinggi, membangun tim internal akhirnya menang — setelah direkrut, beradaptasi, dan dipertahankan.",
            "Jalur umumnya berurutan: gunakan pod untuk mengirim build pertama dan membuktikan nilai, lalu rekrut internal terhadap peta jalan yang terbukti — dengan serah terima infrastruktur yang dimiliki berarti tim baru Anda mewarisi sistem yang berjalan, bukan kotak hitam.",
          ],
        },
        {
          h2: "Tiga skenario, ditelusuri tuntas",
          body: [
            "Bayangkan tiga operator. Yang pertama punya satu alur kerja yang terdefinisi baik — katakanlah mengotomasi proses back-office yang padat dokumen — dan tak ada rencana di luar itu. Di sini perhitungannya nyaris bukan perhitungan: sebuah pod mengirim sistemnya, menyerahkan infrastruktur yang dimiliki, dan hubungan bisa berakhir. Merekrut untuk satu build berarti memikul gaji jauh setelah pekerjaan selesai, dan itulah sebabnya pod menang begitu jelas hingga harga per hari tak pernah ikut diperhitungkan.",
            "Operator kedua punya peta jalan sungguhan — lima atau enam inisiatif AI yang ingin mereka jalankan selama dua tahun. Nalurinya adalah langsung merekrut, tetapi urutan yang jujur biasanya adalah menjalankan satu atau dua yang pertama sebagai pod. Pod itu memunculkan apa yang sebenarnya dibutuhkan peta jalan, membuktikan nilainya kepada pemegang anggaran, dan menghasilkan sistem yang berjalan yang akan diwarisi rekrutan akhir. Merekrut terhadap peta jalan yang terbukti adalah taruhan yang jauh lebih baik daripada merekrut terhadap peta jalan yang diharapkan.",
            "Operator ketiga belum tahu mereka yang mana — dan ketidakpastian itu sendiri adalah jawabannya. Berkomitmen pada rekrutan senior permanen untuk menjawab pertanyaan yang masih terbuka adalah cara belajar yang paling mahal. Sebuah Blueprint Sprint, lalu satu pod, menyelesaikan ketidakpastian itu dengan sebagian kecil dari gaji setahun dalam biaya penuh, dan meninggalkan aset apa pun arah jawabannya nanti.",
          ],
        },
        {
          h2: "Di mana aturan sederhana menyesatkan",
          body: [
            "Aturan horizon waktu — pod untuk pekerjaan terdefinisi, tim internal untuk peta jalan permanen — adalah patokan default yang baik, tetapi tiga hal membengkokkannya. Pertama adalah kemudahan merekrut. 'Pada akhirnya tim internal menang' mengasumsikan Anda benar-benar bisa merekrut dan mempertahankan insinyur AI senior, yang di pasar yang langka bukanlah hal yang pasti. Satu baris di spreadsheet yang berbunyi 'rekrut' tak berharga jika posisi itu lowong sembilan bulan; perbandingan yang realistis bukan pod versus rekrut, melainkan pod versus rekrutan yang benar-benar bisa Anda dapatkan.",
            "Kedua adalah tingkat pemanfaatan. Tim internal hanya mengalahkan pod berulang jika ia tetap sibuk dengan pekerjaan AI yang membenarkan bayaran senior. Banyak peta jalan mid-market bersifat tak merata — intens satu kuartal, sepi dua kuartal — dan tim permanen yang menganggur di antara inisiatif menghapus keunggulan biaya yang seharusnya diberikan horizon panjang. Pemodelan yang jujur menghitung celahnya, bukan hanya puncaknya.",
            "Ketiga adalah biaya kesalahan, yang sepenuhnya diabaikan oleh perbandingan tarif harian. Salah rekrut di bidang yang sulit dinilai bisa memakan setahun tanpa mengirim apa pun, sementara pod berharga tetap membawa ambang eval yang terdefinisi dan harga tetap. Ketika sisi buruknya asimetris — dan dalam perekrutan spesialis yang langka biasanya memang begitu — jalur yang tampak lebih murah bisa jadi taruhan yang lebih mahal.",
          ],
        },
        {
          h2: "Bagaimana operator menyalahgunakan model ini",
          body: [
            "Penyalahgunaan paling umum adalah membandingkan harga tetap pod dengan satu tahun gaji pokok lalu berhenti di situ. Itu menyanjung rekrutan dalam dua hal: ia mengabaikan biaya penuh — pajak, tunjangan, rekrutmen, adaptasi, perkakas — dan ia membandingkan sistem yang sudah jadi dan terkirim dengan orang bergaji yang, pada hari pertama, belum mengirim apa pun. Perbandingan yang setara mengadu biaya tahunan penuh dengan biaya pekerjaan setara yang terkirim, bukan dengan angka utama.",
            "Penyalahgunaan kedua adalah memperlakukan model sebagai vonis alih-alih kerangka. Ia memberi tahu jalur mana yang secara struktural diunggulkan untuk situasi Anda; ia tidak menghasilkan penawaran, karena penawaran sungguhan bergantung pada apa pekerjaannya sebenarnya, dan itu dipetakan dalam sebuah Blueprint Sprint. Operator yang memasukkan angka kasar, mendapat 'rekrut', lalu langsung beralih ke iklan lowongan telah memakai model untuk membenarkan keputusan alih-alih mengujinya.",
            "Ketiga adalah melupakan asetnya. Pod tidak sekadar mengirim keluaran; ia meninggalkan eval, telemetri, dokumentasi, dan infrastruktur yang dimiliki. Dimodelkan murni sebagai biaya, pod tampak seperti pengeluaran yang berakhir saat keterlibatan berakhir. Dimodelkan dengan jujur, sebagian dari yang Anda beli adalah sistem yang berjalan yang akan diwarisi rekrutan internal di masa depan — yang mengubah baik perbandingannya maupun urutan pengambilan kedua keputusan itu.",
          ],
        },
        {
          h2: "Apa yang mengubah jawaban seiring waktu",
          body: [
            "Ini bukan keputusan yang Anda ambil sekali saja. Masukannya bergeser. Saat sebuah organisasi menjalankan build pertamanya, ukuran dan kepastian peta jalan AI-nya menajam — ambisi yang kabur menjadi daftar inisiatif yang sudah dihargai, dan argumen untuk tim internal entah mengeras atau diam-diam menguap. Waktu yang tepat untuk meninjau ulang pod versus rekrut adalah setelah satu atau dua build pertama terkirim, bukan sebelum satu pun terkirim, karena saat itulah peta jalan berhenti menjadi tebakan.",
            "Pasar eksternal juga bergeser. Talenta senior rekayasa AI selama ini langka dan mahal, dan baik pasokan maupun gajinya berubah dari tahun ke tahun; begitu pula kematangan perkakas yang bisa diandalkan tim kecil. Perbandingan yang dijalankan hari ini tidak boleh dianggap final dalam delapan belas bulan. Irama yang masuk akal adalah membiarkan pod membuktikan peta jalan, lalu menjalankan ulang model terhadap kondisi rekrutmen nyata alih-alih asumsi tahun lalu.",
            "Di sinilah pula kerangka ini memberi makan Blueprint Sprint. Model membingkai pilihan strukturalnya; Blueprint Sprint dua minggu mengubahnya menjadi sesuatu yang bisa ditindaklanjuti — blueprint dan roadmap yang disusun dari masalah dan data Anda, demo yang berfungsi dan bisa Anda coba, dan setelah demo, harga tetap untuk build pertama. Apakah Anda akhirnya merekrut atau tetap dengan pod, Blueprint Sprint adalah langkah murah dan dapat dibalik yang menyelesaikan hal-hal tak diketahui sebelum pengeluaran yang mengikat, di jalur mana pun: biayanya €300, dan blueprint, roadmap, serta demonya tetap milik Anda meskipun Anda berhenti.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah pod lebih murah daripada merekrut insinyur AI?",
          a: "Untuk build terdefinisi, hampir selalu — setelah menghitung rekrutmen, tunjangan, tiga hingga enam bulan adaptasi, dan risiko mutu rekrut, bukan hanya gaji. Untuk peta jalan permanen bervolume tinggi, tim internal akhirnya lebih murah.",
        },
        {
          q: "Apa itu 'biaya penuh' sebuah rekrutan AI?",
          a: "Gaji plus pajak dan tunjangan pemberi kerja, biaya rekrutmen atau waktu pendiri, perangkat, dan berbulan-bulan adaptasi sebelum produktif — plus risiko salah rekrut di bidang langka yang memakan setahun tanpa hasil.",
        },
        {
          q: "Kapan merekrut internal lebih masuk akal?",
          a: "Ketika Anda punya aliran pekerjaan AI permanen bervolume tinggi. Setelah tim internal direkrut, beradaptasi, dan dipertahankan, biaya marginalnya per proyek turun di bawah proyek berulang.",
        },
        {
          q: "Bisakah memakai pod lalu merekrut?",
          a: "Ya, dan itu jalur umumnya: kirim build pertama dengan pod untuk membuktikan nilai, lalu rekrut terhadap peta jalan terbukti. Karena pod menyerahkan infrastruktur yang dimiliki, tim baru Anda mewarisi sistem yang berjalan.",
        },
        {
          q: "Apakah harga pod termasuk pemeliharaan?",
          a: "Harga MVP Launch tetap mencakup penyiapan sistem, penghubungan tool Anda, dan peluncuran versi pertama. Dukungan, perbaikan dari masukan, dan fitur baru menyusul di fase Development Partner, yang berlangsung tiga hingga enam bulan dan ditagih bulanan.",
        },
        {
          q: "Berapa banyak build sebelum merekrut internal menguntungkan?",
          a: "Tidak ada angka universal, karena ini bergantung pada tingkat pemanfaatan dan kemudahan merekrut, bukan pada hitungan. Tim internal hanya menang begitu ia tetap sibuk dengan pekerjaan AI tingkat senior dan Anda benar-benar bisa merekrut serta mempertahankannya. Peta jalan tak merata dengan kuartal sepi, atau posisi yang lowong berbulan-bulan, bisa membuat pod berulang lebih murah jauh melampaui titik yang disarankan hitungan sederhana.",
        },
        {
          q: "Bagaimana jika kami sama sekali tak bisa merekrut insinyur AI senior?",
          a: "Maka perbandingannya bukan pod versus rekrut, melainkan pod versus rekrutan yang benar-benar bisa Anda dapatkan. Di pasar yang langka, sebuah posisi bisa lowong berbulan-bulan, di mana tak ada yang terkirim. Pod tetap menjaga pengiriman berjalan apa pun keadaannya, dan serah terima infrastruktur yang dimiliki berarti saat Anda akhirnya merekrut, insinyur baru Anda mewarisi sistem yang berjalan alih-alih halaman kosong.",
        },
        {
          q: "Apakah memakai pod membuat perekrutan kelak lebih sulit?",
          a: "Cenderung membuatnya lebih mudah. Saat Anda merekrut, build pertama telah membuktikan pekerjaan AI mana yang layak diberi posisi permanen, dan insinyur baru mewarisi eval, telemetri, dokumentasi, dan infrastruktur yang dimiliki — sistem yang berjalan, bukan kotak hitam. Anda juga merekrut terhadap peta jalan yang sudah dihargai alih-alih yang diharapkan, yang merupakan taruhan jauh lebih baik.",
        },
        {
          q: "Sebaiknya kami mempertahankan Development Partner alih-alih merekrut?",
          a: "Development Partner cocok untuk pekerjaan berkelanjutan tetapi terbatas — dukungan, perbaikan dari masukan, dan fitur baru, selama tiga hingga enam bulan, ditagih bulanan — tanpa beban tetap gaji senior permanen. Ia adalah pilihan sejati alih-alih ketergantungan, karena Anda memiliki kode, akun, dan semua loginnya. Untuk peta jalan permanen bervolume tinggi, tim internal akhirnya menang; untuk permintaan yang tak merata atau tak pasti, Development Partner sering lebih cocok.",
        },
      ],
    },

    "8-week-build-readiness-checklist": {
      navLabel: "Daftar kesiapan build",
      seoTitle: "Siap membangun dengan harga tetap? Cek kesiapan 5 area · PRIONATION",
      metaDescription:
        "Nilai data, pemangku kepentingan, kriteria sukses, akses sistem, dan komitmen Anda. Lemah di dua area atau lebih? Mulai dengan Blueprint Sprint €300.",
      badge: "Kerangka · Kesiapan",
      tldr: "Sebagian besar build AI yang gagal memang belum siap dimulai. Daftar ini menilai kesiapan di lima area — data, keselarasan pemangku kepentingan, kriteria sukses, akses infrastruktur, dan komitmen komersial. Lemah di lebih dari satu: Blueprint Sprint dulu; kuat di kelimanya: Anda siap membangun.",
      h1: "Apakah Anda siap untuk build AI 8 minggu? Daftar kesiapan",
      intro: [
        "Build berharga tetap dengan jam tetap hanya berhasil jika lahannya disiapkan. Alasan paling umum sebuah build meleset bukan rekayasanya — melainkan salah satu dari lima prasyarat hilang dan tak ada yang memeriksanya.",
        "Gunakan daftar ini sebelum berkomitmen pada MVP Launch. Inilah penilaian kesiapan yang dilakukan Blueprint Sprint, dijadikan sesuatu yang bisa Anda jalankan sendiri.",
      ],
      sections: [
        {
          h2: "Cara menggunakannya",
          body: [
            "Nilai diri Anda dengan jujur di lima area di bawah. 'Tidak' bukan diskualifikasi — itu hal yang harus diperbaiki sebelum jam berjalan. Inti daftar ini adalah memunculkan celah sekarang, saat murah ditutup, alih-alih di minggu ketiga build, saat mahal.",
            "Kuat di kelimanya berarti siap membangun. Lemah di satu, perbaiki dulu. Lemah di dua atau lebih, mulai dengan Blueprint Sprint, yang ada justru untuk menyelesaikan ketidakpastian ini.",
          ],
        },
        {
          h2: "Lima area",
          body: [
            "1) Kesiapan data — apakah data representatif ada, dapat diakses, dan cukup baik untuk membangun eval? 2) Keselarasan pemangku kepentingan — apakah ada satu pengambil keputusan yang memiliki hasilnya, bukan komite? 3) Kriteria sukses — bisakah Anda menyatakan apa arti 'berfungsi' secara terukur? 4) Akses infrastruktur — bisakah tim menyediakan di lingkungan Anda tanpa rantai persetujuan berbulan-bulan? 5) Komitmen komersial — apakah anggaran dan kalender benar-benar dikomitmenkan?",
            "Area ini memetakan langsung ke empat prinsip: data dan kriteria sukses memberi makan eval; akses infrastruktur memungkinkan infrastruktur yang dimiliki; komitmen membuat jam tetap menjadi nyata.",
          ],
        },
        {
          h2: "Membaca skor Anda",
          body: [
            "Jika kuat di kelimanya, MVP Launch bisa dimulai dengan percaya diri dan harga tetap minim risiko. Jika data atau kriteria sukses lemah, itulah persis yang digarap Blueprint Sprint — blueprint-nya disusun dari masalah dan data Anda — mengubah 'belum' menjadi 'siap'.",
            "Jika celahnya keselarasan atau komitmen, perbaiki itu sebelum membelanjakan apa pun untuk rekayasa. Tak ada metodologi yang bertahan pada build yang sebenarnya belum dikomitmenkan organisasi.",
          ],
        },
        {
          h2: "Apa yang dilakukan dengan hasilnya",
          body: [
            "Skor kuat berarti langkah berikutnya adalah Blueprint Sprint untuk mengunci ruang lingkup dan menetapkan harga MVP Launch — lugas, karena Anda sudah siap. Skor campuran berarti Blueprint Sprint merangkap: menutup celah kesiapan dan menghasilkan rencana build.",
            "Bagaimanapun, daftar ini berhasil jika memindahkan masalah dari minggu ketiga build ke minggu sebelum ia mulai.",
          ],
        },
        {
          h2: "Bagaimana kelima area saling mengimbangi",
          body: [
            "Daftar ini terbaca sebagai lima skor independen, tetapi dalam praktik mereka saling berinteraksi, dan di interaksi itulah pertimbangan sejati berada. Kekuatan di satu area bisa mengimbangi kelemahan di area lain — atau justru menyingkapnya. Pengambil keputusan yang berkomitmen dengan kalender yang dikosongkan bisa cepat membenahi data yang berantakan, jadi 'tidak' pada data yang berdampingan dengan 'ya' yang kuat pada keselarasan pemangku kepentingan adalah posisi yang masih bisa dipulihkan. Sebaliknya tidak: data yang rapi di balik komite tanpa pemilik cenderung tetap tak terpakai, karena tak ada yang berwenang memutuskan apa arti 'cukup baik'.",
            "Dua area yang tak bisa diimbangi adalah keselarasan pemangku kepentingan dan komitmen. Keduanya berada di hulu segala hal lain — keduanyalah yang mendanai pekerjaan yang menutup celah-celah lainnya. Data, kriteria sukses, dan akses infrastruktur semua adalah hal yang bisa diselesaikan Blueprint Sprint, karena keduanya masalah rekayasa dan informasi. Keselarasan dan komitmen bersifat organisasional, dan tak ada banyaknya metode yang menggantikannya. Jika Anda menimbang skor campuran, beri bobot besar pada dua itu dan anggap tiga area teknis sebagai bisa ditutup.",
            "Ada juga kaitan tersembunyi antara data dan kriteria sukses: Anda sering tak bisa menulis definisi terukur dari 'berfungsi' sebelum melihat data representatif, dan tak bisa menilai apakah data Anda cukup baik sebelum tahu apa yang ingin Anda ukur. Keduanya seperti ayam dan telur, dan itulah persis mengapa Blueprint Sprint menangani keduanya dalam dua minggu yang sama alih-alih berurutan — definisi 'selesai' dan penilaian data digarap bersama karena masing-masing bergantung pada yang lain.",
          ],
        },
        {
          h2: "Kasus tepi di mana aturan sederhana menyesatkan",
          body: [
            "Aturannya — kuat di lima, bangun; lemah di dua atau lebih, diagnosis dulu — berlaku dalam kasus biasa, tetapi beberapa situasi mematahkannya, dan layak disebut dengan terus terang. Yang pertama adalah 'ya' palsu pada data. Banyak operator menilai diri kuat karena datanya ada di suatu tempat, lalu menemukan di minggu kedua bahwa data itu tak berlabel, tak konsisten antar sistem, atau terkunci di balik ekspor yang butuh enam minggu untuk disetujui tim hukum. Ada bukanlah sama dengan dapat-diakses-dan-representatif; jika Anda tak bisa menaruh sampel di depan seorang insinyur minggu ini, nilai jujur sebagai 'belum'.",
            "Yang kedua adalah 'ya' palsu pada kriteria sukses. Target seperti 'mengurangi waktu penanganan' terasa terukur tetapi bukan eval — itu hasil tanpa definisi per-masukan tentang jawaban yang benar. Uji yang sebenarnya lebih sempit: untuk satu masukan representatif, bisakah Anda menyatakan apa yang seharusnya dikeluarkan sistem dan bagaimana Anda menilai apakah ia melakukannya? Jika tidak bisa, Anda punya tujuan bisnis, bukan kriteria sukses, dan celahnya lebih besar daripada yang disiratkan skor.",
            "Kasus tepi ketiga adalah kebalikannya: lima dari lima sempurna pada masalah yang terlalu kecil untuk membutuhkan MVP Launch sama sekali. Kesiapan mengukur apakah Anda bisa membangun, bukan apakah Anda sebaiknya membangun. Perusahaan yang sepenuhnya siap dengan masalah seminggu lebih terlayani oleh pekerjaan yang dilingkupi ketat daripada membayar jam yang tak ia butuhkan — dan Blueprint Sprint yang jujur akan mengatakannya alih-alih menjual MVP Launch.",
          ],
        },
        {
          h2: "Cara paling umum operator salah memakai daftar ini",
          body: [
            "Salah pakai pertama adalah menilai dengan optimistis untuk membenarkan keputusan yang sudah diambil. Daftar ini hanya berfungsi sebagai diagnostik jika Anda membiarkannya mengembalikan jawaban yang tak nyaman; dinilai untuk mengonfirmasi build yang sudah Anda komitmenkan secara internal, ia menjadi sekadar pertunjukan. Disiplinnya adalah memperlakukan setiap 'ya' sebagai klaim yang harus Anda pertahankan dengan bukti di minggu pertama — jika Anda akan kesulitan menghasilkan bukti itu, maka itu 'tidak'.",
            "Yang kedua adalah memperlakukan kelima area sebagai gerbang yang dilewati sekali alih-alih keadaan yang dipelihara. Kesiapan bisa luruh: pemilik yang bertanggung jawab dipindahtugaskan, anggaran direalokasi di tengah kuartal, sumber data yang Anda nilai dimigrasikan. Skor yang diambil tiga bulan sebelum build dimulai bisa kedaluwarsa saat jam mulai berjalan. Jalankan ulang dekat dengan tanggal mulai sebenarnya, karena biaya prasyarat yang diam-diam lewat sama saja entah ia tak pernah ada atau sekadar menghilang.",
            "Salah pakai ketiga adalah memakai daftar untuk menilai vendor alih-alih diri sendiri. Daftar ini dibuat untuk menilai sisi Anda dalam keterlibatan — prasyarat yang Anda kendalikan. Metode vendor, disiplin eval-nya, dan sikapnya soal infrastruktur adalah pertanyaan terpisah. Skor kesiapan yang kuat dengan vendor yang lemah tetap menghasilkan build yang buruk; daftar ini menghapus separuh risiko yang menjadi milik Anda, bukan separuh yang menjadi milik siapa pun yang Anda pekerjakan.",
          ],
        },
        {
          h2: "Bagaimana hasilnya memberi masukan ke Blueprint Sprint",
          body: [
            "Daftar ini bukan pengganti Blueprint Sprint — ia adalah masukan yang menentukan berapa biaya Blueprint Sprint bagi Anda dalam waktu dan perhatian. Lima dari lima yang bersih tak berarti Anda melewati pelingkupan; ia berarti Blueprint Sprint dua minggu menghabiskan waktunya untuk mengonfirmasi dan mengunci alih-alih menemukan, dan harga MVP Launch yang diberikan setelah demo berpijak pada dasar yang lebih kokoh. Skor campuran berarti dua minggu yang sama merangkap, menutup prasyarat yang masih terbuka dan menghasilkan rencana build dalam satu jalan, yang persis ruang lingkup yang dirancang Blueprint Sprint untuk menyerapnya.",
            "Yang berubah di antara dua kasus adalah ke mana usaha Blueprint Sprint mengarah, bukan apakah Anda membutuhkannya. Dengan data dan kriteria yang kuat, Blueprint Sprint berfokus pada blueprint dan demonya; dengan yang lemah, ia menghabiskan hari-hari pertamanya pada akses data dan mengubah tujuan bisnis menjadi definisi 'selesai' yang dapat dinilai. Bagaimanapun, hasil kerjanya sama — blueprint, roadmap, dan demo yang berfungsi dan bisa Anda coba, disusul harga MVP Launch tetap — tetapi skor kesiapan memberi tahu Anda di muka percakapan mana yang akan sulit.",
            "Inilah juga mengapa Blueprint Sprint membuat MVP Launch dapat diprediksi: pada saat Blueprint Sprint berakhir, celah kesiapan yang jika tidak akan muncul di tengah build sudah diselesaikan atau dinamai. Batas jujur daftar ini adalah ia tak bisa melakukan penyelesaian itu sendiri — ia hanya bisa memberi tahu Anda apakah Blueprint Sprint akan menjadi konfirmasi atau pekerjaan dasar yang sesungguhnya. Keduanya titik awal yang sah; satu-satunya langkah keliru adalah memulai jam MVP Launch dengan celah yang masih terbuka.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang membuat perusahaan siap untuk build AI?",
          a: "Kekuatan di lima area: data representatif yang dapat diakses, satu pengambil keputusan yang bertanggung jawab, kriteria sukses terukur, akses infrastruktur cepat di lingkungan Anda, dan komitmen anggaran serta kalender yang nyata.",
        },
        {
          q: "Bagaimana jika data kami belum siap?",
          a: "Maka Blueprint Sprint dulu. Membangun suite eval butuh data representatif; jika hilang atau berantakan, Blueprint Sprint memunculkannya dan menentukan apa yang dibutuhkan sebelum MVP Launch berharga tetap masuk akal.",
        },
        {
          q: "Apakah perlu metrik sukses sebelum mulai?",
          a: "Ya — atau Blueprint Sprint untuk mendefinisikannya. 'Berfungsi' harus terukur sebelum build, karena suite eval dan harga tetap ditulis terhadapnya. Sukses yang tak terdefinisi adalah penyebab paling umum proyek AI tak berujung.",
        },
        {
          q: "Mengapa keselarasan pemangku kepentingan begitu penting?",
          a: "Karena build dengan komite tanpa pemilik tunggal macet pada keputusan. Satu pengambil keputusan yang bertanggung jawab menjaga jam tetap itu realistis; build yang belum benar-benar dikomitmenkan organisasi akan meleset apa pun metodenya.",
        },
        {
          q: "Apa langkah berikutnya setelah daftar ini?",
          a: "Blueprint Sprint dua minggu — sebuah konfirmasi jika skor Anda kuat, atau merangkap untuk menutup celah dan menghasilkan rencana build jika skor Anda campuran.",
        },
        {
          q: "Bisakah kami memulai MVP Launch dengan satu area lemah, atau semuanya harus hijau dulu?",
          a: "Satu area lemah biasanya bisa ditutup tanpa menunda MVP Launch, terutama jika ia salah satu dari tiga area teknis — data, kriteria sukses, atau akses infrastruktur. Tutup dulu jika cepat; jika tidak, Blueprint Sprint menyelesaikannya sebagai bagian dari pelingkupan. Area yang tak bisa Anda mulai dengan lemah adalah keselarasan pemangku kepentingan dan komitmen, karena tak ada metode yang mengimbangi organisasi yang belum benar-benar memutuskan untuk membangun.",
        },
        {
          q: "Berapa lama kesiapan bertahan setelah kami memilikinya?",
          a: "Perlakukan kesiapan sebagai keadaan, bukan tiket permanen. Ia bisa luruh saat pemilik dipindahtugaskan, anggaran direalokasi di tengah kuartal, atau sumber data dimigrasikan. Skor yang diambil berbulan-bulan sebelum pekerjaan mulai bisa kedaluwarsa saat jam mulai berjalan, jadi jalankan ulang daftar ini dekat dengan tanggal mulai sebenarnya — prasyarat yang diam-diam lewat berbiaya sama dengan yang tak pernah ada.",
        },
        {
          q: "Kami mendapat skor kuat di kelimanya — apakah kami tetap butuh Blueprint Sprint?",
          a: "Ya, tetapi lebih kecil risikonya. Skor kuat tak menghilangkan kebutuhan akan blueprint dan demo yang berfungsi yang menjadi dasar harga MVP Launch tetap; ia berarti Blueprint Sprint mengonfirmasi dan mengunci alih-alih menemukan. Melompat langsung ke MVP Launch berharga tetap tanpa langkah itu berarti harganya tebakan, seberapa pun siap Anda.",
        },
        {
          q: "Apakah skor sempurna berarti MVP Launch adalah langkah yang tepat?",
          a: "Belum tentu. Daftar ini mengukur apakah Anda bisa membangun, bukan apakah Anda sebaiknya membangun. Perusahaan yang sepenuhnya siap dengan masalah yang hanya butuh sepekan pekerjaan lebih terlayani oleh pekerjaan yang dilingkupi ketat daripada membayar jam yang tak ia butuhkan. Kesiapan adalah prasyarat untuk MVP Launch, bukan argumen untuk melakukannya — Blueprint Sprint yang jujur akan memberi tahu Anda jika masalah Anda lebih kecil daripada keterlibatannya.",
        },
      ],
    },
  },

  systems: systemsId,
  templates: { ...templatesId, ...templates2027Id },

  guides: {
    ...guides2027Id,
    "custom-operations-system-cost": {
      "navLabel": "Biaya sistem custom",
      "seoTitle": "Biaya pembuatan software dan aplikasi custom: 5 faktor penentu harga · PRIONATION",
      "metaDescription": "Biaya pembuatan software custom untuk perusahaan 20–200 orang: tiga hal yang Anda bayar, 5 faktor penentu harga, biaya bulanan, dan cara membaca penawaran.",
      "badge": "Panduan · Biaya",
      "tldr": "Tidak ada satu harga yang jujur untuk sistem operasional custom, karena harganya bergantung pada berapa banyak pekerjaan yang ditangani, berapa banyak tool yang dihubungkan, dan kondisi data Anda. Anda membayar tiga hal: rencana, versi pertama, dan biaya menjalankannya setelah itu. Di PRIONATION, rencananya adalah Blueprint Sprint dua minggu seharga €300 yang berakhir dengan demo yang berfungsi. Harga tetap untuk versi pertama diberikan setelah demo itu, bukan sebelumnya. Kisaran harga yang dipublikasikan memberi gambaran besarnya: Clutch, yang mengumpulkan ulasan dari klien terverifikasi, melaporkan bahwa proyek software custom yang diulas di situsnya umumnya berbiaya $10.000 sampai $49.999.",
      "h1": "Biaya pembuatan software dan aplikasi custom untuk perusahaan: apa yang Anda bayar dan apa yang menentukan harganya",
      "intro": [
        "Jika pesanan, stok, atau pekerjaan Anda masih ada di Excel, WhatsApp, dan beberapa aplikasi lain, Anda mungkin pernah bertanya berapa biaya untuk menggantinya dengan satu sistem yang dibangun khusus untuk bisnis Anda. Kebanyakan jawaban yang Anda temukan berupa rentang harga yang terlalu lebar untuk dijadikan dasar rencana, atau angka dari orang yang belum melihat cara kerja Anda.",
        "Panduan ini menjelaskan apa yang Anda bayar, apa yang membuat harga naik atau turun, apa yang terus Anda bayar setelah rilis, dan cara mendapat angka yang bisa diandalkan sebelum Anda berkomitmen membangun."
      ],
      "sections": [
        {
          "h2": "Tiga hal yang Anda bayar",
          "body": [
            "Sistem custom punya tiga biaya, dan ketiganya datang pada waktu yang berbeda. Pertama, rencana: harus ada yang memahami cara bisnis Anda berjalan hari ini dan memutuskan apa yang perlu dikerjakan sistem. Kedua, versi pertama: sistem dibangun, dihubungkan ke tool Anda, dan dipakai oleh tim Anda. Ketiga, biaya menjalankannya: hosting, layanan yang dipakai sistem, dan perubahan seiring bisnis Anda tumbuh.",
            "Kebanyakan kejutan yang tidak enak muncul karena ketiganya tercampur. Harga pembangunan yang murah bisa menyembunyikan rencana yang tidak pernah ditulis, atau biaya bulanan yang tidak pernah berakhir. Minta ketiga biaya itu satu per satu.",
            "Di PRIONATION, ketiganya adalah langkah yang terpisah. Blueprint Sprint seharga €300 selama dua minggu, dan Anda mendapat blueprint, roadmap, dan demo yang berfungsi. MVP Launch berlangsung satu bulan dengan harga tetap yang Anda dapat setelah demo. Langkah Development Partner berjalan tiga sampai enam bulan dan ditagih bulanan."
          ]
        },
        {
          "h2": "Apa yang membuat harga naik atau turun",
          "body": [
            "Yang paling berpengaruh adalah jumlah pekerjaan yang ditangani sistem. Sistem yang mengurus pesanan dari pesan pertama sampai faktur adalah satu pekerjaan. Tambahkan stok, jadwal karyawan, dan laporan, maka jadinya empat. Setiap pekerjaan punya layar, aturan, dan pengecualiannya sendiri.",
            "Berikutnya adalah tool yang harus dihubungkan. Menghubungkan ke layanan pembayaran atau tool akuntansi yang memang dirancang untuk itu biasanya mudah. Menghubungkan ke tool lama yang tidak pernah dirancang untuk membagikan datanya butuh waktu lebih lama, dan tidak ada yang tahu berapa lama sebelum mencobanya.",
            "Faktor ketiga adalah kondisi data Anda. Pesanan lima tahun dalam satu sheet yang rapi mudah dipindahkan. Pesanan yang sama, tetapi tersebar di banyak file dengan kolom yang berbeda-beda, perlu dibersihkan dulu. Ini hal yang wajar, dan ini pekerjaan yang harus dihitung.",
            "Terakhir adalah orangnya. Sistem yang dipakai pemilik dan dua staf kantor lebih sederhana daripada sistem tempat sopir, manajer, dan pelanggan masing-masing melihat hal yang berbeda di perangkat yang berbeda.",
            "Tabel di bawah menaruh keempat faktor itu berdampingan, ditambah faktor kelima yang tersembunyi di kebanyakan proyek: pengecualian dari aturan Anda."
          ],
          "table": {
            "head": [
              "Faktor",
              "Harga naik jika",
              "Harga turun jika"
            ],
            "rows": [
              [
                "Pekerjaan yang ditangani",
                "Sistem menangani pesanan, stok, jadwal staf, dan laporan sekaligus",
                "Versi pertama menangani satu pekerjaan dari awal sampai akhir"
              ],
              [
                "Tool yang dihubungkan",
                "Tool lama tidak pernah dirancang untuk berbagi data",
                "Tool pembayaran dan akuntansi Anda memang dibuat untuk terhubung"
              ],
              [
                "Kondisi data",
                "Data bertahun-tahun tersebar di banyak file dengan kolom berbeda",
                "Data Anda ada di satu spreadsheet yang rapi"
              ],
              [
                "Pengguna dan perangkat",
                "Kurir, manajer, dan pelanggan masing-masing melihat layar berbeda",
                "Pemilik dan dua staf kantor yang memakainya"
              ],
              [
                "Aturan dan pengecualian",
                "Setiap pelanggan punya harga, persetujuan, atau aturan pajak sendiri",
                "Aturannya sama untuk sebagian besar pesanan"
              ]
            ]
          }
        },
        {
          "h2": "Apa kata kisaran harga yang dipublikasikan",
          "body": [
            "Angka yang dipublikasikan membantu Anda melihat besarnya biaya, selama Anda tahu dari mana angka itu berasal dan apa saja yang termasuk. Tabel di bawah mengumpulkan angka dari tiga sumber, dicek pada 14 Desember 2026. Ini angka dari pihak lain, bukan harga PRIONATION.",
            "Clutch, direktori yang mengumpulkan ulasan dari klien terverifikasi perusahaan software, melaporkan bahwa proyek software custom yang diulas di situsnya umumnya berbiaya $10.000 sampai $49.999. Rata-rata dari semua ulasannya jauh lebih tinggi, $132.480, dengan durasi biasa sekitar 13 bulan, jadi kisaran umum lebih berguna untuk versi pertama daripada rata-ratanya. Perusahaan yang terdaftar di sana rata-rata mengenakan $25 sampai $49 per jam. Tabel per negaranya tidak memuat Indonesia; untuk India dan Filipina angkanya $25 sampai $49 per jam, dan untuk Australia $100 sampai $149.",
            "Kolonell, agensi digital yang menerbitkan kisaran harganya dalam bahasa Prancis, menyebut MVP sekitar €30.000 sampai €60.000 dan tool bisnis internal €50.000 sampai €110.000, di luar pajak dan pemeliharaan. Untuk pemeliharaan, ia menambahkan 12 sampai 20% dari biaya pembuatan per tahun. Kolonell menyajikannya sebagai gambaran besaran dan tidak menyebut data sumbernya.",
            "Codeur.com, marketplace freelancer di Prancis, menyebut €37 per jam sebagai rata-rata tarif yang ditawarkan developer freelance di platformnya, sebagai informasi saja.",
            "Kisarannya lebar karena alasan di tabel sebelumnya: jumlah pekerjaan, tool, data, dan pengecualian. Yang terlihat jelas, kebanyakan penyedia menghitung pembangunan sistem dalam puluhan ribu dolar, karena itu sebaiknya Anda melihat demo yang berfungsi sebelum berkomitmen dengan salah satunya."
          ],
          "table": {
            "head": [
              "Sumber",
              "Yang dicakup angka",
              "Angka yang dipublikasikan"
            ],
            "rows": [
              [
                "Clutch, diperbarui 21 September 2026",
                "Proyek software custom yang diulas klien terverifikasi",
                "Umumnya $10.000–$49.999; rata-rata $132.480; sekitar 13 bulan"
              ],
              [
                "Clutch",
                "Tarif per jam perusahaan pengembang software",
                "Rata-rata $25–$49; India dan Filipina $25–$49; Australia $100–$149"
              ],
              [
                "Kolonell, 6 September 2026",
                "MVP, di luar pajak dan pemeliharaan",
                "€30.000–€60.000, 8 sampai 16 minggu"
              ],
              [
                "Kolonell",
                "Tool bisnis internal, di luar pajak dan pemeliharaan",
                "€50.000–€110.000, 3 sampai 5 bulan"
              ],
              [
                "Kolonell",
                "Pemeliharaan per tahun",
                "12–20% dari biaya pembuatan"
              ],
              [
                "Codeur.com",
                "Rata-rata tarif per jam developer freelance di platformnya",
                "€37"
              ]
            ]
          }
        },
        {
          "h2": "Apa yang terus Anda bayar setelah rilis",
          "body": [
            "Sistem milik Anda sendiri tetap punya biaya berjalan. Ada hosting, yaitu komputer tempat sistem itu berjalan. Ada layanan yang dipakainya, seperti pembayaran, SMS, atau AI, dan layanan ini biasanya menagih sesuai pemakaian. Lalu ada waktu orang yang memperbaiki dan mengembangkannya.",
            "Pertanyaan yang penting adalah atas nama siapa akun-akun ini dibuat. Jika atas nama Anda, Anda melihat setiap tagihan dan bisa ganti penyedia. Jika atas nama developer Anda, Anda membayar berapa pun yang mereka tentukan, dan pindah berarti mulai dari awal lagi. Bersama PRIONATION, kode Anda, akun Anda, semua login diserahkan.",
            "Dukungan setelah rilis seharusnya menjadi pilihan. Langkah Development Partner kami mencakup dukungan, perbaikan dari masukan Anda, dan fitur baru, bulan demi bulan. Anda juga bisa menjalankan sistem itu dengan tim Anda sendiri.",
            "Minta biaya berjalan ini secara tertulis, satu baris per item: hosting, layanan berbayar, dan jumlah jam dukungan yang termasuk setiap bulan. Angka bulanan tanpa rincian sulit dibandingkan dan sulit ditinggalkan."
          ]
        },
        {
          "h2": "Sistem custom, aplikasi siap pakai, atau menambah staf admin",
          "body": [
            "Ini tiga cara yang biasa dipakai pemilik bisnis untuk menyelesaikan masalahnya, dan pola biayanya berbeda-beda. Menambah staf admin berarti gaji setiap bulan, dan kesalahan karena mengetik data yang sama dua kali tetap ada. Aplikasi siap pakai berarti biaya bulanan, sering kali per pengguna, yang naik seiring tim Anda bertambah. Sistem custom lebih mahal di awal dan lebih murah untuk dijalankan.",
            "Aplikasi siap pakai adalah pilihan yang tepat jika proses Anda sama dengan bisnis lain. Penggajian dan akuntansi adalah contoh yang baik: beli saja. Sistem custom sepadan dengan biayanya jika cara kerja Anda adalah hal yang membedakan bisnis Anda, dan setiap aplikasi siap pakai memaksa tim Anda mencari jalan memutar. Saat itu terjadi, tim diam-diam kembali ke Excel dan Anda membayar dua-duanya.",
            "Sistem custom juga tidak harus mengganti semuanya. Versi pertama yang baik mempertahankan tool yang sudah berjalan baik, misalnya tool akuntansi Anda, dan terhubung ke tool itu. Kapan jasa pembuatan software custom layak dipakai, dan cara memilihnya, dibahas di panduan terpisah."
          ]
        },
        {
          "h2": "Mengapa harga tanpa demo hanyalah tebakan",
          "body": [
            "Siapa pun yang memberi Anda harga tetap setelah satu kali panggilan sedang menebak. Mereka belum melihat data Anda, belum mencoba menghubungkan tool Anda, dan belum tahu aturan mana yang punya pengecualian. Tebakan itu sudah ditambah margin besar untuk hal yang belum mereka ketahui, atau harganya akan berubah begitu pekerjaan dimulai.",
            "Inilah alasan Blueprint Sprint ada. Di minggu pertama, kami memetakan masalah, data, dan tool Anda, lalu menulis blueprint dan roadmap. Di minggu kedua, kami membangun demo yang berfungsi dan bisa Anda coba. Harga tetap untuk MVP Launch didasarkan pada itu, jadi tidak ada kejutan.",
            "Sprint ini seharga €300, dibayar setengah di awal dan setengah saat demo siap. €300 itu dipotong dari biaya MVP Anda jika Anda melanjutkan. Jika Anda berhenti, blueprint, roadmap, dan demo tetap milik Anda. Saat ini 62% Blueprint Sprint berlanjut menjadi MVP Launch. Posisi demo di antara tahapan pembuatan software custom dijelaskan di panduan tahapan kami."
          ]
        },
        {
          "h2": "Cara membandingkan dua penawaran",
          "body": [
            "Dua penawaran untuk proyek yang sama sering kali menggambarkan hal yang berbeda. Yang satu mencakup versi pertama yang bisa dipakai tim Anda. Yang lain mencakup layar tanpa data asli di baliknya. Membandingkan totalnya tidak memberi tahu apa-apa sebelum kedua developer menghitung harga untuk hal yang sama.",
            "Tulis satu halaman tentang apa yang harus dikerjakan sistem, lalu kirim halaman yang sama ke setiap developer. Setelah itu, periksa apa saja yang termasuk dalam setiap harga: memindahkan data yang sudah ada, menghubungkan tool Anda, melatih tim Anda, serta menyerahkan kode dan login.",
            "Penawaran yang jauh lebih murah daripada yang lain biasanya tidak mencakup salah satunya. Tanyakan yang mana sebelum Anda tanda tangan."
          ],
          "table": {
            "head": [
              "Bagian penawaran",
              "Pertanyaan yang diajukan",
              "Tanda bahaya"
            ],
            "rows": [
              [
                "Lingkup",
                "Pekerjaan apa yang ditangani versi pertama dari awal sampai akhir?",
                "Daftar layar tanpa penjelasan pekerjaannya"
              ],
              [
                "Pemindahan data",
                "Siapa yang memindahkan data lama, dan bagaimana totalnya dicek?",
                "Tidak disebut, atau “nanti diinput ulang saja”"
              ],
              [
                "Koneksi",
                "Tool apa yang dihubungkan, dan apakah sudah ada yang mencobanya?",
                "“Integrasi” tanpa nama tool"
              ],
              [
                "Pelatihan dan peluncuran",
                "Siapa yang melatih tim, dan kapan?",
                "Pekerjaan selesai saat kode diserahkan"
              ],
              [
                "Kepemilikan",
                "Atas nama siapa kode, hosting, dan login-nya?",
                "Akun tetap atas nama developer"
              ],
              [
                "Biaya bulanan",
                "Apa yang dibayar setiap bulan setelah rilis, per baris?",
                "Satu angka bulanan tanpa rincian"
              ]
            ]
          }
        }
      ],
      "faq": [
        {
          "q": "Berapa biaya sistem operasional custom?",
          "a": "Tergantung pada berapa banyak pekerjaan yang ditangani sistem, berapa banyak tool yang dihubungkan, dan kondisi data Anda. Jadi harga yang diberikan sebelum ada yang melihat hal-hal ini hanyalah tebakan. Di PRIONATION, Anda mulai dengan Blueprint Sprint dua minggu seharga €300 yang berakhir dengan demo yang berfungsi, dan Anda mendapat harga tetap untuk versi pertama setelah demo itu. Sebagai gambaran, Clutch melaporkan bahwa proyek software custom yang diulas di situsnya umumnya berbiaya $10.000 sampai $49.999."
        },
        {
          "q": "Apakah sistem custom lebih mahal daripada aplikasi siap pakai?",
          "a": "Di awal, biasanya ya. Dalam jangka panjang, tergantung: aplikasi siap pakai menagih biaya bulanan, sering kali per pengguna, selama Anda memakainya, sedangkan sistem custom lebih mahal untuk dibangun dan lebih murah untuk dijalankan. Jika aplikasi siap pakai cocok dengan cara kerja Anda, beli saja. Bangun sistem sendiri jika tim Anda terus mengakali aplikasi itu lewat Excel."
        },
        {
          "q": "Apa yang kami bayar setelah sistem tayang?",
          "a": "Hosting, layanan yang dipakai sistem seperti pembayaran atau pesan, dan waktu orang yang merawatnya. Bersama PRIONATION, akun-akun ini atas nama Anda, jadi Anda melihat setiap tagihan. Dukungan lanjutan adalah langkah Development Partner, ditagih bulanan selama tiga sampai enam bulan, dan sifatnya opsional."
        },
        {
          "q": "Bisakah kami mulai dari kecil?",
          "a": "Bisa. Versi pertama yang baik menangani satu pekerjaan dari awal sampai akhir, misalnya pesanan dari pesan pertama sampai faktur, dan mempertahankan tool yang sudah berjalan baik. Blueprint Sprint adalah langkah terkecil: €300 dan dua minggu untuk blueprint, roadmap, dan demo yang berfungsi."
        },
        {
          "q": "Apa yang terjadi jika kami berhenti setelah Blueprint Sprint?",
          "a": "Blueprint, roadmap, dan demo tetap milik Anda, dan tidak ada lagi yang perlu Anda bayar. Jika Anda melanjutkan, €300 itu dipotong dari biaya MVP Anda."
        },
        {
          "q": "Siapa pemilik sistemnya pada akhirnya?",
          "a": "Anda. Kode Anda, akun Anda, semua login diserahkan. Jadi Anda bisa menjalankannya dengan tim sendiri, tetap bersama kami sebagai Development Partner, atau pindah ke developer lain."
        },
        {
          "q": "Berapa harga jasa pembuatan software custom untuk perusahaan?",
          "a": "Tidak ada satu harga jujur yang berlaku untuk semua, karena biaya bergantung pada jumlah pekerjaan yang ditangani, tool yang dihubungkan, dan kondisi data. Anda membayar tiga hal: rencana, versi pertama, lalu biaya menjalankannya. Di PRIONATION rencananya adalah Blueprint Sprint dua minggu seharga €300, dan harga tetap versi pertama diberikan setelah demo. Clutch mencatat perusahaan pengembang software yang terdaftar di situsnya rata-rata mengenakan $25 sampai $49 per jam."
        },
        {
          "q": "Apakah tarif per hari atau per jam cara yang baik untuk membandingkan penawaran?",
          "a": "Tidak jika berdiri sendiri. Tarif harian yang lebih murah dengan lebih banyak hari bisa lebih mahal daripada tarif lebih tinggi dengan lebih sedikit hari, dan jumlah hari justru bagian yang tidak bisa dicek sebelum ada yang melihat data Anda. Bandingkan apa saja yang tercakup: harga tetap yang diberikan setelah demo yang berfungsi lebih jelas daripada tarif apa pun."
        },
        {
          "q": "Lebih baik harga tetap atau bayar per jam?",
          "a": "Harga tetap cocok untuk versi pertama yang lingkupnya jelas: Anda tahu biayanya, dan developer menanggung risiko jika pekerjaannya molor. Bayar per jam cocok untuk pekerjaan yang terbuka, seperti dukungan dan perubahan kecil setelah rilis. Di PRIONATION, versi pertama memakai harga tetap yang diberikan setelah demo Blueprint Sprint, dan pekerjaan lanjutan ditagih bulanan."
        },
        {
          "q": "Bagaimana mencegah biaya membengkak?",
          "a": "Mulai dari satu pekerjaan, lihat demo yang berfungsi sebelum menyetujui harga tetap, dan pantau kemajuan setiap minggu, bukan di akhir. Kebanyakan pembengkakan datang dari pekerjaan yang tidak dihitung siapa pun: memindahkan data, menghubungkan tool lama, atau pengecualian yang baru ketahuan belakangan. Rencana yang mendaftarnya sejak awal mencegah kejutan itu."
        }
      ]
    },

    "scope-system-to-replace-spreadsheets": {
      navLabel: "Menentukan lingkup sistem",
      seoTitle: "Template brief proyek software: isi di sini, unduh file Word · PRIONATION",
      metaDescription:
        "Brief proyek software satu halaman, gratis. Jawab enam pertanyaan singkat, unduh file Word, lalu kirim halaman yang sama ke setiap developer. Dengan contoh.",
      badge: "Panduan · Lingkup",
      tldr: "Sebelum bicara dengan developer, tulis satu halaman berisi enam bagian: pekerjaan yang ingin Anda perbaiki, orang yang mengerjakannya, data yang dipakai, tool yang harus tetap terhubung, aturan yang tidak boleh dilanggar, dan tanggal yang penting. Anda tidak perlu pengetahuan teknis untuk menulisnya. Halaman yang jelas memberi Anda awal yang lebih cepat, harga yang bisa dibandingkan, dan versi pertama yang benar-benar dipakai tim Anda.",
      h1: "Cara menentukan lingkup sistem pengganti spreadsheet",
      intro: [
        "Kebanyakan software custom yang mengecewakan tidak pernah dijelaskan dengan jelas. Pemilik bisnis meminta 'aplikasi untuk mengelola operasional', developer membayangkan hal lain, dan keduanya baru sadar saat serah terima.",
        "Anda bisa menghindarinya dengan satu halaman, ditulis dengan kata-kata Anda sendiri, sebelum panggilan pertama. Panduan ini menunjukkan apa yang perlu ada di halaman itu dan apa yang tidak perlu.",
        "Anda juga bisa menulisnya di sini: formulir di bawah menanyakan keenam bagian dan memberi Anda file Word yang siap dikirim.",
      ],
      sections: [
        {
          h2: "Mulai dari satu pekerjaan, bukan seluruh bisnis",
          body: [
            "Spreadsheet tidak menjadi masalah di semua tempat sekaligus. Masalahnya terasa di satu tempat dulu: pesanan yang salah ketik, hitungan stok yang tidak dipercaya siapa pun, pekerjaan yang terlupa karena hanya ada di WhatsApp.",
            "Pilih satu pekerjaan itu. Versi pertama yang membereskan satu pekerjaan dari awal sampai akhir dipakai sejak hari pertama. Versi pertama yang menyentuh sepuluh pekerjaan sedikit-sedikit tidak dipakai siapa pun.",
            "Cara mudah memilihnya: cari tempat data yang sama diketik dua kali, atau tempat satu kesalahan membuat Anda rugi uang. Biasanya itu tempat yang sama.",
          ],
        },
        {
          h2: "Enam bagian brief satu halaman",
          body: [
            "Pekerjaan. Apa yang terjadi hari ini, dari langkah pertama sampai terakhir, dengan bahasa sehari-hari.",
            "Orang. Siapa yang mengerjakan setiap langkah, berapa jumlahnya, dan perangkat apa yang mereka pegang saat mengerjakannya.",
            "Data. Spreadsheet dan file mana yang dipakai pekerjaan itu, dan mana yang dianggap benar jika dua di antaranya berbeda.",
            "Tool. Apa yang harus tetap terhubung dengan sistem, misalnya tool akuntansi, layanan pembayaran, atau WhatsApp.",
            "Aturan. Apa yang tidak boleh terjadi: harga di bawah modal, pengiriman tanpa tanda tangan, booking di hari tutup.",
            "Tanggal. Kapan ini penting, dan mengapa. Musim ramai adalah tenggat yang nyata. 'Secepatnya' bukan tenggat.",
          ],
        },
        {
          h2: "Ikuti satu pesanan dari awal sampai akhir",
          body: [
            "Cara termudah menuliskan pekerjaan adalah mengikuti satu contoh nyata. Ambil pesanan, booking, atau pengiriman kemarin, lalu tulis setiap langkah yang dilewatinya, siapa yang mengerjakan, dan di mana mereka mencatatnya.",
            "Catat setiap kali seseorang menyalin data dari satu tempat ke tempat lain, setiap pesan yang dikirim untuk menanyakan sesuatu ada di mana, dan setiap kali seseorang menunggu orang lain. Itulah titik-titik yang dihilangkan oleh sistem.",
            "Jangan merapikan ceritanya. Jika proses aslinya termasuk manajer yang memeriksa daftar di kertas setiap Jumat, tulis itu. Sistem harus mengikuti cara kerja Anda yang sebenarnya.",
          ],
        },
        {
          h2: "Daftar spreadsheet Anda dan keputusan yang bergantung padanya",
          body: [
            "Untuk setiap file, tulis siapa yang memperbaruinya, seberapa sering, dan keputusan apa yang diambil darinya. Sheet stok yang menentukan apa yang dipesan besok lebih penting daripada laporan yang tidak pernah dibuka.",
            "Jujurlah soal kondisi datanya. Kolom yang artinya berubah dari tahun ke tahun, pelanggan yang tercatat tiga kali dengan tiga ejaan, dan total yang dibetulkan dengan tangan, semuanya wajar. Developer perlu tahu, karena membersihkan data adalah pekerjaan nyata.",
            "Anda tidak perlu membersihkan apa pun sebelum mulai. Anda hanya perlu menyampaikan apa yang ada.",
          ],
        },
        {
          h2: "Brief yang jelas dan brief yang kabur",
          body: [
            "Ini contoh brief yang kabur: 'Kami butuh aplikasi untuk mengelola operasional dan membuat tim lebih efisien.' Dua developer akan memberi harga yang berbeda, karena masing-masing membayangkan sistem yang berbeda.",
            "Ini contoh brief yang jelas: 'Pesanan masuk lewat WhatsApp. Staf kantor mengetik setiap pesanan ke sheet pesanan, lalu mengetiknya lagi ke rencana pengiriman. Kami ingin cukup diketik sekali. Sopir melihat pengirimannya di ponsel, dan pemilik melihat pesanan hari ini serta mana yang terlambat. Pemakainya dua puluh lima orang. Sistem harus tetap mengirim faktur ke tool akuntansi kami. Kami membutuhkannya sebelum musim ramai kami di bulan Maret.'",
            "Contoh kedua singkat, dan tidak ada yang teknis di dalamnya. Developer bisa menghitung harganya, membangunnya, dan menunjukkan kepada Anda saat sudah selesai.",
          ],
        },
        {
          h2: "Apa yang tidak perlu masuk versi pertama",
          body: [
            "Tulis daftar kedua yang lebih pendek: apa yang tidak dikerjakan versi pertama. Laporan yang Anda lihat setahun sekali, portal pelanggan, cabang kedua. Semua itu bisa menyusul, dan dengan menyatakannya, versi pertama tetap cukup kecil untuk dirilis.",
            "Jangan masukkan tool yang sudah berjalan baik. Jika tool akuntansi Anda sudah bekerja dengan baik, sistem baru cukup mengirim data ke sana, bukan menggantikannya.",
            "Jangan masukkan solusinya juga. Anda tidak perlu memilih teknologi atau merancang layarnya. Jelaskan masalahnya dengan baik, lalu biarkan orang yang membangunnya mengusulkan caranya.",
          ],
        },
        {
          h2: "Apa yang tidak bisa Anda pastikan sendiri",
          body: [
            "Ada dua hal yang sulit diketahui dari dalam: seberapa banyak pekerjaan yang dibutuhkan data Anda, dan seberapa mudah tool Anda saat ini dihubungkan. Keduanya menentukan sebagian besar harga, dan hanya bisa dijawab dengan melihat langsung.",
            "Itulah yang dikerjakan di minggu pertama Blueprint Sprint. Kami memetakan masalah, data, dan tool Anda, lalu menulis blueprint dan roadmap. Di minggu kedua, kami membangun demo yang berfungsi dan bisa Anda coba, sehingga Anda bisa mencocokkan brief dengan sesuatu yang nyata sebelum berkomitmen membangun. Jika Anda datang dengan satu halaman yang sudah ditulis, dua minggu itu menghasilkan lebih banyak.",
            "Sebelum meminta penawaran, hitung dulu biaya pekerjaan sekarang dengan kalkulator biaya kerja manual kami.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang perlu kami siapkan sebelum bicara dengan developer?",
          a: "Satu halaman berisi enam bagian: pekerjaan yang ingin Anda perbaiki, orang yang mengerjakannya, data yang dipakai, tool yang harus tetap terhubung, aturan yang tidak boleh dilanggar, dan tanggal yang penting. Sertakan salinan spreadsheet yang terkait jika Anda bisa membagikannya.",
        },
        {
          q: "Seberapa panjang brief itu sebaiknya?",
          a: "Satu halaman sudah cukup. Yang penting isinya spesifik. Jika dua developer membacanya dan membayangkan sistem yang sama, berarti sudah cukup rinci.",
        },
        {
          q: "Apakah kami perlu pengetahuan teknis untuk menulisnya?",
          a: "Tidak. Jelaskan apa yang terjadi hari ini dan apa yang seharusnya terjadi, dengan kata-kata yang dipakai tim Anda. Memilih teknologi dan merancang layar adalah tugas developer.",
        },
        {
          q: "Apakah semua spreadsheet harus diganti sekaligus?",
          a: "Tidak. Mulai dari satu pekerjaan tempat data yang sama diketik dua kali atau tempat kesalahan membuat Anda rugi uang. Versi pertama yang membereskan satu pekerjaan dari awal sampai akhir akan dipakai, dan pekerjaan berikutnya bisa ditambahkan setelah tim memercayainya.",
        },
        {
          q: "Bagaimana jika data kami berantakan?",
          a: "Itu wajar. Data ganda, kolom lama, dan total yang dibetulkan dengan tangan ada di hampir setiap bisnis yang berjalan dengan spreadsheet. Anda tidak perlu membersihkannya dulu. Sampaikan apa yang ada, supaya pembersihannya dihitung dalam rencana dan harga.",
        },
        {
          q: "Bisakah Blueprint Sprint menuliskan brief untuk kami?",
          a: "Bisa. Di minggu pertama Blueprint Sprint, kami memetakan masalah, data, dan tool Anda, lalu menulis blueprint dan roadmap. Di minggu kedua, kami membangun demo yang berfungsi dan bisa Anda coba. Waktunya dua minggu dan biayanya €300. Brief satu halaman yang ditulis sebelumnya membuat sprint ini menghasilkan lebih banyak.",
        },
      ],
    },

    "fixed-price-vs-hourly-custom-software": {
      "navLabel": "Harga tetap vs per jam",
      "seoTitle": "Harga tetap atau per jam untuk software custom: siapa tanggung molor? · PRIONATION",
      "metaDescription": "Siapa yang menanggung risiko saat proyek molor, kapan tarif per jam adil, apa yang membuat harga tetap bisa dipercaya, dan cara menangani perubahan.",
      "badge": "Panduan · Model harga",
      "tldr": "Dengan tarif per jam, Anda yang membayar lebih saat pekerjaan memakan waktu lebih lama. Dengan harga tetap, developer yang menanggungnya. Harga tetap adalah pilihan yang lebih aman untuk versi pertama yang bisa Anda jelaskan, tetapi hanya jika diberikan setelah developer melihat data dan tool Anda. Tagihan per jam atau bulanan cocok untuk perbaikan kecil dan perubahan berkelanjutan, saat tidak ada yang bisa memastikan sebelumnya apa yang akan dibutuhkan.",
      "h1": "Harga tetap vs tarif per jam untuk software custom",
      "intro": [
        "Saat Anda meminta developer atau agensi membangun sistem untuk bisnis Anda, mereka akan menagih dengan salah satu dari dua cara: untuk waktu yang mereka habiskan, atau untuk hasil yang mereka serahkan. Penawarannya terlihat mirip. Yang terjadi saat pekerjaan ternyata lebih sulit dari perkiraan sangat berbeda.",
        "Panduan ini menjelaskan arti setiap cara pembayaran bagi Anda sebagai pemilik bisnis, kapan masing-masing menjadi pilihan yang tepat, dan apa yang perlu diperiksa sebelum Anda memercayai harga tetap."
      ],
      "sections": [
        {
          "h2": "Perbedaan yang sebenarnya: siapa yang membayar saat pekerjaan lebih lama",
          "body": [
            "Pekerjaan software hampir selalu bertemu hal yang tidak direncanakan siapa pun: tool yang tidak mau membagikan datanya, aturan dengan sepuluh pengecualian, file yang ternyata tidak seperti kelihatannya. Cara Anda membayar menentukan siapa yang menanggungnya.",
            "Dengan tarif per jam, yang juga disebut time and materials, Anda yang menanggung. Setiap jam tambahan masuk ke tagihan Anda. Developer bisa saja sepenuhnya jujur, dan Anda tetap membayar setiap kejutan.",
            "Dengan harga tetap, developer yang menanggung. Mereka sepakat menyerahkan hasil dengan jumlah yang sudah ditentukan, jadi jam tambahan mengurangi margin mereka. Itu memberi mereka alasan untuk merencanakan dengan cermat dan menyelesaikannya.",
            "Tarif per jam sangat beragam, sehingga sulit menilai argonya. Clutch, direktori perusahaan pengembang software, melaporkan rata-rata $25 sampai $49 per jam untuk perusahaan yang terdaftar di situsnya; tabelnya menunjukkan angka yang sama untuk India dan Filipina, dan $100 sampai $149 untuk Australia. Codeur.com, marketplace freelancer di Prancis, menyebut rata-rata €37 per jam untuk developer freelance-nya. Tarif yang lebih rendah tidak berarti apa-apa sampai Anda tahu berapa jam yang dibutuhkan."
          ]
        },
        {
          "h2": "Kapan tarif per jam adalah pilihan yang tepat",
          "body": [
            "Tarif per jam adil jika tidak ada yang bisa menjelaskan hasilnya sebelumnya. Perbaikan kecil adalah kasus yang paling umum: ada yang rusak, belum ada yang tahu sebabnya, dan mencari tahu itulah pekerjaannya.",
            "Tarif ini juga cocok untuk perubahan berkelanjutan setelah sistem tayang. Bisnis Anda akan meminta hal-hal yang belum bisa Anda daftar hari ini, dan membayar untuk waktu, atau untuk kapasitas satu tim selama sebulan, sesuai dengan kebutuhan itu.",
            "Tarif ini pilihan yang salah untuk versi pertama yang bisa Anda jelaskan. Jika Anda tahu apa yang harus dikerjakan sistem, argo yang terus berjalan hanya memindahkan risikonya kepada Anda."
          ]
        },
        {
          "h2": "Kapan harga tetap adalah pilihan yang tepat",
          "body": [
            "Harga tetap cocok untuk hasil yang jelas dengan tanggal yang jelas: versi pertama yang mengurus satu pekerjaan dari awal sampai akhir, terhubung ke tool yang Anda sebutkan, dan sudah dipakai tim Anda pada hari yang ditentukan.",
            "Harga tetap membuat Anda bisa menyusun anggaran. Anda tahu jumlahnya sebelum mulai, bisa membandingkannya dengan kerugian akibat masalah itu setiap bulan, lalu memutuskan.",
            "Batasnya, harga tetap hanya mencakup apa yang tertulis. Apa pun yang tidak tertulis tidak termasuk, dan itulah sebabnya apa yang tertulis sangat penting."
          ]
        },
        {
          "h2": "Apa yang membuat harga tetap bisa dipercaya",
          "body": [
            "Periksa kapan harga itu diberikan. Harga tetap yang ditawarkan setelah satu kali panggilan diberikan sebelum developer melihat data Anda atau mencoba menghubungkan tool Anda. Harga itu sudah digelembungkan untuk menutup hal yang belum diketahui, atau akan dinegosiasikan ulang nanti.",
            "Periksa apa dasarnya. Harga tetap yang bisa dipercaya datang dengan daftar tertulis tentang apa yang dikerjakan versi pertama, dan daftar kedua tentang apa yang tidak dikerjakan. Jika Anda tidak menemukan daftar kedua, bersiaplah untuk perdebatan.",
            "Periksa apa yang bisa Anda lihat sebelum membayar pembangunannya. Demo yang berfungsi dan bisa Anda coba memberi tahu lebih banyak daripada proposal. Demo itu menunjukkan bahwa developer memahami pekerjaannya, dan memberi kedua pihak gambaran yang sama tentang arti 'selesai'."
          ]
        },
        {
          "h2": "Bagaimana perubahan seharusnya ditangani",
          "body": [
            "Anda akan terpikir hal-hal baru selama pembangunan. Itu tanda yang baik, karena artinya sistem itu mulai terasa nyata bagi Anda. Pertanyaannya, apa yang terjadi setelah itu.",
            "Dalam proyek harga tetap yang sehat, permintaan baru dicatat, dihitung harganya sebagai pekerjaan kecil tersendiri, lalu ditambahkan dengan persetujuan Anda atau dipindahkan ke fase berikutnya. Tanggal dan harga versi pertama tidak berubah tanpa persetujuan Anda.",
            "Hati-hati dengan dua sisi ekstrem. Developer yang mengiyakan semuanya secara gratis tidak mencatat apa pun, dan tanggalnya akan mundur. Developer yang menagih setiap pertanyaan sebagai perubahan sengaja menulis lingkupnya secara longgar."
          ]
        },
        {
          "h2": "Apa yang Anda pegang di akhir lebih penting daripada cara Anda membayar",
          "body": [
            "Harga tetap untuk sistem yang tidak bisa Anda jalankan tanpa developernya bukan kesepakatan yang baik. Tanyakan di mana kodenya disimpan, atas nama siapa akun hosting dan akun layanannya, dan siapa yang memegang login.",
            "Jika jawabannya 'kami yang meng-hosting untuk Anda', harga yang ditawarkan kepada Anda adalah biaya masuk, dan biaya sebenarnya adalah tagihan bulanan yang tidak bisa Anda tinggalkan. Jika jawabannya semuanya diserahkan, Anda bisa tetap memakai tim yang sama, merekrut tim sendiri, atau ganti developer."
          ]
        },
        {
          "h2": "Bagaimana PRIONATION menetapkan harga",
          "body": [
            "Kami memakai kedua model, masing-masing di tempat yang cocok. Blueprint Sprint berharga tetap €300 untuk dua minggu: blueprint, roadmap, dan demo yang berfungsi. Anda membayar setengah di awal dan setengah saat demo siap, dan ketiganya tetap milik Anda meskipun Anda berhenti.",
            "MVP Launch berharga tetap untuk satu bulan pekerjaan, dan Anda mendapat harga itu setelah demo, jadi dasarnya adalah data dan tool Anda yang sebenarnya. €300 itu dipotong dari biayanya.",
            "Langkah Development Partner ditagih bulanan selama tiga sampai enam bulan, karena dukungan, perbaikan dari masukan Anda, dan fitur baru tidak bisa didaftar sebelumnya. Kode Anda, akun Anda, semua login diserahkan."
          ]
        }
      ],
      "faq": [
        {
          "q": "Mana yang lebih baik untuk software custom, harga tetap atau per jam?",
          "a": "Untuk versi pertama yang bisa Anda jelaskan, harga tetap lebih aman bagi Anda, karena developer yang menanggung kejutannya. Untuk perbaikan kecil dan perubahan berkelanjutan, tagihan per jam atau bulanan lebih adil, karena tidak ada yang bisa memastikan sebelumnya apa yang akan dibutuhkan."
        },
        {
          "q": "Mengapa banyak developer lebih suka menagih per jam?",
          "a": "Karena pekerjaan software penuh kejutan, dan dengan tarif per jam klien yang membayarnya. Itu pilihan yang aman bagi developer yang belum melihat data dan tool Anda. Itu bukan tidak jujur, tetapi risikonya tetap ada pada Anda."
        },
        {
          "q": "Bagaimana harga tetap bisa diandalkan jika pekerjaan software sulit diprediksi?",
          "a": "Dengan mengerjakan bagian yang sulit diprediksi lebih dulu. Setelah developer memetakan data dan tool Anda serta membangun demo yang berfungsi, sebagian besar kejutan sudah ditemukan, dan harganya didasarkan pada pekerjaan yang sudah diketahui. Untuk itulah Blueprint Sprint dua minggu ada."
        },
        {
          "q": "Apa yang terjadi jika kami ingin perubahan selama pembangunan dengan harga tetap?",
          "a": "Permintaan baru seharusnya dicatat dan dihitung harganya sebagai pekerjaan tersendiri, lalu ditambahkan dengan persetujuan Anda atau dipindahkan ke fase berikutnya. Harga dan tanggal versi pertama seharusnya tidak berubah tanpa keputusan Anda."
        },
        {
          "q": "Apa yang perlu kami periksa sebelum menandatangani penawaran harga tetap?",
          "a": "Tiga hal: harganya diberikan setelah developer melihat data dan tool Anda, ada daftar tertulis tentang apa yang termasuk dan apa yang tidak, serta kode, akun, dan login diserahkan kepada Anda di akhir."
        },
        {
          "q": "Mengapa mulai dengan pilot kecil berharga tetap, bukan kerja per jam?",
          "a": "Karena pilot membatasi kerugian yang mungkin Anda tanggung selama Anda memastikan apakah tim dan rencananya tepat. Langkah pertama yang singkat dan berbayar, dengan harga dan hasil yang sudah ditetapkan, menunjukkan cara kerja tim, apa yang harus dilakukan sistem, dan berapa biaya pembangunan penuhnya, sebelum Anda berkomitmen. Kerja per jam tidak punya titik berhenti seperti itu: tagihan terus bertambah selama lingkup kerja masih dicari. Di PRIONATION, langkah pertama itu adalah Blueprint Sprint 2 minggu seharga €300. Sprint ini berakhir dengan blueprint, roadmap, dan demo yang berfungsi, €300 itu dipotong dari biaya proyek Anda, dan Anda bisa berhenti setelah sprint."
        },
        {
          "q": "Bagaimana cara PRIONATION menagih?",
          "a": "Blueprint Sprint dua minggu dengan harga tetap €300, lalu MVP Launch satu bulan dengan harga tetap yang diberikan setelah demo, lalu langkah Development Partner yang opsional, ditagih bulanan selama tiga sampai enam bulan."
        }
      ]
    },

    "move-off-airtable-to-your-own-system": {
      navLabel: "Pindah dari Airtable",
      seoTitle: "Airtable tidak cukup lagi? Alternatif dan cara pindah · PRIONATION",
      metaDescription:
        "Tanda Anda sudah melampaui Airtable, alternatif selain membangun sendiri, dan cara pindah satu pekerjaan demi satu tanpa menghentikan bisnis. Mulai dari sprint €300.",
      badge: "Panduan · Migrasi",
      tldr: "Tetaplah di Airtable selama satu orang masih bisa menjelaskan setiap tabel dan otomatisasi Anda jarang rusak. Mulailah merencanakan perpindahan ketika tidak ada yang berani menyentuh base, ketika tim Anda mengakali tool-nya, ketika pelanggan atau mitra perlu memakainya, atau ketika aturannya sudah terlalu rumit untuk formula. Pindahkan satu pekerjaan demi satu, biarkan base lama tetap berjalan sampai angkanya cocok, dan pertahankan tool yang masih berfungsi. Blueprint Sprint PRIONATION berlangsung dua minggu dan berbiaya €300, sehingga Anda bisa melihat seperti apa sistem sendiri sebelum berkomitmen.",
      h1: "Pindah dari Airtable: kapan pergi, apa yang dipindahkan, dan apa yang dipertahankan",
      intro: [
        "Airtable adalah titik awal yang bagus. Pemilik bisnis atau manajer operasional bisa membangun sistem yang berfungsi tanpa developer, dan bagi banyak bisnis itu tetap jawaban yang tepat selama bertahun-tahun. Panduan ini untuk saat hal itu tidak lagi berlaku.",
        "Isinya: tanda-tanda Anda sudah melampauinya, pilihan selain membangun sistem sendiri, dan cara pindah tanpa menghentikan bisnis. Panduan ini bersumber dari pekerjaan kami dengan Expeditop, marketplace transportasi di Prancis yang pindah dari Airtable dan n8n ke platformnya sendiri.",
      ],
      sections: [
        {
          h2: "Tanda-tanda Anda mulai melampaui Airtable",
          body: [
            "Tidak ada yang berani menyentuh base. Mengubah satu kolom atau formula bisa merusak otomatisasi di tempat lain, jadi perubahan menunggu sampai ada yang sempat memeriksa semuanya.",
            "Tim Anda mengakalinya. Mereka menyimpan lembar kedua, mengirim detail lewat WhatsApp, atau mengetik ulang data antar tool karena base tidak bisa melakukan yang mereka butuhkan.",
            "Orang lain perlu memakainya. Pelanggan, pengemudi, atau mitra harus melihat atau mengisi informasi, dan Anda akhirnya mengirim hasil ekspor atau membuat formulir yang tidak pernah benar-benar pas.",
            "Aturannya sudah rumit. Harga, persetujuan, atau pembayaran mengikuti aturan dengan banyak pengecualian, dan aturan itu hidup di formula dan otomatisasi yang hanya dipahami satu orang.",
            "Tidak satu pun dari ini berarti Anda harus pergi. Satu tanda adalah alasan untuk melihat pilihan. Beberapa sekaligus adalah alasan untuk merencanakan perpindahan.",
            "Ada juga batas yang tegas. Paket Airtable membatasi satu base pada 1.000 record di Free, 50.000 di Team, dan 125.000 di Business, dihitung dari semua tabelnya. Tim yang mencatat 100 pesanan per hari menambah sekitar 36.500 record per tahun, belum termasuk pelanggan, pengiriman, atau baris pesanan.",
          ],
        },
        {
          h2: "Pilihan Anda selain membangun sistem sendiri",
          body: [
            "Bertahan dan merapikan. Ganti nama yang membingungkan, hapus tabel yang tidak dipakai, dan tuliskan apa yang dilakukan setiap otomatisasi. Biayanya kecil dan ini pilihan yang tepat jika base masih menjalankan tugasnya.",
            "Pindah ke tool no-code lain atau yang Anda host sendiri. Ini membantu jika masalahnya adalah harga atau tempat data Anda disimpan. Sifat tool-nya tidak berubah, jadi jika masalahnya adalah pekerjaan yang dilakukan tim di sekitar tool, masalah itu akan ikut pindah.",
            "Membangun sistem sendiri. Ini layak jika aturan dan layarnya yang jadi masalah: cara kerja Anda adalah yang membedakan bisnis Anda, dan tool umum terus memaksa tim menyesuaikan diri. Panduan kami tentang sistem custom, no-code, dan aplikasi siap pakai menjelaskan cara memutuskannya.",
            "Jika pelanggan Anda juga perlu akses, bandingkan portal siap pakai dengan portal pelanggan custom sebelum memutuskan.",
          ],
        },
        {
          h2: "Apa yang dipindahkan dan apa yang dipertahankan",
          body: [
            "Pindahkan data dan aturan Anda. Itulah bagian dari base yang benar-benar milik Anda.",
            "Pertahankan tool yang sudah berfungsi. Tool akuntansi, layanan pembayaran, dan aplikasi pesan Anda tidak perlu diganti hanya karena base-nya diganti. Versi pertama yang baik terhubung dengan semuanya.",
            "Periksa otomatisasi dengan teliti sebelum mulai. Di sanalah aturan bisnis sering bersembunyi. Daftar satu per satu dan putuskan: apakah masih dibutuhkan, apakah harus menjadi aturan di sistem baru, atau dibiarkan seperti sekarang?",
          ],
        },
        {
          h2: "Cara pindah tanpa menghentikan bisnis",
          body: [
            "Tuliskan apa yang dilakukan base hari ini: tabelnya, siapa yang memakai, dan apa yang dilakukan setiap otomatisasi. Satu halaman cukup, dan panduan menentukan lingkup kami menunjukkan cara menulisnya.",
            "Pilih satu pekerjaan yang paling merepotkan dan pindahkan hanya itu. Sistem yang menangani satu pekerjaan dari awal sampai akhir mengajarkan lebih banyak daripada rencana memindahkan semuanya sekaligus.",
            "Salin datanya dan periksa totalnya terhadap base sebelum ada yang mengandalkan sistem baru.",
            "Jalankan keduanya berdampingan sebentar, lalu beralih pada hari yang tenang. Biarkan base lama dalam mode baca saja untuk sementara agar tidak ada yang hilang.",
            "Setelah itu, pindahkan pekerjaan berikutnya.",
          ],
        },
        {
          h2: "Apa yang dilakukan Expeditop",
          body: [
            "Expeditop adalah marketplace transportasi di Prancis: orang memposting barang atau pindahan rumah dan pengangkut terverifikasi mengirim harganya. Awalnya berjalan di Airtable dan n8n. Itu berfungsi, tetapi lambat diubah dan sulit dikembangkan.",
            "PRIONATION membangun platformnya sendiri, dengan pembayaran Stripe dan formulir permintaan berbantuan AI, dan merilis sekitar 70 pembaruan antara 23 September dan 26 November 2026. Kisah lengkapnya, termasuk apa yang sengaja ditinggalkan, ada di halaman studi kasus Expeditop. Di luar proses pindahnya, panduan kami mendaftar apa yang harus ditangani software pengiriman.",
          ],
        },
        {
          h2: "Cara memulai",
          body: [
            "Sebelum bicara dengan siapa pun, ekspor setiap tabel ke file CSV dan ambil tangkapan layar otomatisasi Anda. Butuh satu sore dan membuat penawaran apa pun lebih akurat.",
            "Di PRIONATION langkah pertamanya adalah Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi berdasarkan alur kerja Anda sendiri. Biaya €300 diperhitungkan ke MVP jika Anda melanjutkan. Jika berhenti, Anda tetap memegang blueprint, roadmap, dan demo. Jika melanjutkan, kode, akun, dan semua login diserahkan kepada Anda.",
          ],
        },
      ],
      faq: [
        {
          q: "Kapan sebaiknya meninggalkan Airtable?",
          a: "Ketika tidak ada yang berani menyentuh base, tim mengakalinya, pelanggan atau mitra perlu memakainya, atau aturannya terlalu rumit untuk formula. Satu tanda adalah alasan untuk melihat pilihan. Beberapa sekaligus adalah alasan untuk merencanakan perpindahan.",
        },
        {
          q: "Apakah data kami hilang saat pindah?",
          a: "Tidak. Data disalin dan totalnya diperiksa terhadap base sebelum ada yang mengandalkan sistem baru. Base lama dibiarkan dalam mode baca saja untuk sementara, jadi tidak ada yang hilang.",
        },
        {
          q: "Bolehkah kami tetap memakai Airtable untuk sebagian hal?",
          a: "Boleh. Versi pertama yang baik memindahkan pekerjaan yang paling merepotkan dan terhubung dengan tool yang masih berfungsi. Sebagian tim tetap memakai Airtable untuk daftar internal yang ringan.",
        },
        {
          q: "Apakah pindah ke tool no-code lain sudah cukup?",
          a: "Bisa, jika masalahnya adalah harga atau tempat data disimpan. Jika masalahnya adalah pekerjaan yang dilakukan tim di sekitar tool, tool no-code lain hanya mengubah batasannya, bukan bentuk masalahnya.",
        },
        {
          q: "Bagaimana cara memulai?",
          a: "Ekspor tabel Anda ke CSV, daftar otomatisasi Anda, dan tulis satu halaman tentang apa yang dilakukan base hari ini. Lalu Blueprint Sprint mengubah halaman itu menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300.",
        },
      ],
    },


    "custom-software-for-small-business": {
      "navLabel": "Software custom untuk bisnis",
      "seoTitle": "Jasa pembuatan software custom: kapan layak dan cara memilih · PRIONATION",
      "metaDescription": "Kapan software custom layak untuk perusahaan, bedanya dengan aplikasi siap pakai, kelebihan dan kekurangannya, dan 7 pertanyaan sebelum memilih jasa pembuatan software.",
      "badge": "Panduan · Memulai",
      "tldr": "Software custom untuk bisnis 20 sampai 200 orang adalah sistem yang dibangun di sekitar cara Anda sudah bekerja: satu tempat untuk pesanan, stok, pekerjaan, staf, dan laporan, sebagai pengganti spreadsheet dan terlalu banyak tool. Layak dibuat ketika cara kerja Anda adalah yang membedakan bisnis Anda. Pengerjaannya harus bertahap sehingga Anda bisa berhenti kapan saja, dengan kode dan akun diserahkan kepada Anda. Di PRIONATION tahapannya adalah Blueprint Sprint dua minggu seharga €300, MVP Launch satu bulan dengan harga tetap yang diberikan setelah demo, dan tahap Development Partner yang opsional.",
      "h1": "Software custom untuk perusahaan 20 sampai 200 orang: kapan layak, apa yang Anda terima, dan cara memilih jasanya",
      "intro": [
        "Jika Anda menjalankan bisnis dengan 20 sampai 200 orang, pesanan, stok, pekerjaan, atau staf Anda kemungkinan tersebar di Excel, WhatsApp, dan beberapa aplikasi. Software custom berarti satu sistem yang dibangun di sekitar cara bisnis Anda benar-benar bekerja. Panduan ini menjelaskan artinya, kapan layak dibuat, dan apa yang perlu ditanyakan sebelum menyewa siapa pun.",
        "Kami membangun sistem seperti ini, dan kami berterus terang kapan Anda tidak membutuhkannya. Banyak yang mencarinya sebagai jasa pembuatan aplikasi custom atau jasa pembuatan aplikasi web: maksudnya sama, yaitu sistem yang dibuat untuk cara kerja bisnis Anda, bukan aplikasi siap pakai."
      ],
      "sections": [
        {
          "h2": "Arti software custom untuk bisnis seukuran Anda",
          "body": [
            "Ini bukan versi lebih besar dari sebuah aplikasi. Ini sistem dengan layar, aturan, dan data Anda sendiri: pesanan berjalan dari pesan pertama sampai faktur, stok diperbarui sendiri, dan setiap orang melihat apa yang mereka butuhkan di perangkatnya sendiri.",
            "Yang memakainya setiap hari biasanya staf Anda, dan kadang pelanggan atau mitra. Karena itu sistemnya dibangun di sekitar cara mereka bekerja, bukan sebaliknya.",
            "Sebagai gambaran: menurut definisi Komisi Eropa, usaha kecil memiliki kurang dari 50 karyawan dan usaha menengah kurang dari 250. Bisnis dengan 20 sampai 200 orang berada di sekitar batas itu, di antara aplikasi yang dibuat untuk usaha sangat kecil dan yang dibuat untuk perusahaan besar."
          ]
        },
        {
          "h2": "Kapan layak dibuat, dan kapan tidak",
          "body": [
            "Layak dibuat ketika cara kerja Anda adalah yang membedakan bisnis Anda, dan setiap aplikasi siap pakai memaksa tim mengakalinya. Tanda yang umum: orang diam-diam kembali ke Excel dan Anda membayar keduanya.",
            "Tidak layak ketika proses Anda sama dengan bisnis lain. Penggajian dan akuntansi contoh yang baik: beli saja. Terlalu dini juga jika proses Anda masih berubah setiap bulan.",
            "Banyak bisnis akhirnya memakai campuran: sistem sendiri untuk inti bisnis, terhubung dengan tool standar untuk sisanya.",
            "Prediksi software 2027 kami membahas apa yang akan lebih murah tahun depan, dan apa yang tidak.",
          ]
        },
        {
          "h2": "Software custom vs aplikasi siap pakai",
          "body": [
            "Bedanya bukan soal kualitas, melainkan cara kerja siapa yang diikuti software itu. Untuk sisi manajemen bisnis (pesanan, jadwal, stok), panduan kami tentang aplikasi manajemen bisnis custom menunjukkan pekerjaan mana yang dibangun dan mana yang dibeli.",
            "Data pelanggan adalah contoh yang paling umum. Bandingkan biaya CRM custom dengan Salesforce atau HubSpot, dan lihat kapan lebih baik membeli.",
          ],
          "table": {
            "head": [
              "Aspek",
              "Aplikasi siap pakai",
              "Software custom"
            ],
            "rows": [
              [
                "Dibuat untuk",
                "Cara kerja kebanyakan bisnis",
                "Cara kerja bisnis Anda"
              ],
              [
                "Biaya",
                "Langganan bulanan, sering per pengguna, selama dipakai",
                "Lebih besar di awal, lebih kecil untuk dijalankan, tanpa biaya per pengguna"
              ],
              [
                "Waktu mulai",
                "Beberapa hari",
                "Beberapa minggu: di PRIONATION, dua minggu untuk rencana dan demo, lalu satu bulan untuk versi pertama"
              ],
              [
                "Saat proses Anda berubah",
                "Menunggu vendor, atau mengakalinya",
                "Sistemnya yang diubah"
              ],
              [
                "Pemilik",
                "Vendor",
                "Anda: kode, akun, dan login"
              ],
              [
                "Risiko utama",
                "Tim tetap memakai spreadsheet di samping aplikasi",
                "Salah memilih jasa pembuat, atau membangun terlalu dini"
              ]
            ]
          }
        },
        {
          "h2": "Kelebihan dan kekurangan software custom",
          "body": [
            "Kebanyakan artikel hanya menyebut kelebihannya. Berikut keduanya, supaya Anda bisa menimbangnya untuk bisnis Anda sendiri."
          ],
          "table": {
            "head": [
              "Kelebihan",
              "Kekurangan"
            ],
            "rows": [
              [
                "Layar dan aturannya mengikuti proses Anda, jadi tim berhenti mengakali tool",
                "Biaya awalnya lebih besar daripada langganan"
              ],
              [
                "Satu tempat untuk pesanan, stok, pekerjaan, dan staf, bukan beberapa aplikasi",
                "Butuh waktu Anda: seseorang harus menjelaskan pekerjaannya dan mengujinya"
              ],
              [
                "Tanpa biaya per pengguna saat tim bertambah",
                "Harus ada yang merawatnya setelah rilis, tim Anda atau developer"
              ],
              [
                "Kode dan data milik Anda, jadi Anda bisa berganti developer",
                "Jasa yang buruk atau rencana yang kabur bisa menghabiskan anggaran, karena itu demo didahulukan"
              ]
            ]
          }
        },
        {
          "h2": "Apa yang harus Anda terima",
          "body": [
            "Rencana tertulis tentang apa yang dilakukan sistem dan urutan pembangunannya. Sistem yang berfungsi dan bisa dipakai tim Anda, bukan hanya tampilan layar. Dan semua yang membuatnya menjadi milik Anda: kode, akun tempat sistem berjalan, dan semua login.",
            "Jika salah satunya tidak ada, Anda menyewa sistem, bukan memilikinya."
          ]
        },
        {
          "h2": "Cara kerjanya dengan PRIONATION",
          "body": [
            "Pekerjaan berjalan dalam tiga tahap, dan Anda bisa berhenti setelah tahap mana pun. Blueprint Sprint berlangsung dua minggu dan berbiaya €300: blueprint, roadmap, dan demo yang berfungsi. MVP Launch berlangsung satu bulan dengan harga tetap yang Anda dapat setelah demo. Tahap Development Partner berjalan tiga sampai enam bulan dan ditagih bulanan, untuk dukungan dan fitur baru.",
            "Darwin Prayoga memimpin setiap proyek dan tim senior di Bali yang membangunnya. Otomatisasi dan AI mengerjakan pekerjaan yang berulang. Versi umumnya, apa yang Anda lakukan dan terima di setiap tahapan pembuatan software custom, ada di panduan tahapan kami."
          ]
        },
        {
          "h2": "Cara memilih jasa pembuatan software custom: 7 pertanyaan",
          "body": [
            "Memilih siapa yang membangun lebih penting daripada memilih teknologinya. Ajukan tujuh pertanyaan yang sama ke setiap jasa pembuatan software, lalu bandingkan jawabannya, bukan hanya harganya.",
            "Siapa yang memiliki kode dan akun di akhir? Apa yang akan saya lihat dalam dua minggu pertama? Harga tetap setelah apa: sekali telepon, atau demo yang berfungsi? Siapa yang merawat sistem setelah rilis, dan bolehkah saya berhenti setelah tahap pertama?",
            "Jawabannya lebih banyak memberi tahu daripada harganya. Harga tetap yang diberikan setelah satu kali telepon hanyalah tebakan, dan sistem yang akunnya atas nama developer sulit ditinggalkan.",
            "Jasa pembuatan software biasanya bekerja dengan salah satu dari tiga model: harga tetap per proyek, tarif per jam atau per hari, atau tim dedicated yang dibayar bulanan. Harga tetap cocok untuk versi pertama yang lingkupnya jelas; per jam atau bulanan cocok untuk pekerjaan sesudahnya. Panduan kami tentang harga tetap atau per jam menjelaskan kapan masing-masing melindungi Anda."
          ],
          "table": {
            "head": [
              "Pertanyaan",
              "Jawaban yang baik",
              "Tanda bahaya"
            ],
            "rows": [
              [
                "Siapa pemilik kode, hosting, dan login di akhir?",
                "Perusahaan Anda, tertulis di kontrak",
                "“Kami yang hosting, Anda cukup bayar bulanan”"
              ],
              [
                "Apa yang saya lihat dalam dua minggu pertama?",
                "Rencana tertulis dan demo yang bisa dicoba",
                "Hanya desain layar atau presentasi"
              ],
              [
                "Kapan harga tetap diberikan?",
                "Setelah melihat data dan mencoba tool kami",
                "Setelah satu kali telepon"
              ],
              [
                "Sistem serupa apa yang pernah dibuat, dan bisakah saya melihatnya?",
                "Sistem yang berjalan atau studi kasus yang rinci",
                "Hanya deretan logo klien"
              ],
              [
                "Siapa yang mengerjakan, dan siapa kontak saya?",
                "Orang yang disebut namanya dan satu kontak tetap",
                "Tim tanpa nama dan kontak yang berganti-ganti"
              ],
              [
                "Bagaimana data lama kami dipindahkan?",
                "Ada tahap pemindahan, dan totalnya dicek dengan file lama",
                "“Nanti diinput ulang saja”"
              ],
              [
                "Bolehkah kami berhenti setelah tahap pertama?",
                "Boleh, dan hasilnya tetap milik kami",
                "Kontrak panjang sejak hari pertama"
              ]
            ]
          }
        },
        {
          "h2": "Contoh per jenis bisnis",
          "body": [
            "Bentuk software custom berbeda di setiap bisnis. Distributor atau grosir melacak pesanan dari chat WhatsApp pertama sampai pengiriman dan faktur, dengan stok per gudang. Grup kafe atau restoran menjalankan kasir dengan pembayaran QRIS, stok per resep, dan jadwal staf di beberapa outlet. Perusahaan jasa lapangan menjadwalkan pekerjaan, mengirim jadwal harian ke teknisi, dan mengumpulkan foto sebagai bukti kerja. Perusahaan pengiriman merencanakan rute dan mencatat bukti terima.",
            "Epidom bermula dari satu kafe dan spreadsheet yang terus rusak. Kini 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakai sistem kasir, stok, dan stafnya setiap hari. Expeditop, marketplace transportasi di Prancis, pindah dari Airtable dan n8n ke platformnya sendiri. Keduanya punya halaman lengkap di studi kasus kami. Untuk bisnis pengiriman, panduan kami tentang software pengiriman membahas penawaran harga, pengemudi, dan pelacakan secara rinci. Untuk usaha makanan dan minuman, panduan kami tentang aplikasi kasir dan stok untuk kafe menjelaskan kasir, stok per resep, dan margin tiap item."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apa itu software custom untuk bisnis kecil dan menengah?",
          "a": "Sistem yang dibangun di sekitar cara bisnis Anda sudah bekerja, sebagai pengganti spreadsheet dan beberapa aplikasi. Sistem ini menangani pesanan, stok, pekerjaan, staf, dan laporan di satu tempat, dengan layar dan aturan yang mengikuti proses Anda."
        },
        {
          "q": "Apakah software custom hanya untuk perusahaan besar?",
          "a": "Tidak. Bisnis dengan 20 sampai 200 orang sering kali yang paling merasakan biaya spreadsheet, karena sudah melampauinya tetapi belum cukup besar untuk ERP besar. Kami bekerja dengan bisnis yang dipimpin pemiliknya pada ukuran tersebut."
        },
        {
          "q": "Bagaimana memulai tanpa komitmen besar?",
          "a": "Dengan Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi. Biaya €300 diperhitungkan ke MVP jika Anda melanjutkan. Jika berhenti, Anda tetap memegang hasilnya."
        },
        {
          "q": "Apakah software-nya menjadi milik kami?",
          "a": "Ya. Kode, akun, dan semua login diserahkan kepada Anda, sehingga Anda bisa menjalankannya dengan tim sendiri, tetap memakai kami sebagai Development Partner, atau pindah ke developer lain."
        },
        {
          "q": "Bisakah terhubung dengan tool yang sudah kami pakai?",
          "a": "Bisa. Versi pertama yang baik mempertahankan tool yang berfungsi, seperti akuntansi atau pembayaran, dan terhubung dengannya. Tool yang tidak pernah dirancang untuk berbagi data memakan waktu lebih lama, itulah sebabnya demo datang sebelum harga tetap."
        },
        {
          "q": "Berapa harga jasa pembuatan software custom?",
          "a": "Harganya bergantung pada jumlah pekerjaan yang ditangani sistem, jumlah tool yang dihubungkan, dan kondisi data Anda, jadi harga yang disebut sebelum ada yang melihatnya hanyalah tebakan. Di PRIONATION, Anda mulai dari Blueprint Sprint selama dua minggu seharga €300 yang berakhir dengan demo yang berfungsi, dan harga tetap untuk versi pertama diberikan setelah demo itu. Sebagai gambaran, Clutch, yang mengumpulkan ulasan dari klien terverifikasi, melaporkan sebagian besar proyek software custom yang diulas di situsnya berbiaya $10.000 sampai $49.999."
        },
        {
          "q": "Apa bedanya software custom dengan aplikasi siap pakai?",
          "a": "Aplikasi siap pakai dibuat untuk cara kerja kebanyakan bisnis dan ditagih langganan, sering per pengguna. Software custom dibangun untuk cara kerja Anda sendiri, biayanya lebih besar di awal dan lebih kecil untuk dijalankan. Jika aplikasi siap pakai sudah cocok, belilah. Bangun sendiri ketika tim Anda terus menyiasatinya dengan spreadsheet."
        },
        {
          "q": "Berapa lama membuat software custom untuk perusahaan?",
          "a": "Tergantung jumlah pekerjaan yang ditangani sistem. Di PRIONATION, rencana dan demo yang berfungsi butuh dua minggu, dan versi pertama yang menangani satu pekerjaan dari awal sampai akhir butuh satu bulan. Pekerjaan lain ditambahkan setelahnya, satu per satu."
        },
        {
          "q": "Apa yang harus ditanyakan ke jasa pembuatan software custom sebelum tanda tangan?",
          "a": "Siapa pemilik kode dan akun di akhir, apa yang Anda lihat dalam dua minggu pertama, kapan harga tetap diberikan, sistem serupa apa yang pernah mereka buat, siapa yang mengerjakan, bagaimana data Anda dipindahkan, dan apakah Anda boleh berhenti setelah tahap pertama."
        },
        {
          "q": "Apa bedanya jasa pembuatan software custom dan jasa pembuatan aplikasi web?",
          "a": "Untuk bisnis, biasanya tidak ada bedanya: keduanya membuat sistem untuk cara kerja Anda. Sistem bisnis hari ini hampir selalu berupa aplikasi web yang dibuka di browser dan di ponsel, kadang ditambah aplikasi ponsel untuk tim lapangan."
        }
      ]
    },


    "turn-excel-spreadsheet-into-web-app": {
      navLabel: "Excel jadi aplikasi",
      seoTitle: "Ubah Excel jadi aplikasi web: 3 cara + tes gratis 1 menit · PRIONATION",
      metaDescription:
        "Jawab 8 pertanyaan untuk tahu apakah spreadsheet Anda tetap spreadsheet, pindah ke konverter, atau jadi aplikasi. Lalu tandanya, 3 cara, dan apa yang dipindah dulu.",
      badge: "Panduan · Excel ke aplikasi",
      tldr: "Anda bisa mengubah spreadsheet menjadi aplikasi web dengan tiga cara: konverter yang memasang layar di atas file Anda, database no-code, atau sistem yang dibangun di sekitar pekerjaan yang ditangani file itu. Dua yang pertama cepat dan cocok untuk daftar satu orang. Yang ketiga cocok ketika beberapa orang, aturan, dan tool bergantung pada file tersebut. Apa pun pilihan Anda, jangan menyalin kolom layar demi layar. Tuliskan pekerjaan yang ditangani file itu, pindahkan pekerjaan itu beserta aturannya, dan biarkan file lama dalam mode baca saja sampai angkanya cocok.",
      h1: "Ubah file Excel menjadi aplikasi web: tiga cara, dan apa yang dipindahkan dulu",
      intro: [
        "Jika Anda mencari cara mengubah file Excel menjadi aplikasi web, Anda akan menemukan konverter, tool no-code, dan developer, dan semuanya menyelesaikan masalah yang berbeda. Panduan ini membantu Anda memilih yang cocok untuk file yang benar-benar Anda miliki.",
        "Panduan ini ditulis untuk pemilik bisnis dengan 20 sampai 200 orang, di mana spreadsheet sudah menjadi tempat pesanan, stok, atau pekerjaan disimpan dan beberapa orang mengeditnya. Jika Anda mencari jasa pembuatan aplikasi Excel, inilah yang sebenarnya dibeli: data dan aturan dari spreadsheet, dipindahkan ke aplikasi web yang bisa dipakai banyak orang sekaligus.",
      ],
      sections: [
        {
          h2: "Apa yang berubah saat spreadsheet menjadi aplikasi",
          body: [
            "Spreadsheet adalah kisi yang bisa diedit siapa saja. Aplikasi memberi setiap orang layar untuk pekerjaannya, menolak isian yang melanggar aturan Anda, menjaga satu versi kebenaran, dan mencatat siapa mengubah apa. Aplikasi juga berjalan di ponsel, hal yang jarang bisa dilakukan file Excel besar.",
            "Keuntungannya bukan tampilan. Aturan yang selama ini ada di kepala tim atau di formula kini ditegakkan oleh sistem.",
          ],
        },
        {
          h2: "Tiga cara melakukannya",
          body: [
            "Konverter atau pembuat aplikasi yang dipasang di atas file Anda adalah yang tercepat. Anda mendapat layar dan formulir dalam satu sore. File tetap menjadi database di bawahnya, jadi batasannya tetap ada: lambat saat membesar, rapuh saat dua orang mengedit bersamaan.",
            "Database no-code seperti Airtable memberi tabel, formulir, dan tampilan yang sesungguhnya. Cocok untuk daftar milik tim. Aturannya masih hidup di formula dan otomatisasi, dan panduan kami tentang pindah dari Airtable menjelaskan titik ketika itu tidak lagi cukup.",
            "Sistem yang dibangun di sekitar pekerjaan memberi Anda layar, aturan, dan peran sendiri, terhubung dengan tool yang Anda pertahankan. Biayanya lebih besar di awal dan lebih kecil untuk dijalankan, dan ini pilihan yang tepat saat cara kerja Anda adalah yang membedakan bisnis Anda. Panduan kami tentang sistem custom, no-code, dan aplikasi siap pakai menjelaskan cara memutuskannya.",
          ],
        },
        {
          h2: "Spreadsheet atau database: di mana batasnya",
          body: [
            "Spreadsheet bagus untuk menghitung dan untuk daftar satu orang. Database lebih baik ketika banyak orang mengisi data bersamaan, ketika catatan saling terhubung (satu pelanggan dengan banyak pesanan), dan ketika aturan harus selalu berlaku, misalnya tidak pernah menjual stok yang tidak ada.",
            "Uji sederhana: jika fakta yang sama diketik di dua tempat, Anda butuh database.",
            "Ukuran jarang menjadi masalah pertama. Menurut Microsoft, satu lembar kerja Excel bisa memuat 1.048.576 baris kali 16.384 kolom. Yang pertama bermasalah adalah ketepatan: setelah meninjau lima belas tahun penelitian, peneliti Raymond Panko menyimpulkan bahwa kesalahan spreadsheet “umum terjadi dan tidak sepele” (“both common and non-trivial”). Database dengan aturan menolak banyak entri yang salah sebelum masuk ke laporan berikutnya.",
          ],
        },
        {
          h2: "Apa yang dipindahkan lebih dulu",
          body: [
            "Pilih satu pekerjaan yang paling merepotkan, bukan seluruh file. Tuliskan apa yang dilakukannya: siapa yang memakai, data apa, tool apa, aturan apa. Satu halaman cukup, dan panduan kami tentang menulis brief proyek software menunjukkan caranya.",
            "Lihat isi formula Anda. Di sanalah aturan bisnis sering bersembunyi, misalnya diskon yang berlaku di atas jumlah tertentu. Daftar semuanya dan putuskan akan menjadi apa masing-masing.",
            "Bersihkan data sebelum dipindahkan: satu format tanggal, satu ejaan per pelanggan, tanpa sel yang digabung. Lalu salin, periksa totalnya terhadap file, dan biarkan file lama dalam mode baca saja sampai angkanya cocok.",
            "Jika stok adalah pekerjaan pertama Anda, mulailah dengan template Excel stok gratis kami. Setiap mutasi tercatat, dan sheet terakhirnya memberi tahu kapan Excel tidak cukup lagi.",
          ],
        },
        {
          h2: "Tanda spreadsheet Anda sudah melampaui Excel",
          body: [
            "Dua orang saling menimpa perubahan satu sama lain. Ada salinan bernama \"final_v7\" di suatu tempat. Formula rusak begitu seseorang menyisipkan baris. Rekan baru butuh penjelasan dulu sebelum berani mengetik. Tidak ada yang tahu siapa yang mengubah suatu angka, atau kapan. File lama dibuka dan tidak bisa dipakai di ponsel.",
            "Satu tanda saja hanyalah gangguan. Tiga atau empat sekaligus berarti file itu sudah menjadi sebuah sistem, dan saatnya memperlakukannya sebagai sistem.",
          ],
        },
        {
          h2: "Bisakah spreadsheet saya langsung dipakai online?",
          body: [
            "Sering kali bisa, dan Anda mungkin tidak butuh aplikasi web sama sekali. Jika orang hanya perlu melihat data, atau mengisi formulir sederhana, spreadsheet online yang dibagikan atau formulir yang terhubung ke file Anda sudah cukup. Gratis atau murah, dan selesai dalam satu sore.",
            "Aplikasi web mulai sepadan ketika setiap orang butuh layar sendiri, ketika isian harus ditolak jika melanggar aturan, ketika Anda perlu catatan siapa mengubah apa, atau ketika file harus terhubung dengan tool lain seperti akuntansi atau pembayaran Anda.",
            "Memindahkan file ke Google Sheets menyelesaikan soal berbagi, bukan struktur. Google membatasi satu spreadsheet pada 20 juta sel, jadi ukuran jarang jadi masalah; rumus, salinan, dan pengecekan manual yang sama ikut pindah bersama file.",
          ],
        },
        {
          h2: "Cara kami melakukannya di PRIONATION",
          body: [
            "Langkah pertamanya adalah Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi berdasarkan spreadsheet Anda sendiri. Biaya €300 diperhitungkan ke MVP jika Anda melanjutkan, dan jika berhenti Anda tetap memegang hasilnya. Kode, akun, dan semua login diserahkan kepada Anda.",
            "Epidom adalah contohnya. Epidom bermula dari satu kafe dan spreadsheet yang terus rusak, dan kini 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakai sistem kasir, stok, dan stafnya setiap hari.",
          ],
        },
      ],
      faq: [
        {
          q: "Bisakah file Excel menjadi aplikasi web secara otomatis?",
          a: "Konverter bisa memasang layar dan formulir di atas file dengan cepat, cukup untuk daftar sederhana yang dipakai satu atau dua orang. File tetap menjadi database, jadi batasannya ikut tetap. Ketika beberapa orang dan aturan bergantung pada file itu, pekerjaannya lebih baik dipindahkan ke sistem yang sesungguhnya.",
        },
        {
          q: "Apakah formula kami hilang saat pindah?",
          a: "Tidak. Formula didaftar lebih dulu, karena aturan bisnis sering bersembunyi di dalamnya, dan masing-masing dibangun ulang sebagai aturan di sistem baru. Totalnya lalu diperiksa terhadap file lama sebelum ada yang mengandalkannya.",
        },
        {
          q: "Bisakah staf tetap memakai Excel untuk laporan?",
          a: "Bisa. Sistem yang baik mengekspor ke Excel, jadi mereka yang menyukainya untuk laporan tetap bisa memakainya. Bedanya, data diisi dan diperiksa di satu tempat.",
        },
        {
          q: "Bagaimana cara mengubah file Excel menjadi aplikasi web?",
          a: "Pilih satu pekerjaan yang ditangani file itu, daftar formulanya, dan bersihkan datanya (satu format tanggal, satu ejaan per pelanggan, tanpa sel yang digabung). Lalu pilih jalurnya: konverter untuk daftar sederhana, database no-code untuk tabel tim, atau sistem yang dibangun di sekitar pekerjaan itu ketika beberapa orang dan aturan bergantung padanya. Salin datanya, periksa totalnya terhadap file, dan biarkan file lama dalam mode baca saja sampai angkanya cocok.",
        },
        {
          q: "Apa bedanya spreadsheet dengan aplikasi web?",
          a: "Spreadsheet adalah satu kisi yang bisa diedit siapa pun yang memegang filenya. Aplikasi web memberi setiap orang layar untuk pekerjaannya, menolak isian yang melanggar aturan Anda, menjaga satu versi data bersama, dan mencatat siapa mengubah apa. Aplikasi web juga berjalan di browser pada perangkat apa pun.",
        },
        {
          q: "Bagaimana cara membuat spreadsheet saya bisa diakses online?",
          a: "Untuk melihat atau mengisi data sederhana, spreadsheet online yang dibagikan atau formulir yang terhubung ke file sudah cukup. Jika Anda butuh layar berbeda untuk orang berbeda, aturan yang menolak isian salah, atau sambungan ke tool lain, di titik itulah aplikasi web layak dibangun.",
        },
        {
          q: "Bagaimana cara memulai?",
          a: "Pilih satu pekerjaan yang paling merepotkan dan tulis satu halaman: siapa yang memakai, data apa, tool apa, aturan apa. Lalu Blueprint Sprint mengubah halaman itu menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300.",
        },
      ],
    },


    "mvp-first-version-of-your-system": {
      navLabel: "MVP vs prototipe",
      seoTitle: "Apa itu MVP? Arti dan isi versi pertama sistem Anda · PRIONATION",
      metaDescription:
        "MVP dalam bahasa sederhana: bedanya dengan prototipe, apa yang masuk versi pertama sistem Anda, apa yang tidak, dan cara mengetahui apakah MVP-nya berhasil.",
      badge: "Panduan · Versi pertama",
      tldr: "MVP, atau minimum viable product, adalah versi pertama sebuah sistem yang dipakai orang sungguhan untuk pekerjaan sungguhan. Prototipe hanya menunjukkan bagaimana sistem bisa terlihat dan berperilaku. Bagi pemilik bisnis yang mengganti spreadsheet, MVP yang tepat menangani satu pekerjaan yang paling merepotkan dari awal sampai akhir, mempertahankan tool yang sudah berfungsi, dan menunda sisanya. Di PRIONATION prototipenya adalah demo yang berfungsi di akhir Blueprint Sprint seharga €300, dan MVP-nya adalah MVP Launch satu bulan dengan harga tetap yang diberikan setelah demo itu.",
      h1: "Apa itu MVP untuk sistem bisnis, dan apa bedanya dengan prototipe",
      intro: [
        "MVP adalah salah satu kata yang paling sering dipakai dan paling jarang dijelaskan di dunia software. Bagi pemilik bisnis yang ingin mengganti spreadsheet, artinya sederhana: seperti apa versi terkecil sistem yang benar-benar bisa dipakai tim Anda?",
        "Panduan ini menjelaskan apa itu MVP, bedanya dengan prototipe dan proof of concept, dan apa yang masuk ke versi pertama.",
      ],
      sections: [
        {
          h2: "Apa itu MVP, dengan kata sederhana",
          body: [
            "MVP singkatan dari minimum viable product. Minimum, karena tidak berusaha melakukan segalanya. Viable, karena cukup baik untuk dipakai orang sungguhan untuk pekerjaan sungguhan, dengan data sungguhan.",
            "Tujuannya belajar dari pemakaian nyata sejak awal, bukan membangun sistem besar berdasarkan dugaan. Setelah beberapa minggu dipakai, tim Anda tahu apa yang kurang, dan itu panduan yang lebih baik daripada rencana apa pun yang ditulis sebelumnya.",
            "Eric Ries, yang mempopulerkan istilah ini, pada 2009 mendefinisikannya sebagai versi produk baru yang memungkinkan tim belajar sebanyak mungkin tentang pelanggan dengan usaha sesedikit mungkin (“that version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort”). Dalam tulisan yang sama ia mengingatkan bahwa, meski namanya begitu, MVP bukan soal membuat produk yang minim. Untuk sistem internal, pembelajaran itu datang dari tim Anda sendiri yang memakainya untuk pekerjaan nyata.",
          ],
        },
        {
          h2: "MVP, prototipe, dan proof of concept",
          body: [
            "Prototipe menunjukkan bagaimana sistem bisa terlihat dan berperilaku. Anda bisa mengkliknya, tetapi datanya karangan dan tidak ada yang dipakai untuk pekerjaan sungguhan.",
            "Proof of concept menjawab satu pertanyaan teknis, misalnya apakah sistem bisa terhubung ke tool yang Anda pakai. Ia tidak dimaksudkan untuk dipakai tim Anda.",
            "MVP dipakai. Ia menangani satu pekerjaan dari langkah pertama sampai terakhir, dengan data dan orang-orang Anda.",
          ],
        },
        {
          h2: "Apa yang masuk ke versi pertama",
          body: [
            "Satu pekerjaan dari awal sampai akhir, misalnya pesanan dari pesan pertama sampai faktur. Data asli Anda, dipindahkan dan diperiksa. Orang-orang yang mengerjakannya setiap hari. Dan koneksi ke tool yang dibutuhkan pekerjaan itu, seperti akuntansi atau pembayaran.",
          ],
        },
        {
          h2: "Apa yang tidak masuk",
          body: [
            "Pekerjaan kedua, laporan yang tidak diminta siapa pun, layar pengaturan untuk setiap opsi, dan kasus khusus yang terjadi setahun sekali. Semua itu bisa ditangani manual sampai versi pertama terbukti.",
            "Ini sulit bagi pemilik bisnis, karena semuanya terasa penting. Aturan yang berguna: jika tim bisa mengerjakannya manual selama sebulan tanpa kerugian, itu bisa menunggu.",
          ],
        },
        {
          h2: "Cara tahu MVP berhasil",
          body: [
            "Satu minggu kerja sungguhan berjalan di dalamnya. Orang berhenti memelihara spreadsheet lama. Angkanya cocok dengan hasil cara lama. Setelah itu Anda memindahkan pekerjaan berikutnya.",
          ],
        },
        {
          h2: "Cara kerjanya di PRIONATION",
          body: [
            "Prototipenya adalah demo yang berfungsi yang Anda dapat setelah dua minggu Blueprint Sprint, seharga €300. MVP Launch berlangsung satu bulan dengan harga tetap yang Anda dapat setelah demo itu. Biaya €300 diperhitungkan ke MVP jika Anda melanjutkan, dan jika berhenti Anda tetap memegang blueprint, roadmap, dan demo.",
            "Setelah rilis, tahap Development Partner mencakup dukungan dan fitur baru, bulan demi bulan, selama tiga sampai enam bulan. Kode, akun, dan semua login diserahkan kepada Anda. Posisi versi pertama di antara tahapan pembuatan software custom dijelaskan di panduan tahapan kami.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa arti MVP dalam software?",
          a: "Minimum viable product: versi pertama sebuah sistem yang dipakai orang sungguhan untuk pekerjaan sungguhan. Ia mengerjakan satu pekerjaan dengan baik dari awal sampai akhir dan menunda sisanya.",
        },
        {
          q: "Apa bedanya MVP dengan prototipe?",
          a: "Prototipe menunjukkan bagaimana sistem bisa terlihat dan berperilaku, dengan data karangan. MVP dipakai untuk pekerjaan sungguhan dengan data sungguhan.",
        },
        {
          q: "Apa yang harus ada di versi pertama sistem kami?",
          a: "Satu pekerjaan dari awal sampai akhir, data asli Anda, orang-orang yang mengerjakannya, dan koneksi ke tool yang dibutuhkan. Sisanya bisa menunggu.",
        },
        {
          q: "Berapa lama MVP dikerjakan?",
          a: "Di PRIONATION, MVP Launch berlangsung satu bulan, dengan harga tetap yang diberikan setelah demo yang berfungsi dari Blueprint Sprint.",
        },
      ],
    },


    "erp-or-custom-software-for-small-business": {
      navLabel: "ERP atau custom",
      seoTitle: "ERP untuk UMKM: perlu ERP atau software custom? · PRIONATION",
      metaDescription:
        "Apa itu ERP, tanda bisnis 20 sampai 200 orang membutuhkannya, tanda ERP tidak akan cocok, dan pertanyaan yang perlu diajukan sebelum membeli.",
      badge: "Panduan · ERP",
      tldr: "ERP adalah satu sistem jadi yang menjalankan beberapa pekerjaan back-office sekaligus, seperti akuntansi, stok, pembelian, dan pesanan. ERP cocok ketika cara kerja Anda mendekati cara standar yang menjadi dasar rancangannya. ERP kurang cocok ketika tim Anda terus mengakalinya dengan spreadsheet. Dalam kasus itu, sistem yang dibangun untuk alur kerja Anda sendiri, terhubung dengan tool akuntansi yang sudah Anda pakai, bisa menjadi pilihan yang lebih baik daripada memaksa bisnis Anda mengikuti ERP besar. Menurut Eurostat, 41% perusahaan kecil di UE memakai ERP pada 2025, dibanding 89% perusahaan besar.",
      h1: "Perlukah ERP? ERP atau software custom untuk bisnis 20 sampai 200 orang",
      intro: [
        "Banyak pemilik bisnis yang sudah melampaui spreadsheet diberi tahu bahwa mereka butuh ERP. Kadang benar. Kadang mereka butuh sesuatu yang lebih kecil, dibangun di sekitar cara bisnis mereka bekerja. Panduan ini membantu Anda membedakannya.",
        "Kami membangun sistem custom, dan kami berterus terang kapan ERP standar adalah jawaban yang lebih baik.",
        "Sebagai gambaran: menurut definisi Komisi Eropa, usaha kecil memiliki kurang dari 50 karyawan dan usaha menengah kurang dari 250. Panduan ini ditulis untuk rentang itu.",
      ],
      sections: [
        {
          h2: "Apa itu ERP",
          body: [
            "ERP singkatan dari enterprise resource planning. Dalam praktiknya, ini satu sistem jadi yang menyatukan beberapa pekerjaan back-office: akuntansi, stok, pembelian, pesanan, kadang staf dan penggajian. Idenya, semua orang bekerja dari data yang sama.",
            "ERP dirancang untuk cara kerja kebanyakan bisnis di suatu sektor. Itu kekuatan sekaligus batasnya.",
          ],
        },
        {
          h2: "Tanda-tanda Anda membutuhkannya",
          body: [
            "Beberapa departemen mengisi data yang sama dua kali. Tutup buku bulanan memakan berhari-hari karena angka dari berbagai tempat harus dicocokkan manual. Anda punya beberapa lokasi yang harus mengikuti proses standar yang sama. Atau proses Anda mendekati apa yang sudah dilakukan ERP, sehingga Anda hanya perlu mengubah sedikit.",
            "Dalam kasus itu, ERP jadi sering kali jawaban yang tepat. Beli, jangan bangun.",
          ],
        },
        {
          h2: "Tanda-tanda ia tidak akan cocok",
          body: [
            "Tim Anda menyimpan spreadsheet di samping ERP karena ERP tidak bisa melakukan yang mereka butuhkan. Setiap perubahan pada ERP membutuhkan konsultan. Cara kerja Anda adalah yang membedakan bisnis Anda, dan ERP menginginkannya dilakukan dengan cara standar.",
            "Ketika itu terjadi, Anda membayar ERP sekaligus spreadsheet.",
          ],
        },
        {
          h2: "Jalan ketiga: sistem sendiri di samping tool yang Anda pertahankan",
          body: [
            "Sistem custom tidak harus menggantikan segalanya. Versi pertama yang baik menangani pekerjaan yang khusus untuk Anda, seperti pesanan, pekerjaan lapangan, stok, atau jadwal, dan terhubung dengan tool akuntansi atau layanan pembayaran yang sudah Anda pakai.",
            "Biayanya lebih besar di awal dan lebih kecil untuk dijalankan, dan Anda memiliki kode, akun, dan loginnya. Panduan kami tentang aplikasi manajemen bisnis custom membahasnya per pekerjaan: apa yang dibangun dan apa yang dibeli.",
          ],
        },
        {
          h2: "Pertanyaan sebelum membeli ERP",
          body: [
            "Siapa yang menyesuaikannya, dan berapa biaya satu perubahan? Bisakah kami mengekspor semua data jika pergi? Atas nama siapa akun-akunnya? Berapa lama sampai tim benar-benar memakainya? Dan spreadsheet kami yang mana yang masih dibutuhkan setelah peluncuran?",
            "Jika jawaban untuk pertanyaan terakhir adalah \"hampir semuanya\", ERP kemungkinan bukan pilihan yang tepat.",
            "Jika Anda punya perusahaan di Prancis atau Jerman, tambahkan satu pertanyaan: bagaimana ERP itu menangani faktur elektronik 2027, dan berapa biayanya?",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah bisnis kecil membutuhkan ERP?",
          a: "Tidak selalu. Bisnis yang prosesnya mendekati standar sering berhasil dengan ERP jadi atau tool akuntansi. Bisnis yang cara kerjanya menjadi keunggulan, dan timnya mengakali tool dengan spreadsheet, mungkin lebih terbantu oleh sistem yang dibangun untuknya.",
        },
        {
          q: "Apakah sistem custom lebih murah daripada ERP?",
          a: "Biasanya lebih mahal di awal dan lebih murah untuk dijalankan, karena Anda tidak membayar per pengguna atau per modul untuk fitur yang tidak dipakai. Jika ERP standar cocok dengan cara kerja Anda, membelinya adalah pilihan yang masuk akal.",
        },
        {
          q: "Bisakah sistem custom bekerja dengan tool akuntansi kami?",
          a: "Bisa. Versi pertama yang baik mempertahankan tool yang berfungsi, seperti akuntansi atau pembayaran, dan terhubung dengannya.",
        },
        {
          q: "Bagaimana cara memulai?",
          a: "Dengan Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi. Ia menunjukkan seperti apa sistem Anda sendiri di samping tool yang Anda pertahankan, sebelum Anda berkomitmen.",
        },
        {
          "q": "ERP apa yang cocok untuk UMKM?",
          "a": "Yang menangani kasus Anda sendiri tanpa jalan pintas, bukan yang daftar fiturnya paling panjang. Tulis satu halaman tentang bagaimana satu pesanan atau pembelian berjalan di bisnis Anda, minta dua atau tiga vendor menunjukkan kasus itu, lalu bandingkan biayanya selama tiga tahun, termasuk pengaturan dan perubahan."
        },
      ],
    },


    "custom-software-development-steps": {
      "navLabel": "Tahapan software custom",
      "seoTitle": "Tahapan pembuatan software custom: 6 langkah, durasi, dan biaya · PRIONATION",
      "metaDescription": "6 tahapan pembuatan software custom dari sisi pemilik bisnis: apa yang Anda lakukan dan terima, berapa lama, berapa biayanya, dan apa yang dicek sebelum membayar.",
      "badge": "Panduan · Tahapan",
      "tldr": "Proyek software custom punya enam tahap: menjelaskan pekerjaannya, memetakan data dan tool, melihat demo yang berfungsi, membangun versi pertama, memindahkan data dan melatih tim, lalu menjalankan dan memperbaikinya. Kebanyakan panduan menjelaskan tahap ini untuk developer. Panduan ini menjelaskannya untuk pemilik: apa yang Anda lakukan, apa yang Anda terima, dan apa yang diperiksa sebelum membayar tahap berikutnya. Tahap yang paling melindungi Anda adalah demo, karena datang sebelum komitmen besar.",
      "h1": "Tahapan pembuatan software custom: enam langkah, durasi, dan biaya dari sisi pemilik bisnis",
      "intro": [
        "Kebanyakan panduan membuat software ditulis untuk orang yang akan menulis kodenya. Isinya menyuruh memilih bahasa pemrograman dan arsitektur. Jika Anda memimpin bisnis dengan 20 sampai 200 orang, itu bukan keputusan Anda.",
        "Keputusan Anda berbeda: apa yang harus dikerjakan sistem, siapa yang dipercaya, kapan membayar, dan kapan berhenti. Panduan ini mengikuti sebuah proyek langkah demi langkah dari sisi itu."
      ],
      "sections": [
        {
          "h2": "Enam tahap secara ringkas",
          "body": [
            "Setiap tahap berakhir dengan sesuatu yang bisa Anda pegang dan periksa. Jika sebuah tahap tidak menghasilkan apa pun untuk dilihat, tanyakan alasannya. Jika Anda masih menimbang, mulailah dengan kapan jasa pembuatan software custom layak dipakai dan cara memilihnya."
          ],
          "table": {
            "head": [
              "Tahap",
              "Yang Anda lakukan",
              "Yang Anda terima",
              "Yang perlu diperiksa"
            ],
            "rows": [
              [
                "1. Jelaskan pekerjaannya",
                "Tulis satu halaman: siapa, data apa, tool apa, aturan apa",
                "Pemahaman yang sama",
                "Bisakah karyawan baru mengikuti halaman itu?"
              ],
              [
                "2. Petakan data dan tool",
                "Beri akses ke file dan tool Anda",
                "Blueprint dan roadmap",
                "Apakah pengecualian Anda sudah tertulis?"
              ],
              [
                "3. Demo yang berfungsi",
                "Coba dengan kasus Anda sendiri",
                "Demo yang bisa diklik",
                "Apakah ia menangani pesanan nyata dari awal sampai akhir?"
              ],
              [
                "4. Versi pertama",
                "Jawab pertanyaan, uji tiap minggu",
                "Sistem yang bisa dipakai tim",
                "Apakah satu pekerjaan tuntas, bukan lima yang setengah jadi?"
              ],
              [
                "5. Pindahkan data dan latih tim",
                "Bersihkan data lama, sediakan waktu tim",
                "Data Anda di sistem baru",
                "Apakah totalnya cocok dengan file lama?"
              ],
              [
                "6. Jalankan dan perbaiki",
                "Laporkan apa yang memperlambat tim",
                "Perbaikan dan fitur baru",
                "Apakah akun-akunnya atas nama Anda?"
              ]
            ]
          }
        },
        {
          "h2": "Tahap 1 dan 2: jelaskan pekerjaannya sebelum ada kode",
          "body": [
            "Proyek lebih sering gagal karena permintaan yang kabur daripada karena kode yang buruk. Tulis satu halaman tentang pekerjaan yang harus ditangani sistem: siapa yang memakai, data apa, tool apa, aturan apa. Panduan kami tentang menulis brief proyek software menyediakan contohnya.",
            "Lalu seseorang harus melihat file dan tool Anda yang sebenarnya. Di sinilah pengecualian muncul: pelanggan yang membayar dengan cara berbeda, produk yang dihitung dalam dua satuan. Blueprint yang mencatatnya lebih berharga daripada daftar fitur yang panjang."
          ]
        },
        {
          "h2": "Tahap 3: minta demo yang berfungsi sebelum harga tetap",
          "body": [
            "Demo adalah cara termurah untuk mengetahui apakah developer memahami Anda. Demo harus berjalan dengan kasus Anda sendiri, bukan data contoh, dan Anda harus bisa mengikuti satu pekerjaan dari awal sampai akhir.",
            "Demo juga yang membuat harga tetap menjadi jujur. Harga yang diberikan sebelum ada yang melihat data Anda memuat margin besar untuk hal yang belum diketahui, atau berubah belakangan."
          ]
        },
        {
          "h2": "Tahap 4 dan 5: bangun satu pekerjaan, lalu pindahkan data",
          "body": [
            "Versi pertama yang baik menuntaskan satu pekerjaan dan mempertahankan tool yang sudah berjalan, seperti akuntansi Anda. Anda seharusnya melihat kemajuan tiap minggu dan mengujinya sendiri.",
            "Memindahkan data adalah pekerjaan nyata. Bersihkan dulu: satu format tanggal, satu ejaan per pelanggan. Salin, periksa totalnya terhadap file lama, dan biarkan file lama dalam mode baca saja sampai angkanya cocok. Sediakan waktu agar tim mempelajari layar baru.",
            "Sebelum rilis, Anda sendiri yang menguji sistem dengan kasus nyata: uji terima ini tugas Anda, bukan developer. Tuliskan apa yang harus berjalan, misalnya satu pesanan nyata dari pesan pertama sampai faktur, dan setujui hanya jika memang berjalan."
          ]
        },
        {
          "h2": "Tahap 6: jalankan, dan pastikan sistem itu milik Anda",
          "body": [
            "Setelah rilis Anda membayar hosting, layanan yang dipakai sistem, dan waktu orang yang memperbaikinya. Tanyakan atas nama siapa akun-akun itu. Jika atas nama Anda, Anda melihat setiap tagihan dan bisa berganti developer.",
            "Dukungan seharusnya pilihan. Sebagian pemilik mempertahankan developer per bulan, sebagian menyerahkan sistem ke tim sendiri."
          ]
        },
        {
          "h2": "Berapa biaya pembuatan software custom?",
          "body": [
            "Di setiap tahap, biayanya ditentukan oleh tiga hal yang sama: jumlah pekerjaan yang ditangani sistem, jumlah tool yang dihubungkan, dan kondisi data Anda. Karena itu harga yang wajar baru muncul setelah tahap 3, ketika seseorang sudah melihat file Anda dan mencoba tool Anda. Panduan kami tentang biaya pembuatan software custom menjelaskan setiap faktor dan cara membandingkan penawaran.",
            "Bagi biayanya per tahap, jangan bayar semuanya di depan: pertama rencana dan demo, lalu versi pertama dengan harga tetap, lalu pekerjaan lanjutan per bulan. Memilih harga tetap atau per jam membawa risiko yang berbeda, dan Anda bisa berhenti di antara dua tahap dengan tetap memegang hasilnya.",
            "Sebagai gambaran, ulasan klien terverifikasi di Clutch menunjukkan sebagian besar proyek software custom berbiaya $10.000 sampai $49.999. Kolonell, agensi yang menerbitkan kisaran harganya dalam bahasa Prancis, menyebut MVP sekitar €30.000 sampai €60.000 di luar pajak, dibuat dalam 8 sampai 16 minggu. Ini angka dari pihak lain, dan panduan biaya kami membandingkannya."
          ]
        },
        {
          "h2": "Bisakah dibuat tanpa developer?",
          "body": [
            "Kadang bisa. Jika kebutuhannya daftar bersama, formulir, atau persetujuan sederhana, tool no-code seperti Airtable, Glide, atau Softr bisa berjalan dalam beberapa hari, dan itu jawaban yang tepat. Perbandingan kami antara custom, no-code, atau siap pakai menunjukkan batas masing-masing.",
            "No-code tidak lagi cukup ketika aturannya bertambah, ketika beberapa peran butuh layar berbeda, atau ketika tagihan per pengguna ikut membesar bersama tim. Saat itu tahapan di atas berlaku, dan versi no-code yang sudah Anda buat menjadi draf awal yang berguna untuk rencananya."
          ]
        },
        {
          "h2": "Tahapan ini di PRIONATION",
          "body": [
            "Tahap 1 sampai 3 adalah Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi. Biaya €300 diperhitungkan ke tahap berikutnya, dan Anda bisa berhenti setelah sprint dengan tetap memegang hasilnya.",
            "Tahap 4 dan 5 adalah MVP Launch: satu bulan, dengan harga tetap yang Anda terima setelah demo. Tahap 6 adalah tahap Development Partner, per bulan. Kode, akun, dan semua login diserahkan kepada Anda."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apa saja tahapan pembuatan software custom?",
          "a": "Menjelaskan pekerjaannya dalam satu halaman, memetakan data dan tool, melihat demo yang berfungsi, membangun versi pertama yang menuntaskan satu pekerjaan, memindahkan data dan melatih tim, lalu menjalankan dan memperbaiki sistem. Setiap tahap harus berakhir dengan sesuatu yang bisa diperiksa."
        },
        {
          "q": "Berapa lama membuat software custom?",
          "a": "Bergantung pada jumlah pekerjaan yang ditangani sistem dan jumlah tool yang dihubungkan. Di PRIONATION, blueprint dan demo memakan dua minggu, dan versi pertama yang menangani satu pekerjaan memakan satu bulan."
        },
        {
          "q": "Apa yang perlu disiapkan sebelum menghubungi jasa pembuatan software custom?",
          "a": "Satu halaman yang menjelaskan siapa yang memakai sistem, data apa yang disimpan, tool apa yang harus terhubung, dan aturan apa yang harus ditegakkan. Kirim halaman yang sama ke setiap developer agar jawabannya bisa dibandingkan."
        },
        {
          "q": "Siapa pemilik software-nya pada akhirnya?",
          "a": "Seharusnya Anda: kode, akun, dan semua login. Minta hal ini secara tertulis sebelum proyek dimulai."
        },
        {
          "q": "Bisakah membuat software custom tanpa bisa coding?",
          "a": "Untuk kebutuhan sederhana, bisa: tool no-code seperti Airtable, Glide, atau Softr menangani daftar bersama, formulir, dan persetujuan. Ketika aturan, peran, atau datanya melampaui tool itu, developer membangun sistemnya, dan versi no-code Anda menjadi titik awal rencana."
        },
        {
          "q": "Apakah perlu dokumen kebutuhan yang panjang sebelum mulai?",
          "a": "Cukup satu halaman: siapa yang memakai sistem, data apa yang disimpan, tool apa yang dipakai bersama, dan aturan apa yang berlaku. Sisanya dipetakan bersama Anda di dua tahap pertama. Di PRIONATION, itu minggu pertama Blueprint Sprint."
        },
        {
          "q": "Berapa biaya membuat software custom?",
          "a": "Tergantung jumlah pekerjaan, jumlah tool yang dihubungkan, dan kondisi data Anda, jadi harga yang wajar diberikan setelah demo yang berfungsi. Di PRIONATION, rencana dan demo berbiaya €300 selama dua minggu, dan versi pertama mendapat harga tetap setelah demo. Sebagai gambaran, Clutch melaporkan sebagian besar proyek software custom yang diulas di situsnya berbiaya $10.000 sampai $49.999, dan Kolonell menyebut MVP sekitar €30.000 sampai €60.000 di luar pajak."
        }
      ]
    },

    "custom-erp-for-small-business": {
      "navLabel": "ERP custom",
      "seoTitle": "ERP custom untuk perusahaan: kapan layak dibangun sendiri? · PRIONATION",
      "metaDescription": "Mengatur, melengkapi, atau membangun: 3 arti ERP custom, kapan masing-masing layak untuk 20 sampai 200 orang, dan mengapa akuntansi jarang perlu dibuat ulang.",
      "badge": "Panduan · ERP custom",
      "tldr": "ERP custom bisa berarti tiga hal: ERP standar yang diatur untuk Anda, ERP standar yang ditambah modul custom, atau sistem yang dibangun dari nol. Untuk bisnis dengan 20 sampai 200 orang, membangun semuanya dari nol jarang masuk akal, karena akuntansi, penggajian, dan kepatuhan sudah tersedia dan dibuat dengan baik. Yang sering layak adalah membangun hanya bagian yang khas dari cara kerja Anda, lalu menghubungkannya dengan tool akuntansi yang Anda pertahankan.",
      "h1": "ERP custom untuk perusahaan: kapan membeli, melengkapi, atau membangun",
      "intro": [
        "Orang yang mencari ERP custom biasanya punya tool standar yang tidak cocok, dan sejumlah spreadsheet yang menutup celahnya. Pertanyaannya bukan apakah custom lebih baik secara umum, melainkan bagian mana dari bisnis Anda yang layak mendapatkannya.",
        "Kami membangun sistem custom, dan kami mengatakan dengan jelas bahwa kebanyakan bisnis sebaiknya membeli akuntansi dan penggajiannya."
      ],
      "sections": [
        {
          "h2": "Tiga arti ERP custom",
          "body": [
            "Ketiga jalur berbeda dalam biaya, risiko, dan siapa yang merawat hasilnya.",
            "Sebagai gambaran: survei Eurostat 2025 mencatat 41% usaha kecil di Uni Eropa (10 sampai 49 orang) memakai software ERP, dibandingkan 89% perusahaan besar (250 orang atau lebih). Di antara dua ukuran itu, pilihannya benar-benar terbuka."
          ],
          "table": {
            "head": [
              "Jalur",
              "Apa itu",
              "Cocok ketika",
              "Risiko utama"
            ],
            "rows": [
              [
                "Mengatur ERP standar",
                "ERP siap pakai yang disetel untuk bisnis Anda (misalnya Odoo atau SAP Business One)",
                "Cara kerja Anda dekat dengan cara standar",
                "Staf tetap memakai spreadsheet di sampingnya"
              ],
              [
                "ERP standar + sistem Anda sendiri",
                "Akuntansi dipertahankan, bagian yang khas dibangun",
                "Satu atau dua pekerjaan membedakan bisnis Anda",
                "Sambungan antara keduanya harus dirawat"
              ],
              [
                "Membangun semuanya",
                "Semua modul ditulis untuk Anda",
                "Hampir tidak pernah di ukuran ini",
                "Anda membayar untuk membuat ulang akuntansi dan menjaganya tetap patuh"
              ]
            ]
          }
        },
        {
          "h2": "Mengapa bagian akuntansi jarang perlu dibangun",
          "body": [
            "Akuntansi, aturan faktur, dan penggajian berubah mengikuti peraturan. Vendor membagi biaya mengikuti perubahan itu ke ribuan pelanggan. Jika Anda membangunnya sendiri, Anda menanggungnya sendirian, setiap tahun.",
            "Vendor ERP standar pun mengatakan hal ini, dan dalam hal ini mereka benar. Belilah yang sama untuk semua orang."
          ]
        },
        {
          "h2": "Bagian yang layak dibangun",
          "body": [
            "Bagian yang layak dibangun adalah pekerjaan yang membedakan bisnis Anda: bagaimana pesanan berjalan dari pesan pertama sampai pengiriman, bagaimana pekerjaan dijadwalkan, bagaimana stok dihitung di beberapa lokasi. Di sinilah tool standar memaksa orang kembali ke spreadsheet.",
            "Sistem yang dibangun untuk pekerjaan itu, terhubung dengan tool akuntansi yang Anda pertahankan, memberi layar dan aturan Anda sendiri tanpa membuat ulang yang sudah berjalan. Pembagian yang sama berlaku untuk aplikasi manajemen bisnis custom secara umum, per pekerjaan."
          ]
        },
        {
          "h2": "Pertanyaan yang menentukan",
          "body": [
            "Spreadsheet mana yang masih dibutuhkan setelah ERP standar dipasang? Siapa yang mengubah sistem ketika cara kerja kami berubah, dan berapa biaya satu perubahan? Bisakah semua data diekspor jika kami pindah? Atas nama siapa akun-akunnya?",
            "Jika sebagian besar spreadsheet tetap dipakai, ERP standar saja tidak akan menyelesaikan masalahnya.",
            "Tabel di bawah mengubah pertanyaan-pertanyaan itu menjadi jawaban awal."
          ],
          "table": {
            "head": [
              "Situasi Anda",
              "Yang biasanya cocok"
            ],
            "rows": [
              [
                "Sebagian besar proses Anda mirip dengan bisnis lain di sektor Anda",
                "Atur ERP siap pakai dan latih tim memakainya"
              ],
              [
                "Satu atau dua proses menjadi pembeda Anda dan hidup di spreadsheet",
                "Pertahankan ERP atau akuntansi, bangun proses itu, lalu hubungkan"
              ],
              [
                "ERP Anda berjalan, tetapi tim menginput ulang data yang sama di tempat lain",
                "Bangun koneksi atau satu modul di sekitar ERP"
              ],
              [
                "Proses Anda masih berubah setiap bulan",
                "Tunggu dulu: rapikan prosesnya di spreadsheet bersama"
              ],
              [
                "Anda ingin membuat ulang akuntansi dan penggajian",
                "Jangan: beli saja, lalu bangun di sekitarnya"
              ]
            ]
          }
        },
        {
          "h2": "Pendekatan kami di PRIONATION",
          "body": [
            "Kami mulai dengan Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi dari sistem Anda sendiri di samping tool yang Anda pertahankan. Jika jawaban jujurnya adalah ERP standar sudah cocok, blueprint akan mengatakannya.",
            "Epidom adalah contoh jalur tengah. Kafe, toko roti, dan restoran memakainya untuk kasir, stok, dan staf, pekerjaan yang khas di bidang mereka."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apa itu ERP custom?",
          "a": "Istilah ini mencakup ERP standar yang diatur untuk bisnis Anda, ERP standar yang ditambah modul custom, atau sistem yang dibangun dari nol. Untuk bisnis kecil dan menengah, versi yang berguna biasanya yang tengah: pertahankan akuntansi standar dan bangun hanya yang khas bagi Anda."
        },
        {
          "q": "Apakah ERP custom layak untuk perusahaan kecil dan menengah?",
          "a": "Membangun ERP lengkap jarang layak. Membangun satu atau dua pekerjaan yang membedakan bisnis Anda, terhubung dengan akuntansi standar, sering layak ketika tim terus menyiasati tool standar dengan spreadsheet."
        },
        {
          "q": "Bisakah sistem custom bekerja dengan ERP atau tool akuntansi kami?",
          "a": "Bisa. Versi pertama yang baik mempertahankan tool yang berjalan dan bertukar data dengannya."
        },
        {
          "q": "Bagaimana cara memulai?",
          "a": "Tulis satu halaman tentang pekerjaan yang ditangani buruk oleh tool Anda sekarang. Blueprint Sprint lalu mengubahnya menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300."
        },
        {
          "q": "Berapa biaya ERP custom?",
          "a": "Tergantung jalurnya. Mengatur ERP siap pakai sebagian besar berupa lisensi dan waktu pengaturan; membangun proses Anda sendiri di sekitarnya bergantung pada jumlah proses, tool, dan sumber data yang terlibat. Di PRIONATION, harga bagian yang layak dibangun diberikan setelah Blueprint Sprint dua minggu seharga €300 yang berakhir dengan demo yang berfungsi."
        },
        {
          "q": "ERP custom atau Odoo?",
          "a": "Jika proses Anda cocok dengan modul Odoo setelah diatur, pakai Odoo: modulnya mencakup penjualan, stok, dan akuntansi, dan memang dibuat untuk diatur per bisnis. Jika tim Anda masih memakai spreadsheet di sampingnya untuk satu atau dua proses, bangun proses itu dan hubungkan ke Odoo, jangan menggantinya."
        }
      ]
    },

    "replace-excel-with-web-app": {
      "navLabel": "Mengganti Excel: 6 pilihan",
      "seoTitle": "Mengganti Excel 2027: 6 pilihan, dari Airtable sampai sistem custom · PRIONATION",
      "metaDescription": "Enam cara mengganti spreadsheet di 2027, dari spreadsheet bersama dan Airtable sampai software custom: cocok untuk apa, batasnya, dan cara memilih.",
      "badge": "Panduan · Mengganti Excel",
      "tldr": "Ada enam cara mengganti file Excel di 2027: membagikannya secara online, menerbitkannya dengan konverter, memindahkannya ke database no-code, menambahkan app builder di atasnya, membeli software siap pakai untuk pekerjaan itu, atau membangun sistem sendiri. Pilihan yang ringan lebih sering tepat daripada yang diakui developer. Bangun sistem sendiri ketika beberapa orang, aturan tegas, dan tool lain bergantung pada file tersebut.",
      "h1": "Mengganti Excel dengan aplikasi untuk perusahaan: enam pilihan dibandingkan, dari spreadsheet bersama sampai software custom",
      "intro": [
        "Jika Anda mencari konverter spreadsheet ke aplikasi, Anda akan menemukan produk yang menjanjikan aplikasi dalam hitungan menit. Sebagian memang menepatinya, dan untuk banyak file itu sudah cukup.",
        "Panduan ini membandingkan keenam jalur tanpa menjual salah satunya. Kami membangun sistem custom, dan kami memberi tahu pemilik bisnis ketika mereka tidak membutuhkannya."
      ],
      "sections": [
        {
          "h2": "Enam pilihan sekilas",
          "body": [
            "Mulailah dari apa yang dilakukan file Anda hari ini, bukan dari tool-nya. Inilah enam cara pemilik bisnis mengganti spreadsheet di 2027, dari yang paling ringan sampai yang paling lengkap."
          ],
          "table": {
            "head": [
              "Pilihan",
              "Contoh",
              "Cocok untuk",
              "Batasnya"
            ],
            "rows": [
              [
                "Bagikan spreadsheet secara online",
                "Google Sheets, Excel untuk web",
                "Beberapa orang yang membaca atau mengisi daftar sederhana",
                "Tidak ada aturan antar-file; Google Sheets berhenti di 20 juta sel"
              ],
              [
                "Konverter spreadsheet ke aplikasi",
                "SpreadsheetWEB, Sheetcast",
                "Kalkulator, formulir penawaran, laporan",
                "File tetap menjadi database-nya"
              ],
              [
                "Database no-code",
                "Airtable, NocoDB, Baserow",
                "Daftar milik satu tim dan alur kerja sederhana",
                "Aturan ada di formula; Airtable membatasi satu base pada 50.000 record di paket Team"
              ],
              [
                "App builder no-code",
                "Glide, Softr, AppSheet",
                "Formulir dan layar ponsel di atas data Anda",
                "Terbatas oleh data dan aturan di bawahnya"
              ],
              [
                "Software siap pakai",
                "CRM, ERP, aplikasi reservasi atau stok",
                "Pekerjaan yang sama di setiap bisnis",
                "Tim Anda mengekspor ke Excel untuk menyelesaikan pekerjaan"
              ],
              [
                "Sistem sendiri",
                "Software custom yang dibangun di sekitar proses Anda",
                "Beberapa peran, aturan tegas, terhubung ke tool lain",
                "Biaya awal lebih tinggi; kodenya milik Anda"
              ]
            ]
          }
        },
        {
          "h2": "Kapan spreadsheet bersama atau konverter sudah cukup",
          "body": [
            "Jika orang hanya perlu membaca data atau mengisi daftar sederhana, pertahankan spreadsheet dan bagikan secara online. Biayanya gratis atau hampir gratis, dan semua orang sudah tahu cara memakainya.",
            "Konverter seperti SpreadsheetWEB atau Sheetcast menerbitkan file Excel sebagai aplikasi web dan mempertahankan formulanya. Cocok untuk kalkulator harga, formulir penawaran, atau laporan yang hanya perlu diisi atau dibaca.",
            "Periksa tiga hal dengan file Anda sendiri sebelum berkomitmen: apakah macro Anda berjalan, bagaimana perilakunya saat dua orang memakainya bersamaan, dan apakah data Anda bisa diambil kembali.",
            "Ingat satu batasnya: konverter tetap memakai spreadsheet sebagai database, jadi kelemahan spreadsheet juga tetap ada. Setelah meninjau lima belas tahun penelitian, Raymond Panko menyimpulkan bahwa kesalahan spreadsheet “umum terjadi dan tidak sepele” (“both common and non-trivial”). Jika kesalahan di file sudah merugikan Anda, layar baru di atasnya tidak akan menghilangkannya."
          ]
        },
        {
          "h2": "Kapan database no-code atau app builder lebih cocok",
          "body": [
            "Database no-code seperti Airtable, NocoDB, atau Baserow mengganti grid dengan tabel sungguhan, record yang saling terhubung, formulir, dan tampilan. NocoDB dan Baserow juga bisa dijalankan di server Anda sendiri. Tool seperti ini cocok untuk daftar milik satu tim: permintaan, kontak, hitungan stok sederhana.",
            "App builder seperti Glide, Softr, atau AppSheet menaruh formulir dan layar ponsel di atas spreadsheet atau database. Ini cara cepat memberi aplikasi kepada tim lapangan. Jika Anda punya developer sendiri, tool internal seperti Retool atau Appsmith berada di antara tool ini dan sistem custom.",
            "Batasnya tercapai ketika aturan harus selalu berlaku atau ketika tiap peran butuh layarnya sendiri. Panduan kami tentang pindah dari Airtable menjelaskan tanda-tandanya."
          ]
        },
        {
          "h2": "Kapan software siap pakai adalah jawabannya",
          "body": [
            "Jika pekerjaannya sama di setiap bisnis seperti milik Anda, belilah software yang dibuat untuk itu: akuntansi, penggajian, CRM untuk tim penjualan, aplikasi reservasi atau stok. Ribuan perusahaan sudah membayar untuk fitur-fitur itu.",
            "Uji selama satu minggu kerja nyata sebelum menandatangani kontrak. Jika tim Anda masih mengekspor ke Excel untuk menyelesaikan pekerjaan, software itu tidak cocok, dan Anda akan membayar keduanya."
          ]
        },
        {
          "h2": "Kapan membangun sistem sendiri",
          "body": [
            "Bangun ketika file sudah menjadi tempat bisnis berjalan: beberapa orang mengeditnya, kesalahan berarti kerugian, dan datanya disalin manual ke tool lain.",
            "Sistem custom lebih mahal di awal dan lebih murah untuk dijalankan, dan menjadi milik Anda. Tidak semuanya harus diganti. Versi pertama yang baik menangani satu pekerjaan dan terhubung dengan tool yang Anda pertahankan."
          ]
        },
        {
          "h2": "Kapan tidak perlu mengganti spreadsheet",
          "body": [
            "Pertahankan spreadsheet ketika hanya satu atau dua orang yang memakainya, ketika isinya analisis dan bukan catatan pekerjaan harian, ketika prosesnya masih berubah setiap bulan, atau ketika kesalahan di dalamnya tidak mahal. Spreadsheet adalah tempat termurah untuk menemukan cara kerja yang tepat.",
            "Mengganti file yang berfungsi adalah biaya, bukan perbaikan. Gunakan anggaran di tempat file itu sudah menimbulkan kesalahan, input ganda, atau waktu tunggu. Kalau yang lemah adalah filenya, file yang lebih baik sudah cukup: buku kas Excel gratis kami, misalnya, menjumlahkan setiap bulan secara otomatis."
          ]
        },
        {
          "h2": "Memilih dalam sepuluh menit",
          "body": [
            "Hitung orang yang mengedit file, aturan yang tidak boleh dilanggar, dan tool tempat datanya disalin. Dengan satu atau dua orang dan tanpa aturan tegas, pakai konverter atau pertahankan file. Dengan satu tim dan aturan sederhana, coba database no-code. Dengan beberapa peran, aturan tegas, dan tool lain, pertimbangkan sistem custom.",
            "Jika pekerjaannya sama di setiap bisnis seperti milik Anda, bandingkan dulu dua atau tiga software siap pakai.",
            "Panduan Excel ke aplikasi web kami punya tes satu menit yang memberi jawaban serupa dari delapan pertanyaan."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apa konverter spreadsheet ke aplikasi yang terbaik?",
          "a": "Bergantung pada filenya. Uji dua atau tiga dengan file Anda sendiri dan periksa macro, pemakaian bersamaan, dan ekspor data. Konverter adalah pilihan baik untuk kalkulator atau formulir, dan pilihan buruk untuk file yang diedit banyak orang sepanjang hari."
        },
        {
          "q": "Bisakah mengganti Excel dengan aplikasi web tanpa coding?",
          "a": "Bisa. Konverter dan database no-code tidak butuh kode dan cocok untuk file sederhana serta daftar tim. Pengembangan menjadi sepadan ketika aturan harus ditegakkan dan tool lain harus dihubungkan."
        },
        {
          "q": "Apakah formula Excel saya tetap berjalan?",
          "a": "Di konverter, biasanya ya, meski macro kadang perlu disesuaikan. Di database no-code atau sistem custom, formula dibuat ulang, dan itu juga saat yang tepat untuk memeriksa apakah masing-masing masih benar."
        },
        {
          "q": "Berapa lama mengganti spreadsheet dengan software custom?",
          "a": "Versi pertama yang menangani satu pekerjaan butuh hitungan minggu, bukan bulan, jika lingkupnya jelas. Di PRIONATION, Anda melihat demo yang berfungsi dari sistem Anda sendiri di akhir Blueprint Sprint dua minggu, lalu pembangunannya diberi harga tetap. Siapkan masa singkat ketika file lama dan sistem baru berjalan berdampingan sampai angkanya cocok."
        },
        {
          "q": "Berapa biaya mengganti Excel dengan software custom?",
          "a": "Tergantung jumlah peran, aturan, dan tool yang harus dihubungkan, jadi harga yang jujur baru bisa diberikan setelah seseorang melihat file Anda. Tool no-code dibayar per pengguna setiap bulan; sistem custom lebih mahal di awal dan lebih murah dijalankan. Di PRIONATION, langkah pertama adalah Blueprint Sprint seharga €300, yang berakhir dengan blueprint, demo yang berfungsi, dan harga tetap untuk pembangunannya. €300 itu dipotong dari biaya proyek Anda."
        },
        {
          "q": "Bagaimana memulai jika kami butuh sistem custom?",
          "a": "Tulis satu halaman tentang pekerjaan yang ditangani file itu. Blueprint Sprint mengubah halaman itu menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300."
        }
      ]
    },

    "erp-cost-for-small-business": {
      "navLabel": "Harga ERP",
      "seoTitle": "Harga ERP: daftar harga platform dan 6 pos biaya sebenarnya · PRIONATION",
      "metaDescription": "Daftar harga Odoo, Business Central, Accurate, dan Jurnal, plus enam pos biaya ERP yang sebenarnya: langganan, pengaturan, data, pelatihan, integrasi, dan perubahan.",
      "badge": "Panduan · Biaya ERP",
      "tldr": "ERP lebih mahal daripada biaya langganannya. Untuk bisnis dengan 20 sampai 200 orang, tagihannya punya enam pos: langganan atau lisensi, pengaturan, pemindahan data, pelatihan, integrasi dengan tool lain, dan setiap perubahan setelah rilis. Pos terakhir inilah yang paling sering dilupakan dalam perkiraan. Cara jujur membandingkan dua ERP, atau ERP dengan sistem Anda sendiri, adalah menjumlahkan pos-pos ini selama tiga tahun, berdasarkan proses Anda sendiri, sebelum menandatangani.",
      "h1": "Harga dan biaya ERP untuk perusahaan: daftar harga platform dan semua pos tagihannya",
      "intro": [
        "Tanyakan harga kepada vendor ERP dan biasanya Anda akan mendapat biaya langganan per pengguna. Itu angka yang paling mudah diberikan, dan jarang menjadi bagian terbesar dari yang Anda bayar.",
        "Panduan ini mendaftar pos yang Anda bayar, kapan masing-masing datang, dan apa yang perlu ditanyakan. Jika vendor menerbitkan harganya, kami tunjukkan apa yang dicakup, tetapi harga sering berubah dan bergantung pada cakupan Anda, jadi tujuannya adalah mengetahui pertanyaan mana yang membuat sebuah penawaran lengkap."
      ],
      "sections": [
        {
          "h2": "Enam pos dalam tagihan",
          "body": [
            "Setiap pos datang pada waktu yang berbeda. Mintalah masing-masing secara terpisah dan tertulis.",
            "Odoo menunjukkan bahwa langganan hanyalah satu baris. Untuk pengunjung di Indonesia, pada 14 Desember 2026 halaman harganya mencantumkan paket Standar Rp 137.500 per user per bulan jika ditagih tahunan, atau Rp 170.000 jika bulanan, dengan diskon selama 12 bulan untuk user yang dipesan di awal. Untuk 30 pengguna dengan harga normal, langganannya saja sekitar Rp 49,5 juta per tahun. Layanan implementasi tidak termasuk: manajemen proyek, analisis kebutuhan, impor data, kustomisasi, dan pelatihan. Menurut Odoo, perusahaan dengan kurang dari 50 karyawan biasanya membelinya langsung dari Odoo dalam bentuk Success Pack, dan yang lebih besar bekerja dengan partner."
          ],
          "table": {
            "head": [
              "Pos",
              "Kapan Anda membayar",
              "Yang perlu ditanyakan"
            ],
            "rows": [
              [
                "Langganan atau lisensi",
                "Setiap bulan atau tahun, sering per pengguna atau per modul",
                "Bagaimana harganya jika kami menambah orang atau modul?"
              ],
              [
                "Pengaturan",
                "Sekali, di awal",
                "Siapa yang mengaturnya, dan berapa hari kerja yang termasuk?"
              ],
              [
                "Pemindahan data",
                "Sekali, di awal",
                "Siapa yang membersihkan dan mengimpor data kami yang sudah ada?"
              ],
              [
                "Pelatihan",
                "Di awal, lalu untuk setiap karyawan baru",
                "Berapa lama sampai tim bisa memakainya tanpa bantuan?"
              ],
              [
                "Integrasi dengan tool lain",
                "Di awal, lalu saat sebuah tool berubah",
                "Tool kami yang mana yang langsung terhubung, dan mana yang butuh pekerjaan?"
              ],
              [
                "Perubahan setelah rilis",
                "Setiap kali cara kerja Anda berubah",
                "Siapa yang membuat perubahan, dan berapa biayanya?"
              ]
            ]
          }
        },
        {
          "h2": "Daftar harga ERP dan software akuntansi yang dipublikasikan",
          "body": [
            "Hanya sedikit vendor ERP yang memasang harga lengkap. Yang memasang harga biasanya memberi biaya langganan per pengguna atau per bulan, dan implementasi dihitung terpisah. Harga di bawah dibaca di halaman harga masing-masing vendor pada 26 Desember 2026, kecuali Odoo (14 Desember 2026). Harga bisa berubah, jadi cek halamannya sebelum memakainya.",
            "Ada tiga model harga yang umum: per pengguna per bulan (paling umum), per modul di atas paket dasar, atau lisensi sekali bayar ditambah biaya pemeliharaan tahunan. Apa pun modelnya, tanyakan tambahan biaya untuk satu pengguna atau satu modul lagi, karena di situlah tagihan membesar."
          ],
          "table": {
            "head": [
              "Platform",
              "Harga yang dipublikasikan",
              "Yang belum termasuk"
            ],
            "rows": [
              [
                "Odoo (ERP)",
                "Standard Rp 137.500 per pengguna per bulan jika ditagih tahunan, Rp 170.000 jika bulanan",
                "Implementasi: Success Pack dari Odoo untuk di bawah 50 karyawan, partner untuk yang lebih besar"
              ],
              [
                "Microsoft Dynamics 365 Business Central (ERP)",
                "Essentials US$80 dan Premium US$110 per pengguna per bulan, dibayar tahunan (halaman AS)",
                "Implementasi, biasanya oleh partner. Microsoft menyebut harga lokal bisa berbeda per negara dan mata uang."
              ],
              [
                "Accurate Online (akuntansi dan ERP ringan)",
                "Paket Dasar Rp 333.000 per bulan, sudah termasuk PPN 11%, untuk 1 pengguna dan 1 data usaha; modul seperti Manufaktur (Rp 2,22 juta per bulan) dan POS (Rp 222.000 per bulan) dibayar terpisah",
                "Tanyakan biaya pengguna tambahan dan pelatihan"
              ],
              [
                "Jurnal by Mekari (akuntansi)",
                "Essentials Rp 399.000 per bulan untuk 3 pengguna, Plus Rp 899.000 untuk 5 pengguna (harga normal; halaman juga menampilkan harga promo yang lebih rendah); Jurnal 360 lewat diskusi",
                "Tanyakan biaya pengaturan, integrasi, dan perubahan"
              ]
            ]
          }
        },
        {
          "h2": "Biaya yang paling sering dilupakan",
          "body": [
            "Perubahan setelah rilis adalah tempat anggaran membengkak. Bisnis berubah: lini produk baru, lokasi baru, cara baru membayar pemasok. Di ERP, setiap perubahan melewati pengaturan, kadang lewat konsultan, dan masing-masing ditagih.",
            "Mintalah vendor memberi dua atau tiga contoh perubahan yang dibuat pelanggannya tahun lalu beserta biayanya. Jawabannya lebih jujur daripada daftar harga."
          ]
        },
        {
          "h2": "Biaya spreadsheet yang tetap dipakai",
          "body": [
            "Jika tim Anda tetap memakai spreadsheet di samping ERP karena ERP tidak melakukan yang mereka butuhkan, Anda membayar dua kali: untuk ERP dan untuk waktu yang dipakai menyalin data di antara keduanya. Waktu itu tidak muncul di tagihan mana pun, tetapi nyata.",
            "Sebelum menandatangani, daftar spreadsheet yang dipakai tim hari ini dan tanyakan satu per satu mana yang akan digantikan ERP."
          ]
        },
        {
          "h2": "Membandingkan dua pilihan selama tiga tahun",
          "body": [
            "Jumlahkan keenam pos selama tiga tahun untuk setiap pilihan, berdasarkan proses Anda sendiri, bukan demo vendor. Hitung juga waktu tim untuk pelatihan dan pembersihan data. Langganan termurah sering bukan pilihan termurah.",
            "Lakukan hal yang sama untuk jalur lain: pertahankan tool akuntansi standar dan bangun sistem sendiri untuk bagian yang khas bagi bisnis Anda. Biayanya lebih besar di awal dan lebih kecil untuk dijalankan, karena tidak ada biaya per pengguna atau per modul. Kalkulator di halaman ini menjumlahkan dua penawaran selama tiga tahun dan menunjukkan pos mana yang belum dicantumkan masing-masing."
          ]
        },
        {
          "h2": "Mendapatkan angka yang bisa diandalkan",
          "body": [
            "Harga yang diberikan sebelum ada yang melihat proses dan data Anda adalah perkiraan dengan margin untuk semua hal yang belum diketahui. Mintalah demo dengan salah satu kasus nyata Anda sebelum meminta harga tetap, baik untuk ERP maupun untuk sistem Anda sendiri.",
            "Di PRIONATION, ini adalah Blueprint Sprint: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berfungsi. Harga tetap untuk versi pertama diberikan setelah demo, dan €300 itu diperhitungkan ke dalamnya."
          ]
        }
      ],
      "faq": [
        {
          "q": "Berapa biaya ERP untuk perusahaan kecil dan menengah?",
          "a": "Bergantung pada vendor, jumlah pengguna dan modul, pengaturan, data yang dipindahkan, pelatihan, integrasi, dan perubahan setelah rilis. Bandingkan total selama tiga tahun berdasarkan proses Anda sendiri, bukan biaya langganan saja. Sebagai contoh, paket Standar Odoo tercatat Rp 137.500 per user per bulan jika ditagih tahunan (dicek 14 Desember 2026), dan implementasi ditagih terpisah."
        },
        {
          "q": "Berapa harga ERP per bulan?",
          "a": "Accurate Online memasang Paket Dasar Rp 333.000 per bulan (termasuk PPN, 1 pengguna), Jurnal memasang Essentials Rp 399.000 per bulan untuk 3 pengguna, dan Odoo Standard Rp 137.500 per pengguna per bulan jika ditagih tahunan. Implementasi dan modul tambahan dihitung terpisah."
        },
        {
          "q": "Apa saja biaya tersembunyi ERP?",
          "a": "Perubahan setelah rilis, integrasi dengan tool yang tidak didukung langsung oleh ERP, dan waktu tim untuk spreadsheet yang tidak digantikan ERP."
        },
        {
          "q": "Apakah sistem custom lebih murah daripada ERP?",
          "a": "Biasanya lebih mahal di awal dan lebih murah untuk dijalankan, karena tidak ada biaya per pengguna atau per modul. Pilihan ini masuk akal untuk bagian bisnis yang khas bagi Anda, di samping akuntansi standar."
        },
        {
          "q": "Bagaimana mendapatkan harga tetap?",
          "a": "Minta dulu demo yang berfungsi dengan salah satu kasus nyata Anda. Blueprint Sprint memberi blueprint, roadmap, dan demo dalam dua minggu seharga €300, lalu harga tetap untuk versi pertama menyusul."
        }
      ]
    },

    "custom-business-management-software": {
      "navLabel": "Aplikasi manajemen bisnis",
      "seoTitle": "Aplikasi manajemen bisnis custom: apa dibangun, apa dibeli? · PRIONATION",
      "metaDescription": "Per pekerjaan: mana yang sebaiknya dibeli sebagai software standar oleh bisnis 20 sampai 200 orang, mana yang layak dibangun, dan bagaimana keduanya bekerja bersama.",
      "badge": "Panduan · Aplikasi manajemen",
      "tldr": "Software manajemen bisnis mencakup banyak pekerjaan: akuntansi, penggajian, faktur, pesanan, stok, penjadwalan, dan tindak lanjut pelanggan. Anda jarang butuh software custom untuk semuanya. Belilah pekerjaan yang sama di setiap bisnis, seperti akuntansi dan penggajian. Pertimbangkan membangun pekerjaan di mana cara kerja Anda menjadi pembeda, biasanya pesanan, penjadwalan, atau stok, lalu hubungkan dengan tool yang Anda pertahankan.",
      "h1": "Aplikasi manajemen bisnis custom: pekerjaan mana yang dibangun dan mana yang dibeli",
      "intro": [
        "Ketika pemilik bisnis mencari software manajemen custom, mereka sering membayangkan satu sistem yang mengerjakan semuanya. Itu cara termahal untuk sampai ke sana, dan jarang yang terbaik.",
        "Pertanyaan yang lebih baik diajukan per pekerjaan: bagian mana dari menjalankan bisnis yang sama dengan bisnis lain, dan bagian mana yang khas milik Anda."
      ],
      "sections": [
        {
          "h2": "Bangun atau beli, per pekerjaan",
          "body": [
            "Kebanyakan bisnis dengan 20 sampai 200 orang berakhir dengan campuran: tool standar untuk pekerjaan umum, dan satu sistem sendiri untuk pekerjaan yang membedakan mereka. Khusus untuk perencanaan rute, lihat apa yang harus ditangani software pengiriman.",
            "Faktur termasuk yang sebaiknya dibeli, karena aturannya berubah untuk semua orang sekaligus: lihat jadwal faktur elektronik 2027 di Prancis dan Jerman.",
          ],
          "table": {
            "head": [
              "Pekerjaan",
              "Biasanya",
              "Alasannya"
            ],
            "rows": [
              [
                "Akuntansi dan pajak",
                "Beli",
                "Aturannya ditetapkan undang-undang, sama untuk semua"
              ],
              [
                "Penggajian",
                "Beli",
                "Aturannya berubah setiap tahun"
              ],
              [
                "Faktur",
                "Beli, atau dibuat dari sistem Anda sendiri",
                "Format standar, sering diisi dari pesanan Anda"
              ],
              [
                "Pesanan, dari permintaan sampai pengiriman",
                "Bangun jika khas bagi Anda",
                "Di sinilah kebanyakan bisnis berbeda"
              ],
              [
                "Penjadwalan pekerjaan, staf, atau rute",
                "Bangun jika tool standar memaksa jalan pintas",
                "Batasannya khas untuk bidang Anda"
              ],
              [
                "Stok di beberapa lokasi atau per resep",
                "Bangun jika hitungannya mengikuti aturan Anda sendiri",
                "Tool standar menghitung unit, bukan cara Anda berproduksi"
              ],
              [
                "Tindak lanjut pelanggan",
                "Beli CRM, kecuali itu bagian dari layanan Anda",
                "CRM standar mencakup sebagian besar kebutuhan"
              ]
            ]
          }
        },
        {
          "h2": "Aplikasi bisnis custom, ERP, atau SaaS: perbandingan",
          "body": [
            "Ketiganya sering digabung: software akuntansi standar, SaaS untuk penggajian, dan aplikasi bisnis custom untuk pekerjaan yang menjadi pembeda Anda."
          ],
          "table": {
            "head": [
              "",
              "Aplikasi bisnis custom",
              "ERP",
              "SaaS khusus"
            ],
            "rows": [
              [
                "Yang dicakup",
                "Satu atau dua pekerjaan khas Anda, dari awal sampai akhir",
                "Seluruh manajemen, dengan cara standar",
                "Satu pekerjaan, dengan cara standar"
              ],
              [
                "Biayanya",
                "Lebih besar di awal, tanpa biaya per pengguna",
                "Langganan per pengguna atau modul, ditambah pengaturan",
                "Langganan bulanan, sedikit pengaturan"
              ],
              [
                "Kapan kurang cocok",
                "Saat pekerjaannya sama seperti di tempat lain",
                "Saat tim mengakalinya dengan spreadsheet",
                "Saat beberapa tool harus berbagi data yang sama"
              ],
              [
                "Yang menjadi milik Anda",
                "Data, kode, dan akun",
                "Data, di dalam tool vendor",
                "Data, di dalam tool vendor"
              ]
            ]
          }
        },
        {
          "h2": "Dua contoh: penjadwalan sumber daya dan penagihan proyek",
          "body": [
            "Bisnis jasa yang menjadwalkan teknisi, ruangan, atau mesin sering berakhir dengan jadwal di spreadsheet, karena tool standar tidak mengenal batasannya: keahlian, wilayah, peralatan. Modul penjadwalan custom berangkat dari aturan itu dan mengalir ke penagihan.",
            "Firma konsultan melacak proyek berdasarkan waktu atau harga tetap, dengan tahapan. Tool penagihan standar bisa membuat faktur, tetapi jarang menghubungkan jam kerja yang dicatat, anggaran proyek, dan progres. Membangun hubungan itu, dan menyerahkan faktur ke tool akuntansi, sering menjadi pembagian yang tepat."
          ]
        },
        {
          "h2": "Tanda tool standar sudah tidak cocok",
          "body": [
            "Tim Anda tetap memakai spreadsheet di samping software karena software itu tidak menangani kasus yang Anda temui setiap minggu. Data diketik dua kali, sekali di tool dan sekali di tempat lain. Setiap perubahan cara kerja butuh konsultan atau jalan pintas.",
            "Satu tanda hanyalah gangguan. Ketika ketiganya muncul pada pekerjaan yang sama, pekerjaan itu kandidat untuk sistem Anda sendiri."
          ]
        },
        {
          "h2": "Yang harus dan tidak perlu dilakukan sistem Anda",
          "body": [
            "Sistem itu harus menangani pekerjaan khas tersebut dari awal sampai akhir, dengan layar untuk setiap peran dan aturan yang dipakai tim hari ini. Sistem itu sebaiknya mengirim data ke tool akuntansi Anda, bukan menggantikannya.",
            "Sistem itu tidak perlu meniru semua fitur paket software standar. Versi pertama yang menuntaskan satu pekerjaan lebih berharga daripada sistem besar yang mengerjakan lima pekerjaan setengah-setengah."
          ]
        },
        {
          "h2": "Bagaimana bagian-bagiannya bekerja bersama",
          "body": [
            "Sistem Anda dan tool standar saling bertukar data: pesanan yang dibuat di sistem Anda menjadi faktur di tool akuntansi, dan pembayaran yang masuk memperbarui pesanan. Sambungan ini bagian dari proyek, dan harus diuji dengan kasus nyata sebelum rilis.",
            "Akun setiap tool, termasuk sistem Anda sendiri, sebaiknya atas nama Anda."
          ]
        },
        {
          "h2": "Sebuah contoh",
          "body": [
            "Epidom, produk kami sendiri untuk kafe, toko roti, dan restoran, mengikuti pola ini. Epidom menangani pekerjaan khas usaha makanan: pesanan dari semua saluran dalam satu antrean, kasir, stok yang dipotong per resep, jadwal staf, dan laporan keuangan per item dan per shift. 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakainya setiap hari. Apa yang harus ditangani aplikasi kasir dan stok untuk kafe, per pekerjaan, ada di panduan khusus kami. Untuk toko roti, lihat juga panduan kami tentang aplikasi manajemen toko roti."
          ]
        },
        {
          "h2": "Cara memulai",
          "body": [
            "Pilih satu pekerjaan yang paling merepotkan dan tulis satu halaman tentangnya: siapa yang memakai, data apa, tool apa, aturan apa. Blueprint Sprint mengubah halaman itu menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apa itu aplikasi manajemen bisnis custom?",
          "a": "Software yang dibangun untuk cara bisnis Anda menjalankan pekerjaan tertentu, seperti pesanan, penjadwalan, atau stok, bukan tool standar yang dibuat untuk cara kebanyakan bisnis menjalankannya. Biasanya bekerja di samping tool akuntansi dan penggajian standar."
        },
        {
          "q": "Apa bedanya aplikasi bisnis custom dengan ERP?",
          "a": "ERP mencakup seluruh manajemen dengan cara standar untuk sektor Anda. Aplikasi bisnis custom mencakup satu atau dua pekerjaan khas Anda dari awal sampai akhir, dan terhubung ke tool akuntansi dan penggajian yang tetap Anda pakai."
        },
        {
          "q": "Apakah bisnis kecil dan menengah perlu membangun software manajemennya sendiri?",
          "a": "Hanya untuk pekerjaan di mana cara kerjanya menjadi pembeda, dan di mana tool standar mendorong tim kembali ke spreadsheet. Akuntansi dan penggajian hampir selalu lebih baik dibeli."
        },
        {
          "q": "Bisakah software custom terhubung dengan tool akuntansi kami?",
          "a": "Bisa. Versi pertama yang baik mengirim data ke tool akuntansi yang Anda pertahankan, bukan menggantikannya."
        },
        {
          "q": "Berapa lama membuat versi pertama?",
          "a": "Di PRIONATION, blueprint dan demo memakan dua minggu, dan versi pertama yang menangani satu pekerjaan memakan satu bulan."
        }
      ]
    },

    "custom-delivery-transport-software": {
      "navLabel": "Software pengiriman dan logistik",
      "seoTitle": "Software pengiriman dan logistik custom: apa yang harus ditangani · PRIONATION",
      "metaDescription": "Penawaran harga, pembayaran, pengemudi, dan pelacakan dalam satu sistem: kapan bisnis pengiriman melampaui spreadsheet, dan pelajaran dari grup logistik di Prancis.",
      "badge": "Panduan · Pengiriman",
      "tldr": "Bisnis pengiriman dan transportasi cepat melampaui spreadsheet dan tool no-code, karena satu pekerjaan menyentuh penawaran harga, pembayaran, pengemudi, pelacakan, dan pelanggan sekaligus. Sistem custom layak ketika langkah-langkah itu harus berbagi satu data dan satu harga. Optimasi rute adalah masalah terpisah yang sudah diselesaikan tool khusus; sistem custom sebaiknya terhubung dengannya, bukan membangunnya ulang. Pekerjaan kami untuk grup logistik di Prancis, Expedion dan Expeditop, menjadi contohnya.",
      "h1": "Software custom untuk bisnis pengiriman atau transportasi: apa yang harus ditangani",
      "intro": [
        "Bisnis pengiriman bisa berjalan lama dengan spreadsheet, aplikasi pesan, dan tool no-code. Cara itu berhenti berfungsi ketika volume bertambah dan pekerjaan yang sama disalin ke banyak tempat: penawaran harga, pembayaran, daftar pengemudi, kabar untuk pelanggan.",
        "Panduan ini menjelaskan apa yang harus ditangani sistem custom untuk pengiriman atau transportasi, apa yang sebaiknya diserahkan ke tool khusus, dan pelajaran dari membangunnya."
      ],
      "sections": [
        {
          "h2": "Pekerjaan dalam bisnis pengiriman",
          "body": [
            "Kebanyakan bisnis pengiriman dan transportasi punya rantai pekerjaan yang sama. Pertanyaannya adalah mata rantai mana yang sudah ditangani dengan baik oleh tool Anda sekarang."
          ],
          "table": {
            "head": [
              "Pekerjaan",
              "Masalah tanpa satu sistem",
              "Yang dilakukan sistem custom"
            ],
            "rows": [
              [
                "Penawaran harga",
                "Harga berbeda tergantung siapa yang menjawab",
                "Satu aturan harga untuk semua saluran"
              ],
              [
                "Pembayaran",
                "Pekerjaan yang sudah dibayar dicek manual",
                "Pekerjaan siap untuk pengemudi begitu dibayar"
              ],
              [
                "Penugasan pengemudi",
                "Pekerjaan menunggu di chat sampai ada yang melihat",
                "Pekerjaan tanpa pengemudi ditandai atau diteruskan setelah batas waktu"
              ],
              [
                "Pelacakan",
                "Pelanggan menelepon menanyakan kirimannya",
                "Kabar terbaru sampai ke pelanggan dari satu alur"
              ],
              [
                "Mitra pengangkut luar",
                "Penawaran datang lewat telepon dan e-mail",
                "Pengangkut mengirim penawaran di satu tempat, dan seseorang menyetujuinya"
              ]
            ]
          }
        },
        {
          "h2": "Kapan spreadsheet dan no-code tidak lagi cukup",
          "body": [
            "Tandanya nyata: dua orang memberi harga berbeda untuk rute yang sama, pekerjaan yang sudah dibayar menunggu karena tidak ada yang melihat, pelanggan tidak mendapat kabar karena status pengemudi ada di tool lain.",
            "Tool no-code seperti Airtable bisa membawa bisnis pengiriman lebih jauh daripada yang banyak orang kira. Batasnya tercapai ketika aturan bertambah dan setiap perubahan satu otomatisasi berisiko merusak yang lain."
          ]
        },
        {
          "h2": "Apa yang diserahkan ke tool khusus",
          "body": [
            "Optimasi rute, peta, dan pemrosesan pembayaran adalah masalah yang sudah terpecahkan dengan tool yang baik. Sistem custom sebaiknya terhubung dengannya, bukan membangunnya ulang.",
            "Yang layak dibangun adalah alur khas bisnis Anda: bagaimana pekerjaan diberi harga, siapa yang boleh mengambilnya, kapan diteruskan, dan apa yang dilihat pelanggan.",
            "Jika bagian tersulit adalah mengatur sopir dan kendaraan, baca kapan sistem jadwal custom layak dibuat dan tool siap pakai mana yang perlu dicoba dulu.",
          ]
        },
        {
          "h2": "Rute pengiriman: optimasi atau hubungkan?",
          "body": [
            "Software perencanaan rute menghitung urutan perhentian, muatan, dan slot waktu. Ini masalah yang sudah terpecahkan dengan baik, dan vendor khusus akan mengerjakannya lebih baik daripada pembuatan sendiri.",
            "Yang layak dibangun adalah semua hal di sekitar rute: pengiriman mana yang masuk (sudah dibayar, dikonfirmasi, alamat sudah dicek), siapa yang mengambilnya, dan apa yang kembali ke sistem Anda setelahnya (terkirim, ditolak, ditunda). Sistem custom mengirim daftar pengiriman hari itu ke tool rute dan menarik kembali statusnya, bukan menyalin keduanya secara manual."
          ]
        },
        {
          "h2": "Surat jalan dan bukti pengiriman",
          "body": [
            "Surat jalan adalah dokumen yang ditandatangani pelanggan dan menjadi dasar faktur. Dalam bentuk kertas, surat jalan baru kembali ke kantor di akhir hari, kalau kembali, dan faktur pun menunggu.",
            "Software pengiriman sebaiknya membuat surat jalan dari data pengiriman, meminta tanda tangan di ponsel pengemudi, dengan foto bila perlu, lalu melampirkannya ke pengiriman itu. Surat jalan yang sudah ditandatangani sampai di kantor bersamaan dengan statusnya, dan faktur bisa dikirim hari itu juga.",
            "Pelanggan yang bisa membuka pesanannya sendiri lebih jarang bertanya. Itulah tugas portal pelanggan custom.",
          ]
        },
        {
          "h2": "TMS siap pakai atau software custom?",
          "body": [
            "TMS (transport management system) mencakup kebutuhan perusahaan angkutan pada umumnya: order pengiriman, sewa armada, rute, dan penagihan. Jika bisnis Anda mirip dengan yang menjadi rancangannya, belilah.",
            "Software custom masuk akal ketika cara Anda menjual atau menentukan harga adalah pembeda bisnis Anda: marketplace dengan mitra angkutan dari luar, penawaran harga yang dihitung dengan aturan Anda sendiri, atau bisnis yang menggabungkan pengiriman dengan hal lain, seperti lelang pada Expedion. Pertahankan komponen standar (peta, rute, pembayaran) dan bangun alur di antaranya."
          ]
        },
        {
          "h2": "Apa yang menentukan harga software pengiriman",
          "body": [
            "Empat hal menggerakkan penawaran: jumlah peran (pelanggan, kantor, pengemudi, mitra angkutan), aturan harga, tool yang perlu dihubungkan (pembayaran, rute, akuntansi), dan data lama yang perlu dipindahkan. Aplikasi pengemudi di ponsel menjadi pos biaya tersendiri.",
            "Untuk membandingkan penawaran tanpa langsung percaya pada angka pertama, panduan kami tentang biaya pembuatan software custom menjelaskan apa saja yang Anda bayar. Mintalah demo pada salah satu pengiriman Anda yang nyata sebelum harga tetap."
          ]
        },
        {
          "h2": "Pelajaran dari membangun Expedion dan Expeditop",
          "body": [
            "Sebuah grup logistik di Prancis menjalankan dua merek. Expedion mengirim barang yang dimenangkan di lelang sampai ke pintu pembeli, dan Expeditop adalah marketplace transportasi tempat pengangkut terverifikasi mengirim penawaran. Kami membangun keduanya di satu database, sehingga sebuah pekerjaan dan listing yang mungkin dihasilkannya adalah catatan yang terhubung, bukan dua salinan yang harus disinkronkan. 4.656 penawaran Expedion yang sudah ada dipindahkan dari Airtable ke database itu pada September 2026.",
            "Harga berasal dari satu layanan penetapan harga bersama, sehingga kedua merek tidak pernah memberi harga berbeda untuk rute yang sama. Pekerjaan yang sudah dibayar tanpa pengemudi setelah 48 jam otomatis diterbitkan ke marketplace, dan kabar status dari pengangkut luar ditulis kembali, sehingga pembeli mengikuti satu alur pengiriman. Seseorang menyetujui setiap pengemudi sebelum mulai bekerja. Sekitar 70 pembaruan dirilis antara 23 September dan 26 November 2026."
          ]
        },
        {
          "h2": "Cara memulai",
          "body": [
            "Tulis satu halaman tentang pekerjaan yang paling sering bermasalah: penawaran harga, serah terima ke pengemudi, kabar ke pelanggan. Blueprint Sprint mengubah halaman itu menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300. Biaya €300 diperhitungkan ke versi pertama jika Anda melanjutkan."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apakah bisnis pengiriman butuh software custom?",
          "a": "Tidak selalu. Spreadsheet dan tool no-code berfungsi selama volume kecil dan aturannya sederhana. Software custom layak ketika penawaran harga, pembayaran, pengemudi, dan pelacakan harus berbagi satu data dan satu harga."
        },
        {
          "q": "Software apa untuk mengatur rute pengiriman?",
          "a": "Tool rute khusus untuk urutan perhentian dan slot waktu, yang terhubung ke sistem Anda untuk daftar pengiriman dan status yang kembali. Membangun ulang optimasi rute sebagai software custom mahal dan hasilnya kecil."
        },
        {
          "q": "Bisakah software pengiriman menangani surat jalan?",
          "a": "Bisa. Surat jalan dibuat dari data pengiriman, ditandatangani di ponsel pengemudi, dan dilampirkan ke pengiriman itu, sehingga faktur bisa dikirim hari itu juga tanpa menunggu kertasnya kembali."
        },
        {
          "q": "Berapa biaya software pengiriman custom?",
          "a": "Tergantung jumlah peran, aturan harga, tool yang perlu dihubungkan, dan data yang perlu dipindahkan. Mintalah demo pada salah satu pengiriman nyata sebelum harga tetap: itulah yang dilakukan Blueprint Sprint, dua minggu dengan biaya 300 €."
        },
        {
          "q": "Bisakah software pengiriman custom mengoptimalkan rute?",
          "a": "Optimasi rute lebih baik ditangani tool khusus. Sistem custom terhubung dengannya dan menangani alur khas bisnis Anda: harga, penugasan, serah terima, dan kabar untuk pelanggan."
        },
        {
          "q": "Bisakah kami pindah dari Airtable tanpa menghentikan pengiriman?",
          "a": "Bisa, jika perpindahan dilakukan satu pekerjaan demi satu pekerjaan. Data disalin ke database baru dan diperiksa terhadap tool lama sebelum diandalkan, dan tool lama tetap tersedia sampai angkanya cocok."
        },
        {
          "q": "Bagaimana cara memulai?",
          "a": "Tulis satu halaman tentang pekerjaan yang paling sering bermasalah. Blueprint Sprint mengubahnya menjadi blueprint, roadmap, dan demo yang berfungsi dalam dua minggu, seharga €300."
        }
      ]
    },

    "cafe-bakery-restaurant-software": {
      "navLabel": "Aplikasi kafe dan restoran",
      "seoTitle": "Aplikasi kasir, stok, dan HPP untuk kafe, toko roti, dan restoran · PRIONATION",
      "metaDescription": "Pesanan, kasir, stok per resep, staf, dan margin nyata per item: apa yang dibutuhkan kafe, toko roti, atau restoran dari software-nya, dan kapan satu sistem cukup.",
      "badge": "Panduan · Usaha makanan",
      "tldr": "Kafe, toko roti, atau restoran butuh software untuk lima pekerjaan: menerima pesanan, kasir, stok, staf, dan mengetahui margin setiap item. Banyak tempat memakai satu tool untuk setiap pekerjaan dan spreadsheet untuk menyambungkannya. Di margin-lah semuanya rusak, karena margin butuh penjualan, resep, dan harga beli di satu tempat. Epidom, produk kami sendiri, dibangun di sekitar satu alur itu, dan 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakainya setiap hari.",
      "h1": "Aplikasi untuk kafe, toko roti, atau restoran: kasir, stok, dan HPP setiap item",
      "intro": [
        "Kebanyakan pemilik usaha makanan mulai dari mesin kasir, lalu menambah aplikasi pemesanan, spreadsheet stok, dan aplikasi jadwal staf. Masing-masing berjalan sendiri. Mengetahui berapa sebenarnya untung dari segelas latte atau sepotong croissant membutuhkan semuanya sekaligus.",
        "Panduan ini menjelaskan apa yang dibutuhkan setiap pekerjaan dari software, di mana tool terpisah kurang, dan cara menghitung HPP (harga pokok penjualan) sebuah resep agar margin Anda benar."
      ],
      "sections": [
        {
          "h2": "Lima pekerjaan dan kebutuhannya",
          "body": [
            "Setiap pekerjaan sederhana jika berdiri sendiri. Kesulitannya, margin butuh data dari semuanya."
          ],
          "table": {
            "head": [
              "Pekerjaan",
              "Yang dibutuhkan",
              "Kekurangan tool terpisah"
            ],
            "rows": [
              [
                "Pesanan",
                "Pesanan dari kasir, ponsel, dan aplikasi pesan-antar dalam satu antrean",
                "Setiap saluran punya layar sendiri"
              ],
              [
                "Kasir",
                "Penjualan cepat, metode pembayaran, shift",
                "Penjualan tidak terhubung ke stok"
              ],
              [
                "Stok",
                "Dipotong dari setiap penjualan, per resep atau per batch",
                "Dihitung manual di spreadsheet"
              ],
              [
                "Staf",
                "Jadwal dan jam kerja",
                "Jam kerja tidak dibandingkan dengan penjualan"
              ],
              [
                "Margin",
                "Pendapatan dikurangi HPP setiap item, per shift dan per saluran",
                "Butuh data dari semua tool lain"
              ]
            ]
          }
        },
        {
          "h2": "Cara menghitung HPP sebuah resep",
          "body": [
            "HPP sebuah item adalah jumlah semua bahannya dengan harga beli hari ini: untuk latte, susu, kopi, dan gelasnya. Tuliskan setiap resep beserta takarannya, masukkan harga beli setiap bahan, dan perbarui harga itu saat pemasok mengubahnya.",
            "Dua jenis produk diperlakukan berbeda. Item yang dibuat saat dipesan, seperti latte, memotong bahannya saat terjual. Item yang dipanggang per batch, seperti croissant, dipotong dari stok barang jadi yang dihitung, dan bahannya dipotong saat batch dibuat. Untuk toko roti yang banyak memproduksi per batch, panduan kami tentang aplikasi manajemen toko roti membahas produksi, roti tidak terjual, dan HPP."
          ]
        },
        {
          "h2": "Mengapa margin rusak di antara tool terpisah",
          "body": [
            "Kasir tahu apa yang terjual, spreadsheet stok tahu apa yang dibeli, dan resepnya ada di kepala seseorang atau di file ketiga. Menyambungkannya butuh satu malam menyalin data setiap minggu, dan hasilnya sudah usang begitu ada harga yang berubah.",
            "Aplikasi pesan-antar menambahkan komisi yang mengubah margin per saluran. Tanpa memperhitungkannya, item yang laris di aplikasi pesan-antar bisa terlihat untung padahal tidak."
          ]
        },
        {
          "h2": "Satu sistem atau beberapa",
          "body": [
            "Tool terpisah cukup untuk satu tempat dengan menu kecil dan pemilik yang menghitung stok sendiri. Satu sistem menjadi sepadan ketika beberapa staf memegang kasir, menu memakai resep, ada lebih dari satu saluran, atau lebih dari satu cabang.",
            "Apa pun pilihan Anda, pastikan data penjualan dan stok bisa diekspor, dan akunnya atas nama Anda."
          ]
        },
        {
          "h2": "Epidom, produk kami untuk usaha makanan",
          "body": [
            "Epidom adalah produk milik PRIONATION yang dibangun di sekitar satu alur itu. Pesanan dari ponsel pelanggan, dari kasir, atau dari aplikasi pesan-antar masuk ke satu antrean dan diteruskan ke layar dapur. Begitu disajikan, stok dipotong per resep atau dari batch, dan laporan keuangan menampilkan pendapatan, HPP, dan margin per item, per shift, dan per saluran, termasuk komisi aplikasi pesan-antar.",
            "Epidom bermula dari satu kafe dan spreadsheet yang terus rusak. Kini 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakainya setiap hari, dan pemilik bisa menghubungkannya ke Claude untuk bertanya soal penjualan, stok, dan staf dengan bahasa sehari-hari."
          ]
        },
        {
          "h2": "Jika usaha Anda butuh sesuatu yang berbeda",
          "body": [
            "Sebagian usaha punya pekerjaan yang tidak dicakup produk standar mana pun, seperti dapur produksi yang memasok beberapa toko. Itu pekerjaan custom. Blueprint Sprint, dua minggu dan €300, menunjukkan seperti apa wujudnya sebelum Anda berkomitmen."
          ]
        }
      ],
      "faq": [
        {
          "q": "Software apa yang dibutuhkan kafe atau restoran?",
          "a": "Software untuk pesanan, kasir, stok, staf, dan margin setiap item. Bisa berupa tool terpisah atau satu sistem; satu sistem menjadi sepadan begitu ada resep, beberapa staf, atau beberapa saluran."
        },
        {
          "q": "Bagaimana cara menghitung HPP resep?",
          "a": "Daftar setiap bahan beserta takarannya, kalikan dengan harga beli hari ini, lalu tambahkan kemasan seperti gelas. Perbarui harga beli saat pemasok mengubahnya, atau margin Anda akan meleset."
        },
        {
          "q": "Bisakah stok dipotong otomatis dari penjualan?",
          "a": "Bisa, jika setiap item punya resep atau dihitung per batch. Setiap penjualan lalu memotong bahan atau barang jadi yang tepat dari stok."
        },
        {
          "q": "Apa itu Epidom?",
          "a": "Sistem milik PRIONATION untuk kafe, toko roti, dan restoran: pemesanan online, kasir web, layar dapur, stok, jadwal staf, dan laporan keuangan dalam satu tempat."
        }
      ]
    },
    "build-business-software-with-ai": {
      "navLabel": "Membuat dengan AI",
      "seoTitle": "Membuat aplikasi bisnis dengan AI di 2027 · PRIONATION",
      "metaDescription": "Apa yang bisa dibuat ChatGPT, Lovable, atau Replit untuk bisnis, berapa biayanya, lima pemeriksaan sebelum memasukkan data asli, dan kapan perlu bantuan.",
      "badge": "Panduan · AI",
      "tldr": "Ya, AI bisa membuat versi pertama aplikasi bisnis yang sederhana, sering kali dengan biaya di bawah $30 per bulan, dan itu cara termurah untuk mengetahui apa yang Anda inginkan. AI saja tidak cukup begitu aplikasi menyimpan data pelanggan, menerima pembayaran, atau menjalankan pekerjaan yang tidak boleh berhenti, karena harus ada yang memeriksa akses, cadangan data, dan kesalahan. Buat drafnya sendiri, coba dua minggu dengan data contoh, lalu putuskan: dipakai terus, diperiksa, atau dibangun ulang.",
      "h1": "Membuat aplikasi bisnis dengan AI: apa yang berhasil, apa yang rusak, dan kapan perlu bantuan",
      "intro": [
        "Sekarang Anda bisa menjelaskan aplikasi dengan kata-kata biasa dan mendapat layar yang bisa diklik pada hari yang sama. Jadi wajar bertanya apakah Anda masih perlu membayar orang.",
        "Kami membuat software custom dan memakai AI untuk mengerjakannya, jadi kami diuntungkan bila Anda memakai jasa. Karena itu kami berusaha jelas tentang kapan Anda tidak memerlukannya."
      ],
      "sections": [
        {
          "h2": "Buat sendiri dengan AI, minta diperiksa, atau serahkan: tabelnya",
          "body": [
            "Jawabannya lebih bergantung pada akibat bila aplikasi salah daripada pada ukuran aplikasinya."
          ],
          "table": {
            "head": [
              "Situasi Anda",
              "Jalan terbaik",
              "Alasannya"
            ],
            "rows": [
              [
                "Kalkulator, formulir, daftar kecil untuk diri sendiri",
                "Buat dengan AI",
                "Kesalahan hanya menghabiskan sepuluh menit"
              ],
              [
                "Prototipe untuk menunjukkan ide ke tim",
                "Buat dengan AI",
                "Layar menjelaskan ide lebih baik daripada kata-kata"
              ],
              [
                "Alat internal untuk beberapa orang, tanpa data pribadi",
                "Buat, lalu minta diperiksa",
                "Harus ada yang menguji akses dan cadangan data"
              ],
              [
                "Data pelanggan, data karyawan, atau data kesehatan",
                "Dibangun atau diperiksa penuh oleh ahlinya",
                "Bila bocor, Anda yang bertanggung jawab, bukan AI"
              ],
              [
                "Pembayaran, stok, atau pesanan inti bisnis",
                "Dibangun oleh ahlinya",
                "Harus tetap jalan pada hari tersibuk"
              ],
              [
                "Pekerjaan standar seperti akuntansi atau gaji",
                "Beli aplikasi siap pakai",
                "Sudah ada, dan aturannya berubah tiap tahun"
              ]
            ]
          }
        },
        {
          "h2": "Biaya alat pembuat aplikasi AI",
          "body": [
            "Ini harga awal yang tertera di situs masing-masing, dibaca pada 30 Desember 2026. Kebanyakan memakai sistem kredit, jadi satu sore penuh perbaikan bisa menghabiskan jatah sebulan."
          ],
          "table": {
            "head": [
              "Alat",
              "Paket berbayar pertama",
              "Yang perlu diketahui"
            ],
            "rows": [
              [
                "Lovable",
                "Pro, $5 per bulan untuk 20 kredit",
                "Business mulai $50 per bulan untuk 100 kredit"
              ],
              [
                "Bolt",
                "Pro, $25 per bulan",
                "Ada paket gratis dengan batas harian"
              ],
              [
                "Replit",
                "Core, $20 per bulan",
                "Pro, untuk pemakaian profesional, $100 per bulan"
              ],
              [
                "Base44",
                "Starter, $16 per bulan, ditagih tahunan",
                "Ada paket gratis dengan 25 kredit pesan"
              ]
            ]
          }
        },
        {
          "h2": "Bagian yang rusak pada aplikasi buatan AI",
          "body": [
            "Tampilannya jarang bermasalah. Yang rusak adalah bagian yang tidak terlihat. Pada 2025 Veracode menguji kode dari lebih dari 100 model AI, dan 45% sampelnya gagal dalam uji keamanan. Dokumentasi Lovable sendiri menyebut aturan akses database yang tidak ada sebagai salah satu risiko umum, dan menyediakan pemeriksaan sebelum aplikasi dipublikasikan.",
            "Tiga masalah paling sering muncul: siapa pun yang punya tautan bisa membaca data, kata sandi atau kunci tertinggal di halaman, dan perubahan di satu layar diam-diam merusak layar lain. Semuanya tidak terlihat saat demo."
          ]
        },
        {
          "h2": "Lima pemeriksaan sebelum memasukkan data asli",
          "body": [
            "1. Buka aplikasi di jendela privat tanpa masuk akun. Apakah ada yang seharusnya tidak terlihat?",
            "2. Buat dua akun dan coba buka data akun pertama dari akun kedua.",
            "3. Ekspor semuanya, hapus satu data, lalu lihat apakah bisa dikembalikan.",
            "4. Cari tahu hosting dan database memakai akun siapa. Seharusnya akun Anda.",
            "5. Minta orang yang menulis software memeriksanya selama satu jam. Bila aplikasi akan menyimpan nama, alamat, atau pembayaran, jangan lewati langkah ini."
          ]
        },
        {
          "h2": "Prompt untuk versi pertama yang lebih baik",
          "body": [
            "Kebanyakan orang mengetik satu kalimat lalu seharian memperbaiki. Tempel teks ini dan isi tanda kurungnya.",
            "\"Saya menjalankan [jenis bisnis] dengan [jumlah] orang. Sekarang kami mengerjakan [pekerjaan] di [alat], dan masalahnya [masalah]. Buat versi pertama untuk [pengguna] yang hanya melakukan ini: [tiga tindakan]. Datanya [daftar]. Hanya [peran] yang boleh melihat [bagian sensitif]. Sebelum mulai, ajukan pertanyaan yang kamu perlukan, dan sebutkan apa yang tidak dilakukan versi ini.\"",
            "Teks yang sama bisa menjadi brief untuk manusia. Template brief software kami yang gratis berisi versi yang lebih lengkap."
          ]
        },
        {
          "h2": "Prediksi kami untuk 2027",
          "body": [
            "Ini pendapat, bukan fakta. Kami memperkirakan kebanyakan pemilik bisnis akan datang ke pertemuan pertama dengan sesuatu yang mereka buat memakai AI, dan itu kabar baik: prototipe kasar menjelaskan lebih banyak daripada dokumen sepuluh halaman.",
            "Kami memperkirakan harga draf pertama terus turun, sedangkan biaya untuk membuatnya aman, terhubung, dan terawat turun jauh lebih sedikit. Kami keliru bila alat pembuat AI mulai menanggung keamanan dan kehilangan data di dalam kontraknya. Bila itu terjadi sebelum akhir 2027, lebih banyak bisnis sebaiknya membuat sendiri."
          ]
        },
        {
          "h2": "Kapan perlu bantuan",
          "body": [
            "Berhentilah membuat sendirian bila masalah yang sama muncul untuk ketiga kalinya, bila tim kedua ingin memakai alat itu, atau bila Anda ragu mengubahnya karena takut rusak.",
            "Bawa prototipenya, apa pun kondisinya. Blueprint Sprint bisa dimulai dari situ: dua minggu dan €300 untuk blueprint, roadmap, dan demo yang berjalan untuk kasus Anda. Kadang jawaban jujurnya adalah aplikasi siap pakai sudah cukup."
          ]
        }
      ],
      "faq": [
        {
          "q": "Apakah ChatGPT bisa membuat software untuk bisnis saya?",
          "a": "Bisa menulis kode untuk alat kecil dan menjelaskan cara menjalankannya. Alat pembuat aplikasi AI juga mengurus hosting. Untuk aplikasi dengan data pelanggan atau pembayaran, minta orang yang menulis software memeriksa hasilnya."
        },
        {
          "q": "Lebih murah membuat aplikasi dengan AI atau memakai developer?",
          "a": "Versi pertamanya jauh lebih murah: paket yang tertera mulai dari $5 sampai $25 per bulan. Biayanya muncul kemudian, berupa waktu, perbaikan, dan risiko. Bandingkan untuk satu tahun, bukan minggu pertama."
        },
        {
          "q": "Apakah aplikasi buatan AI aman?",
          "a": "Tidak otomatis. Menurut Veracode, 45% sampel kode buatan AI gagal dalam uji keamanannya pada 2025. Uji akses tanpa login, coba dengan dua akun, dan minta diperiksa sebelum memasukkan data asli."
        },
        {
          "q": "Bisakah developer meneruskan aplikasi yang saya buat dengan AI?",
          "a": "Biasanya bisa, asalkan kode dan datanya dapat diekspor. Kadang membangun ulang lebih cepat, dan prototipe tetap menghemat waktu karena menunjukkan persis apa yang Anda inginkan."
        }
      ]
    },

    "choose-custom-software-development-company": {
      "navLabel": "Memilih software house",
      "seoTitle": "Cara memilih software house untuk software custom · PRIONATION",
      "metaDescription": "Sepuluh pertanyaan untuk software house sebelum tanda tangan kontrak: hak atas kode, akun, harga tetap, siapa yang mengerjakan, dan jawaban yang harus ditolak.",
      "badge": "Panduan · Memilih",
      "tldr": "Untuk memilih software house, mintalah melihat sesuatu yang sudah berjalan untuk kasus Anda sendiri sebelum mengeluarkan seluruh anggaran. Lalu pastikan empat hal secara tertulis: hak atas kode dialihkan kepada Anda, akun atas nama Anda, harga mencakup hasil yang jelas, dan Anda tahu siapa yang mengerjakan serta siapa yang memperbaiki setelah rilis. Bandingkan dua atau tiga vendor dengan brief satu halaman yang sama.",
      "h1": "Cara memilih software house: 10 pertanyaan sebelum tanda tangan kontrak",
      "intro": [
        "Kebanyakan saran tentang topik ini ditulis untuk kepala IT. Panduan ini untuk pemilik bisnis yang belum pernah memesan software dan harus menilai pekerjaan yang tidak ia kuasai.",
        "Kami termasuk vendor yang bisa Anda pilih, jadi bacalah tulisan kami dengan sikap kritis yang sama. Semua pertanyaan di bawah boleh diajukan kepada kami, dan jawaban kami ada di bagian akhir."
      ],
      "sections": [
        {
          "h2": "Freelancer, agensi, studio kecil, atau aplikasi siap pakai?",
          "body": [
            "Pilihan pertama adalah jenis vendornya, bukan namanya. Setiap jenis cocok untuk situasi yang berbeda."
          ],
          "table": {
            "head": [
              "Pilihan",
              "Cocok bila",
              "Risiko utama",
              "Yang perlu dicek"
            ],
            "rows": [
              [
                "Freelancer",
                "Satu pekerjaan yang jelas, anggaran kecil, ada orang di pihak Anda yang mengawasi",
                "Hanya satu orang: sakit atau proyek lain bisa menghentikan pekerjaan",
                "Siapa yang bisa meneruskan, dan di mana kode disimpan"
              ],
              [
                "Studio kecil",
                "Satu sistem yang menjalankan bagian inti bisnis",
                "Kapasitas terbatas, sehingga tanggal mulai bisa bergeser",
                "Apakah orang yang Anda temui juga yang membangun"
              ],
              [
                "Agensi besar",
                "Banyak tim, aturan pengadaan ketat, banyak integrasi",
                "Proyek Anda kecil bagi mereka, dan biaya manajemen masuk ke harga",
                "Siapa yang mengerjakan sehari-hari"
              ],
              [
                "Aplikasi siap pakai",
                "Cara kerja Anda sama dengan bisnis lain",
                "Tim mencari jalan sendiri untuk menutup kekurangannya",
                "Apakah semua data bisa diekspor"
              ],
              [
                "Merekrut developer",
                "Software adalah bagian tetap dari yang Anda jual",
                "Gaji sepanjang tahun, dan pengetahuan ada pada satu orang",
                "Siapa yang memeriksa hasil kerjanya"
              ]
            ]
          }
        },
        {
          "h2": "Memakai ChatGPT untuk menyusun daftar",
          "body": [
            "Banyak pembeli kini memulai dari asisten AI. Dalam studi Wynter tahun 2026, 67% dari 200 pembeli bisnis mengatakan AI memasukkan perusahaan yang belum mereka pertimbangkan ke dalam daftar. Pertanyaan pertama mereka biasanya hanya memuat satu keterangan tentang diri mereka, sehingga asisten menebak sisanya.",
            "Beri faktanya: \"Saya menjalankan [jenis bisnis] dengan [jumlah] orang di [negara]. Kami perlu [pekerjaan] dan harus tetap memakai [alat]. Anggaran kami [kisaran]. Sarankan lima vendor yang mengerjakan ini untuk bisnis seukuran kami, jelaskan alasannya, beri halaman sumbernya, dan sebutkan apa yang tidak bisa kamu pastikan.\" Lalu buka halaman-halaman itu. Asisten bisa menyebut perusahaan yang sudah tutup, atau mengulang klaim perusahaan itu sendiri."
          ]
        },
        {
          "h2": "10 pertanyaan sebelum tanda tangan kontrak",
          "body": [
            "Kirim pertanyaan yang sama ke setiap vendor dan minta jawaban tertulis. Penolakan sering lebih berguna daripada jawabannya."
          ],
          "table": {
            "head": [
              "Pertanyaan",
              "Jawaban yang baik",
              "Jawaban yang harus ditolak"
            ],
            "rows": [
              [
                "1. Bisakah saya melihatnya berjalan untuk kasus saya sebelum berkomitmen?",
                "Demo dengan data atau layar Anda sendiri",
                "Slide presentasi dan daftar teknologi"
              ],
              [
                "2. Siapa pemilik kodenya?",
                "Anda, dengan pengalihan hak tertulis di kontrak",
                "\"Anda dapat lisensi\" atau \"nanti kita lihat\""
              ],
              [
                "3. Akun atas nama siapa?",
                "Nama Anda: domain, hosting, database, pembayaran",
                "\"Semua kami yang urus\", tanpa akses"
              ],
              [
                "4. Harga ini mencakup apa saja?",
                "Daftar yang termasuk dan yang tidak",
                "Satu angka total tanpa rincian"
              ],
              [
                "5. Bagaimana kalau saya berubah pikiran?",
                "Harga per perubahan, disetujui sebelum dikerjakan",
                "\"Kami fleksibel\""
              ],
              [
                "6. Siapa yang mengerjakan?",
                "Nama orangnya, dan kesempatan berbicara dengannya",
                "\"Tim kami\""
              ],
              [
                "7. Seberapa sering saya melihat kemajuannya?",
                "Sesuatu yang bisa dicoba setiap satu atau dua minggu",
                "Tanggal serah terima berbulan-bulan lagi"
              ],
              [
                "8. Bagaimana data lama saya dipindahkan?",
                "Impor percobaan, diperiksa tim Anda",
                "\"Bisa diinput ulang\""
              ],
              [
                "9. Siapa yang memperbaiki gangguan setelah rilis, dan seberapa cepat?",
                "Masa garansi, kontak, dan batas waktu tertulis",
                "\"Telepon saja\""
              ],
              [
                "10. Kapan Anda menyarankan saya untuk tidak membangun?",
                "Contoh nyata",
                "\"Custom selalu lebih baik\""
              ]
            ]
          }
        },
        {
          "h2": "Siapa pemilik kodenya: membayar saja tidak cukup",
          "body": [
            "Banyak pemilik bisnis mengira melunasi tagihan berarti software menjadi miliknya. Menurut hukum Indonesia, belum tentu.",
            "Pasal 36 Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta menyebutkan bahwa, kecuali diperjanjikan lain, pemegang hak cipta atas ciptaan berdasarkan pesanan adalah pihak yang membuatnya. Pasal 16 menyebut perjanjian tertulis sebagai salah satu cara mengalihkan hak cipta.",
            "Jadi mintalah pasal pengalihan hak di kontrak, tanyakan kapan berlakunya (saat serah terima, setiap pembayaran, atau pelunasan), dan bagaimana status bagian yang dipakai ulang vendor dari proyek lain. Minta ahli hukum membaca pasal itu. Halaman ini bukan nasihat hukum."
          ]
        },
        {
          "h2": "Membandingkan penawaran yang tidak mirip",
          "body": [
            "Tiga vendor bisa memberi tiga angka yang jauh berbeda untuk kalimat yang sama, karena masing-masing membayangkan proyek yang berbeda. Tulis dulu brief satu halaman: pekerjaan yang ingin dibenahi, orangnya, datanya, alat yang tetap dipakai, aturannya, dan tanggalnya. Template brief software kami yang gratis bisa membantu.",
            "Lalu bandingkan baris demi baris: yang termasuk, yang tidak termasuk, pemindahan data, pelatihan, hosting, dukungan, dan harga perubahan. Panduan harga Clutch 2026 menunjukkan betapa lebarnya pasar, jadi harga yang jauh di bawah yang lain biasanya berarti ada yang tidak dihitung. Tanyakan apa."
          ]
        },
        {
          "h2": "Tanda bahaya",
          "body": [
            "Waspadalah bila vendor memberi harga pasti setelah satu panggilan singkat, meminta sebagian besar uang sebelum ada yang bisa dilihat, tidak mengizinkan Anda berbicara dengan orang yang membangun, atau menyetujui semua yang Anda katakan.",
            "Cek referensinya sendiri. Tanyakan dua hal kepada klien lama: apa yang pernah bermasalah, dan bagaimana penyelesaiannya. Setiap proyek pasti pernah menemui masalah."
          ]
        },
        {
          "h2": "Jawaban kami sendiri",
          "body": [
            "PRIONATION adalah studio kecil untuk bisnis dengan 20 sampai 200 orang. Anda melihat demo yang berjalan lebih dulu: Blueprint Sprint berlangsung dua minggu, biayanya €300, dan menghasilkan demo, blueprint, serta roadmap yang tetap milik Anda bila berhenti di situ. Pada 2026, 62% sprint ini berlanjut menjadi versi pertama.",
            "Akun dan kode adalah milik Anda, versi pertama memakai harga tetap, dan kami menyarankan untuk tidak membangun bila aplikasi siap pakai sudah cukup. Kami bukan pilihan yang tepat bila Anda butuh tim besar di lokasi, game mobile, atau harga termurah."
          ]
        }
      ],
      "faq": [
        {
          "q": "Bagaimana cara memilih software house?",
          "a": "Pilih dua atau tiga vendor, kirim brief satu halaman yang sama, dan minta masing-masing menunjukkan sesuatu yang berjalan untuk kasus Anda. Lalu pastikan secara tertulis soal hak atas kode, nama pemilik akun, cakupan harga, dan siapa yang memperbaiki setelah rilis."
        },
        {
          "q": "Kalau sudah dibayar, apakah kodenya milik saya?",
          "a": "Belum tentu. Menurut Pasal 36 UU Hak Cipta, karya pesanan menjadi hak pembuatnya kecuali diperjanjikan lain. Minta pasal pengalihan hak di kontrak dan minta ahli hukum memeriksanya."
        },
        {
          "q": "Lebih baik freelancer atau software house?",
          "a": "Freelancer cocok untuk satu pekerjaan yang jelas dengan anggaran kecil. Software house cocok untuk sistem yang dipakai bisnis setiap hari, karena lebih dari satu orang bisa merawatnya. Untuk keduanya, tanyakan siapa yang bisa meneruskan."
        },
        {
          "q": "Berapa penawaran yang perlu diminta?",
          "a": "Dua atau tiga sudah cukup bila semuanya menjawab brief yang sama. Lebih banyak penawaran untuk permintaan yang tidak jelas hanya menambah angka yang tidak bisa dibandingkan."
        }
      ]
    },

    "bakery-management-software": {
      "navLabel": "Aplikasi toko roti",
      "seoTitle": "Aplikasi manajemen toko roti: produksi, HPP, stok, dan kasir · PRIONATION",
      "metaDescription": "Batch produksi, roti tidak terjual, HPP, stok bahan baku, dan kasir: apa yang dibutuhkan toko roti dan bakery dari aplikasinya, dan kapan perlu dibuat custom.",
      "badge": "Panduan · Toko roti",
      "tldr": "Toko roti membutuhkan aplikasi yang mengikuti produksi sama dekatnya dengan penjualan: batch setiap hari, roti yang tidak terjual, HPP setiap produk, dan stok tepung, mentega, serta telur. Kasir saja tidak cukup, karena sebagian besar pekerjaan terjadi sebelum toko buka. Aplikasi toko roti harus menghubungkan batch dengan penjualan agar margin dan pesanan ke pemasok tepat. Saat beberapa outlet dipasok oleh satu dapur pusat, sebagian sistemnya sering perlu dibuat custom.",
      "h1": "Aplikasi manajemen toko roti: produksi, roti tidak terjual, HPP, dan stok",
      "intro": [
        "Di toko roti, hari ditentukan jam empat pagi: berapa roti, croissant, dan kue yang dipanggang. Terlalu banyak, roti yang tidak terjual menggerus margin. Terlalu sedikit, pelanggan pulang dengan tangan kosong di siang hari.",
        "Panduan ini membahas apa yang harus dilakukan aplikasi manajemen toko roti, dari batch sampai kasir, cara menghitung HPP sebuah produk, dan kapan toko roti membutuhkan lebih dari aplikasi standar."
      ],
      "sections": [
        {
          "h2": "Apa yang dibutuhkan toko roti dari aplikasinya",
          "body": [
            "Toko roti menjalankan dua pekerjaan sekaligus: produksi, sebelum buka, dan penjualan, sepanjang hari. Aplikasi kasir mencakup yang kedua. Yang pertama sering hidup di buku catatan atau spreadsheet."
          ],
          "table": {
            "head": [
              "Pekerjaan",
              "Yang dibutuhkan",
              "Di mana buku atau spreadsheet gagal"
            ],
            "rows": [
              [
                "Produksi",
                "Jumlah yang dipanggang per produk dan per hari",
                "Diputuskan dari ingatan, tanpa melihat penjualan di hari yang sama minggu-minggu sebelumnya"
              ],
              [
                "Roti tidak terjual dan susut",
                "Hitungan per produk, setiap malam",
                "Dibuang tanpa dihitung, sehingga tidak terlihat di margin"
              ],
              [
                "HPP",
                "Resep per produk, dengan hasil per batch",
                "Dihitung sekali, lalu tidak diperbarui saat harga mentega naik"
              ],
              [
                "Stok bahan baku",
                "Tepung, mentega, telur, dan cokelat berkurang mengikuti batch",
                "Dihitung manual, dipesan di saat terakhir"
              ],
              [
                "Kasir",
                "Penjualan cepat di konter saat jam ramai",
                "Penjualan tidak terhubung dengan batch"
              ],
              [
                "Staf",
                "Shift yang mulai sebelum subuh",
                "Jam kerja tidak dibandingkan dengan produksi"
              ]
            ]
          }
        },
        {
          "h2": "Merencanakan batch tanpa spreadsheet",
          "body": [
            "Dasar terbaik untuk jumlah produksi hari ini adalah penjualan di hari yang sama selama beberapa minggu terakhir, dikoreksi dengan roti yang tidak terjual. Senin tidak sama dengan Sabtu, dan Sabtu di bulan Desember tidak sama dengan Sabtu di bulan Agustus.",
            "Aplikasi bisa menampilkan angka itu per produk setiap malam. Keputusan tetap di tangan pembuat roti: dia tahu cuaca, pasar di sekitar, dan pesanan dari restoran sebelah. Aplikasi hanya membantunya agar tidak memutuskan dari ingatan."
          ]
        },
        {
          "h2": "Menghitung HPP produk roti",
          "body": [
            "HPP dimulai dari resep per batch: bahan dan jumlahnya untuk satu batch, dan berapa potong yang dihasilkan. Bagi biaya bahan dengan harga beli hari ini dengan jumlah potong itu, lalu tambahkan kemasan. Untuk produk yang dijual per potong, seperti kue tart, hitung biaya per potong.",
            "Dua kesalahan sering membuat hasilnya meleset: harga beli yang sudah tidak berlaku, dan hasil batch teoretis padahal batch nyata menghasilkan lebih sedikit potong yang layak jual. Perbarui harga setiap ada faktur pemasok, dan cek hasil nyata sesekali."
          ]
        },
        {
          "h2": "Roti tidak terjual dan susut: margin yang tidak terlihat",
          "body": [
            "Roti yang tidak terjual sudah memakan bahan dan waktu pembuat roti tanpa menghasilkan apa-apa. Jika tidak dihitung, margin yang ditampilkan kasir terlihat lebih baik dari kenyataannya.",
            "Hitung roti yang tidak terjual per produk setiap malam, terpisah dari yang diberikan, diolah ulang, atau dimakan tim. Setelah beberapa minggu, produk yang terlalu sering berakhir di tempat sampah akan terlihat, dan jumlah produksi esok hari menyesuaikan."
          ]
        },
        {
          "h2": "Satu outlet, beberapa outlet, satu dapur pusat",
          "body": [
            "Satu outlet sudah cukup dengan aplikasi yang menghubungkan kasir, stok, dan batch. Beberapa outlet memunculkan pertanyaan: apakah setiap outlet memanggang sendiri, atau dipasok dapur pusat?",
            "Dengan dapur pusat, setiap outlet memesan ke dapur, dapur merencanakan produksi dari semua pesanan, lalu mengirim. Hanya sedikit aplikasi standar yang menangani alur ini dengan baik, dan di sinilah software custom masuk akal, terhubung ke kasir dan akuntansi yang tetap Anda pakai.",
            "Satu toko kecil bisa menghitung bahan bakunya dengan template Excel stok gratis kami sebelum membayar apa pun.",
          ]
        },
        {
          "h2": "Apa yang dilakukan Epidom untuk toko roti",
          "body": [
            "Epidom adalah produk PRIONATION untuk kafe, toko roti, dan restoran. Epidom bermula dari satu kafe dan spreadsheet yang terus rusak; kini 12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakainya setiap hari. Pesanan dari konter, ponsel pelanggan, dan platform pesan-antar masuk ke satu antrean. Stok berkurang per batch untuk produk yang dipanggang lebih dulu dan per resep untuk yang dibuat saat dipesan. Susut dicatat, pesanan ke pemasok disiapkan dari level stok, dan laporan menunjukkan margin per item, per layanan, dan per kanal.",
            "Jadwal dan jam kerja staf ada di tempat yang sama. Yang tidak dilakukan Epidom, seperti produksi dapur pusat yang memasok beberapa outlet, bisa dibangun di sampingnya."
          ]
        },
        {
          "h2": "Cara memilih aplikasi toko roti",
          "body": [
            "Ajukan lima pertanyaan sebelum membeli. Apakah aplikasinya membedakan produk yang dipanggang per batch dari yang dibuat saat dipesan? Bisakah roti yang tidak terjual dihitung per produk? Apakah HPP diperbarui saat harga beli berubah? Bisakah penjualan dan stok diekspor? Dan apakah akunnya atas nama Anda?",
            "Jika toko roti Anda bekerja dengan cara yang tidak diikuti aplikasi mana pun, Blueprint Sprint menunjukkan dalam dua minggu, dengan biaya 300 €, seperti apa sistem Anda sendiri, lengkap dengan demo untuk dicoba pada produk Anda."
          ]
        }
      ],
      "faq": [
        {
          "q": "Aplikasi apa yang dibutuhkan toko roti?",
          "a": "Aplikasi yang menghubungkan kasir, batch produksi, stok bahan baku, dan margin per produk. Kasir saja tidak cukup, karena produksi dan roti yang tidak terjual juga perlu dicatat. Pastikan aplikasinya membedakan produk per batch dari yang dibuat saat dipesan."
        },
        {
          "q": "Bagaimana mengurangi roti yang tidak terjual?",
          "a": "Hitung roti yang tidak terjual per produk setiap malam, dan tentukan jumlah produksi esok hari dari penjualan di hari yang sama selama beberapa minggu terakhir. Produk yang terus tersisa akan cepat terlihat, dan batch-nya bisa dikurangi."
        },
        {
          "q": "Bisakah aplikasi memperkirakan produksi harian?",
          "a": "Aplikasi bisa mengusulkan jumlah dari penjualan sebelumnya dan roti yang tidak terjual, per produk. Keputusan tetap di tangan pembuat roti, yang tahu hal yang tidak diketahui aplikasi: cuaca, acara di sekitar, pesanan khusus."
        },
        {
          "q": "Apakah beberapa outlet dan dapur pusat butuh aplikasi berbeda?",
          "a": "Sering kali ya. Alur pesanan outlet, produksi dapur pusat, dan pengiriman jarang tercakup dengan baik oleh aplikasi standar. Itulah bagian yang layak dibuat custom, terhubung ke kasir dan akuntansi yang sudah dipakai."
        }
      ]
    },

    "custom-system-vs-no-code-vs-off-the-shelf": {
      navLabel: "Custom, no-code, atau siap pakai",
      seoTitle: "Sistem custom, no-code, atau aplikasi siap pakai: pilih yang mana? · PRIONATION",
      metaDescription:
        "Kapan spreadsheet atau tool no-code masih tepat, tanda Anda sudah melampauinya, kapan aplikasi siap pakai cocok, dan kapan sistem sendiri layak.",
      badge: "Panduan · Memilih",
      tldr: "Tetap pakai spreadsheet atau tool no-code selama proses Anda masih sering berubah dan hanya sedikit orang yang memakainya. Beli aplikasi siap pakai jika proses Anda sama dengan bisnis lain. Bangun sistem sendiri jika cara kerja Anda adalah hal yang membedakan bisnis Anda dan tim terus mengakali tool yang ada. Kebanyakan bisnis akhirnya memakai campuran: satu sistem sendiri untuk pekerjaan inti, terhubung dengan tool siap pakai untuk sisanya.",
      h1: "Sistem custom, tool no-code, atau aplikasi siap pakai: mana yang cocok untuk bisnis Anda",
      intro: [
        "Pemilik bisnis yang sudah kewalahan dengan Excel biasanya mendengar tiga jawaban. Pindahkan semuanya ke tool no-code seperti Airtable atau Notion. Beli aplikasi yang dibuat untuk industri Anda. Atau minta dibuatkan sistem sendiri. Setiap jawaban benar untuk sebagian bisnis dan salah untuk yang lain.",
        "Kami membangun sistem custom, dan setiap minggu kami juga bekerja dengan Airtable, Notion, dan Google Sheets. Panduan ini menjelaskan dengan terus terang kapan setiap pilihan cocok, termasuk kapan Anda tidak perlu menyewa tim seperti kami.",
      ],
      sections: [
        {
          h2: "Tiga pilihan dalam bahasa sederhana",
          body: [
            "Tool no-code adalah spreadsheet yang lebih pintar. Anda membuat tabel, formulir, dan otomatisasi sendiri tanpa developer. Cepat dimulai dan mudah diubah.",
            "Aplikasi siap pakai adalah produk jadi untuk pekerjaan yang umum: akuntansi, penggajian, kasir restoran, kalender booking. Anda yang menyesuaikan cara kerja dengan aplikasinya.",
            "Sistem custom dibangun mengikuti cara kerja bisnis Anda yang sudah ada. Biaya awalnya lebih besar, dan hanya di sini layar, aturan, dan datanya ditentukan oleh Anda.",
          ],
        },
        {
          h2: "Kapan spreadsheet atau tool no-code masih pilihan yang tepat",
          body: [
            "Tetap di tempat Anda sekarang jika proses Anda masih berubah setiap bulan. Spreadsheet adalah tempat paling murah untuk menemukan cara kerja yang pas, dan membangun sistem untuk proses yang belum stabil hanya membuang uang.",
            "Tetap di sana jika hanya beberapa orang yang memakainya dan mereka bekerja berdekatan. Sebagian besar masalah spreadsheet datang dari terlalu banyak tangan dan terlalu banyak salinan, dan tim kecil bisa menghindari keduanya.",
            "Tool no-code adalah langkah berikutnya yang baik ketika spreadsheet sudah menjadi beberapa sheet yang saling terhubung dan Anda ingin formulir, tampilan, dan otomatisasi sederhana tanpa membayar pembangunan sistem.",
          ],
        },
        {
          h2: "Tanda bahwa Anda sudah butuh lebih",
          body: [
            "Data yang sama diketik di dua tempat, dan keduanya tidak selalu cocok.",
            "Sebuah otomatisasi berhenti bekerja dan tidak ada yang sadar selama berhari-hari, karena gagal tanpa pemberitahuan.",
            "Hanya satu orang yang paham bagaimana semuanya dirangkai, dan semua orang takut mengubahnya.",
            "Tim di lapangan membutuhkannya di ponsel, sedangkan layarnya dibuat untuk meja kantor.",
            "Anda perlu orang yang berbeda melihat hal yang berbeda, sedangkan tool-nya membagikan semuanya atau tidak sama sekali.",
            "Tagihan naik setiap kali Anda menambah orang, padahal kebanyakan dari mereka hanya perlu mencentang satu kotak.",
          ],
        },
        {
          h2: "Kapan aplikasi siap pakai cocok",
          body: [
            "Beli aplikasi siap pakai jika pekerjaannya sama di setiap bisnis seperti milik Anda. Akuntansi, penggajian, dan email adalah contoh yang jelas. Ribuan perusahaan sudah membayar untuk fitur itu, dan Anda tidak akan membuatnya lebih baik.",
            "Uji dengan satu minggu kerja yang nyata sebelum berkomitmen. Jika tim bisa mengerjakan setiap langkah di dalam aplikasi, pertahankan. Jika mereka mengekspor ke Excel untuk menyelesaikan pekerjaan, aplikasinya tidak cocok, dan Anda akan membayar keduanya.",
            "CRM biasanya menjadi tempat pertama pilihan ini muncul. Halaman kami tentang biaya CRM custom punya kalkulator yang membandingkan keduanya selama tiga tahun.",
          ],
        },
        {
          h2: "Kapan sistem sendiri sepadan dengan biayanya",
          body: [
            "Bangun sistem sendiri jika cara Anda menerima pesanan, mengatur pekerjaan, atau menentukan harga adalah alasan pelanggan memilih Anda, dan tidak ada aplikasi siap pakai yang mengikutinya.",
            "Bangun jika beberapa tool masing-masing memegang sebagian pekerjaan dan tim Anda menjadi penghubungnya, menyalin dari satu ke yang lain sepanjang hari.",
            "Salah satu klien kami, marketplace transportasi Prancis Expeditop, beralih dari Airtable dan n8n ke platform miliknya sendiri, dengan sekitar 70 pembaruan dalam dua bulan. No-code adalah cara yang tepat untuk memulai, dan dari situ terlihat apa yang dibutuhkan bisnisnya sebelum apa pun dibangun. Apa yang bisa diharapkan dari jasa pembuatan software custom, dan apa yang perlu ditanyakan, dibahas di panduan tersendiri.",
          ],
        },
        {
          h2: "Anda tidak harus memilih satu saja",
          body: [
            "Hasil terbaik biasanya campuran. Pertahankan tool akuntansi, layanan pembayaran, dan aplikasi pesan yang sudah dikenal tim Anda. Bangun satu sistem untuk pekerjaan inti, lalu hubungkan dengan yang lain supaya data cukup diketik sekali.",
            "Cara ini juga menjaga versi pertama tetap kecil. Sistem yang menangani satu pekerjaan dari awal sampai akhir dan mengirim angkanya ke tool yang sudah Anda punya bisa tayang jauh lebih cepat daripada sistem yang mencoba mengganti semuanya. Panduan kami tentang aplikasi manajemen bisnis custom menunjukkan pembagian yang umum, per pekerjaan.",
          ],
        },
        {
          h2: "Cara memutuskan dalam dua minggu",
          body: [
            "Jika Anda belum yakin berada di sisi mana, Blueprint Sprint bisa menjawabnya. Di minggu pertama kami memetakan masalah, data, dan tool Anda, lalu menulis blueprint dan roadmap. Di minggu kedua kami membangun demo yang berfungsi dan bisa Anda coba.",
            "Biayanya €300, dan blueprint, roadmap, serta demo tetap menjadi milik Anda meskipun Anda berhenti. Kadang hasil jujur dari minggu pertama adalah aplikasi siap pakai sudah cukup, dan kami akan mengatakannya.",
            "Sebelum membandingkan penawaran, tulis halaman yang harus diterima setiap pemasok: pembuat brief software gratis kami mengubah enam jawaban singkat menjadi file Word.",
            "Setelah punya tiga nama, nilai sesuai kebutuhan Anda dengan alat perbandingan software kami.",
            "Untuk membandingkan jawabannya berdampingan, pakai template perbandingan vendor kami.",
            "Untuk merencanakan oven dan produksi per jam, coba template jadwal produksi Excel kami.",
          ],
        },
      ],
      faq: [
        {
          q: "Sebaiknya pindah dari Excel ke Airtable atau ke sistem custom?",
          a: "Pindah ke tool no-code seperti Airtable jika proses Anda masih berubah dan dipakai tim kecil. Pilih sistem custom jika data yang sama diketik dua kali, otomatisasi gagal tanpa ada yang sadar, atau tim di lapangan tidak bisa memakainya di ponsel.",
        },
        {
          q: "Kapan aplikasi siap pakai menjadi pilihan yang lebih baik?",
          a: "Ketika pekerjaannya sama di setiap bisnis seperti milik Anda, misalnya akuntansi atau penggajian. Uji aplikasinya dengan satu minggu kerja yang nyata. Jika tim bisa menyelesaikan setiap langkah tanpa kembali ke Excel, aplikasinya cocok.",
        },
        {
          q: "Apa tanda bahwa tool no-code sudah tidak cukup?",
          a: "Data diketik di dua tempat, otomatisasi rusak diam-diam, hanya satu orang yang paham cara semuanya dirangkai, layar yang tidak nyaman di ponsel, tidak bisa menampilkan hal berbeda untuk orang berbeda, dan tagihan yang naik setiap menambah pengguna.",
        },
        {
          q: "Apakah semua tool harus diganti jika kami membangun sistem custom?",
          a: "Tidak. Versi pertama yang baik mempertahankan tool yang sudah berjalan, seperti tool akuntansi dan layanan pembayaran Anda, lalu terhubung dengannya. Yang diganti hanya pekerjaan di mana tim Anda menyalin data dengan tangan.",
        },
        {
          q: "Apakah PRIONATION bisa bekerja dengan tool no-code yang sudah kami pakai?",
          a: "Ya. Kami bekerja dengan Google Sheets, Airtable, Notion, Stripe, Slack, dan WhatsApp. Sistem baru bisa membaca dari tool itu, mengirim data ke sana, atau menggantinya selangkah demi selangkah.",
        },
        {
          q: "Bagaimana cara mengetahui pilihan mana yang cocok untuk kami?",
          a: "Blueprint Sprint selama dua minggu seharga €300 memetakan masalah, data, dan tool Anda dan berakhir dengan demo yang berfungsi. Blueprint, roadmap, dan demo tetap milik Anda, dan jika aplikasi siap pakai sudah cukup, kami akan mengatakannya.",
        },
      ],
    },
  },

  showcases: {
    epidom: {
      navLabel: "Epidom",
      seoTitle: "Aplikasi kasir kafe dan restoran: dipakai 12 outlet setiap hari · PRIONATION",
      metaDescription:
        "Berawal dari spreadsheet satu kafe yang terus rusak, kini Epidom dipakai setiap hari oleh 12 kafe, toko roti, dan restoran di Prancis dan Indonesia: kasir, stok, staf.",
      badge: "Showcase · 🇫🇷 Prancis · F&B · Produk kami",
      tldr: "Epidom adalah produk milik PRIONATION sendiri, bukan proyek klien: sistem serba ada untuk kafe, restoran, dan toko roti yang dimulai dari halaman pemesanan gratis dan bisa berkembang menjadi POS web, layar dapur, stok, penjadwalan staf, dan laporan keuangan. Tim kami membangunnya dan menjalankannya di produksi — 44 rilis antara pertengahan Oktober dan akhir November 2026 saja — dan sejak November 2026 pemilik usaha bisa menghubungkannya ke Claude miliknya sendiri lalu bertanya tentang penjualan, stok, staf, dan keuangan dengan bahasa sehari-hari.",
      h1: "Cara kami membangun POS yang dipakai 12 kafe dan restoran setiap hari",
      intro: [
        "Epidom adalah produk yang dibangun dan dioperasikan PRIONATION untuk dirinya sendiri. Pintu masuknya saat ini adalah halaman pemesanan publik gratis untuk bisnis makanan dan minuman — satu tautan yang menggantikan halaman link-in-bio, menu PDF, dan pemesanan lewat WhatsApp — dan di baliknya ada sistem operasional lengkap: POS web yang tetap bisa berjualan saat offline, layar dapur dan layar pelanggan, stok hingga level resep, jadwal staf dengan absensi, dan laporan keuangan lintas outlet. Epidom sudah live di epidom.fr, pertama untuk Prancis, lalu Indonesia, dan sejak November 2026 juga dalam bahasa Thai.",
        "Karena Epidom milik kami sendiri, halaman ini bukan profil klien. Halaman ini dimulai dengan masalahnya, apa yang kami bangun, dan hasilnya, lalu menunjukkan apa yang dibutuhkan untuk merilis dan mengoperasikan produk produksi dari ujung ke ujung: arsitekturnya, di mana AI berperan, pekerjaan kepatuhan, dan apa yang sengaja tidak dibangun.",
      ],
      quote: {
        text: "Saya memulai Epidom dengan satu kafe dan satu spreadsheet yang rusak. Tim Darwin mengubahnya menjadi POS yang dipakai 12 kafe, toko roti, dan restoran setiap hari.",
        name: "Evan Cao",
        role: "Pendiri Epidom, Chief Revenue Officer PRIONATION",
      },
      sections: [
        {
          h2: "Masalahnya",
          body: [
            "Satu kafe, satu spreadsheet. Pesanan, stok, dan jam kerja staf diketik manual, dan spreadsheet itu terus rusak.",
          ],
        },
        {
          h2: "Yang kami bangun",
          body: [
            "Sistem POS, stok, dan staf yang berjalan di browser pada perangkat apa pun. Sistem ini tetap berfungsi saat offline, dan datanya dicadangkan setiap hari.",
          ],
        },
        {
          h2: "Hasilnya",
          body: [
            "12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakainya setiap hari.",
          ],
        },
        {
          h2: "Apa itu Epidom",
          body: [
            "Epidom dijual sebagai tangga, bukan sebagai satu paket besar. Tingkat gratisnya adalah storefront: halaman di epidom.fr/@nama dengan menu, foto, jam buka, tautan, dan kode QR yang bisa dicetak. Paket POS menambahkan pemesanan dari halaman itu, kasir, antrean pesanan, layar dapur, meja, struk, dan layar untuk pelanggan. Paket Operations menambahkan produk, bahan, resep dan pemasok, pergerakan stok, penjadwalan staf, serta laporan keuangan, untuk hingga tiga outlet. Di atas itu, Enterprise adalah layanan: grup dengan empat outlet atau lebih, atau bisnis yang ingin sistemnya sendiri dibangun, cakupannya disusun bersama tim PRIONATION.",
            "Setiap lapisan menggantikan pekerjaan yang sudah dilakukan merchant secara manual. Storefront menggantikan link-in-bio yang tercecer dan menu PDF; POS menggantikan buku catatan dan kalkulator; Operations menggantikan spreadsheet tempat seseorang menghitung berapa sebenarnya biaya sebuah hidangan. Dokumentasi produknya sendiri menyebutkan pemicu untuk setiap upgrade — kasir yang baru direkrut, shift kedua, outlet kedua, biaya bahan yang mulai terasa berat — sehingga harganya mengikuti operasinya, bukan daftar fitur.",
          ],
        },
        {
          h2: "Satu pesanan, dari ponsel pelanggan sampai ke margin",
          body: [
            "Inti Epidom adalah satu alur pesanan. Pelanggan memesan dari storefront di ponselnya dan membayar di kasir; pesanan masuk ke antrean yang sama dengan penjualan untuk pelanggan yang datang langsung dan diinput di mesin kasir, diteruskan ke layar dapur per bagian, dan ditandai sudah diantar saat keluar dari meja saji dapur. Pesanan dari aplikasi pesan-antar juga bisa masuk ke antrean itu: Epidom membaca email pesanan dari agregator dengan model bahasa dan menandai setiap pesanan dengan salurannya. Itu versi pertama; integrasi langsung dengan mitra belum dibangun.",
            "Saat pesanan diantar, stok dipotong di dalam satu transaksi basis data serializable. Setiap produk menyatakan cara stoknya dikelola: croissant yang dipanggang per batch mengambil dari saldo yang dihitung, latte yang dibuat sesuai pesanan memecah resepnya menjadi susu, kopi, dan gelas, dan sebagian item sama sekali tidak dilacak. Setiap unit bergerak melalui satu buku besar — pembelian, produksi, penjualan, penyesuaian, limbah, retur — yang ditandai dengan pesanan atau batch penyebabnya, dan proses setiap malam merekonsiliasi saldo sehingga selisih tertangkap sebelum merchant menyadarinya. Laporan keuangan membaca data yang sama: pendapatan, harga pokok penjualan, dan margin per item, per shift, per metode pembayaran, dan per saluran, dengan komisi aplikasi pesan-antar sudah diperhitungkan.",
          ],
        },
        {
          h2: "Claude sebagai pintu masuk ke data toko",
          body: [
            "Sejak November 2026, pemilik usaha bisa menambahkan Epidom sebagai konektor di Claude miliknya sendiri — di claude.ai, di aplikasi desktop dan seluler, atau di Claude Code — lalu bertanya dengan bahasa sehari-hari bagaimana minggu lalu dibandingkan minggu sebelumnya, apa yang hampir habis, siapa yang bekerja hari Sabtu, atau hidangan mana yang paling menghasilkan. Epidom membuka akses ke toko melalui server Model Context Protocol (MCP), dan AI-nya berjalan di paket Claude milik pemilik sendiri, bukan di paket kami. Konektor ini masih dalam tahap beta.",
            "Akses adalah bagian tersulit, jadi bagian itulah yang dirancang pertama. Saat seseorang menghubungkan akunnya, Epidom menanyakan apa yang boleh dilakukan Claude: membaca adalah bawaan dan tersedia dengan paket Operations; perubahan — item menu, penyesuaian stok dan limbah, pesanan ke pemasok, jadwal staf, pengeluaran, dan pelanggan — membutuhkan paket Enterprise dan centang yang eksplisit. Staf yang terhubung hanya melihat apa yang diizinkan oleh akses mereka sendiri di toko itu. Setiap perubahan menu bisa dipratinjau sebelum dibuat, hingga 50 item berubah sekaligus atau tidak sama sekali, dan setiap perubahan disimpan bersama kondisi sebelumnya, sehingga bisa dibatalkan selama 30 hari — dan pembatalan ditolak jika ada yang mengubah item yang sama sejak itu. Pembayaran, refund, mesin kasir, dan absensi tetap di aplikasi Epidom, dan setiap perubahan yang dibuat dari Claude muncul di log aktivitas toko.",
          ],
        },
        {
          h2: "Di mana lagi AI berada",
          body: [
            "AI muncul di Epidom di titik tempat merchant biasanya harus menghabiskan satu malam untuk mengetik. Smart import membaca spreadsheet menu atau stok yang berantakan, mengusulkan bagaimana setiap kolom dipetakan ke model data Epidom, dan mengingat koreksi merchant untuk kali berikutnya; ia juga mengenali menu racik sendiri (build-your-own) — dasar, protein, saus — dan mengubahnya menjadi langkah pilihan bernomor.",
            "Tak satu pun fitur ini menulis apa pun dengan sendirinya. Impor adalah usulan yang dikonfirmasi merchant, pesanan aplikasi pesan-antar yang sudah diurai ditandai dengan asalnya, dan Claude bertanya sebelum setiap perubahan. Itulah aturan di seluruh produk: AI mengisi formulir, manusia yang menekan tombolnya.",
          ],
        },
        {
          h2: "Kepatuhan, dan pekerjaan tak mencolok yang menjaganya tetap berjalan",
          body: [
            "Mesin kasir yang dijual di Prancis harus memenuhi undang-undang antipenipuan PPN (pasal 286 kode pajak Prancis). Epidom mencatat setiap penjualan yang dibayar, refund, dan pembatalan dalam jurnal fiskal tempat setiap catatan ditandatangani dan dirantai ke catatan sebelumnya; koreksi selalu berupa catatan baru, tak pernah suntingan. Hari, bulan, dan tahun ditutup menjadi arsip bertanda tangan, seluruh jurnal bisa diverifikasi ulang kapan saja diminta, dan jurnal disimpan selama enam tahun meskipun akunnya ditutup. Atestasi penerbit yang membuktikannya sudah diumumkan tetapi belum tersedia, sehingga halaman ini tidak menyebut mesin kasirnya bersertifikat.",
            "Sisanya adalah pekerjaan operasional yang tak pernah masuk daftar fitur: backup basis data setiap malam dengan alarm yang memantau kebaruan backup, monitor uptime yang ditambahkan setelah gangguan kuota basis data pada 21 November 2026 dan kini memeriksa alur masuk (sign-in) setiap 15 menit, basis data pengembangan terpisah untuk pratinjau, serta log audit untuk tindakan sensitif pemilik dan admin. Epidom berjalan di Next.js 16 dan React 19 dengan PostgreSQL dan Prisma, Better Auth, Stripe untuk langganan, Inngest untuk background job, dan Resend untuk email, di-hosting di Vercel. Ia memiliki lebih dari 600 file uji, dan versi 3.52.0 dirilis pada 22 November 2026.",
          ],
        },
        {
          h2: "Empat bahasa, 156 mata uang, satu basis kode",
          body: [
            "Pasar Epidom adalah Prancis lebih dulu dan Indonesia kedua, dan sejak 22 November 2026 ia juga berbahasa Thai. Setiap layar, email, dan pesan galat tersedia dalam bahasa Prancis, Indonesia, Thai, dan Inggris, dan sebuah uji menggagalkan build ketika sebuah teks ada dalam satu bahasa tetapi tidak di bahasa lain, atau ketika sebuah placeholder hilang dalam terjemahan. Harga disimpan dalam mata uang dasar dan ditampilkan dalam salah satu dari 156 mata uang ISO; outlet yang berjualan dalam mata uang berbeda dilaporkan berdampingan dan tak pernah dijumlahkan.",
            "Sebagian bug lokalisasi tersulit justru bersifat fisik, bukan linguistik. Printer struk termal tak bisa mencetak huruf Thai sebagai teks, sehingga nama toko dan item berbahasa Thai tercetak sebagai tanda tanya; kini setiap printer punya sakelar opsional yang mencetak teks non-Latin sebagai gambar, nonaktif secara bawaan sampai merchant menjalankan cetak uji. Mesin kasirnya sendiri bekerja offline — penjualan diantrekan di perangkat dan disinkronkan saat jaringan kembali — karena toko yang kehilangan koneksi tetap punya pelanggan di depan kasir.",
          ],
        },
        {
          h2: "Apa yang sengaja tidak dibangun",
          body: [
            "Beberapa hal sengaja ditinggalkan. Pembayaran kartu online di storefront sudah dibangun tetapi dinonaktifkan: pelanggan memesan dari ponselnya dan membayar di kasir, sehingga penanganan uang tetap di satu tempat selagi alur pesanannya membuktikan diri. Integrasi langsung dengan aplikasi pesan-antar belum dibangun — pesanan dari sana masuk lewat penguraian email — dan domain kustom serta storefront white-label masih ada di daftar.",
            "Konektor Claude tidak bisa menerima pembayaran, menerbitkan refund, menjalankan mesin kasir, atau mencatat absensi siapa pun, dan belum bisa membuat grafik. Batasan itu dituliskan di produknya sendiri, di halaman pengaturan konektor, alih-alih dibiarkan untuk ditemukan sendiri oleh merchant. Polanya sama di seluruh Epidom: rilis versi yang sempit dan dapat diperiksa lebih dulu, lalu perluas begitu toko-toko nyata sudah memakainya.",
          ],
        },
        {
          h2: "Pelajaran yang dapat dialihkan",
          body: [
            "Menjalankan produk sendiri mengubah cara kami membangun untuk klien. Setiap proyek yang dicakup PRIONATION mendapat manfaat dari masalah yang harganya sudah dibayar di Epidom: penjualan yang harus bertahan saat koneksi putus, stok yang harus cocok dengan kasir, jurnal yang diwajibkan hukum pajak, empat bahasa yang dijaga tetap selaras, dan AI yang menyentuh data bisnis nyata tanpa dipercaya secara buta.",
            "Pelajaran khusus dari konektor Claude adalah bahwa pekerjaan yang menarik bukanlah modelnya. Pekerjaan itu ada pada model izin, pratinjau, pembatalan, dan jejak audit di sekelilingnya. AI yang bisa mengubah menu hanya berguna jika pemiliknya bisa melihat apa yang akan dilakukannya, menolaknya, dan menariknya kembali. Panduan kami tentang aplikasi kasir dan stok untuk kafe mengubahnya menjadi daftar yang bisa dipakai pemilik mana pun.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah Epidom klien PRIONATION?",
          a: "Bukan. Epidom adalah produk milik PRIONATION sendiri: tim kami membangunnya dan menjalankannya di produksi di epidom.fr. Ia tampil di sini sebagai showcase pekerjaan kami, bukan sebagai hasil klien.",
        },
        {
          q: "Apa yang dilakukan Epidom?",
          a: "Epidom adalah sistem serba ada untuk kafe, restoran, dan toko roti: halaman pemesanan gratis dengan kode QR, POS web dengan layar dapur dan layar pelanggan yang tetap berfungsi saat offline, stok hingga level resep, penjadwalan staf dengan absensi, dan laporan keuangan lintas outlet.",
        },
        {
          q: "Apa itu konektor Claude Epidom?",
          a: "Server MCP yang memungkinkan pemilik usaha menambahkan Epidom ke Claude miliknya sendiri dan bertanya tentang penjualan, stok, staf, dan keuangan dengan bahasa sehari-hari. Akses baca tersedia dengan paket Operations; perubahan membutuhkan paket Enterprise, dipratinjau lebih dulu, dan perubahan menu bisa dibatalkan selama 30 hari. Konektor ini masih dalam tahap beta.",
        },
        {
          q: "Bahasa dan pasar apa saja yang didukung Epidom?",
          a: "Prancis lebih dulu, lalu Indonesia, dan Thailand sejak November 2026. Produknya tersedia dalam bahasa Prancis, Indonesia, Thai, dan Inggris, dan harga bisa ditampilkan dalam 156 mata uang.",
        },
        {
          q: "Apakah mesin kasir Epidom memenuhi aturan antipenipuan PPN Prancis?",
          a: "Mesin kasir Epidom menyimpan jurnal fiskal yang diwajibkan pasal 286 kode pajak Prancis: catatan yang ditandatangani dan dirantai, penutupan bertanda tangan untuk setiap hari, bulan, dan tahun, serta penyimpanan selama enam tahun. Atestasi penerbit sudah diumumkan tetapi belum tersedia, sehingga sertifikasi tidak diklaim di sini.",
        },
        {
          q: "Di mana angka pemakaiannya?",
          a: "12 kafe, toko roti, dan restoran di Prancis dan Indonesia memakai Epidom setiap hari. Angka penggunaan lainnya akan ditambahkan setelah bisa diverifikasi.",
        },
        {
          q: "Bagaimana build serupa dimulai untuk bisnis saya?",
          a: "Dengan Blueprint Sprint dua minggu seharga €300: blueprint, roadmap, dan demo yang berfungsi sebelum membangun sesuatu yang lebih besar. Grup dengan empat outlet atau lebih, atau bisnis yang membutuhkan sistemnya sendiri, juga bisa memulai dari paket Enterprise Epidom, yang dirancang bersama tim PRIONATION.",
        },
      ],
    },

    expeditop: {
      navLabel: "Expeditop",
      seoTitle: "Pindah dari Airtable dan n8n: platform sendiri marketplace logistik · PRIONATION",
      metaDescription:
        "Marketplace transportasi di Prancis pindah dari Airtable dan n8n ke platform sendiri: pembayaran Stripe, formulir berbantuan AI, sekitar 70 pembaruan (Sep–Nov 2026).",
      badge: "Showcase · 🇫🇷 Prancis · Logistik",
      tldr: "Satu grup logistik Prancis menjalankan dua merek. Expedion mengirim lot yang dimenangkan di lelang sampai ke pintu pembeli. Expeditop — bernama Expeditoo hingga November 2026 — adalah marketplace transportasi tempat siapa pun bisa memasang permintaan untuk sebuah barang, perabot, atau pindahan rumah lalu pengangkut terverifikasi mengirim tawaran, sekaligus tempat pekerjaan lelang grup yang sudah dibayar diteruskan ketika pengemudi grup sendiri tak bisa mengambilnya. PRIONATION membangun keduanya di atas satu basis data: model LLM berkemampuan vision membaca faktur lelang, layanan penetapan harga bersama membuat penawaran harganya, pekerjaan yang sudah dibayar tetapi belum punya pengemudi setelah 48 jam otomatis dipasang ke marketplace, dan model kedua mengubah permintaan satu kalimat menjadi formulir yang sudah terisi.",
      h1: "Dari Airtable dan n8n ke platform sendiri, dengan sekitar 70 pembaruan dalam 2 bulan",
      intro: [
        "Expedion dan Expeditop milik grup Prancis yang sama. Expedion adalah sisi lelang: seseorang yang baru saja memenangkan lot di balai lelang mengirim faktur lelangnya (bordereau d'adjudication), mendapat harga pengiriman tetap, membayar online, dan mengikuti pengirimannya. Expeditop adalah sisi terbuka: marketplace web di expeditop.fr tempat siapa pun menjelaskan apa yang perlu dipindahkan, di Prancis maupun di luar negeri, dan pengangkut terverifikasi mengirim harganya. Platform ini bernama Expeditoo hingga 20 November 2026, ketika namanya diganti dan dipindahkan ke domainnya sendiri.",
        "PRIONATION membangun kedua produk — aplikasi Expedion dengan Flutter dan platform Expeditop dengan Next.js — beserta integrasi di antara keduanya. Halaman ini membahas bagaimana keduanya berbagi satu sistem, di mana AI sebenarnya berada di dalamnya, dan apa yang sengaja ditinggalkan. Hasil bisnis akan dipublikasikan begitu klien telah mengukurnya.",
      ],
      quote: {
        text: "Kami pindah dari Airtable dan n8n ke platform kami sendiri. Tim Darwin merilis sekitar 70 pembaruan dalam 2 bulan.",
        name: "Nicolas Rémy",
        role: "Expeditop",
      },
      sections: [
        {
          h2: "Masalahnya",
          body: [
            "Marketplace transportasi di Prancis yang berjalan di atas Airtable dan n8n. Sistemnya berfungsi, tetapi lambat diubah dan sulit dikembangkan.",
          ],
        },
        {
          h2: "Yang kami bangun",
          body: [
            "Platformnya sendiri, dengan pembayaran Stripe dan formulir permintaan berbantuan AI.",
          ],
        },
        {
          h2: "Hasilnya",
          body: [
            "Sekitar 70 pembaruan dirilis antara 23 September dan 26 November 2026.",
          ],
        },
        {
          h2: "Dua bisnis, satu pengiriman",
          body: [
            "Pembeli lelang menginginkan satu harga tetap, pengambilan sebelum biaya penyimpanan di balai lelang mulai berjalan, asuransi opsional untuk lotnya, dan satu tempat untuk mengikuti pengiriman. Seseorang yang memindahkan sofa ke ujung lain negeri ingin menjelaskannya sekali saja lalu membandingkan harga. Pengangkut menginginkan brief yang jelas, harga yang adil untuk perjalanannya, dan pembayaran yang terjamin. Expedion melayani yang pertama; Expeditop melayani dua lainnya.",
            "Pengemudi grup sendiri menangani apa yang mereka sanggupi. Bagian sulitnya adalah limpahannya: ketika armada penuh atau perjalanannya bersifat khusus, pekerjaan itu harus cepat sampai ke pengangkut luar — tanpa ada yang mengetik ulang pesanan, menghitung ulang penawaran harganya, atau kehilangan jejak di mana lot itu berada.",
          ],
        },
        {
          h2: "Membaca faktur lelang dengan model vision",
          body: [
            "Langkah yang paling lambat dikerjakan manual adalah yang pertama: memahami apa yang dibeli, di mana letaknya, dan barang apa itu dari PDF atau foto ponsel faktur lelang. Expedion mengirim dokumen itu ke model LLM berkemampuan vision — GPT-4.1 dari OpenAI pada temperature 0, dibatasi pada skema JSON yang ketat — dengan Gemini sebagai penyedia cadangan. Pembeli lalu meninjau detail hasil ekstraksi di layar konfirmasi sebelum penawaran harga apa pun dibuat.",
            "Model juga melaporkan tingkat keyakinannya sendiri. Di bawah ambang yang tetap, unggahan diperlakukan sebagai bukan faktur lelang sama sekali dan pembeli diminta mengirim dokumen yang benar. Jika layanan ekstraksi tak tersedia, permintaan tetap diteruskan dengan pemberitahuan dan slip lelangnya diperiksa oleh seseorang — gangguan hanya memperlambat funnel, bukan menutupnya.",
          ],
        },
        {
          h2: "Menjelaskan permintaan dalam satu kalimat",
          body: [
            "Permintaan yang dipasang langsung di Expeditop dimulai dengan model kedua yang lebih kecil. Di bagian atas formulir permintaan, pelanggan yang sudah masuk ke akunnya mengetik atau mendiktekan apa yang perlu dipindahkan — « un canapé 3 places de Lyon à Bordeaux » (sofa tiga dudukan dari Lyon ke Bordeaux) — dan sebuah model OpenAI (gpt-4o-mini, dengan dikte yang ditranskripsi oleh gpt-4o-mini-transcribe) menampilkan apa yang dipahaminya: barangnya, perkiraan ukuran dan berat, kota-kotanya, dan tanggalnya. Jika ada yang kurang, model menanyakannya, dan jawabannya ditambahkan ke apa yang sudah disampaikan.",
            "Asisten ini tak pernah memasang apa pun. Ia mengisi formulir; pelanggan memeriksa setiap langkah — tanggal, alamat, anggaran — lalu menekan tombol publikasi, dan ukuran serta beratnya adalah perkiraan yang bisa mereka koreksi. Pemberitahuan privasi menyebutkan bahwa teks atau dikte dibaca oleh layanan AI. Bentuknya sama dengan pembaca faktur: model mengerjakan transkripsinya, manusia tetap memegang keputusannya.",
          ],
        },
        {
          h2: "Satu basis data, satu harga, satu alur pelacakan",
          body: [
            "Kedua produk berjalan di atas basis data PostgreSQL yang sama. Penawaran harga Expedion dan listing Expeditop yang mungkin lahir darinya adalah catatan yang saling terhubung, bukan dua salinan yang dijaga tetap sinkron — keputusan arsitektur yang menjadi fondasinya, karena mengeskalasi pekerjaan lintas dua basis data akan menjadi transaksi terdistribusi yang tinggal menunggu gagal. Sebelumnya Expedion berjalan di Airtable; 4.656 penawaran harga yang sudah ada dimigrasikan ke basis data bersama pada September 2026.",
            "Harga pun berasal dari satu tempat: penawaran harga otomatis Expedion memakai ulang layanan penetapan harga Expeditop, sehingga kedua produk tak mungkin memberi harga berbeda untuk perjalanan yang sama. Dan ketika pengangkut luar mengambil sebuah pekerjaan, pembaruan statusnya ditulis kembali ke Expedion, sehingga pembeli mengikuti satu alur pengiriman, baik pengemudinya berasal dari armada grup maupun dari marketplace.",
          ],
        },
        {
          h2: "Eskalasi tanpa dispatcher",
          body: [
            "Ketika pembeli membayar, penawaran harganya diberi tenggat 48 jam ke depan. Setiap sepuluh menit, sebuah proses terjadwal mencari penawaran harga yang sudah dibayar tetapi masih belum punya pengangkut setelah tenggat itu, lalu memasang masing-masing ke Expeditop sebagai listing yang membawa referensi Expedion-nya. Operator juga bisa mengeskalasi pekerjaan secara manual dari konsol admin, di samping menugaskan pengemudi, menetapkan ulang harga penawaran, atau mengelola penyimpanan.",
            "Di Expeditop, pengangkut mengirim tawaran berisi harga, slot waktu, dan kendaraan. Operator menentukan pemenang untuk pekerjaan Expedion yang dieskalasi; pada permintaan yang dipasang langsung, pelanggan yang memilih — tawaran termurah tidak otomatis menang — dan bisa mengusulkan harga lain. Pengemudi ada dua jenis: pengemudi internal, yang ditugaskan ke perjalanan dan tak pernah melihat harga, dan pengangkut luar, yang mengirim tawaran dan dibayar. Seseorang menyetujui setiap pengemudi sebelum mereka mulai bekerja, dan pengangkut mengirim nomor registrasi perusahaan, sertifikat asuransi, izin transportasi, kartu identitas, dan data rekening bank; sejak November 2026 perusahaan yang terdaftar di luar Prancis juga bisa mendaftar.",
          ],
        },
        {
          h2: "Uang hanya berpindah atas keputusan manusia",
          body: [
            "Di Expedion, pembayaran berjalan melalui Stripe Checkout, dan server mengonfirmasi setiap sesi ke Stripe sebelum melaporkan pembayaran ke Expeditop. Pada permintaan yang dipasang langsung, tak ada yang ditagih sampai pelanggan menerima sebuah tawaran; pembayaran diambil pada saat itu, dan pekerjaan yang dibatalkan sebelum pengambilan dikembalikan dananya. Di sisi pengangkut, Expeditop mengambil komisi 10% dan mengkreditkan sisanya ke saldo pengangkut. Pengangkut bisa meminta penarikan mulai dari €20; operator melakukan transfer bank dan mencatat referensinya.",
            "Aturan terakhir itu disengaja. Pencairan dana otomatis sudah dibangun tetapi dinonaktifkan: mengaktifkannya berarti memilih jalur pembayaran dan kerangka hukum untuk membayar pengemudi, pertanyaan yang menjadi ranah pengacara klien. Sampai saat itu, langkah manual dengan referensi tercatat memang lebih lambat, tetapi setiap pencairan punya seseorang dan referensi bank di baliknya.",
          ],
        },
        {
          h2: "Rekayasa yang tahan di produksi",
          body: [
            "Expeditop berjalan di Next.js dengan Drizzle dan PostgreSQL di Neon, Better Auth, Stripe, Cloudflare R2 untuk dokumen, dan Resend untuk email, di-hosting di Vercel; dashboard operator diperbarui dari sinyal Ably alih-alih polling. Expedion adalah aplikasi Flutter yang masuk melalui layanan autentikasi yang sama dengan bearer token — aplikasi native tak punya cookie jar browser — dan mempertahankan fallback Firebase yang terbatas agar akun yang dibuat sebelum migrasi tetap berfungsi.",
            "Platform ini diuji dengan Vitest dan Playwright, dengan 3.541 uji unit lolos pada eksekusi lengkap terakhir yang tercatat, dan Expeditop berjalan di produksi pada versi 2.98.0. Sejak November 2026 setiap perubahan dijalankan lebih dulu di situs uji terpisah, lalu sampai ke produksi melalui peluncuran bergerbang yang menerapkan migrasi basis datanya sendiri. Kendala kecil membentuk keputusan nyata: unggahan dibatasi 3 MB agar tetap di bawah batas ukuran body hosting, foto HEIC ditolak karena API vision menolaknya, dan pemindaian eskalasi berjalan di GitHub Actions karena paket hosting membatasi tugas terjadwal.",
          ],
        },
        {
          h2: "Apa yang sengaja tidak dibangun",
          body: [
            "Expeditop dimulai pada 2025 sebagai marketplace yang lebih luas yang juga melelang barang. Pembangunan ulang 2026 membuang itu: tak ada lelang barang, hanya lelang terbalik untuk jasa transportasi, tempat pengangkut bersaing soal harga. API pelacakan pengangkut, integrasi balai lelang, dan aplikasi iOS native untuk pengangkut ditunda untuk nanti, dan meskipun lokasi pengambilan atau pengiriman kini bisa di mana saja di dunia, dokumen kepabeanan tidak ditangani.",
            "Beberapa pertanyaan sengaja dibiarkan terbuka: pembagian komisi atas pekerjaan yang dieskalasi, vendor untuk asuransi dan pemeriksaan identitas, serta pencocokan rute otomatis. Pengangkut bisa mendeklarasikan perjalanan yang memang sudah mereka lakukan, mencari di papan pekerjaan di sepanjang sebuah rute, dan merencanakan perjalanan multi-perhentian beserta jarak dan waktu tempuhnya, tetapi platform tidak mencocokkan pekerjaan dengan rute secara otomatis — sistem tawaran adalah produknya, rute membuatnya lebih efisien kemudian. Dan aplikasi Expedion yang dibangun ulang, yang tak lagi bergantung pada Airtable atau n8n untuk alur apa pun, belum di-deploy untuk menggantikan aplikasi klien yang sekarang.",
          ],
        },
        {
          h2: "Pelajaran yang dapat dialihkan",
          body: [
            "Dua produk yang melayani dua sisi dari transaksi yang sama sebaiknya berbagi satu tulang punggung, bukan sekadar sebuah integrasi. Di sini tulang punggungnya adalah satu catatan penawaran harga, satu layanan penetapan harga, dan satu alur pelacakan; aplikasi pembeli, marketplace, dan konsol operator adalah tampilan di atasnya.",
            "AI ditempatkan di titik tempat seseorang sebelumnya melakukan transkripsi yang lambat dan rawan kesalahan — faktur lelang, atau deskripsi sofa dari seorang pelanggan. Ia melaporkan apa yang dipahaminya, seseorang mengonfirmasinya, dan funnel tetap berjalan ketika ia gagal. Itu biasanya bentuk yang tepat untuk fitur AI pertama di bisnis operasional: sempit, dapat diperiksa, dan tak pernah sendirian di jalur kritis. Versi umumnya kami tulis sebagai panduan: apa yang harus ditangani software pengiriman, dan apa yang diserahkan ke tool khusus.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang dibangun PRIONATION untuk Expedion dan Expeditop?",
          a: "Kedua produk beserta penghubung di antaranya: aplikasi pembeli Expedion (Flutter), yang membaca faktur lelang, memberi penawaran harga tetap, dan melacak pengiriman; marketplace Expeditop (Next.js), tempat pelanggan memasang permintaan transportasi dan pengangkut terverifikasi mengirim tawaran, termasuk untuk pekerjaan Expedion yang dieskalasi; dan konsol operator yang menjalankan keduanya.",
        },
        {
          q: "Bagaimana pembacaan faktur lelang bekerja?",
          a: "Model LLM berkemampuan vision (GPT-4.1, dengan Gemini sebagai cadangan) mengekstrak detail lot dan pengambilan ke dalam skema JSON yang ketat beserta skor keyakinan. Pembeli mengonfirmasi detailnya; unggahan dengan keyakinan rendah ditolak karena dianggap bukan faktur lelang, dan jika layanannya mati, seseorang memeriksa slip lelangnya.",
        },
        {
          q: "Apa yang dilakukan asisten permintaan?",
          a: "Pelanggan menjelaskan pekerjaannya dalam satu kalimat, diketik atau didiktekan, dan sebuah model OpenAI mengisi formulir permintaan: barangnya, perkiraan ukuran dan berat, kota-kotanya, dan tanggalnya. Ia menanyakan apa yang kurang dan tak pernah memasang apa pun dengan sendirinya; pelanggan memeriksa setiap langkah lalu memublikasikannya.",
        },
        {
          q: "Kapan sebuah pekerjaan diteruskan ke pengangkut luar?",
          a: "Ketika penawaran harga Expedion yang sudah dibayar masih belum punya pengemudi 48 jam setelah pembayaran, atau ketika operator mengeskalasinya. Pemindaian terjadwal memasangnya ke Expeditop secara otomatis, dan pembaruan status dari pengangkut ditulis kembali ke pelacakan pembeli.",
        },
        {
          q: "Apakah Expeditop platform yang sama dengan Expeditoo?",
          a: "Ya. Platform ini bernama Expeditoo hingga 20 November 2026, ketika namanya diganti menjadi Expeditop dan dipindahkan ke www.expeditop.fr. Akun, pekerjaan, dan tawaran terbawa tanpa perubahan.",
        },
        {
          q: "Apakah Expedion dan Expeditop perusahaan yang terpisah?",
          a: "Tidak. Kedua merek milik grup logistik Prancis yang sama: Expedion adalah pintu masuk bagi pembeli lelang, dan Expeditop adalah marketplace transportasi terbuka sekaligus jaringan pengangkut milik grup.",
        },
        {
          q: "Di mana metrik bisnisnya?",
          a: "Belum dipublikasikan. Yang terdokumentasi ada di sisi rekayasa: 4.656 penawaran harga yang sudah ada dimigrasikan ke basis data bersama, 3.541 uji unit lolos pada eksekusi lengkap terakhir yang tercatat, dan Expeditop berjalan di produksi pada versi 2.98.0. Hasil operasional akan ditambahkan begitu klien telah mengukurnya.",
        },
      ],
    },
    "the-lead-agent": {
      navLabel: "The Lead Agent",
      seoTitle: "Otomasi lead properti: studi kasus The Lead Agent · PRIONATION",
      metaDescription:
        "Platform yang mengotomatiskan generasi lead dan penjadwalan janji untuk agen properti Australia, dan cara mengetahui apakah pipeline Anda punya hambatan yang sama.",
      badge: "Showcase · 🇦🇺 Australia · Real estate",
      tldr: "The Lead Agent, operasi real estate Australia, menjalankan generasi lead dan penjadwalan janji lewat pekerjaan pipeline manual yang membatasi berapa banyak agen yang bisa didukung. PRIONATION membangun platform produksi yang mengotomatiskan pipeline. Halaman ini memprofilkan proyek dan pelajaran bagi operator yang digerakkan penjualan.",
      h1: "The Lead Agent: mengotomatiskan pipeline lead real estate",
      intro: [
        "The Lead Agent adalah operasi real estate Australia yang pertumbuhannya dibatasi oleh pekerjaan manual menghasilkan, mengkualifikasi, dan menjadwalkan lead. Dalam bisnis yang digerakkan penjualan, pekerjaan pipeline ini sekaligus esensial dan hal pertama yang gagal menskala.",
        "Halaman ini memprofilkan proyek: hambatan, build, dan pelajaran yang dapat dialihkan bagi operator mana pun yang pertumbuhannya dibatasi manajemen pipeline manual. Hasil terkuantifikasi dipublikasikan setelah difinalkan.",
      ],
      sections: [
        {
          h2: "Hambatan",
          body: [
            "Generasi lead dan penjadwalan janji yang dikerjakan manual punya plafon keras: tiap agen tambahan melipatgandakan koordinasi manual, dan kualitas merosot persis saat volume naik. Kendalanya bukan usaha — melainkan pipeline tak menskala tanpa sistem untuk menjalankannya.",
            "Bagi The Lead Agent, hambatannya pipeline manual ini, yang membatasi berapa banyak agen ambisius yang bisa didukung operasi sekaligus.",
          ],
        },
        {
          h2: "Bagaimana PRIONATION membangun",
          body: [
            "Build menargetkan pipeline sebagai operasi, bukan generasi lead sebagai fitur: platform web menghadap klien yang mengotomatiskan manajemen pipeline ujung ke ujung, sehingga koordinasi yang manual menjadi sistematis. Targetnya didefinisikan sebelum build — seperti apa pipeline yang dikelola dengan benar — dan sistemnya dibangun untuk memberikannya.",
            "Ia dikirim sebagai platform produksi yang dimiliki dan dioperasikan klien di seluruh pasar Australia.",
          ],
        },
        {
          h2: "Apa yang berubah",
          body: [
            "Koordinasi pipeline manual diganti platform yang mengotomatiskannya, menaikkan jumlah agen yang bisa didukung operasi tanpa kenaikan kerja manual yang proporsional. Ringkasan proyek publik menggambarkan platform generasi lead dan penjadwalan janji lengkap yang mengotomatiskan manajemen pipeline.",
            "Metrik konversi dan throughput sedang disiapkan untuk publikasi dan akan muncul di sini dan di halaman transparansi.",
          ],
        },
        {
          h2: "Pelajaran yang dapat dialihkan",
          body: [
            "Pelajaran bagi operator yang digerakkan penjualan: hambatannya biasanya pipeline, bukan lead-nya. Menghasilkan lebih banyak lead ke pipeline manual hanya memindahkan hambatan ke hilir. Mengotomatiskan koordinasi — kualifikasi dan penjadwalan — yang benar-benar menaikkan kapasitas.",
            "Dan ada batas yang jujur: sistem menaikkan plafon volume dan konsistensi pipeline, tetapi tak menggantikan pertimbangan agen yang baik. Kemenangannya menghapus koordinasi manual, bukan hubungan manusia.",
          ],
        },
        {
          h2: "Mengapa hambatan ini berulang di real estate",
          body: [
            "Agen properti adalah bisnis relasi yang berjalan di atas pipeline yang tak pernah dilihat sebagian besar operator sebagai sebuah sistem. Sebuah lead masuk — pertanyaan lewat portal, rujukan, panggilan tak terjawab — dan sejak saat itu ia harus dikualifikasi, dicocokkan ke seorang agen, dihubungi selagi masih hangat, dan dikonversi menjadi penilaian atau peninjauan yang terjadwal. Tiap langkah kecil; kegagalannya ialah langkah-langkah itu hidup di kepala, kotak masuk, dan kalender yang terpisah, direkonsiliasi dengan tangan. Pekerjaannya terasa seperti 'sekadar menindaklanjuti', dan justru itulah mengapa ia jarang dianggarkan sebagai infrastruktur sampai ia membatasi pertumbuhan.",
            "Kendalanya berlipat seiring ambisi alih-alih mengendur. Menambah agen tidak membagi beban koordinasi — ia melipatgandakannya, karena tiap agen baru menambah satu kalender lagi untuk direkonsiliasi, satu set lead lagi untuk dirutekan, dan satu definisi lagi yang tak konsisten tentang lead yang 'baik'. Bingkai yang jujur ialah pipeline merosot paling cepat persis saat operasi sedang menang: dorongan pemasaran atau pasar yang kuat menaikkan volume lead, dan lapisan manual yang berhasil di volume rendah menjadi hal yang menjatuhkan percakapan begitu saja.",
            "Itulah mengapa polanya struktural, bukan tanda bisnis yang dikelola buruk. Pipeline manual The Lead Agent adalah cara yang rasional untuk memulai — sampai skala mengubah koordinasi dari tugas menjadi pajak. Sebagian besar operasi yang digerakkan penjualan menabrak tembok yang sama di titik yang sama: saat pertumbuhan bergantung pada orang yang mengingat untuk melakukan hal yang sama secara konsisten, tiap kali, di bawah beban.",
          ],
        },
        {
          h2: "Penalaran teknik di balik build",
          body: [
            "Langkah pertama bukan menulis otomatisasi melainkan memetakan domain — membuat pipeline yang implisit menjadi eksplisit. Apa yang dihitung sebagai lead, kapan ia menjadi terkualifikasi, milik siapa ia, apa arti 'terjadwal', dan apa yang dilakukan operasi ketika dua fakta itu saling bertentangan. Dalam pipeline manual, definisi-definisi ini hidup sebagai kebiasaan, dan kebiasaan berbeda menurut orang dan menurut hari. Menamainya adalah pekerjaan yang tak glamor, dan itulah pekerjaan yang menentukan apakah segala yang dibangun di atasnya layak dipercaya. Anda tidak bisa mengotomatiskan proses yang belum disepakati operasi.",
            "Dari peta itu lahir satu sumber kebenaran. Cacat berulang dalam pipeline penjualan ialah lead yang sama berada di beberapa tempat sekaligus — sebuah spreadsheet, kotak masuk, ingatan seorang agen — dan tak ada salinan yang otoritatif. Memusatkan pipeline ke dalam satu platform menghadap klien berarti tiap tindakan hilir membaca dari dan menulis ke catatan yang sama, sehingga kualifikasi dan penjadwalan berhenti saling menyimpang. Inilah naluri arsitektur yang sama yang diterapkan PRIONATION di seluruh proyeknya: pusatkan kebenaran dulu, karena tiap keputusan berikutnya mewarisi keandalannya dari satu sumber itu.",
            "Platformnya kemudian dibangun menjadi infrastruktur yang dimiliki dan dioperasikan The Lead Agent di seluruh pasar Australia, alih-alih disewakan kembali sebagai layanan. Bagi operasi penjualan, pipeline adalah operasinya — catatan tentang siapa yang sedang bermain dan apa yang dijanjikan. Memilikinya berarti riwayat operasional, logika perutean, dan data tetap bersama bisnis. Sistemnya adalah daya ungkit yang dipegang klien, bukan ketergantungan yang mengubah pipeline itu sendiri menjadi sesuatu yang dipegang vendor.",
          ],
        },
        {
          h2: "Apa yang sengaja tidak dibangun",
          body: [
            "Platform seperti ini mengundang melarnya cakupan ke arah sistem operasi agensi penuh — pelacakan komisi, otomatisasi pemasaran, integrasi portal, valuasi prediktif, aplikasi seluler untuk tiap kemungkinan. Disiplinnya ialah membangun pipeline yang menjadi kendala sebenarnya, lalu berhenti. Hambatannya adalah koordinasi antara sebuah lead dan percakapan yang terjadwal; segala sesuatu di luar busur itu ditinggalkan dengan sengaja, karena jam yang tetap mengubah 'apa yang bisa kita bangun?' menjadi 'apa satu hal bernilai tertinggi yang menghapus kendala?' Keluasan akan mengencerkan build dan menunda satu-satunya hasil yang penting.",
            "Build itu juga tidak mencoba menggantikan pertimbangan agen dengan sebuah model. Sistemnya membakukan dan merutekan; ia tak memutuskan vendor mana yang diambil atau bagaimana menangani negosiasi yang peka. Garisnya ditarik dengan sengaja pada koordinasi, bukan relasi. Mengotomatiskan serah terima yang berulang menaikkan plafon volume dan konsistensi; berpura-pura perangkat lunak bisa memimpin sisi manusia dari penjualan properti akan menghasilkan demo yang mengesankan dan bisnis yang lebih buruk. Menamai apa yang tak akan dilakukan sebuah build sama pentingnya bagi cakupan yang jujur seperti menamai apa yang akan dilakukannya.",
          ],
        },
        {
          h2: "Cara mengetahui apakah pola yang sama berlaku bagi Anda",
          body: [
            "Pertanyaan diagnostiknya bukan 'apakah kita butuh lebih banyak lead?' melainkan 'di mana sebuah lead tersendat?' Jika percakapan hilang antara kedatangan dan penjadwalan — lead dihubungi terlambat, tindak lanjut terlupa, prospek yang sama digarap dua orang atau tak seorang pun — kendalanya adalah pipeline, dan lebih banyak pasokan hanya akan memperdalam tumpukan. Tanda yang andal ialah bulan terbaik Anda untuk volume lead juga bulan terburuk Anda untuk waktu respons: inversi itu berarti lapisan manual, bukan pasar, yang menjadi batasnya.",
            "Tanda kedua ialah ketidaksepakatan definisi. Tanyai tiga orang dalam operasi apa yang membuat sebuah lead terkualifikasi, milik siapa ia, dan kapan ia dihitung terjadwal, dan jika jawabannya berbeda, tak ada satu sumber kebenaran untuk diotomatiskan — yang ada adalah proses yang belum disepakati. Itu prasyarat, bukan diskualifikasi: membuat definisi-definisi itu eksplisit adalah hasil pertama sebuah Diagnostic, dan ia murah diselesaikan di atas kertas dan mahal ditemukan di produksi.",
            "Sinyal-tandingan yang jujur sama bergunanya. Jika kendala sebenarnya memang kekurangan lead, pasar yang berhenti membeli, atau agen yang tak akan memercayai keputusan perutean yang bukan mereka buat, maka mengotomatiskan koordinasi menaikkan plafon yang belum Anda capai. Perangkat lunak adalah daya ungkit pada operasi penjualan yang sehat; ia tak menciptakan permintaan, dan Diagnostic ada sebagian untuk mengatakannya sebelum siapa pun berkomitmen pada sebuah build.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang dibangun PRIONATION untuk The Lead Agent?",
          a: "Platform generasi lead dan penjadwalan janji lengkap — sistem web menghadap klien yang mengotomatiskan manajemen pipeline bagi agen properti yang beroperasi di seluruh Australia.",
        },
        {
          q: "Apa hambatan operasionalnya?",
          a: "Generasi lead dan penjadwalan janji manual yang tak menskala: tiap agen tambahan melipatgandakan koordinasi manual, membatasi berapa banyak yang bisa didukung operasi.",
        },
        {
          q: "Di mana metrik konversi terperinci?",
          a: "Hasil konversi dan throughput sedang disiapkan dan akan dipublikasikan di sini dan di halaman transparansi. Profil ini menjelaskan proyek dan pelajaran yang dapat dialihkan.",
        },
        {
          q: "Apa pelajaran yang dapat dialihkan untuk tim penjualan?",
          a: "Hambatannya biasanya pipeline, bukan lead. Mengotomatiskan kualifikasi dan penjadwalan menaikkan kapasitas; menghasilkan lebih banyak lead ke pipeline manual hanya memindahkan hambatan ke hilir.",
        },
        {
          q: "Apa yang tak bisa diperbaiki otomatisasi di sini?",
          a: "Ia menaikkan plafon volume dan konsistensi pipeline tetapi tak menggantikan pertimbangan agen yang baik. Kemenangannya menghapus koordinasi manual, bukan hubungan manusia.",
        },
        {
          q: "Mengapa mulai dengan memetakan pipeline alih-alih membangun otomatisasi?",
          a: "Karena Anda tidak bisa mengotomatiskan proses yang belum disepakati operasi. Dalam pipeline manual, apa yang dihitung 'terkualifikasi' atau 'terjadwal' hidup sebagai kebiasaan yang berbeda menurut orang dan hari. Memetakan definisi-definisi itu dulu mengubah kebiasaan implisit menjadi proses yang eksplisit dan disepakati — fondasi yang menjadi sandaran keandalan segala yang dibangun di atasnya.",
        },
        {
          q: "Mengapa satu sumber kebenaran penting bagi pipeline penjualan?",
          a: "Cacat berulangnya ialah lead yang sama berada di beberapa tempat — sebuah spreadsheet, kotak masuk, ingatan seorang agen — tanpa salinan yang otoritatif. Memusatkan pipeline sehingga tiap tindakan membaca dan menulis satu catatan menghentikan kualifikasi dan penjadwalan dari saling menyimpang. Tiap keputusan hilir mewarisi keandalannya dari satu sumber itu, itulah mengapa ia lebih dulu.",
        },
        {
          q: "Apa yang sengaja ditinggalkan dari build?",
          a: "Segala sesuatu di luar busur koordinasi antara sebuah lead dan percakapan yang terjadwal — pelacakan komisi, otomatisasi pemasaran, valuasi prediktif, fitur OS agensi yang luas. Jam yang tetap memaksa membangun satu hal bernilai tertinggi yang menghapus kendala, lalu berhenti. Sistemnya juga tak menggantikan pertimbangan agen; garisnya ditarik dengan sengaja pada koordinasi, bukan hubungan manusia.",
        },
        {
          q: "Mengapa memiliki platform penting khusus bagi operasi penjualan?",
          a: "Bagi bisnis penjualan, pipeline adalah operasinya — catatan tentang siapa yang sedang bermain dan apa yang dijanjikan. Memiliki platform berarti riwayat operasional, logika perutean, dan data tetap bersama bisnis alih-alih disewakan kembali. Sistemnya menjadi daya ungkit yang dipegang klien, bukan ketergantungan yang mengubah pipeline itu sendiri menjadi sesuatu yang dipegang vendor.",
        },
      ],
    },
    "serrurier-paris-express": {
      navLabel: "Serrurier Paris Express",
      seoTitle: "Website tukang kunci di Paris: harga terbuka, tanpa ulasan palsu · PRIONATION",
      metaDescription:
        "Situs dwibahasa untuk tukang kunci independen di Paris: tabel harga publik, 68 halaman per bahasa untuk pencarian nyata, dan formulir penawaran yang aman.",
      badge: "Showcase · 🇫🇷 Paris · Layanan lokal",
      tldr: "Dalam layanan kunci darurat, pelanggan lebih takut pada tagihannya ketimbang pada kunci yang rusak. PRIONATION membangun Serrurier Paris Express di sekitar ketakutan itu: tabel harganya publik, setiap harga dikonfirmasi tertulis sebelum pekerjaan dimulai, dan tak ada ulasan yang direka. Situsnya memiliki 68 halaman per bahasa dalam bahasa Prancis dan Inggris, formulir penawaran harga yang langsung mengirim email ke sang artisan, pengecekan kode pos dan lokasi, serta data terstruktur yang bisa dibaca mesin pencari dan asisten AI.",
      h1: "Serrurier Paris Express: situs tukang kunci yang mengedepankan harga",
      intro: [
        "Serrurier Paris Express adalah tukang kunci independen yang bekerja di seluruh Paris dan Île-de-France — artisan yang bekerja langsung, bukan broker lead yang menjual ulang panggilan. Briefnya adalah situs yang mengubah pencarian mendesak seperti “porte claquée” (pintu terbanting dan terkunci), “clé cassée dans la serrure” (kunci patah di dalam lubang kunci), atau “serrurier Paris 11” menjadi panggilan telepon dan permintaan penawaran harga tertulis.",
        "Halaman ini membahas positioning, struktur halaman, cara lead ditangkap dan dilindungi, serta apa yang sengaja dijauhkan dari situs. Angka lead dan trafik akan dipublikasikan begitu pengukuran sudah berjalan.",
      ],
      sections: [
        {
          h2: "Hambatannya: kepercayaan, bukan trafik",
          body: [
            "Orang yang mencari tukang kunci dalam keadaan darurat memutuskan dengan cepat, di bawah tekanan, di bidang yang terkenal dengan tagihan mengejutkan. Jawaban yang biasa — lencana, widget bintang, “termurah di Paris” — justru yang membuat orang curiga. Situs ini harus meraih kepercayaan dengan sesuatu yang bisa diperiksa pelanggan.",
            "Jadi judul utamanya adalah tesisnya: “Serrurier à Paris : le prix d'abord, l'outil ensuite” — harga dulu, perkakas kemudian. Halaman layanan menampilkan harganya, tabel lengkapnya publik di halaman harga, dan teks situsnya mengulang satu janji yang bisa ditepati sang artisan: harga disepakati lewat telepon dan dikonfirmasi tertulis sebelum pekerjaan apa pun dimulai.",
          ],
        },
        {
          h2: "Tabel harga publik yang bisa dipertanggungjawabkan",
          body: [
            "Tabel harga berada di satu file dan memasok setiap halaman yang menampilkan harga, sehingga perubahan cukup dilakukan sekali. Harga disimpan sudah termasuk PPN, angka sebelum pajak diturunkan darinya, dan semuanya dibulatkan ke atas ke puluhan terdekat, tak pernah ke bawah.",
            "Angka-angkanya bermula dari tabel acuan pasar yang diberikan klien, dan digugat ketika tak bisa dipertahankan: harga penguatan pintu €80 yang bertentangan dengan bukti pasar dibuka kembali dan dikoreksi menjadi €1.070 termasuk PPN sebelum peluncuran. Tabel harga hanya menjadi sinyal kepercayaan jika ia lolos dari perbandingan pelanggan.",
          ],
        },
        {
          h2: "68 halaman per bahasa, masing-masing untuk pencarian nyata",
          body: [
            "Situsnya dalam bahasa Prancis dan Inggris, dengan 68 halaman di masing-masing: tujuh layanan (lima untuk rumah tangga, dua untuk bisnis — pengamanan tempat usaha dan kontrak pemeliharaan), lima halaman darurat yang ditulis berdasarkan apa yang benar-benar diketik orang, lima panduan, dan 41 halaman lokasi, ditambah halaman harga, permintaan penawaran, kontak, tentang kami, dan legal.",
            "Halaman lokasi mengikuti struktur hub — 20 arrondissement Paris, tujuh département Île-de-France, dan delapan kota terdekat — dengan referensi lokal yang nyata di tiap halaman alih-alih satu template dengan nama yang ditukar. Enam halaman untuk kota-kota Prancis lainnya secara eksplisit diberi label dilayani melalui jaringan, sehingga situs tak pernah menyiratkan bahwa artisan Paris itu sendiri yang datang ke sana. Halaman di-prerender menjadi HTML statis; satu-satunya kode server adalah endpoint formulir.",
          ],
        },
        {
          h2: "Penangkapan lead yang sampai ke sang artisan",
          body: [
            "Formulir penawaran harga mengirim ke satu route server yang meneruskan permintaan lewat email melalui Resend ke sang artisan, dengan salinan yang dipantau. Email konfirmasi untuk pelanggan baru dikirim setelah salinan untuk tim terkirim, sehingga tak ada yang diberi tahu “permintaan Anda sudah kami terima” padahal tak ada yang menerimanya. Setelah mengirim, pelanggan ditawari WhatsApp sebagai saluran yang lebih cepat — ditawarkan, bukan dipaksakan.",
            "Atas permintaan klien, formulir tidak memakai CAPTCHA; sebagai gantinya ia dilindungi oleh field honeypot tersembunyi, pengecekan same-origin, batas 15 permintaan per menit per alamat IP, dan batas tiga email per jam per penerima. Pengecekan kode pos langsung memberi tahu pengunjung apakah mereka berada di Paris, di Île-de-France, atau di luar zona, dan tombol “gunakan posisi saya” menemukan alamat melalui Géoplateforme milik IGN, layanan pemetaan nasional Prancis; posisinya dipakai sekali dan tidak disimpan.",
          ],
        },
        {
          h2: "Dapat dibaca mesin pencari dan asisten AI",
          body: [
            "Setiap halaman membawa data terstruktur: entitas bisnis Locksmith, setiap layanan beserta harganya sebagai Offer, jawaban FAQ, dan breadcrumb, ditambah sitemap dengan alternatif bahasa Prancis dan Inggris. File robots secara eksplisit mengizinkan crawler AI seperti GPTBot, ClaudeBot, dan PerplexityBot, sehingga asisten yang ditanya berapa biaya tukang kunci di Paris bisa membaca tabel yang sebenarnya.",
            "Apa yang tidak dimasukkan ke data terstruktur sama pentingnya: tak ada AggregateRating dan tak ada markup ulasan, karena belum ada ulasan terverifikasi — dan bagian ulasan di halaman mengatakan persis itu alih-alih mengisi ruangnya.",
          ],
        },
        {
          h2: "Analitik yang menunggu persetujuan",
          body: [
            "Delapan event konversi sudah dipasang — klik panggilan, klik WhatsApp, pengiriman formulir, pencarian lokasi, dan lainnya — dan semuanya baru aktif setelah pengunjung menerima cookie, sesuai aturan CNIL. Tag manager belum terhubung, jadi saat ini belum ada data yang dikumpulkan; begitu terhubung, event-nya sudah siap.",
          ],
        },
        {
          h2: "Apa yang dijauhkan dari situs",
          body: [
            "Tanpa ulasan rekaan, tanpa bintang rating tanpa rating yang mendasarinya, tanpa “termurah di Paris”. Detail legal yang belum diberikan bisnisnya ditampilkan sebagai tertunda alih-alih diisi angka yang tampak masuk akal.",
            "Ketika klien meminta nada anti-penipuan dalam teks pemasaran dilunakkan, panduan-panduannya tetap mempertahankan saran praktis untuk menghindari penipuan tukang kunci. Konten itu ada untuk membantu pembaca, bukan untuk berjualan.",
          ],
        },
        {
          h2: "Pelajaran yang dapat dialihkan",
          body: [
            "Bagi bisnis jasa lokal, hal paling meyakinkan yang bisa ditunjukkan sebuah situs adalah apa yang disembunyikan pesaing. Di sini, itu adalah harga. Mempublikasikannya memaksa sisa sistem untuk jujur: tabelnya harus bisa dipertahankan, penawaran tertulis harus sesuai dengannya, dan formulirnya harus sampai ke orang sungguhan.",
            "Itu juga alasan build dimulai dari konten dan struktur — layanan, keadaan darurat, lokasi, harga — sebelum visual. Halaman yang menjawab satu pertanyaan spesifik adalah halaman ke mana mesin pencari dan asisten AI mengarahkan orang.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang dibangun PRIONATION untuk Serrurier Paris Express?",
          a: "Seluruh situs dalam bahasa Prancis dan Inggris: 68 halaman per bahasa yang mencakup layanan, keadaan darurat, lokasi, dan panduan, tabel harga publik, formulir penawaran harga dengan pengiriman email dan perlindungan spam, pengecekan kode pos dan lokasi, data terstruktur, serta analitik berbasis persetujuan.",
        },
        {
          q: "Mengapa mempublikasikan harga di situs tukang kunci?",
          a: "Karena tagihan mengejutkan adalah ketakutan utama di pasar ini. Tabel publik, yang dikonfirmasi tertulis sebelum pekerjaan apa pun, adalah sinyal kepercayaan yang bisa diperiksa pelanggan — tidak seperti lencana atau rating bintang.",
        },
        {
          q: "Bagaimana permintaan penawaran harga dikirimkan?",
          a: "Sebuah route server mengirim setiap permintaan lewat email ke sang artisan melalui Resend dan baru setelah itu mengonfirmasi penerimaan kepada pelanggan. WhatsApp ditawarkan sesudahnya sebagai saluran yang lebih cepat.",
        },
        {
          q: "Apakah situs ini menampilkan ulasan pelanggan?",
          a: "Belum, dan situsnya menyatakan hal itu. Tak ada ulasan atau rating yang ditampilkan atau diberi markup sampai ada ulasan yang terverifikasi.",
        },
        {
          q: "Di mana hasilnya?",
          a: "Search Console dan tag manager belum terhubung. Angka lead dan trafik akan dipublikasikan di sini begitu sudah diukur.",
        },
      ],
    },
    "glvitr-clean": {
      navLabel: "GLVitr'Clean",
      seoTitle: "Website jasa kebersihan: 224 halaman lokal, hasil kerja nyata · PRIONATION",
      metaDescription:
        "Situs dwibahasa GLVitr'Clean di Essonne: 224 halaman untuk pencarian lokal, foto sebelum-sesudah dari pekerjaan nyata, formulir penawaran, dan klaim pajak yang dicek.",
      badge: "Showcase · 🇫🇷 Essonne · Layanan rumah tangga",
      tldr: "GLVitr'Clean membersihkan jendela, teras, daun jendela, fasad, panel surya, dan rumah di Essonne dan Seine-et-Marne. PRIONATION membangun situsnya sebagai static export dalam bahasa Prancis dan Inggris — 224 halaman, sebagian besar menjawab “[layanan] di [kota]” — dengan formulir penawaran harga di edge function, foto sebelum-sesudah nyata dari pekerjaan klien, dan pengecekan kepatuhan yang hanya membiarkan klaim kredit pajak 50% muncul di tempat yang memang diizinkan. Lighthouse mobile mencetak skor 97–99 untuk performa dan 100 untuk aksesibilitas, best practices, dan SEO.",
      h1: "GLVitr'Clean: bisnis kebersihan lokal yang mudah ditemukan, kota demi kota",
      intro: [
        "GLVitr'Clean adalah perusahaan kebersihan multi-layanan yang berbasis di Linas, Essonne, melayani rumah tangga dan bisnis di Essonne dan Seine-et-Marne: jendela, teras, daun jendela dan pintu, fasad, panel surya, tempat sampah, dan pembersihan rumah. Situsnya live di glvitr-clean.com.",
        "Halaman ini membahas bagaimana situs disusun untuk pencarian lokal, bagaimana permintaan penawaran harga sampai ke tim, bagaimana klaim kredit pajak dijaga tetap aman secara hukum, dan apa yang masih menunggu dari klien. Angka lead dan trafik akan dipublikasikan begitu sudah diukur.",
      ],
      sections: [
        {
          h2: "Hambatannya: ditemukan di kota sebelah",
          body: [
            "Bisnis kebersihan lokal dipilih oleh orang yang mencari layanan di tempat tinggalnya — “nettoyage de vitres Arpajon” (pembersihan kaca Arpajon), “nettoyage terrasse Brétigny” (pembersihan teras Brétigny). Satu beranda tak bisa menjawab itu untuk setiap kota dan setiap layanan, dan halaman generik dengan nama kota yang ditukar persis jenis halaman yang lama-lama diabaikan mesin pencari.",
            "Maka situs dibangun sebagai grid jawaban nyata: setiap layanan, setiap commune yang dilayani, dan setiap kombinasi keduanya, masing-masing dengan paragraf lokalnya sendiri.",
          ],
        },
        {
          h2: "224 halaman, tak satu pun rekaan",
          body: [
            "Situs ini adalah static export Next.js dalam bahasa Prancis dan Inggris: 112 halaman di tiap bahasa. Isinya beranda, hub layanan dan zona, tujuh halaman layanan, dua belas halaman commune di Essonne, 84 halaman layanan-per-commune, serta halaman untuk kredit pajak, klien profesional, pekerjaan yang sudah selesai, formulir penawaran harga, dan pemberitahuan legal.",
            "Klien juga melayani Seine-et-Marne, tetapi belum menyebutkan kota-kotanya di sana, jadi belum ada halaman commune Seine-et-Marne. Mereka-reka halaman itu berarti halaman tipis dan klaim yang belum dikonfirmasi siapa pun. Halaman-halaman itu akan ditambahkan begitu klien menyebutkannya.",
          ],
        },
        {
          h2: "Formulir penawaran harga di edge function",
          body: [
            "Static export tak punya server, dan kunci API penyedia email tak boleh sampai ke browser. Karena itu formulir penawaran harga mengirim ke Vercel Edge Function terpisah yang meneruskan permintaan melalui Resend ke tiga alamat tim, lalu mengirim konfirmasi ke pelanggan — hanya jika salinan untuk tim sudah terkirim.",
            "Fungsi ini memeriksa origin permintaan, membatasi laju per alamat IP dan per penerima, menolak body di atas 16 KB, dan memuat field honeypot. Setelah mengirim, pelanggan bisa membuka WhatsApp dengan pesan yang sudah terisi yang menyebutkan layanan yang dipilih, sehingga mereka bisa langsung mengirim foto pekerjaannya.",
          ],
        },
        {
          h2: "Kredit pajak, di balik pengecekan kepatuhan",
          body: [
            "Layanan rumah tangga di Prancis bisa memenuhi syarat kredit pajak 50%, yang merupakan nilai jual kuat — dan risiko hukum bila diklaim untuk layanan yang tak memenuhi syarat, karena itu bisa tergolong praktik komersial yang menyesatkan. Di situs ini, kelayakan adalah field data pada setiap layanan, dan angka 50% hanya ditampilkan pada empat layanan yang memenuhi syarat; fasad, panel surya, tempat sampah, dan layanan bisnis tak pernah menampilkannya.",
            "Skrip pengecekan kepatuhan menggagalkan build jika klaim itu bocor ke halaman yang salah, dan kredensial resminya tetap dalam mode tertunda sampai nomor registrasi klien ada. Klaim pemasaran hanya sekuat dokumen di belakangnya.",
          ],
        },
        {
          h2: "Pekerjaan nyata, foto stok berlabel",
          body: [
            "Bagian sebelum-sesudah memakai tiga pekerjaan klien yang nyata — teras keramik, atap kaca veranda, dan teras paving dalam video — dengan slider perbandingan yang bisa digeser. Di bagian yang belum punya foto nyata, yaitu hero, bagian tentang kami, dan blok kontak, gambar stok diberi label di layar sebagai ilustrasi, dan akan diganti seiring arsip foto klien tiba.",
            "Panel “tulis kepada kami” sengaja tidak dibuat sebagai widget chat. Ia adalah panel statis yang menawarkan panggilan telepon, WhatsApp, atau formulir, karena chat ter-hosting akan menambah cookie, tak cocok dengan static export, dan akan menjanjikan jawaban langsung padahal tak ada orang yang siap menjawab.",
          ],
        },
        {
          h2: "Cepat, valid, dan mudah dibaca",
          body: [
            "Lighthouse mobile mencetak skor 97 hingga 99 untuk performa dan 100 untuk aksesibilitas, best practices, dan SEO di setiap tipe halaman yang diukur. Setiap halaman memiliki data terstruktur — bisnis layanan rumah tangga, layanan beserta area yang dilayani, jawaban FAQ, dan breadcrumb — ditambah alternatif bahasa Prancis, Inggris, dan default, file llms.txt, dan ping IndexNow.",
            "Perpindahan domain menunjukkan mengapa pengecekan itu penting. Sebuah environment variable usang membuat setiap URL kanonik tetap di domain lama; setelah perbaikan — URL situs kini di-hardcode dan diverifikasi oleh skrip pengecekan host — audit live pada 5 Oktober 2026 mencatat 224 dari 224 halaman valid di domain baru, naik dari nol.",
          ],
        },
        {
          h2: "Apa yang masih menunggu dari klien",
          body: [
            "Markup ulasan tetap nonaktif sampai ada ulasan terverifikasi, detail asuransi profesional ditandai “akan dilengkapi”, dan tak ada harga yang dipublikasikan sampai klien menetapkannya. Kota-kota di Seine-et-Marne dan arsip foto lengkap adalah item terbuka lainnya.",
            "Tak satu pun kekosongan ini ditutup-tutupi. Masing-masing tampil sebagai tertunda atau sama sekali tidak dirender, sehingga situs tak pernah mengklaim lebih dari yang bisa dibuktikan bisnisnya.",
          ],
        },
        {
          h2: "Pelajaran yang dapat dialihkan",
          body: [
            "Bagi bisnis jasa lokal, situs sebagian besar adalah soal struktur: halaman yang tepat untuk setiap layanan di setiap kota, cepat dan valid, dengan satu cara jelas untuk meminta penawaran harga. Struktur itulah yang mengubah bisnis kecil menjadi bisnis yang bisa ditemukan.",
            "Dan klaim yang membawa bobot hukum — kredit pajak, sertifikasi, skor ulasan — tempatnya di data dengan pengecekan atasnya, bukan di teks pemasaran. Build yang gagal ketika sebuah klaim bocor lebih murah daripada sebuah keluhan.",
          ],
        },
      ],
      faq: [
        {
          q: "Apa yang dibangun PRIONATION untuk GLVitr'Clean?",
          a: "Seluruh situs dwibahasa di glvitr-clean.com: 224 halaman untuk layanan dan commune, formulir penawaran harga di edge function dengan pengiriman email, galeri sebelum-sesudah, data terstruktur, dan pengecekan build yang menjaga klaim kredit pajak serta domain kanonik.",
        },
        {
          q: "Mengapa begitu banyak halaman untuk bisnis lokal?",
          a: "Karena pelanggan mencari layanan di kota mereka. Setiap halaman layanan-per-commune menjawab satu pencarian seperti itu dengan konten lokalnya sendiri, alih-alih satu halaman generik yang mencoba meraih peringkat di mana-mana.",
        },
        {
          q: "Bagaimana klaim kredit pajak ditangani?",
          a: "Kelayakan disimpan per layanan dan angka 50% hanya muncul di empat layanan yang memenuhi syarat. Skrip kepatuhan menggagalkan build jika angka itu muncul di tempat lain, dan kredensial resmi tetap tertunda sampai nomor registrasi klien ada.",
        },
        {
          q: "Apakah foto-fotonya asli?",
          a: "Pekerjaan sebelum-sesudah adalah pekerjaan klien yang nyata. Gambar stok di bagian lain diberi label sebagai ilustrasi di halaman dan sedang diganti seiring foto klien tiba.",
        },
        {
          q: "Di mana hasilnya?",
          a: "Hasil teknis sudah diukur: Lighthouse mobile 97–99 untuk performa dan 100 untuk aksesibilitas, best practices, dan SEO, serta 224 dari 224 halaman valid setelah perpindahan domain. Angka lead dan trafik akan dipublikasikan begitu sudah diukur.",
        },
      ],
    },
    // PRIONATION's own product (homepage Lab dock), not a client case study.
    clipbored: {
      navLabel: "Clipbored",
      seoTitle: "Clipbored: riwayat clipboard dan to-do gratis, tanpa akun · PRIONATION",
      metaDescription: "Aplikasi gratis buatan kami: clipboard dengan riwayat dan daftar tugas di satu tempat. Bekerja offline, tanpa akun, dalam 5 bahasa. Coba langsung di halaman ini.",
      badge: "Showcase · Produk kami sendiri · Gratis",
      tldr: "Clipbored adalah aplikasi web gratis yang dibuat dan dijalankan oleh PRIONATION. Ini produk kami sendiri, bukan proyek klien. Aplikasi ini menyimpan apa yang Anda salin dan apa yang perlu Anda kerjakan di satu tempat: clipboard dengan riwayat yang bisa dicari, dan daftar tugas yang mengerti “Call Evan tomorrow 4pm”. Aplikasi ini bekerja offline dan tanpa akun, bisa dipasang di ponsel atau komputer, dan tersedia dalam 5 bahasa dan 25 tema. Sinkronisasi cloud antarperangkat adalah opsi berbayar.",
      h1: "Clipbored: aplikasi clipboard dan to-do milik kami sendiri, gratis dipakai",
      intro: [
        "Clipbored adalah produk yang kami miliki dan jalankan sendiri, aktif di clip.prionation.io. Tidak ada klien yang memesannya. Versi pertamanya rilis pada Juni 2025, dan kami membangunnya ulang pada November dan Desember 2026 agar cukup andal untuk dipakai setiap hari.",
        "Halaman ini menjelaskan apa yang dilakukannya, bagaimana aplikasi ini dibangun, dan mengapa studio yang membuat perangkat lunak untuk bisnis lain tetap memelihara produk sendiri. Gambar di bawah berasal dari aplikasi yang sebenarnya. Di komputer, Anda juga bisa menjalankannya langsung di sini, tanpa meninggalkan halaman ini.",
      ],
      sections: [
        {
          h2: "Apa yang dilakukannya",
          body: [
            "Clipbored punya dua bagian. Clipboard menyimpan apa pun yang Anda tempel atau ketik, dengan riwayat yang bisa dicari, disematkan dan diberi tag. Tautan, warna, alamat email dan gambar dikenali, sehingga Anda bisa menyaring menurut jenisnya. Daftar tugas punya prioritas, tenggat dan arsip.",
            "Tugas bisa diketik dengan bahasa sehari-hari: “Call Evan tomorrow 4pm p1” menjadi tugas untuk besok pukul 16.00 dengan prioritas tertinggi. Satu pintasan, Ctrl atau ⌘ K, membuka palet yang menjalankan perintah apa pun, mencari salinan, atau menyimpan tugas baru. Di layar lebar kedua bagian tampil berdampingan; di ponsel keduanya menjadi dua tab yang mudah dijangkau ibu jari.",
          ],
        },
        {
          h2: "Data Anda tetap di perangkat Anda",
          body: [
            "Clipbored bersifat local-first. Semuanya disimpan di perangkat, di penyimpanan browser, sehingga aplikasi bekerja tanpa akun dan tanpa koneksi. Sebuah service worker menjaga aplikasinya tetap tersedia saat offline, dan aplikasi ini bisa dipasang di ponsel atau komputer seperti aplikasi lain.",
            "Clipboard sering dilewati teks sensitif. Karena itu riwayat punya pengaturan masa simpan 24 jam, 7 hari atau 30 hari, dan aturan opsional yang melewati kata sandi dan kunci. Sematan dan tag tidak pernah disinkronkan; keduanya tetap di perangkat.",
          ],
        },
        {
          h2: "Sinkronisasi yang tahan koneksi buruk",
          body: [
            "Sinkronisasi cloud antarperangkat adalah satu-satunya opsi berbayar. Saat aktif, setiap perubahan diantrekan di perangkat dan dikirim ketika koneksi memungkinkan, dengan percobaan ulang dan batas waktu. Perubahan yang dibuat saat offline jadi dikirim belakangan, bukan hilang.",
            "Di server, setiap baris hanya bisa dibaca pemiliknya, dan pengguna tidak bisa memberi dirinya sendiri status premium. Pembayaran untuk saat ini manual: formulir permintaan, instruksi pembayaran dari tim kami, unggah bukti bayar, lalu persetujuan.",
          ],
        },
        {
          h2: "Pengingat, bahkan saat aplikasi ditutup",
          body: [
            "Pengguna yang sudah masuk dan mengaktifkan pengingat menerima notifikasi push 15 menit sebelum tenggat, bahkan saat aplikasi ditutup. Sebuah tugas terjadwal memeriksa pengingat yang jatuh tempo setiap menit, dan setiap pengingat diklaim satu kali agar hanya terkirim satu kali.",
            "Di iPhone, push hanya sampai ke aplikasi yang sudah dipasang (Tambahkan ke Layar Utama, iOS 16.4 atau lebih baru). Tanpa masuk ke akun, pengingat tetap muncul selama aplikasi terbuka.",
          ],
        },
        {
          h2: "5 bahasa dan 25 tema",
          body: [
            "Aplikasi ini tersedia dalam bahasa Inggris, Prancis, Spanyol, Indonesia dan Mandarin. Ada 25 tema: ruang kerja yang bersih, konsol retro dengan huruf piksel, kartu timbul yang miring mengikuti penunjuk, dan lima tema dengan maskot piksel kecil yang mengikuti klik Anda.",
            "Maskot tidak pernah menghalangi klik dan bisa disembunyikan. Kemiringan kartu dan gerakan maskot dimatikan bagi orang yang meminta perangkatnya mengurangi gerakan.",
          ],
        },
        {
          h2: "Bagaimana kami tahu aplikasi ini bekerja",
          body: [
            "Unit test mencakup bagian yang mudah salah secara halus: pengurai tugas berbahasa sehari-hari, jenis salinan, penyimpanan, sinkronisasi dan push. Migrasi database punya tesnya sendiri di Postgres sekali pakai. Tes end-to-end menjalankan build produksi di Chrome desktop, profil ponsel Android dan profil iPhone, termasuk pemeriksaan aksesibilitas otomatis, dan sebuah smoke test bisa dijalankan terhadap situs yang sudah tayang.",
            "Tangkapan layar aplikasi dan gambar di halaman ini dibuat dari aplikasi yang sebenarnya oleh perangkat tes yang sama, dengan data contoh. Gambar itu menunjukkan tampilan aplikasi karena memang itulah aplikasinya.",
          ],
        },
        {
          h2: "Mengapa studio memelihara produknya sendiri",
          body: [
            "Pekerjaan klien selesai saat serah terima. Produk kami sendiri tidak: kami hidup dengan setiap keputusannya, dari penyimpanan offline sampai alur pembayaran, dan laporan bug datang kepada kami.",
            "Pola di Clipbored adalah pola yang dibutuhkan banyak alat bisnis kecil: aplikasi web yang bisa dipasang, penyimpanan yang bekerja tanpa sinyal, notifikasi push, dan sinkronisasi yang tahan koneksi buruk. Jika bisnis Anda butuh alat seperti itu, Blueprint Sprint adalah tempat kami merancangnya.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah Clipbored gratis?",
          a: "Ya. Clipboard, riwayatnya, daftar tugas, tema dan pemakaian offline semuanya gratis. Satu-satunya opsi berbayar adalah sinkronisasi cloud antarperangkat.",
        },
        {
          q: "Apakah saya perlu akun?",
          a: "Tidak. Clipbored bekerja tanpa akun. Masuk ke akun hanya diperlukan untuk sinkronisasi cloud, dan untuk pengingat push yang tiba saat aplikasi ditutup.",
        },
        {
          q: "Di mana data saya disimpan?",
          a: "Di perangkat Anda, di penyimpanan browser. Jika Anda mengaktifkan sinkronisasi cloud, teks clipboard, riwayat dan tugas Anda juga disimpan di server kami agar sampai ke perangkat Anda yang lain.",
        },
        {
          q: "Apakah Clipbored proyek klien?",
          a: "Bukan. PRIONATION yang merancang, membangun dan menjalankannya. Clipbored ditampilkan di sini sebagai produk kami sendiri, terpisah dari pekerjaan klien.",
        },
        {
          q: "Bisakah PRIONATION membuat aplikasi seperti ini untuk bisnis saya?",
          a: "Bisa. Aplikasi web yang bisa dipasang, bekerja offline, mengirim notifikasi dan tersinkron antarperangkat adalah jenis alat yang kami buat. Langkah pertamanya adalah Blueprint Sprint.",
        },
      ],
    },
  },

  intelligence: {
    "ai-bottlenecks-mid-market-logistics": {
      navLabel: "Hambatan AI di logistik",
      seoTitle: "AI untuk logistik: 3 hambatan yang diatasi, dan batasnya · PRIONATION",
      metaDescription:
        "Visibilitas yang terpecah, koordinasi manual, dan data basi: di mana AI menguntungkan bisnis logistik, apa yang tak bisa diatasi, dan kapan otomasi harus berhenti.",
      badge: "Intelligence · Logistik",
      tldr: "Di logistik mid-market, AI berperan melawan beberapa hambatan operasional yang berulang: visibilitas terfragmentasi antar lokasi dan sistem, koordinasi manual yang tak menskala, dan keputusan atas data usang. Briefing ini menamai pola-pola itu, arsitektur yang menangani masing-masing, dan batasnya — diambil dari pekerjaan PRIONATION di operasi logistik dan marketplace.",
      h1: "Hambatan AI di logistik mid-market: apa yang sebenarnya rusak",
      intro: [
        "Logistik adalah tempat hambatan operasional paling terlihat, karena biaya proses manual berlipat di tiap pengiriman, lokasi, dan mitra. Operator mid-market merasakannya tajam: terlalu besar untuk spreadsheet, terlalu spesifik untuk SaaS generik.",
        "Briefing ini pandangan langsung atas pola yang secara konsisten dibuka AI di logistik mid-market — dan yang tidak. Ia diambil dari proyek PRIONATION di operasi logistik dan marketplace.",
      ],
      sections: [
        {
          h2: "Apa yang kami lihat di proyek logistik",
          body: [
            "Kendala yang sama berulang apa pun operasinya: visibilitas terfragmentasi antar lokasi dan alat, koordinasi yang dulu berhasil di skala kecil menjadi pajak manual saat volume tumbuh, dan data yang menjadi sandaran keputusan sering usang saat dipakai. Tak satu pun masalah strategi; semuanya operasional.",
            "Benang merahnya: hambatannya jarang ketiadaan informasi — melainkan informasi yang tersebar, manual untuk direkonsiliasi, dan terlambat.",
          ],
        },
        {
          h2: "Pola yang dibuka AI",
          body: [
            "Tiga pola berulang. Visibilitas terfragmentasi luruh ke sumber kebenaran terpusat — build pertama dengan daya ungkit tertinggi, karena tiap keputusan hilir membaik begitu data disatukan. Koordinasi manual luruh ke otomatisasi sistematis langkah berulang, menghapus pajak yang tumbuh seiring volume. Dan keputusan atas data usang luruh ke instrumentasi yang memunculkan keadaan terkini terus-menerus alih-alih tarikan manual berkala.",
            "Dalam tiap kasus, arsitekturnya tak glamor dan spesifik: modelkan domain, pusatkan kebenaran, otomatiskan koordinasi berulang, dan instrumentasikan yang penting. Kemenangannya datang dari melakukannya pada satu alur kerja yang paling mahal, bukan dari platform yang luas.",
          ],
        },
        {
          h2: "Apa yang tak bisa diperbaiki AI di logistik",
          body: [
            "AI tak memperbaiki proses fisik yang rusak, mitra yang menolak berbagi data, atau operasi yang belum memutuskan apa arti 'benar'. Ia menghapus pajak manual di sekitar proses; ia tak menciptakan proses. Di mana kendalanya fisik atau organisasional, perangkat lunak membuatnya terlihat tetapi tak menyelesaikannya.",
            "Inilah batas yang jujur: AI di logistik adalah daya ungkit pada operasi yang sehat, bukan pengganti. Blueprint Sprint ada sebagian untuk memberi tahu operator kapan hambatan bukan yang seharusnya disentuh AI.",
          ],
        },
        {
          h2: "Kerangka yang dapat dialihkan",
          body: [
            "Untuk operator logistik mid-market, urutan operasinya konsisten: pusatkan sumber kebenaran dulu, otomatiskan koordinasi manual bervolume tertinggi kedua, instrumentasikan untuk keputusan keadaan terkini ketiga. Tiap langkah mengurangi risiko langkah berikutnya, dan masing-masing cukup berbatas untuk dikirim dalam hitungan minggu.",
            "Kesalahannya memulai dari gejala yang terlihat — dasbor, prakiraan — sebelum data yang mendasari disatukan. Urutan lebih penting daripada ambisi.",
          ],
        },
        {
          h2: "Mengapa permukaan integrasi adalah biaya sebenarnya di logistik",
          body: [
            "Pola yang dipublikasikan menggambarkan apa yang dibuka AI; bagian yang diremehkan operator adalah berapa biayanya untuk menjangkau sistem-sistem itu sejak awal. Estate logistik mid-market jarang berupa satu tumpukan — ia adalah sistem manajemen transportasi yang dibeli satu dekade lalu, sistem gudang dari vendor berbeda, portal pengangkut yang masing-masing berbicara dialeknya sendiri, paket keuangan, dan lapisan spreadsheet serta email yang diam-diam menyatukan operasi. Memusatkan sumber kebenaran berarti merekonsiliasi semua ini, dan kesulitannya hampir tak pernah modelnya — melainkan konektornya, pemetaan medan demi medan, dan ketidaksepakatan diam antar sistem tentang apa arti sebuah pengiriman, perhentian, atau status sekalipun.",
            "Inilah sebabnya PRIONATION memperlakukan permukaan integrasi sebagai ruang lingkup, bukan rincian. Selama Blueprint Sprint, hambatan dipetakan terhadap sistem yang benar-benar disentuhnya, karena konektor ke TMS warisan tanpa API yang bersih berperilaku sangat berbeda dari pengangkut modern dengan webhook yang terdokumentasi. Pembingkaian yang jujur adalah bahwa perpipaan data — bukan pemodelan — adalah tempat sebuah build logistik menghabiskan sebagian besar waktunya, dan harga yang tak mengatakannya menyembunyikan pekerjaannya. Infrastruktur yang dimiliki paling penting justru di sini: konektor dan model data kanonis adalah aset yang tahan lama, dan keduanya milik klien sehingga integrasi berikutnya tak dimulai dari nol.",
          ],
        },
        {
          h2: "Kualitas data menetapkan plafon sebelum model mana pun",
          body: [
            "Tak ada kecanggihan model yang mengangkat keluaran di atas kualitas data yang memberinya makan, dan data logistik luar biasa kotor: alamat yang tak ter-geocode, berat dan dimensi yang dimasukkan secara manual, status pengangkut yang tertinggal berjam-jam dari realitas fisik, dan nomor referensi yang berarti berbeda di dua sistem. AI yang menalar di atas ini tanpa mengakuinya menghasilkan jawaban yang percaya diri sekaligus salah — mode kegagalan paling berbahaya dalam operasi di mana satu keputusan rute menggerakkan truk sungguhan.",
            "Disiplin yang menahan ini adalah eval sebelum fitur. Dataset acuan dibangun dari catatan operator sendiri yang berantakan, bukan contoh ideal, sehingga suite eval menilai sistem terhadap data yang benar-benar akan ditemuinya — termasuk yang cacat bentuk, yang hilang, dan yang saling bertentangan. Di mana data sekadar tak bisa menopang keputusan yang andal, desain yang tepat adalah memunculkan ketidakpastian itu kepada manusia alih-alih menebak. Aturan yang dapat dialihkan ini lugas: ukur datanya sebelum menjanjikan hasilnya. Sebuah Blueprint Sprint yang menemukan bahwa catatan yang mendasari tak bisa menopang keputusan yang diinginkan telah menjalankan tugasnya, bahkan ketika jawabannya adalah 'perbaiki dulu penangkapan datanya'.",
          ],
        },
        {
          h2: "Pengecualian adalah tempat otomatisasi logistik harus berhenti, secara rancangan",
          body: [
            "Logistik berjalan di atas ekor panjang pengecualian — penjemputan yang terlewat, palet yang rusak, penahanan bea cukai, pelanggan yang mengubah jendela pengiriman satu jam sebelumnya. Godaannya adalah mengotomatiskan ini juga, karena inilah kerja manual yang paling menyakitkan. Ini biasanya naluri yang keliru. Pengecualian justru kasus di mana konteks tak lengkap, taruhan tinggi, dan aksi otomatis yang salah mahal untuk diurai kembali. Daya ungkit yang ditawarkan AI bukan memutuskan pengecualiannya — melainkan mendeteksinya lebih awal, merangkai konteks yang relevan, dan mengarahkannya ke orang yang tepat dengan keputusan yang sudah dibingkai di muka.",
            "Arsitektur yang menghormati ini menarik garis yang disengaja: otomatiskan koordinasi bervolume tinggi dan terdefinisi baik, dan bangun jalur pengecualian sebagai alur kerja manusia berbantuan alih-alih yang sepenuhnya otonom. Telemetri mendapatkan tempatnya di sini. Setiap pengecualian yang dimunculkan sistem, setiap penggantian oleh manusia, dan setiap kasus yang salah diklasifikasikannya mengalir kembali sebagai bukti, sehingga batas antara 'otomatiskan' dan 'eskalasi' digeser berdasarkan data alih-alih ambisi. Seiring waktu, pengecualian yang sudah dipahami baik bermigrasi ke otomatisasi saat bukti menumpuk; yang benar-benar baru tetap bersama manusia. Batas yang jujur adalah bahwa sebagian pengecualian akan selalu memerlukan pertimbangan, dan sistem yang berpura-pura sebaliknya gagal dengan keras justru pada hari-hari ketika operasi paling tak mampu menanggungnya.",
          ],
        },
        {
          h2: "Efek tingkat kedua dari menyatukan data logistik",
          body: [
            "Memusatkan sumber kebenaran mengubah lebih dari alur kerja yang menjadi tujuannya dibangun, dan operator sebaiknya merencanakan konsekuensinya alih-alih terkejut olehnya. Yang pertama: ketimpangan data yang lama ditoleransi menjadi tak terbantahkan. Begitu dua sistem direkonsiliasi menjadi satu tampilan kanonis, celah yang dulu disiasati semua orang secara diam-diam kini terlihat oleh semua, dan seseorang harus memikul tanggung jawab menyelesaikannya. Ini sehat, tetapi ini pekerjaan organisasional, bukan pekerjaan rekayasa, dan ia jatuh pada orang-orang sungguhan.",
            "Efek kedua: peran bergeser. Saat koordinasi yang dulu menghabiskan satu hari seorang perencana diotomatiskan, kapasitas itu tak lenyap — ia berpindah ke penanganan pengecualian dan hubungan dengan mitra, bagian pekerjaan yang tak bisa dilakukan perangkat lunak. Operator yang memperlakukan ini sebagai pengurangan jumlah karyawan cenderung kehilangan pengetahuan institusional yang membuat otomatisasi itu bisa dispesifikasikan sejak awal; mereka yang memperlakukannya sebagai realokasi kapasitas melipatgandakan keuntungannya. Efek ketiga adalah ketergantungan: sumber kebenaran yang disatukan dengan cepat menjadi penopang, yang menaikkan standar keandalan dan observabilitas. Inilah argumen terkuat untuk infrastruktur yang dimiliki dan telemetri sejak hari pertama — saat sistem menjadi tak tergantikan adalah persis saat Anda perlu memilikinya sepenuhnya dan bisa melihat, kapan pun, apakah ia masih mengatakan kebenaran.",
          ],
        },
      ],
      faq: [
        {
          q: "Hambatan operasional apa yang dibuka AI di logistik?",
          a: "Visibilitas terfragmentasi antar lokasi dan alat, koordinasi manual yang tak menskala dengan volume, dan keputusan atas data usang. Masing-masing luruh ke arsitektur spesifik dan tak glamor alih-alih platform luas.",
        },
        {
          q: "Apa build AI pertama dengan ROI tertinggi di logistik?",
          a: "Biasanya memusatkan sumber kebenaran. Data terfragmentasi adalah kendala akar, dan tiap keputusan hilir membaik begitu disatukan — itulah mengapa ia lebih dulu.",
        },
        {
          q: "Apa yang tak bisa diperbaiki AI di operasi logistik?",
          a: "Proses fisik yang rusak, mitra yang tak berbagi data, atau operasi yang belum mendefinisikan 'benar'. AI menghapus pajak manual di sekitar proses yang sehat; ia tak menciptakan prosesnya.",
        },
        {
          q: "Apakah ini berdasarkan proyek nyata?",
          a: "Ya — pandangan langsung dari pekerjaan operasi logistik dan marketplace PRIONATION. Metrik terperinci per proyek dipublikasikan di halaman showcase dan transparansi saat difinalkan.",
        },
        {
          q: "Di mana operator logistik harus memulai?",
          a: "Dengan Blueprint Sprint dua minggu yang mengidentifikasi hambatan mana yang sekaligus paling mahal dan cocok untuk AI — dan, sama pentingnya, mana yang tidak.",
        },
        {
          q: "Kami punya selusin sistem yang tak terhubung — apakah itu mendiskualifikasi kami?",
          a: "Tidak, itu titik awal mid-market yang lazim dan biasanya justru alasan adanya hambatan sama sekali. Itu memang berarti permukaan integrasi adalah ruang lingkup nyata, dipetakan selama Blueprint Sprint, bukan rincian. Konektor dan model data kanonis yang dibangun untuk merekonsiliasi sistem-sistem itu menjadi aset tahan lama milik klien, sehingga tiap integrasi berikutnya dimulai dari fondasi alih-alih dari nol.",
        },
        {
          q: "Haruskah kami mengotomatiskan penanganan pengecualian lebih dulu, karena itu paling menyakitkan?",
          a: "Biasanya tidak. Pengecualian adalah tempat konteks tak lengkap dan aksi otomatis yang salah mahal untuk dibalik. Build dengan daya ungkit lebih tinggi mengotomatiskan koordinasi bervolume tinggi dan terdefinisi baik, serta memperlakukan pengecualian sebagai alur kerja manusia berbantuan — mendeteksinya lebih awal, merangkai konteks, mengarahkannya dengan keputusan yang sudah dibingkai di muka. Telemetri lalu memigrasikan kasus yang sudah dipahami baik ke otomatisasi secara bertahap, berdasarkan bukti.",
        },
        {
          q: "Apakah sistem logistik AI akan mengurangi jumlah karyawan kami?",
          a: "Itu pembingkaian yang keliru, dan operator yang memakainya cenderung kehilangan pengetahuan institusional yang menjadi sandaran otomatisasi. Mengotomatiskan koordinasi merealokasi kapasitas ke penanganan pengecualian dan hubungan dengan mitra — bagian pekerjaan yang tak bisa dilakukan perangkat lunak. Justifikasi jujur untuk build ini adalah daya ungkit pada operasi yang sehat, bukan pengganti orang-orang yang menjalankannya.",
        },
        {
          q: "Bagaimana jika data kami terlalu berantakan untuk dipercaya?",
          a: "Maka suite eval dibangun dari data berantakan itu, bukan contoh ideal, sehingga sistem dinilai terhadap apa yang benar-benar akan ditemuinya. Di mana catatan tak bisa menopang keputusan yang andal, desain yang tepat memunculkan ketidakpastian itu kepada manusia alih-alih menebak. Sebuah Blueprint Sprint yang menyimpulkan 'perbaiki penangkapan data sebelum membangun' telah menjalankan tugasnya — mengukur plafon data sebelum menjanjikan hasilnya.",
        },
      ],
    },

    "ai-lead-generation-mid-market": {
      navLabel: "AI untuk generasi lead",
      seoTitle: "AI untuk generasi lead: yang berhasil, dan yang tidak · PRIONATION",
      metaDescription:
        "Manfaat nyata AI ada di antara lead dan janji temu: kualifikasi dan koordinasi, bukan menambah lead. Apa yang berhasil, apa yang tidak, dan apa yang diukur dulu.",
      badge: "Intelligence · Generasi lead",
      tldr: "Di generasi lead mid-market, daya ungkit nyata AI ada pada pipeline — kualifikasi dan koordinasi — bukan memproduksi lebih banyak lead. Hambatannya hampir selalu pekerjaan manual antara sebuah lead dan percakapan yang terjadwal. Briefing ini menamai apa yang berhasil, apa yang tidak, dan kerangka yang dapat dialihkan, diambil dari pekerjaan lead-gen PRIONATION.",
      h1: "AI untuk generasi lead mid-market: apa yang sebenarnya berhasil",
      intro: [
        "Sebagian besar AI generasi lead dijual sebagai cara memproduksi lebih banyak lead. Dalam operasi mid-market, kendala nyatanya jarang volume lead — melainkan pipeline manual yang mengubah lead menjadi percakapan yang terkualifikasi dan terjadwal, yang tak menskala dengan jumlah karyawan.",
        "Briefing ini pandangan langsung tentang di mana AI benar-benar membantu di generasi lead mid-market, dan di mana tidak. Ia diambil dari pekerjaan PRIONATION membangun platform pipeline lead.",
      ],
      sections: [
        {
          h2: "Apa yang kami lihat di proyek lead-gen",
          body: [
            "Pola berulangnya: hambatannya ada setelah lead, bukan sebelumnya. Tim bisa menghasilkan atau membeli lead; yang membatasi pertumbuhan adalah koordinasi manual untuk mengkualifikasi, mengarahkan, dan menjadwalkan percakapan — pekerjaan yang berlipat dengan tiap agen dan merosot saat volume melonjak.",
            "Lebih banyak lead ke pipeline manual itu tak menaikkan keluaran; ia menaikkan tumpukan. Kendalanya throughput, bukan pasokan.",
          ],
        },
        {
          h2: "Apa yang dilakukan AI dengan baik di sini",
          body: [
            "Daya ungkit AI ada pada pertimbangan berulang dan koordinasi di pipeline: mengkualifikasi terhadap kriteria konsisten, memprioritaskan, mendraf respons sentuhan pertama, dan mengotomatiskan serah terima penjadwalan. Dilakukan dengan baik, ini menaikkan jumlah lead yang bisa dikonversi tim tertentu tanpa kenaikan kerja manual yang proporsional.",
            "Build yang efektif menargetkan pipeline sebagai sistem — kualifikasi konsisten dan koordinasi otomatis — alih-alih satu model cerdas yang ditempel pada proses manual.",
          ],
        },
        {
          h2: "Apa yang tak bisa diperbaiki AI di generasi lead",
          body: [
            "AI tak menutup kesepakatan, membangun kepercayaan, atau menggantikan pertimbangan agen kuat dalam percakapan nyata. Ia menaikkan plafon berapa banyak percakapan terkualifikasi yang mencapai manusia; ia tak melakukan percakapannya. Memperlakukannya sebagai tenaga penjual alih-alih pipeline adalah kesalahan umum yang mahal.",
            "Ia juga tak bisa memperbaiki penawaran lemah atau daftar lead yang buruk kecocokannya. Mengotomatiskan koordinasi di sekitar pipeline yang buruk kecocokannya hanya memproduksi pertemuan buruk kecocokan lebih cepat.",
          ],
        },
        {
          h2: "Kerangka yang dapat dialihkan",
          body: [
            "Kerangka untuk operator yang digerakkan penjualan: perbaiki pipeline sebelum pasokan. Petakan di mana lead macet antara kedatangan dan percakapan terjadwal, otomatiskan koordinasi itu, dan jaga manusia di tempat pertimbangan penting — percakapan itu sendiri. Ukur throughput percakapan terkualifikasi, bukan jumlah lead mentah.",
            "Volume adalah metrik kesombongan jika pipeline tak bisa mengonversinya. Kapasitas mengonversi adalah angka yang menggerakkan bisnis.",
          ],
        },
        {
          h2: "Lapisan kualifikasi adalah build yang sesungguhnya, bukan responsnya",
          body: [
            "Bagian yang terlihat dari AI lead-gen adalah balasan yang didraf atau rapat yang terjadwal, jadi itulah yang pertama diminta operator. Bagian yang sebenarnya membawa daya ungkit ada di hulu dan tak terlihat: lapisan kualifikasi yang menilai setiap lead masuk terhadap kriteria yang sama, dengan cara yang sama, di setiap giliran kerja. Kualifikasi manusia menyimpang — menurut agen, menurut suasana hati, menurut seberapa sibuk antrean — dan penyimpangan itu adalah alasan diam-diam mengapa throughput tertahan di bawah titik yang seharusnya dicapai penawaran. Lapisan penilaian yang konsisten mengubah filter manual yang tak menentu menjadi filter yang dapat diprediksi.",
            "Membangunnya dengan baik adalah masalah eval sebelum menjadi masalah model. 'Terkualifikasi' bukanlah definisi universal; itu definisi operasi ini, dan biasanya hanya hidup di kepala seorang agen senior. Pekerjaan dalam Blueprint Sprint adalah mengekstrak definisi itu menjadi dataset acuan berisi lead nyata dari masa lalu — yang berkonversi, yang menyia-nyiakan slot, kasus batas yang diperdebatkan agen berpengalaman — dan menyepakati ambang penilaian sebelum satu prompt pun ditulis. Tanpa itu, sistem mengotomatiskan standar yang sebenarnya tak pernah dituliskan siapa pun, dan ia akan keliru dengan penuh keyakinan justru pada lead yang penting.",
            "Efek tingkat kedua adalah kualifikasi menjadi dapat diaudit. Begitu setiap lead membawa skor dan alasan di baliknya, seorang manajer penjualan bisa bertanya mengapa sebuah lead diprioritaskan lebih rendah dan mendapatkan jawaban, bukan kedikan bahu. Daya audit itulah yang membuat sisa pipeline aman untuk diotomatiskan — Anda hanya bisa menyerahkan pengarahan dan penjadwalan dengan percaya diri ketika keputusan yang menyuapinya konsisten dan dapat diperiksa.",
          ],
        },
        {
          h2: "Pengurutan: instrumentasikan pipeline sebelum mengotomatiskannya",
          body: [
            "Naluri mendorong untuk mengotomatiskan langkah paling menyakitkan lebih dulu — biasanya tarik-ulur penjadwalan. Urutan yang lebih andal adalah menginstrumentasi sebelum mengotomatiskan: ukur di mana lead benar-benar macet antara kedatangan dan percakapan yang terjadwal, dengan stempel waktu di tiap tahap, sebelum memutuskan apa yang dibangun. Operator rutin keliru tentang hambatan mereka sendiri. Langkah yang terasa menyakitkan tak selalu langkah yang paling banyak kehilangan lead; kerugian sering bersembunyi di celah senyap — antrean yang menua semalaman, aturan pengarahan yang mengirim lead bagus ke meja yang sibuk — yang tak diukur siapa pun karena tak ada yang menghitung waktunya.",
            "Dengan telemetri itu di tempatnya, build menargetkan tahap dengan kebocoran terukur terbesar, bukan keluhan paling nyaring. Ini disiplin yang sama yang diterapkan metodologi di mana-mana: telemetri sejak hari pertama, agar iterasi pertama mengarah pada bukti alih-alih anekdot. Ini juga membuat jam tetap menjadi realistis — sebuah pod bisa mengirim perbaikan terbatas pada satu tahap dan membuktikan efeknya, alih-alih mencoba membangun ulang pipeline secara penuh yang tak punya garis akhir yang jujur.",
            "Pengurutan punya manfaat komersial juga. Build pertama yang sempit dan terinstrumentasi adalah persis apa yang dirancang untuk dicakup oleh Blueprint Sprint yang disusul MVP Launch berharga tetap. Ia memunculkan apakah kendalanya memang sesuatu yang patut disentuh AI sama sekali — kadang kebocorannya adalah salah konfigurasi CRM atau masalah penawaran, dan hasil jujur dari Blueprint Sprint adalah belum ada build AI yang dibenarkan.",
          ],
        },
        {
          h2: "Efek tingkat kedua pada tim dan data",
          body: [
            "Mengotomatiskan kualifikasi dan koordinasi mengubah pada apa tim penjualan menghabiskan harinya, dan pergeseran itu justru intinya — tetapi harus dirancang, bukan diasumsikan. Saat triase manual lenyap, agen tersisa dengan lebih banyak percakapan dan lebih sedikit alasan untuk menghindari yang sulit. Tim yang memperlakukan AI sebagai cara melakukan pekerjaan yang sama lebih cepat melihat keuntungan sederhana; tim yang menata ulang di sekitar kendala baru — lebih banyak waktu menjual, tindak lanjut lebih ketat pada percakapan yang mencapai manusia — melihat gerakan yang sesungguhnya. Teknologi menaikkan kapasitas; model operasi yang memutuskan apakah kapasitas itu dipakai.",
            "Ada juga roda gila data yang menguat dengan tenang. Setiap lead yang terkualifikasi-dan-berkonversi, setiap rapat terjadwal-tapi-tak-hadir, setiap koreksi manusia atas skor AI menjadi data berlabel yang mengalir kembali ke dataset acuan. Sepanjang fase Development Partner, umpan balik itulah yang menjaga kualifikasi tetap akurat saat bauran lead bergeser — kampanye baru, pasar baru, produk baru semuanya mengubah seperti apa 'bagus' itu. Pembingkaian jujurnya adalah roda gila ini hanya berputar jika telemetri dan penangkapan koreksi dibangun sejak awal; dipasang belakangan, bulan-bulan awal sinyal sekadar hilang.",
          ],
        },
        {
          h2: "Di mana pola ini tak berlaku",
          body: [
            "Pembingkaian pipeline-di-atas-pasokan berlaku untuk operasi di mana lead benar-benar berdatangan dan kendalanya adalah mengonversinya — motion yang berat inbound, marketplace, atau outbound bervolume tinggi. Ia berlaku kurang mulus di titik ekstrem. Dalam penjualan enterprise bersiklus panjang dan bersentuhan tinggi dengan segelintir akun bernama, tak ada hambatan throughput untuk dilegakan; pekerjaannya adalah relasi dan pertimbangan dari ujung ke ujung, dan mengotomatiskan koordinasi di sekitar selusin kesepakatan per kuartal memecahkan masalah yang tak pernah menjadi kendala. Di sini jawaban jujurnya adalah daya ungkit AI bersifat marginal.",
            "Ia juga runtuh ketika pasokan di hulu adalah plafon yang sebenarnya — produk niche dengan pasar kecil dan terbatas, di mana pipeline sudah mengonversi sebagian besar dari yang masuk. Mengoptimalkan throughput pada pipeline yang jarang penuh adalah upaya yang dihabiskan di ujung yang salah. Pertanyaan diagnostiknya sederhana: apakah percakapan terkualifikasi dibatasi oleh kapasitas tim untuk menanganinya, atau oleh berapa banyak lead layak yang ada sama sekali? Hanya kasus pertama yang dijelaskan briefing ini.",
            "Akhirnya, pola ini mengandaikan penawaran yang dapat dipertahankan dan daftar yang cocok dengannya. AI pada pipeline adalah amplifikasi, dan amplifikasi bersifat netral — ia menskalakan penawaran kuat dan daftar yang buruk kecocokannya dengan efisiensi yang sama. Di mana go-to-market yang mendasarinya belum terbukti, urutan yang tepat adalah memperbaiki penawaran secara manual hingga ia berkonversi, lalu mengotomatiskan koordinasi di sekitar sesuatu yang sudah berhasil. Mengotomatiskan lebih dulu hanya membeli konfirmasi lebih cepat bahwa ia tidak berhasil.",
          ],
        },
      ],
      faq: [
        {
          q: "Apakah AI menghasilkan lebih banyak lead?",
          a: "Bisa, tetapi itu jarang hambatannya di mid-market. Daya ungkit nyatanya ada pada pipeline — kualifikasi dan koordinasi — yang membatasi berapa banyak lead yang bisa dikonversi tim.",
        },
        {
          q: "Apa yang dilakukan AI dengan baik di generasi lead?",
          a: "Pertimbangan berulang dan koordinasi: mengkualifikasi terhadap kriteria konsisten, memprioritaskan, mendraf respons sentuhan pertama, dan mengotomatiskan serah terima penjadwalan — menaikkan kapasitas konversi tanpa kenaikan kerja manual yang proporsional.",
        },
        {
          q: "Apa yang tak bisa diperbaiki AI di lead-gen?",
          a: "Ia tak menutup kesepakatan, membangun kepercayaan, atau menggantikan agen kuat dalam percakapan nyata. Ia juga tak bisa memperbaiki penawaran lemah atau lead yang buruk kecocokannya — mengotomatiskan pipeline yang buruk kecocokannya hanya memproduksi pertemuan buruk kecocokan lebih cepat.",
        },
        {
          q: "Apa yang harus diukur?",
          a: "Throughput percakapan terkualifikasi, bukan jumlah lead mentah. Volume adalah metrik kesombongan jika pipeline tak bisa mengonversinya; kapasitas mengonversi yang menggerakkan bisnis.",
        },
        {
          q: "Apakah ini berdasarkan proyek nyata?",
          a: "Ya — pandangan langsung dari pekerjaan pipeline lead PRIONATION. Metrik per proyek dipublikasikan di halaman showcase dan transparansi saat difinalkan.",
        },
        {
          q: "Bagaimana lapisan kualifikasi AI cocok dengan CRM dan perkakas SDR kami yang ada?",
          a: "Ia duduk di dalamnya, bukan di sampingnya. Logika kualifikasi dan koordinasi dibangun ke dalam stack Anda sendiri — CRM Anda, penjadwalan Anda, akun Anda — sehingga lead terus mengalir melalui sistem yang sudah dipakai tim Anda. Build menambahkan lapisan penilaian dan pengarahan yang konsisten pada infrastruktur yang Anda miliki, alih-alih memperkenalkan satu perkakas lagi yang harus diadopsi atau dimasuki tim secara terpisah.",
        },
        {
          q: "Bagaimana Anda mencegah AI mendiskualifikasi lead yang akan dikejar agen yang baik?",
          a: "Dengan mendefinisikan 'terkualifikasi' dari lead nyata di masa lalu sebelum membangun — termasuk kasus batas yang diperdebatkan agen berpengalaman — dan menangkap setiap koreksi manusia di produksi. Skornya dapat diaudit, sehingga seorang manajer bisa melihat mengapa sebuah lead diprioritaskan lebih rendah dan memperbaikinya. Koreksi itu mengalir kembali ke dataset acuan, dan begitulah sistem tetap selaras dengan pertimbangan alih-alih menyimpang darinya.",
        },
        {
          q: "Apakah ini akan mengurangi jumlah karyawan penjualan yang kami butuhkan?",
          a: "Itu pembingkaian yang keliru. Ia menaikkan kapasitas konversi tim yang Anda punya, jadi keuntungannya muncul sebagai lebih banyak percakapan terkualifikasi per agen, bukan lebih sedikit agen. Tim yang sekadar melakukan pekerjaan lama lebih cepat melihat hasil sederhana; tim yang menata ulang di sekitar lebih banyak waktu menjual dan tindak lanjut lebih ketat melihat gerakan yang sesungguhnya. Kapasitas itu diciptakan oleh sistem; apa yang Anda lakukan dengannya adalah keputusan model operasi.",
        },
        {
          q: "Kapan AI lead-gen belum layak dibangun?",
          a: "Ketika kendalanya ada di hulu — pasar niche di mana pipeline jarang penuh, atau penjualan enterprise bersiklus panjang dengan segelintir akun dan tanpa hambatan throughput. Dan ketika penawarannya sendiri belum terbukti: AI mengamplifikasi pipeline, dan mengamplifikasi daftar yang buruk kecocokannya hanya memproduksi rapat yang buruk kecocokan lebih cepat. Perbaiki penawaran secara manual hingga ia berkonversi, lalu otomatiskan koordinasi di sekitar sesuatu yang sudah berhasil.",
        },
      ],
    },
  },
};
