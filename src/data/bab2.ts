import type { SubtopicData } from '../types';

export const BAB2_SUBTOPICS: SubtopicData[] = [
  {
    id: '2.1',
    babId: 2,
    code: '2.1',
    title: 'Globalisasi, Syarikat Multinasional & FDI',
    shortDesc:
      'Memahami ciri globalisasi, peranan syarikat multinasional (MNC), faktor penggalak serta kesan Pelaburan Langsung Asing (FDI) ke atas keluk KKP.',
    teacherIntro:
      'Telefon pintar di tangan kamu direka di satu negara, cipnya dibuat di Malaysia, dan dipasang di negara lain! Itulah kuasa globalisasi dan Pelaburan Langsung Asing (FDI) yang menghubungkan Malaysia dengan ekonomi dunia.',
    studentSummary:
      'Globalisasi merapatkan hubungan perdagangan, modal, maklumat dan teknologi merentas sempadan melalui syarikat multinasional (MNC) serta pelaburan langsung asing (FDI).',
    definitionTitle: 'Konsep Globalisasi, MNC & FDI (DSKP)',
    definitionText:
      'Globalisasi ialah proses interaksi dan integrasi antara manusia, firma dan kerajaan pelbagai negara yang dipacu oleh perdagangan antarabangsa, pelaburan serta kemajuan teknologi maklumat. Syarikat Multinasional (MNC) ialah firma besar yang beroperasi di negara asal dan membuka cawangan atau subsidiari di negara lain melalui Pelaburan Langsung Asing (FDI).',
    breakdownItems: [
      {
        title: '4 Ciri Utama Globalisasi',
        detail:
          'Wujudnya pasaran baharu (e-dagang global), peserta baharu (MNC, WTO, blok ekonomi), kaedah komunikasi baharu (internet pantas & satelit), serta peraturan dan norma baharu merentas sempadan.',
        color: 'sky',
      },
      {
        title: 'Syarikat Multinasional (MNC) & Risikonya',
        detail:
          'Contoh MNC Malaysia termasuk Petronas, Axiata, Sime Darby dan Maybank. Firma menjadi MNC untuk meluaskan pasaran, mengatasi sekatan tarif dan mencari buruh/bahan mentah, namun terdedah kepada risiko politik, kadar pertukaran dan kehilangan aset.',
        color: 'violet',
      },
      {
        title: '4 Faktor Penggalak Globalisasi di Malaysia',
        detail:
          'Peranan kerajaan (MIDA, taraf perintis, pengecualian cukai), infrastruktur teknologi maklumat (e-dagang, gentian optik), infrastruktur pengangkutan cekap (pelabuhan & KLIA2), serta kemajuan sektor pelancongan.',
        color: 'amber',
      },
      {
        title: 'Pelaburan Langsung Asing (FDI) & Anjakan KKP',
        detail:
          'FDI boleh masuk melalui pembinaan kilang baharu, pengambilalihan, usaha sama atau subsidiari. FDI memindahkan teknologi dan modal sehingga menganjakkan Keluk Kemungkinan Pengeluaran (KKP) Malaysia ke KANAN, namun berisiko mencemarkan alam dan mengalirkan untung ke luar negara.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Kilang Semikonduktor Global di Bayan Lepas & Kulim',
        tag: 'Pelaburan Langsung Asing',
        description:
          'Syarikat teknologi gergasa membuka kemudahan pemasangan dan ujian cip di Pulau Pinang, membawa mesin moden serta melatih ribuan jurutera tempatan.',
        image: 'bank_factory',
      },
      {
        title: 'Usahawan Tempatan Menjual Produk melalui E-Dagang Global',
        tag: 'Infrastruktur ICT',
        description:
          'Dengan platform e-dagang dan logistik pantas, produk batik dan makanan halal Malaysia boleh dipesan terus oleh pelanggan di London atau Tokyo dalam beberapa saat.',
        image: 'daily',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah syarikat teknologi dari Jerman membina pusat pengeluaran bateri EV di Malaysia dan melatih jurutera tempatan. Apakah kesan langsungnya terhadap Keluk Kemungkinan Pengeluaran (KKP) Malaysia?',
      choices: [
        {
          label: 'Keluk KKP beralih ke kanan (Pertumbuhan kapasiti pengeluaran)',
          result:
            'Tepat! Kemasukan modal, teknologi baharu dan kemahiran buruh daripada FDI meningkatkan keupayaan pengeluaran maksimum negara, menganjakkan KKP keluar ke kanan.',
        },
        {
          label: 'Keluk KKP beralih ke kiri kerana persaingan',
          result:
            'Kurang tepat. KKP hanya beralih ke kiri jika berlaku bencana alam besar atau kemerosotan sumber ekonomi yang teruk.',
        },
        {
          label: 'Titik pengeluaran bergerak masuk ke dalam keluk KKP',
          result:
            'Kurang tepat. Titik di dalam keluk KKP menunjukkan ketidakcekapan dan pengangguran, bukan pertambahan modal dan teknologi.',
        },
      ],
    },
    simulatorKey: '2.1',
    examples: [
      {
        title: 'Menganalisis Dorongan & Risiko Syarikat Multinasional (MNC)',
        question:
          'Syarikat elektronik dari Korea Selatan memilih untuk membuka kilang di Selangor berbanding mengeksport terus dari negaranya. Nyatakan tiga faktor pendorong dan dua risiko yang mungkin dihadapi.',
        steps: [
          'Dorongan 1: Menjimatkan kos pengangkutan laut yang tinggi bagi barangan pukal dan sensitif.',
          'Dorongan 2: Mengatasi perlindungan perdagangan (duti import/kuota) dengan mengeluarkan terus di dalam pasaran sasaran.',
          'Dorongan 3: Memanfaatkan insentif cukai kerajaan Malaysia (taraf perintis MIDA) dan tenaga kerja mahir.',
          'Risiko: Terdedah kepada turun naik kadar pertukaran asing (KRW/MYR) serta risiko perubahan dasar atau peraturan buruh tempatan.',
        ],
        answer: 'Dorongan melibatkan kos, pasaran & insentif; risiko melibatkan mata wang & dasar.',
        examTip:
          'Pastikan kamu dapat menyenaraikan 4 cara syarikat asing melakukan FDI: (1) Membina kemudahan pengeluaran baharu, (2) Pengambilalihan syarikat tempatan, (3) Usaha sama (joint venture), dan (4) Membuka subsidiari.',
      },
      {
        title: 'Menilai Kesan Positif dan Negatif FDI kepada Negara Tuan Rumah',
        question:
          'Berikan dua kesan positif dan dua kesan negatif kemasukan FDI yang tinggi ke Malaysia.',
        steps: [
          'Kesan Positif: Pemindahan teknologi moden kepada pekerja tempatan dan peningkatan pertumbuhan ekonomi (KKP beralih ke kanan).',
          'Kesan Negatif: Aliran keluar keuntungan (dividen) ke negara asal pelabur dan risiko pencemaran alam sekitar atau ketidakseimbangan pendapatan wilayah.',
        ],
        answer: 'FDI memacu KDNK dan teknologi tetapi perlu dipantau bagi mengelak pencemaran dan aliran keluar untung.',
        examTip:
          'Dalam kertas SPM, mengaitkan FDI dengan anjakan keluar Keluk Kemungkinan Pengeluaran (KKP) akan memberi markah analisis yang kukuh.',
      },
    ],
    applications: [
      {
        title: 'Malaysia sebagai Hab Pusat Data & Semikonduktor Serantau',
        contextTag: 'FDI Malaysia Terkini',
        scenario:
          'Pelabur gergasi teknologi global melabur puluhan bilion ringgit membangunkan pusat data AI dan kemudahan semikonduktor di Johor, Selangor dan Pulau Pinang melalui kelulusan MIDA.',
        analysisPoints: [
          'Insentif kerajaan seperti taraf perintis dan zon ekonomi khas (JS-SEZ) menjadi tarikan utama pelabur global.',
          'Mewujudkan peluang pekerjaan berpendapatan tinggi untuk graduan kejuruteraan dan sains komputer tempatan.',
          'Memerlukan pengurusan sumber air dan tenaga elektrik hijau yang cekap supaya tidak membebankan komuniti tempatan.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Pengembangan Syarikat Multinasional Malaysia ke Luar Negara',
        contextTag: 'MNC Tempatan',
        scenario:
          'Syarikat Malaysia seperti Petronas, Axiata, IHH Healthcare dan Sime Darby beroperasi di puluhan negara Asia dan Eropah untuk menguasai pasaran global.',
        analysisPoints: [
          'Meluaskan saiz pasaran melampaui 33 juta penduduk Malaysia.',
          'Membawa pulang pendapatan pelaburan ke dalam Akaun Semasa Malaysia apabila cawangan luar negara mencatat keuntungan.',
        ],
        image: 'props',
      },
    ],
    conceptMap: {
      center: 'Globalisasi & FDI',
      branches: [
        {
          title: 'Ciri & Penggalak Globalisasi',
          items: ['Pasaran, peserta, komunikasi & peraturan baharu', 'Insentif kerajaan (MIDA, taraf perintis)', 'Infrastruktur ICT, pengangkutan & pelancongan'],
        },
        {
          title: 'Syarikat Multinasional (MNC)',
          items: ['Meluaskan pasaran & bahan mentah', 'Atasi sekatan & kos pengangkutan', 'Risiko: politik, mata wang, aset'],
        },
        {
          title: 'Pelaburan Langsung Asing (FDI)',
          items: ['4 Cara: Bina baharu, ambil alih, usaha sama, subsidiari', 'Positif: KKP ke kanan, teknologi, peluang kerja', 'Negatif: Aliran untung keluar, pencemaran, jurang wilayah'],
        },
      ],
    },
    formulas: [
      {
        name: 'Kesan FDI atas Keluk KKP',
        expr: 'Kemasukan Modal + Teknologi Asing  ⇒  KKP beralih ke kanan',
        note: 'Menunjukkan peningkatan keupayaan pengeluaran maksimum ekonomi negara.',
      },
    ],
    glossary: [
      {
        bm: 'Globalisasi',
        bi: 'Globalization',
        meaning: 'Proses integrasi ekonomi, sosial dan teknologi antara negara tanpa halangan sempadan yang ketara.',
      },
      {
        bm: 'Syarikat Multinasional (MNC)',
        bi: 'Multinational Corporation',
        meaning: 'Firma besar yang beroperasi di beberapa negara melalui cawangan atau anak syarikat.',
      },
      {
        bm: 'Pelaburan Langsung Asing (FDI)',
        bi: 'Foreign Direct Investment',
        meaning: 'Pelaburan firma asing ke dalam aset fizikal pengeluaran seperti kilang atau subsidiari di negara lain.',
      },
      {
        bm: 'Taraf Perintis',
        bi: 'Pioneer Status',
        meaning: 'Insentif pengecualian cukai sebahagian atau penuh kepada syarikat yang melabur dalam sektor digalakkan.',
      },
    ],
    quizzes: [
      {
        id: '2.1-q1',
        question: 'Apakah peranan Lembaga Pembangunan Pelaburan Malaysia (MIDA) dalam menggalakkan globalisasi?',
        options: [
          'Menetapkan harga maksimum bagi barangan runcit tempatan',
          'Menarik pelaburan langsung asing melalui promosi dan insentif seperti taraf perintis',
          'Mengawal kadar tukaran mata wang asing di pasaran terbuka',
          'Mencetak mata wang Ringgit Malaysia',
        ],
        correctIndex: 1,
        explanation:
          'MIDA ialah agensi kerajaan yang mempromosi dan menyelaras pelaburan sektor pembuatan serta perkhidmatan termasuk pemberian insentif taraf perintis.',
      },
      {
        id: '2.1-q2',
        question: 'Cara kemasukan FDI manakah yang melibatkan perkongsian modal antara pelabur asing dengan firma tempatan?',
        options: ['Usaha sama (Joint venture)', 'Subsidiari milik penuh', 'Embargo perdagangan', 'Kuota import'],
        correctIndex: 0,
        explanation:
          'Usaha sama menggabungkan kepakaran, modal dan rangkaian pasaran antara firma tempatan dengan pelabur asing.',
      },
      {
        id: '2.1-q3',
        question: 'Manakah antara berikut merupakan kesan NEGATIF pelaburan langsung asing (FDI) kepada negara membangun?',
        options: [
          'Kemasukan teknologi pengeluaran baharu',
          'Pertambahan peluang pekerjaan berteknologi tinggi',
          'Aliran keluar keuntungan ke negara asal firma asing',
          'Anjakan keluar keluk kemungkinan pengeluaran',
        ],
        correctIndex: 2,
        explanation:
          'Syarikat asing cenderung menghantar pulang sebahagian besar keuntungan atau dividen ke negara ibu pejabat mereka.',
      },
      {
        id: '2.1-q4',
        question: 'Mengapakah firma antarabangsa sanggup menubuhkan kilang di Malaysia walaupun kos gaji tempatan meningkat?',
        options: [
          'Untuk mengelakkan tarif import dan menikmati kestabilan infrastruktur pengangkutan serta ICT',
          'Kerana Malaysia melarang semua syarikat asing menjual produk di pasaran tempatan',
          'Untuk menaikkan kadar pengangguran negara asal mereka',
          'Supaya mereka tidak perlu mematuhi mana-mana piawaian kualiti',
        ],
        correctIndex: 0,
        explanation:
          'Infrastruktur pelabuhan, lebuh raya, rangkaian ICT serta kestabilan dasar pelaburan menjadikan Malaysia destinasi cekap kos bagi rantaian bekalan serantau.',
      },
    ],
    calcDrill: {
      prompt:
        'Sebuah projek usaha sama FDI bernilai RM450 juta melibatkan pegangan ekuiti firma asing sebanyak 60% dan firma tempatan sebanyak 40%. Berapakah nilai sumbangan modal firma asing (dalam RM juta)?',
      hint: '60% × RM450 juta',
      expectedValue: '270',
      acceptedAnswers: ['270', 'RM270', '270 juta', 'RM270 juta'],
      explanation: 'Modal firma asing = 0.60 × RM450 juta = RM270 juta.',
    },
    kbat: {
      scenario:
        'Sebuah negara sedang membangun menawarkan pengecualian cukai korporat selama 10 tahun kepada firma pembuatan asing untuk membina kilang baharu di kawasan luar bandar.',
      question:
        'Nilaikan kesan jangka panjang dasar tersebut terhadap ekonomi negara berkenaan. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta (Positif): Mempercepat pembangunan wilayah luar bandar dan mengurangkan jurang pendapatan',
        'Huraian: Pembinaan kilang membawa masuk infrastruktur jalan, elektrik, serta peluang pekerjaan kepada penduduk setempat',
        'Fakta (Positif): Berlaku pemindahan teknologi dan peningkatan kemahiran buruh tempatan',
        'Huraian: Produktiviti ekonomi meningkat dan keluk KKP beralih ke kanan',
        'Fakta (Negatif/Cabaran): Kerajaan kehilangan hasil cukai syarikat dalam tempoh 10 tahun dan berisiko terhadap kemusnahan alam sekitar',
        'Contoh: Jika tiada penguatkuasaan alam sekitar dan syarat latihan pekerja tempatan, firma mungkin hanya memanfaatkan buruh murah dan mencemarkan sungai',
      ],
    },
  },
  {
    id: '2.2',
    babId: 2,
    code: '2.2',
    title: 'Perdagangan Antarabangsa, Sekatan & Blok Ekonomi',
    shortDesc:
      'Sebab dan kepentingan perdagangan antarabangsa, 6 bentuk sekatan perdagangan, analisis keluk DD-SS bagi Tarif, Subsidi & Kuota serta peranan AFTA/WTO.',
    teacherIntro:
      'Mengapa Malaysia mengeksport minyak sawit dan semikonduktor tetapi mengimport gandum dan buah epal? Dan apa berlaku apabila negara mengenakan tarif atau kuota ke atas barang import? Mari kita lukis keluknya!',
    studentSummary:
      'Perdagangan antarabangsa (import, eksport, entrepot) wujud kerana perbezaan sumber, iklim, kecekapan dan cita rasa. Sekatan seperti tarif, subsidi dan kuota digunakan untuk melindungi industri tempatan.',
    definitionTitle: 'Konsep Perdagangan Antarabangsa & Sekatan',
    definitionText:
      'Perdagangan antarabangsa ialah urusan jual beli barang dan perkhidmatan merentasi sempadan negara. Sekatan perdagangan ialah halangan yang dikenakan kerajaan melalui instrumen tarif atau bukan tarif bagi mengawal kemasukan import serta melindungi industri tempatan.',
    breakdownItems: [
      {
        title: 'Sebab & Kepentingan Perdagangan',
        detail:
          'Berlaku kerana perbezaan sumber semula jadi, iklim & tanih, kecekapan pengeluaran (faedah berbanding), budaya, harga faktor dan cita rasa. Ia meluaskan pasaran, pilihan pengguna dan menggalakkan pemindahan teknologi.',
        color: 'sky',
      },
      {
        title: 'Tarif (Spesifik & Ad Valorem)',
        detail:
          'Cukai ke atas barang import. Tarif menaikkan harga barang import daripada P_w kepada P_t, mengurangkan kuantiti import (Q1Q2 mengecil kepada Q3Q4) dan menjana hasil cukai kerajaan.',
        color: 'rose',
      },
      {
        title: 'Subsidi & Kuota Import',
        detail:
          'Subsidi kepada pengeluar tempatan menganjak keluk penawaran domestik (SS) ke kanan tanpa menaikkan harga pasaran. Kuota mengehadkan kuantiti fizikal barang import secara langsung.',
        color: 'amber',
      },
      {
        title: 'Blok Ekonomi & Perjanjian Perdagangan',
        detail:
          'Contohnya Kesatuan Eropah (EU), AFTA (Skim CEPT ASEAN) dan WTO/GATT yang menggalakkan liberalisasi perdagangan melalui pengurangan tarif antara negara ahli.',
        color: 'violet',
      },
    ],
    situations: [
      {
        title: 'Pelabuhan Tanjung Pelepas & Pelabuhan Klang',
        tag: 'Eksport, Import & Entrepot',
        description:
          'Kontena cip elektronik dieksport ke Amerika Syarikat manakala komponen jentera diimport masuk. Pelabuhan entrepot seperti Singapura pula mengimport dan mengeksport semula barang ke negara jiran.',
        image: 'market',
      },
      {
        title: 'Kereta Tempatan vs Kereta Import Terkena Duti',
        tag: 'Kesan Tarif Import',
        description:
          'Duti import ke atas kenderaan asing menjadikan harganya lebih tinggi di bilik pameran, lalu memberi ruang kepada pengeluar automotif tempatan bersaing dan meningkatkan jualan.',
        image: 'props',
      },
    ],
    miniInteractive: {
      prompt:
        'Kerajaan memberi bantuan kewangan seunit kepada pengeluar beras tempatan supaya kos pengeluaran turun dan pengeluaran tempatan bertambah tanpa menaikkan harga beras pengguna. Apakah bentuk dasar ini?',
      choices: [
        {
          label: 'Subsidi kepada pengeluar tempatan',
          result:
            'Tepat! Subsidi mengurangkan kos pengeluaran pengeluar domestik, menganjakkan keluk SS tempatan ke kanan dan mengurangkan keperluan import pada harga pasaran dunia yang sama.',
        },
        {
          label: 'Tarif ad valorem',
          result:
            'Kurang tepat. Tarif ad valorem ialah cukai mengikut peratusan nilai barang import yang menaikkan harga pasaran domestik daripada P_w kepada P_t.',
        },
        {
          label: 'Embargo perdagangan',
          result:
            'Salah. Embargo ialah larangan penuh atau pemulauan perdagangan terhadap sesebuah negara atas sebab politik atau keselamatan.',
        },
      ],
    },
    simulatorKey: '2.2',
    examples: [
      {
        title: 'Analisis Keluk DD-SS Kesan Pengenaan Tarif Import',
        question:
          'Harga dunia seunit barang ialah RM20. Pada harga ini, penawaran tempatan ialah 30 unit dan permintaan tempatan ialah 90 unit. Selepas tarif RM5 dikenakan, harga naik kepada RM25, penawaran tempatan naik kepada 45 unit dan permintaan turun kepada 75 unit. Hitung pengurangan import dan hasil kerajaan.',
        steps: [
          'Langkah 1: Import sebelum tarif = Qd − Qs = 90 − 30 = 60 unit.',
          'Langkah 2: Import selepas tarif = Qd − Qs = 75 − 45 = 30 unit.',
          'Langkah 3: Pengurangan import = 60 − 30 = 30 unit.',
          'Langkah 4: Hasil cukai tarif kerajaan = Tarif seunit × Kuantiti import baharu = RM5 × 30 unit = RM150.',
        ],
        answer: 'Import berkurang sebanyak 30 unit; Hasil cukai kerajaan = RM150.',
        examTip:
          'Dalam rajah tarif SPM, kawasan segi empat di tengah-tengah antara Q3 dan Q4 pada ketinggian (P_t − P_w) mewakili hasil kerajaan!',
      },
      {
        title: 'Membezakan Tarif Spesifik dan Tarif Ad Valorem',
        question:
          'Kira jumlah duti import bagi beg kulit bernilai RM800 jika dikenakan (a) tarif spesifik RM120 seunit, atau (b) tarif ad valorem 20%.',
        steps: [
          'Langkah 1 (Tarif Spesifik): Dikenakan mengikut kuantiti fizikal = RM120 bagi setiap beg tanpa mengira harganya.',
          'Langkah 2 (Tarif Ad Valorem): Dikenakan mengikut peratus nilai = 20% × RM800 = RM160.',
        ],
        answer: '(a) RM120; (b) RM160.',
        examTip:
          'Senarai 6 sekatan perdagangan wajib ingat: Tarif, Subsidi, Kuota, Kawalan pertukaran asing, Embargo, dan Sekatan bukan ekonomi (SIRIM/piawaian kesihatan).',
      },
    ],
    applications: [
      {
        title: 'Skim CEPT-AFTA & Perjanjian Perdagangan Bebas (RCEP / CPTPP)',
        contextTag: 'Liberalisasi Perdagangan',
        scenario:
          'Melalui AFTA dan perjanjian perdagangan serantau seperti RCEP, Malaysia menikmati pengurangan tarif hampir 0% apabila mengeksport barangan pembuatan ke negara rakan dagang ASEAN.',
        analysisPoints: [
          'Meluaskan pasaran firma Malaysia tanpa halangan cukai yang tinggi di luar negara.',
          'Pengguna menikmati barang import pada harga lebih kompetitif dengan pilihan lebih banyak.',
          'Cabaran: Industri tempatan yang kurang cekap berisiko tertekan oleh lambakan produk asing yang murah.',
        ],
        image: 'market',
      },
      {
        title: 'Tindakan Antilambakan & Piawaian SIRIM / Halal JAKIM',
        contextTag: 'Sekatan Bukan Ekonomi',
        scenario:
          'Bagi melindungi pengguna serta pengeluar tempatan, barang elektrik import wajib melepasi ujian keselamatan SIRIM dan produk makanan memerlukan pengiktirafan Halal yang sah.',
        analysisPoints: [
          'Sekatan bukan ekonomi memastikan kualiti, keselamatan dan sensitiviti agama pengguna dipelihara.',
          'Duti antilambakan pula menghalang negara luar menjual barang berlebihan pada harga di bawah kos untuk membunuh industri tempatan.',
        ],
        image: 'props',
      },
    ],
    conceptMap: {
      center: 'Perdagangan Antarabangsa',
      branches: [
        {
          title: 'Konsep & Sebab Wujud',
          items: ['Import, Eksport, Entrepot', 'Sumber semula jadi & iklim', 'Faedah berbanding & kecekapan', 'Cita rasa & budaya'],
        },
        {
          title: '6 Sekatan Perdagangan',
          items: ['Tarif (spesifik & ad valorem)', 'Subsidi pengeluar domestik', 'Kuota kuantiti import', 'Kawalan pertukaran asing, Embargo & Bukan Ekonomi'],
        },
        {
          title: 'Blok & Perjanjian',
          items: ['EU (Kesatuan Eropah)', 'AFTA (Skim CEPT ASEAN)', 'GATT / WTO (Liberalisasi)'],
        },
      ],
    },
    formulas: [
      {
        name: 'Kuantiti Import Pasaran Terbuka',
        expr: 'Import = Kuantiti Diminta Domestik (Qd) − Kuantiti Ditawar Domestik (Qs)',
        note: 'Berlaku apabila harga dunia (Pw) lebih rendah daripada harga keseimbangan domestik.',
      },
      {
        name: 'Hasil Cukai Tarif Kerajaan',
        expr: 'Hasil Tarif = Kadar Tarif Seunit × Kuantiti Import Selepas Tarif',
        note: 'Dalam rajah keluk DD-SS, diwakili oleh luas segi empat tepat antara garis harga Pt dan Pw.',
      },
    ],
    glossary: [
      {
        bm: 'Perdagangan Entrepot',
        bi: 'Entrepot Trade',
        meaning: 'Aktiviti mengimport barangan dari negara asing untuk diproses semula atau dieksport terus ke negara ketiga.',
      },
      {
        bm: 'Tarif Ad Valorem',
        bi: 'Ad Valorem Tariff',
        meaning: 'Cukai import yang dikenakan berdasarkan peratusan daripada nilai harga barang yang diimport.',
      },
      {
        bm: 'Kuota Import',
        bi: 'Import Quota',
        meaning: 'Had maksimum kuantiti fizikal sesuatu barang yang dibenarkan masuk ke dalam negara bagi tempoh tertentu.',
      },
      {
        bm: 'Dasar Antilambakan',
        bi: 'Anti-Dumping Policy',
        meaning: 'Tindakan sekatan terhadap pengeksport asing yang menjual barang jauh di bawah kos pengeluaran bagi menyingkirkan pesaing.',
      },
    ],
    quizzes: [
      {
        id: '2.2-q1',
        question: 'Apakah perbezaan kesan antara pengenaan tarif berbanding pemberian subsidi kepada pengeluar tempatan?',
        options: [
          'Tarif menaikkan harga pasaran barang kepada pengguna, manakala subsidi mengekalkan harga dunia yang rendah',
          'Subsidi memberikan hasil cukai terus kepada kerajaan',
          'Tarif meningkatkan kuantiti import manakala subsidi mengharamkan import',
          'Kedua-duanya menganjak keluk permintaan tempatan ke kiri',
        ],
        correctIndex: 0,
        explanation:
          'Tarif menaikkan harga pasaran dari Pw ke Pt (membebankan pengguna), manakala subsidi menganjak keluk penawaran domestik ke kanan pada harga asal Pw.',
      },
      {
        id: '2.2-q2',
        question: 'Larangan penuh terhadap sebarang urusan eksport dan import dengan sesebuah negara atas faktor politik dikenali sebagai...',
        options: ['Kuota', 'Tarif spesifik', 'Embargo', 'Liberalisasi'],
        correctIndex: 2,
        explanation:
          'Embargo ialah sekatan perdagangan paling tegas berupa pemulauan atau larangan penuh hubungan perdagangan dengan negara sasaran.',
      },
      {
        id: '2.2-q3',
        question: 'Apakah matlamat utama Skim CEPT di bawah Kawasan Perdagangan Bebas ASEAN (AFTA)?',
        options: [
          'Menghapuskan mata wang semua negara anggota ASEAN',
          'Mengurangkan dan menghapuskan tarif sesama negara anggota ASEAN untuk menggalakkan perdagangan serantau',
          'Mewajibkan negara anggota mengharamkan import dari Eropah',
          'Menetapkan harga minimum bagi semua barangan elektronik',
        ],
        correctIndex: 1,
        explanation:
          'Skim Tarif Keutamaan Sama Rata (CEPT) menurunkan kadar tarif antara negara anggota ASEAN ke paras 0%–5% bagi merangsang perdagangan intra-ASEAN.',
      },
      {
        id: '2.2-q4',
        question: 'Antara berikut, manakah tujuan kerajaan melindungi industri muda tempatan melalui sekatan perdagangan?',
        options: [
          'Supaya firma tempatan kekal bergantung kepada subsidi selamanya',
          'Memberi masa kepada industri baharu berkembang mencapai ekonomi bidangan sebelum bersaing secara terbuka',
          'Mengurangkan hasil eksport negara',
          'Menggalakkan pengaliran keluar mata wang asing',
        ],
        correctIndex: 1,
        explanation:
          'Industri muda (infant industry) belum mempunyai kecekapan skala besar untuk bersaing dengan syarikat gergasi asing tanpa perlindungan sementara.',
      },
    ],
    calcDrill: {
      prompt:
        'Selepas pengenaan tarif RM15 seunit, kuantiti diminta domestik ialah 120 unit manakala penawaran pengeluar tempatan ialah 75 unit. Hitungkan jumlah hasil cukai tarif yang dikutip kerajaan (dalam RM).',
      hint: 'Import selepas tarif = 120 − 75, kemudian darabkan dengan tarif RM15.',
      expectedValue: '675',
      acceptedAnswers: ['675', 'RM675', 'RM 675'],
      explanation: 'Kuantiti import selepas tarif = 120 − 75 = 45 unit. Hasil kerajaan = 45 × RM15 = RM675.',
    },
    kbat: {
      scenario:
        'Pengeluar pakaian tempatan mengadu berlaku lambakan baju murah dari luar negara sehingga menjejaskan jualan kilang tempatan dan mengancam pekerjaan 2,000 pekerja.',
      question:
        'Wajarkah kerajaan mengenakan tarif import bagi menangani isu tersebut? Berikan hujah anda dari sudut pengeluar dan pengguna. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Pendirian: Wajar (atau wajar dengan syarat bersifat sementara)',
        'Hujah Pengeluar/Ekonomi (Fakta): Tarif melindungi industri tempatan dan menjamin pekerjaan pekerja tempatan',
        'Huraian: Harga pakaian import meningkat menjadikan pakaian tempatan lebih berdaya saing, sekali gus mengelak pengangguran dan menambah hasil cukai kerajaan',
        'Hujah Pengguna/Risiko (Fakta): Tarif menyebabkan pengguna terpaksa membayar harga lebih tinggi dan pilihan menjadi terhad',
        'Huraian: Jika perlindungan dikekalkan terlalu lama, firma tempatan mungkin menjadi kurang cekap dan kurang berinovasi',
        'Kesimpulan/Contoh: Kerajaan wajar mengenakan tarif antilambakan sementara sambil menggalakkan firma tempatan meningkatkan kecekapan teknologi',
      ],
    },
  },
  {
    id: '2.3',
    babId: 2,
    code: '2.3',
    title: 'Imbangan Pembayaran & Akaun Semasa',
    shortDesc:
      'Membezakan eksport/import nampak dan tak nampak, struktur Akaun Semasa, Modal & Kewangan serta sebab dan cara mengatasi defisit akaun semasa.',
    teacherIntro:
      'Setiap kali rakyat Malaysia membeli barang dari luar negara, melancong ke luar negara, atau syarikat Malaysia mengeksport sawit dan cip elektronik, aliran wang masuk dan keluar itu direkodkan dalam satu penyata besar bernama Imbangan Pembayaran!',
    studentSummary:
      'Imbangan pembayaran merekodkan semua transaksi kewangan antara penduduk Malaysia dengan negara lain melalui tiga akaun utama: Akaun Semasa, Akaun Modal dan Akaun Kewangan.',
    definitionTitle: 'Konsep Imbangan Pembayaran & Akaun Semasa',
    definitionText:
      'Imbangan pembayaran ialah satu penyata kewangan yang merekodkan semua aliran masuk (kredit, +) dan aliran keluar (debit, −) mata wang antara sesebuah negara dengan negara-negara lain dalam tempoh setahun. Akaun Semasa merekodkan penerimaan dan pembayaran bagi barang nampak, perkhidmatan, pendapatan primer dan pendapatan sekunder.',
    breakdownItems: [
      {
        title: 'Barang Nampak vs Tak Nampak (Perkhidmatan)',
        detail:
          'Barang nampak ialah komoditi fizikal seperti keluaran pembuatan, pertanian dan perlombongan (atau barang pengantara, modal & pengguna). Barang tak nampak ialah perkhidmatan seperti pengangkutan, pelancongan, kewangan, pembinaan dan insurans.',
        color: 'sky',
      },
      {
        title: '4 Sub-Akaun dalam Akaun Semasa',
        detail:
          '1) Akaun Barangan (Imbangan Dagangan), 2) Akaun Perkhidmatan, 3) Akaun Pendapatan Primer (pampasan pekerja & pendapatan pelaburan), dan 4) Akaun Pendapatan Sekunder (bayaran pindahan seperti kiriman wang pekerja asing).',
        color: 'violet',
      },
      {
        title: 'Akaun Modal, Kewangan & Aset Rizab',
        detail:
          'Akaun Modal mencatat pindahan modal & aset bukan kewangan; Akaun Kewangan mencatat pelaburan langsung (FDI), pelaburan portfolio dan pelaburan lain. Baki keseluruhan diimbangkan melalui perubahan aset rizab BNM.',
        color: 'amber',
      },
      {
        title: 'Lebihan vs Defisit Akaun Semasa',
        detail:
          'Lebihan berlaku apabila jumlah penerimaan (+) melebihi pembayaran (−). Defisit berlaku apabila pembayaran melebihi penerimaan, yang melemahkan nilai mata wang dan mengurangkan rizab antarabangsa jika berpanjangan.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Pelancong Asing Melawat Melaka & Pulau Langkawi',
        tag: 'Kredit (+) Akaun Perkhidmatan',
        description:
          'Pelancong dari Jepun membelanjakan wang untuk hotel, tiket muzium dan makanan di Malaysia. Transaksi ini dicatat sebagai eksport perkhidmatan (kredit) dalam Akaun Semasa.',
        image: 'daily',
      },
      {
        title: 'Kiriman Wang Pekerja Asing & Dividen Pelabur Asing',
        tag: 'Debit (−) Pendapatan Primer & Sekunder',
        description:
          'Syarikat asing menghantar pulang keuntungan pelaburan (Akaun Pendapatan Primer - Debit) dan pekerja asing mengirim wang gaji ke kampung halaman (Akaun Pendapatan Sekunder - Debit).',
        image: 'bank_factory',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah syarikat perkapalan Malaysia mengangkut kargo barangan milik syarikat Vietnam dari Ho Chi Minh ke Singapura dan dibayar caj perkhidmatan dalam USD. Di manakah transaksi ini direkodkan?',
      choices: [
        {
          label: 'Kredit (+) dalam Akaun Perkhidmatan (Akaun Semasa)',
          result:
            'Tepat sekali! Malaysia mengeksport perkhidmatan pengangkutan dan menerima aliran masuk wang dari luar negara, maka dicatat sebagai kredit (+).',
        },
        {
          label: 'Debit (−) dalam Akaun Barangan',
          result:
            'Kurang tepat. Perkhidmatan pengangkutan ialah barang tak nampak dan aliran wang adalah masuk ke Malaysia (kredit), bukan keluar.',
        },
        {
          label: 'Debit (−) dalam Akaun Pendapatan Sekunder',
          result:
            'Salah. Pendapatan sekunder hanya mencatat bayaran pindahan tanpa balasan seperti derma atau kiriman wang keluarga.',
        },
      ],
    },
    simulatorKey: '2.3',
    examples: [
      {
        title: 'Pengiraan Baki Akaun Semasa daripada Jadual Transaksi',
        question:
          'Diberi data (RM bilion): Akaun Barangan = +120, Akaun Perkhidmatan = −18, Akaun Pendapatan Primer = −45, Akaun Pendapatan Sekunder = −12. Hitung Imbangan Akaun Semasa.',
        steps: [
          'Langkah 1: Senaraikan keempat-empat komponen Akaun Semasa beserta tanda (+) dan (−).',
          'Langkah 2: Jumlahkan = (+120) + (−18) + (−45) + (−12).',
          'Langkah 3: Baki = 120 − 75 = +RM45 bilion.',
        ],
        answer: 'Lebihan Akaun Semasa sebanyak RM45 bilion.',
        examTip:
          'Ingat pola sebenar Malaysia! Malaysia lazimnya mencatat LEBIHAN besar dalam Akaun Barangan (eksport pembuatan & komoditi), tetapi mengalami DEFISIT dalam Akaun Perkhidmatan, Pendapatan Primer dan Pendapatan Sekunder.',
      },
      {
        title: 'Langkah Mengatasi Defisit Akaun Semasa',
        question:
          'Jika sesebuah negara mengalami defisit akaun semasa yang berterusan, cadangkan empat langkah penyelesaian.',
        steps: [
          'Langkah 1: Meningkatkan produktiviti dan kualiti barangan eksport bernilai tambah tinggi.',
          'Langkah 2: Menggalakkan industri gantian import dan kempen Belilah Barangan Buatan Malaysia.',
          'Langkah 3: Memajukan sektor pelancongan, pendidikan antarabangsa dan perkapalan tempatan bagi mengurangkan defisit perkhidmatan.',
          'Langkah 4: Melatih pekerja tempatan bagi mengurangkan kebergantungan kepada pekerja asing (kurangkan aliran keluar kiriman wang).',
        ],
        answer: 'Gabungan peningkatan eksport, gantian import, pemerkasaan perkhidmatan dan tenaga kerja tempatan.',
        examTip:
          'Soalan Akaun Semasa sangat kerap menguji perbezaan catatan Kredit (+) bagi wang masuk dan Debit (−) bagi wang keluar.',
      },
    ],
    applications: [
      {
        title: 'Struktur Akaun Semasa Malaysia & Kempen Tahun Melawat Malaysia',
        contextTag: 'Imbangan Pembayaran Malaysia',
        scenario:
          'Walaupun eksport elektrik & elektronik (E&E) dan minyak sawit sentiasa mencatat lebihan dagangan yang kukuh, aliran keluar dividen FDI serta perbelanjaan rakyat di luar negara menekan baki Akaun Perkhidmatan dan Pendapatan Primer.',
        analysisPoints: [
          'Tahun Melawat Malaysia menarik jutaan pelancong asing untuk meningkatkan penerimaan kredit dalam Akaun Perkhidmatan.',
          'Pemerkasaan pelabuhan dan syarikat logistik tempatan mengurangkan bayaran tambang kepada syarikat perkapalan asing.',
          'Pengeluaran makanan tempatan (sekuriti makanan) mengurangkan bil import makanan negara.',
        ],
        image: 'props',
      },
      {
        title: 'Aliran Eksport Utama Malaysia oleh MATRADE',
        contextTag: 'Perdagangan Barangan Nampak',
        scenario:
          'Barangan elektrik dan elektronik (E&E), produk petroleum, kimia dan minyak sawit merupakan antara eksport utama Malaysia ke China, Singapura, Amerika Syarikat dan Kesatuan Eropah.',
        analysisPoints: [
          'Kepelbagaian rakan dagang mengurangkan risiko jika satu pasaran utama mengalami kemelesetan.',
          'Penumpuan kepada eksport berteknologi tinggi menjana lebihan Akaun Barangan yang stabil.',
        ],
        image: 'bank_factory',
      },
    ],
    conceptMap: {
      center: 'Imbangan Pembayaran',
      branches: [
        {
          title: 'Akaun Semasa (4 Komponen)',
          items: ['Akaun Barangan (Eksport − Import)', 'Akaun Perkhidmatan (pelancongan, pengangkutan)', 'Pendapatan Primer (gaji, dividen pelaburan)', 'Pendapatan Sekunder (kiriman wang, pindahan)'],
        },
        {
          title: 'Akaun Modal & Kewangan',
          items: ['Akaun Modal (pindahan modal & aset)', 'Akaun Kewangan (FDI, portfolio, lain-lain)', 'Aset Rizab BNM mengimbangkan baki'],
        },
        {
          title: 'Lebihan vs Defisit Semasa',
          items: ['Lebihan: Penerimaan > Pembayaran', 'Defisit: Penerimaan < Pembayaran', 'Atasi: Gantian import, promosi eksport & pelancongan'],
        },
      ],
    },
    formulas: [
      {
        name: 'Imbangan Dagangan (Akaun Barangan)',
        expr: 'Imbangan Dagangan = Eksport Barang Nampak − Import Barang Nampak',
        note: 'Jika positif dikenali sebagai lebihan dagangan; jika negatif dikenali sebagai defisit dagangan.',
      },
      {
        name: 'Imbangan Akaun Semasa',
        expr: 'Akaun Semasa = Akaun Barangan + Perkhidmatan + Pendapatan Primer + Pendapatan Sekunder',
        note: 'Setiap item dikira berdasarkan nilai bersih (Kredit − Debit).',
      },
    ],
    glossary: [
      {
        bm: 'Imbangan Pembayaran',
        bi: 'Balance of Payments (BOP)',
        meaning: 'Rekod sistematik semua urus niaga ekonomi antara penduduk sesebuah negara dengan seluruh dunia dalam setahun.',
      },
      {
        bm: 'Barang Tak Nampak',
        bi: 'Invisibles (Services)',
        meaning: 'Urus niaga perkhidmatan antarabangsa seperti perkapalan, insurans, pelancongan dan perkhidmatan ICT.',
      },
      {
        bm: 'Pendapatan Primer',
        bi: 'Primary Income',
        meaning: 'Penerimaan dan pembayaran pampasan pekerja merentas sempadan serta pulangan pelaburan (dividen dan faedah).',
      },
      {
        bm: 'Pendapatan Sekunder',
        bi: 'Secondary Income',
        meaning: 'Bayaran pindahan satu hala tanpa balasan barang atau perkhidmatan seperti derma dan kiriman wang keluarga.',
      },
    ],
    quizzes: [
      {
        id: '2.3-q1',
        question: 'Pembelian tiket penerbangan syarikat asing dan percutian rakyat Malaysia di Korea Selatan direkodkan sebagai...',
        options: [
          'Kredit dalam Akaun Barangan',
          'Debit dalam Akaun Perkhidmatan',
          'Kredit dalam Akaun Kewangan',
          'Debit dalam Akaun Modal',
        ],
        correctIndex: 1,
        explanation:
          'Rakyat Malaysia menggunakan perkhidmatan negara asing dan wang mengalir keluar dari Malaysia, maka dicatat sebagai debit (−) dalam Akaun Perkhidmatan.',
      },
      {
        id: '2.3-q2',
        question: 'Komponen manakah yang TIDAK termasuk dalam pengiraan Akaun Semasa?',
        options: [
          'Akaun Barangan',
          'Akaun Perkhidmatan',
          'Akaun Pendapatan Primer',
          'Pelaburan Langsung Asing (FDI) dalam Akaun Kewangan',
        ],
        correctIndex: 3,
        explanation:
          'Pelaburan langsung asing (FDI) dan pelaburan portfolio direkodkan di dalam Akaun Kewangan, bukan Akaun Semasa.',
      },
      {
        id: '2.3-q3',
        question: 'Antara berikut, transaksi manakah dicatat sebagai KREDIT (+) dalam Akaun Pendapatan Primer Malaysia?',
        options: [
          'Firma asing di Pulau Pinang menghantar pulang dividen ke Amerika Syarikat',
          'Petronas menerima dividen daripada operasi carigali minyaknya di luar negara',
          'Malaysia mengimport jentera berat dari Jerman',
          'Pekerja asing menghantar wang kepada keluarga di negara asal',
        ],
        correctIndex: 1,
        explanation:
          'Pulangan pelaburan milik syarikat Malaysia dari luar negara membawa aliran masuk wang ke Malaysia, dicatat sebagai kredit dalam Akaun Pendapatan Primer.',
      },
      {
        id: '2.3-q4',
        question: 'Apakah implikasi negatif jika negara mengalami defisit Akaun Semasa secara berpanjangan?',
        options: [
          'Rizab pertukaran asing BNM semakin meningkat',
          'Rizab pertukaran asing negara semakin menyusut dan nilai mata wang cenderung jatuh',
          'Eksport barang tempatan meningkat secara automatik',
          'Kadar pengangguran sifar dicapai serta-merta',
        ],
        correctIndex: 1,
        explanation:
          'Defisit akaun semasa berterusan memaksa negara menggunakan rizab mata wang asing untuk membayar lebihan import dan komitmen luar negara.',
      },
    ],
    calcDrill: {
      prompt:
        'Akaun Barangan = +RM95 bilion, Akaun Perkhidmatan = −RM14 bilion, Akaun Pendapatan Primer = −RM38 bilion dan Akaun Pendapatan Sekunder = −RM11 bilion. Hitungkan Imbangan Akaun Semasa (dalam RM bilion).',
      hint: '95 − 14 − 38 − 11',
      expectedValue: '32',
      acceptedAnswers: ['32', '+32', 'RM32', 'RM32 bilion', '32 bilion'],
      explanation: '95 + (−14) + (−38) + (−11) = +RM32 bilion.',
    },
    kbat: {
      scenario:
        'Akaun Perkhidmatan Malaysia mencatat defisit berterusan kerana kebergantungan tinggi kepada kapal kargo asing serta peningkatan rakyat Malaysia melancong dan melanjutkan pelajaran ke luar negara.',
      question:
        'Cadangkan langkah berkesan yang boleh diambil kerajaan dan sektor swasta bagi mengurangkan defisit Akaun Perkhidmatan tersebut. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Memajukan sektor pelancongan domestik dan antarabangsa (Cuti-Cuti Malaysia / Tahun Melawat Malaysia)',
        'Huraian: Menarik lebih ramai pelancong asing berbelanja di Malaysia akan menambah catatan kredit dan mengurangkan aliran keluar pelancong tempatan',
        'Fakta: Memperkasa syarikat perkapalan, penerbangan dan logistik tempatan',
        'Huraian: Syarikat pengeksport tempatan menggunakan kapal dan insurans domestik lalu mengurangkan bayaran tambang kepada firma asing',
        'Fakta: Menjadikan Malaysia hab pendidikan tinggi dan pelancongan kesihatan serantau',
        'Contoh: Penawaran kursus universiti bertaraf antarabangsa dan hospital pakar menarik pelajar serta pesakit luar negara membawa masuk tukaran asing',
      ],
    },
  },
  {
    id: '2.4',
    babId: 2,
    code: '2.4',
    title: 'Kadar Pertukaran Asing',
    shortDesc:
      'Mengira pertukaran mata wang menggunakan Harga Belian & Jualan bank, memahami penentuan keseimbangan rajah DD-SS serta kesan kenaikan/kejatuhan RM.',
    teacherIntro:
      'Pernahkah kamu menukar duit Ringgit di pengurup wang atau melihat harga USD1 = RM4.40 dalam berita? Jom kuasai rahsia kiraan Harga Belian vs Harga Jualan bank dan bagaimana nilai Ringgit naik atau turun!',
    studentSummary:
      'Kadar pertukaran asing ialah harga satu unit mata wang negara lain dalam sebutan mata wang tempatan, ditentukan oleh persilangan permintaan dan penawaran mata wang dalam pasaran bebas.',
    definitionTitle: 'Konsep Kadar Pertukaran Asing (KSSM)',
    definitionText:
      'Kadar pertukaran asing ialah kadar yang menunjukkan nilai sesuatu mata wang negara berbanding dengan nilai mata wang negara lain. Dalam sistem terapung, kadar pertukaran ditentukan oleh kuasa permintaan (DD) dan penawaran (SS) mata wang tersebut di pasaran pertukaran asing.',
    breakdownItems: [
      {
        title: 'Kepentingan Pertukaran Asing',
        detail:
          'Diperlukan untuk membiayai import barang & perkhidmatan, membayar balik pinjaman luar negara, membuat pelaburan di luar negara dan mempertahankan nilai mata wang negara oleh BNM.',
        color: 'sky',
      },
      {
        title: 'Harga Belian vs Harga Jualan Bank',
        detail:
          'Tukar RM ke mata wang asing -> Bank MENJUAL mata wang asing -> Guna HARGA JUALAN. Tukar mata wang asing ke RM -> Bank MEMBELI mata wang asing -> Guna HARGA BELIAN. Harga Jualan sentiasa lebih tinggi daripada Harga Belian.',
        color: 'amber',
      },
      {
        title: '5 Faktor Permintaan & Penawaran Ringgit',
        detail:
          'Permintaan terhadap RM dipengaruhi oleh eksport negara, kadar faedah domestik, dan kemasukan pelabur/pelancong; Penawaran RM dipengaruhi oleh import negara, cita rasa barang import, kadar faedah luar negara dan spekulasi.',
        color: 'violet',
      },
      {
        title: 'Kesan Kenaikan vs Kejatuhan Nilai RM',
        detail:
          'Apabila RM NAIK nilai (appreciate): harga eksport Malaysia lebih mahal (kuantiti eksport turun), harga import lebih murah (kuantiti import naik). Apabila RM JATUH nilai (depreciate): harga eksport lebih murah (daya saing eksport naik), harga import lebih mahal.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Kaunter Pengurup Wang Sebelum Bercuti ke Luar Negara',
        tag: 'Harga Jualan vs Belian',
        description:
          'Sebelum ke Singapura, Encik Faiz menukar RM3,400 kepada Dolar Singapura (SGD). Pengurup wang menggunakan Harga Jualan (SGD) untuk memberi dolar kepada Encik Faiz.',
        image: 'daily',
      },
      {
        title: 'Kesan Ringgit Mengukuh Terhadap Eksport Perabot & Import Gandum',
        tag: 'Kesan Kadar Pertukaran',
        description:
          'Apabila USD1 berubah daripada RM4.70 kepada RM4.30 (RM mengukuh), pengimport gandum tempatan membayar lebih murah dalam RM, tetapi pembeli di AS mendapati perabot Malaysia menjadi sedikit mahal dalam USD.',
        image: 'market',
      },
    ],
    miniInteractive: {
      prompt:
        'Jadual bank memaparkan USD1.00: Harga Belian = RM4.35, Harga Jualan = RM4.45. Seorang pengeksport Malaysia baru menerima bayaran USD10,000 dan mahu menukarkannya kepada Ringgit Malaysia (RM). Kadar manakah yang digunakan bank?',
      choices: [
        {
          label: 'Harga Belian (RM4.35) -> Menerima RM43,500',
          result:
            'Betul! Bank MEMBELI Dolar AS daripada pelanggan untuk ditukarkan kepada Ringgit Malaysia, jadi kadar Harga Belian digunakan.',
        },
        {
          label: 'Harga Jualan (RM4.45) -> Menerima RM44,500',
          result:
            'Kurang tepat. Harga Jualan digunakan apabila pelanggan membawa Ringgit Malaysia dan mahu membeli mata wang asing daripada bank.',
        },
        {
          label: 'Purata kedua-dua harga iaitu RM4.40',
          result:
            'Salah. Bank perdagangan memperoleh keuntungan daripada perbezaan (spread) antara Harga Jualan dan Harga Belian.',
        },
      ],
    },
    simulatorKey: '2.4',
    examples: [
      {
        title: 'Pengiraan Pertukaran Asing Menggunakan Jadual Bank',
        question:
          'Jadual bank: JPY100 -> Harga Belian RM2.90, Harga Jualan RM3.05. Hitung (a) nilai Yen diperoleh untuk RM6,100, dan (b) nilai RM diperoleh daripada JPY50,000.',
        steps: [
          '(a) Tukar RM ke JPY -> Guna Harga Jualan (RM3.05 bagi setiap JPY100).',
          'Nilai JPY = (6,100 / 3.05) × 100 = 2,000 × 100 = JPY200,000.',
          '(b) Tukar JPY ke RM -> Guna Harga Belian (RM2.90 bagi setiap JPY100).',
          'Nilai RM = (50,000 / 100) × 2.90 = 500 × 2.90 = RM1,450.',
        ],
        answer: '(a) JPY200,000; (b) RM1,450.',
        examTip:
          'Awas mata wang disebut dalam 100 unit seperti Yen Jepun (JPY100), Baht Thailand (THB100) atau Rupiah Indonesia! Sentiasa bahagikan atau darabkan dengan 100.',
      },
      {
        title: 'Analisis Rajah DD-SS & Kesan Kenaikan Kadar Pertukaran RM',
        question:
          'Permintaan terhadap barangan eksport sawit dan elektronik Malaysia meningkat mendadak di pasaran dunia. Jelaskan kesannya terhadap kadar pertukaran Ringgit Malaysia.',
        steps: [
          'Langkah 1: Pengimport luar negara memerlukan lebih banyak Ringgit untuk membayar eksport Malaysia.',
          'Langkah 2: Keluk permintaan Ringgit (DD) beralih ke kanan dari D0D0 ke D1D1.',
          'Langkah 3: Pada kadar pertukaran asal, wujud lebihan permintaan RM yang menolak nilai RM naik sehingga mencapai keseimbangan baharu.',
        ],
        answer: 'Permintaan RM bertambah (keluk DD ke kanan) menyebabkan nilai Ringgit Malaysia meningkat.',
        examTip:
          'Ingat hukum kesan nilai mata wang: RM NAIK -> Eksport MAHAL (nilai eksport cenderung turun), Import MURAH -> Imbangan dagangan cenderung merosot. RM JATUH -> Eksport MURAH (daya saing naik), Import MAHAL.',
      },
    ],
    applications: [
      {
        title: 'Kesan Pengukuhan Ringgit Terhadap Sektor Pelancongan & Import Input',
        contextTag: 'Pasaran Kewangan Malaysia',
        scenario:
          'Apabila aliran masuk pelaburan asing meningkat dan kadar faedah Amerika Syarikat diturunkan, permintaan terhadap aset kewangan Malaysia meningkat dan mengukuhkan nilai Ringgit.',
        analysisPoints: [
          'Pengeluar tempatan yang mengimport bahan mentah dan mesin dari luar negara menikmati kos pengeluaran yang lebih rendah (meredakan inflasi diimport).',
          'Pelajar Malaysia di luar negara dan pengimport barang pengguna menikmati penjimatan kos.',
          'Pengeksport pula perlu meningkatkan produktiviti dan kualiti kerana harga barang Malaysia menjadi relatif lebih mahal kepada pembeli asing.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Peranan BNM Menstabilkan Turun Naik Melampau Ringgit',
        contextTag: 'Kestabilan Mata Wang',
        scenario:
          'Sekiranya berlaku spekulasi mata wang yang menjatuhkan nilai Ringgit secara mendadak, BNM boleh campur tangan menggunakan rizab pertukaran asing untuk membeli Ringgit di pasaran.',
        analysisPoints: [
          'Pembelian RM oleh BNM meningkatkan permintaan RM supaya kejatuhan melampau dapat ditampan.',
          'Kestabilan kadar pertukaran memberi keyakinan kepada pengeksport, pengimport dan pelabur asing merancang perniagaan.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'Kadar Pertukaran Asing',
      branches: [
        {
          title: 'Pengiraan Bank',
          items: ['RM -> Asing: Guna Harga Jualan', 'Asing -> RM: Guna Harga Belian', 'Awasi unit 100 (cth: JPY100, THB100)'],
        },
        {
          title: 'Penentuan Keseimbangan (DD-SS)',
          items: ['Eksport & kadar faedah tarik DD', 'Import & spekulasi dorong SS', 'DD > SS: RM naik; SS > DD: RM turun'],
        },
        {
          title: 'Kesan Perubahan Nilai RM',
          items: ['RM Naik: Eksport mahal, Import murah', 'RM Turun: Eksport murah, Import mahal', 'Menjejaskan imbangan dagangan'],
        },
      ],
    },
    formulas: [
      {
        name: 'Tukar RM kepada Mata Wang Asing (Harga Jualan)',
        expr: 'Mata Wang Asing = (Jumlah RM / Harga Jualan) × Unit Mata Wang',
        note: 'Unit mata wang biasanya 1 (USD, SGD, EUR) atau 100 (JPY, THB, IDR).',
      },
      {
        name: 'Tukar Mata Wang Asing kepada RM (Harga Belian)',
        expr: 'Jumlah RM = (Jumlah Mata Wang Asing / Unit Mata Wang) × Harga Belian',
        note: 'Bank membeli mata wang asing daripada pelanggan pada kadar Harga Belian.',
      },
    ],
    glossary: [
      {
        bm: 'Kadar Pertukaran Asing',
        bi: 'Foreign Exchange Rate',
        meaning: 'Harga atau nilai seunit mata wang asing yang dinyatakan dalam unit mata wang tempatan.',
      },
      {
        bm: 'Harga Belian',
        bi: 'Buying Rate',
        meaning: 'Kadar yang digunakan oleh bank apabila membeli mata wang asing daripada pelanggan.',
      },
      {
        bm: 'Harga Jualan',
        bi: 'Selling Rate',
        meaning: 'Kadar yang digunakan oleh bank apabila menjual mata wang asing kepada pelanggan.',
      },
      {
        bm: 'Spekulasi Mata Wang',
        bi: 'Currency Speculation',
        meaning: 'Tindakan membeli dan menjual mata wang asing demi meraih keuntungan daripada perubahan kadar pertukaran.',
      },
    ],
    quizzes: [
      {
        id: '2.4-q1',
        question:
          'Seorang pelancong dari Singapura ingin menukar SGD500 kepada Ringgit Malaysia di bank. Jadual bank menunjukkan SGD1.00: Belian RM3.25, Jualan RM3.35. Berapakah jumlah RM yang diperolehnya?',
        options: ['RM1,625.00', 'RM1,675.00', 'RM149.25', 'RM153.85'],
        correctIndex: 0,
        explanation:
          'Menukar mata wang asing (SGD) kepada RM bermakna bank membeli SGD tersebut -> guna Harga Belian = 500 × RM3.25 = RM1,625.00.',
      },
      {
        id: '2.4-q2',
        question: 'Apakah kesan apabila nilai Ringgit Malaysia jatuh berbanding Dolar AS daripada USD1 = RM4.20 kepada USD1 = RM4.60?',
        options: [
          'Harga barang import Malaysia menjadi lebih murah',
          'Harga barang eksport Malaysia menjadi relatif lebih murah kepada pembeli Amerika Syarikat',
          'Rakyat Malaysia berbelanja lebih murah apabila melancong ke Amerika Syarikat',
          'Jumlah kuantiti import dari Amerika Syarikat akan meningkat mendadak',
        ],
        correctIndex: 1,
        explanation:
          'Apabila RM menyusut nilai, pembeli asing menggunakan lebih sedikit USD untuk membeli barang Malaysia yang sama harga dalam RM, meningkatkan daya saing eksport.',
      },
      {
        id: '2.4-q3',
        question: 'Faktor manakah yang menyebabkan keluk permintaan terhadap Ringgit Malaysia (DD) beralih ke kanan?',
        options: [
          'Rakyat Malaysia meningkatkan pembelian kereta import dari Eropah',
          'Kadar faedah di Malaysia dinaikkan menarik kemasukan modal pelabur asing',
          'Pelancong Malaysia beramai-ramai bercuti ke luar negara',
          'Harga komoditi eksport Malaysia jatuh merudum di pasaran dunia',
        ],
        correctIndex: 1,
        explanation:
          'Kadar faedah domestik yang menarik menggalakkan pelabur asing menukar mata wang mereka kepada RM untuk melabur di Malaysia, menganjakkan keluk DD ke kanan.',
      },
      {
        id: '2.4-q4',
        question: 'Mengapakah sesebuah negara memerlukan simpanan rizab pertukaran asing yang mencukupi?',
        options: [
          'Untuk membiayai import, membayar hutang luar negara dan menstabilkan nilai mata wang negara',
          'Untuk menghentikan semua pelaburan langsung asing',
          'Untuk menaikkan inflasi domestik dengan cepat',
          'Untuk menggantikan penggunaan Ringgit di pasar raya tempatan',
        ],
        correctIndex: 0,
        explanation:
          'Pertukaran asing penting bagi membiayai import, melunaskan pinjaman luar negara, membuat pelaburan luar serta mempertahankan kestabilan nilai mata wang.',
      },
    ],
    calcDrill: {
      prompt:
        'Jadual bank bagi 1 Dolar Australia (AUD1.00) ialah Harga Belian RM2.90 dan Harga Jualan RM3.00. Puan Farah ingin menukar RM4,500 kepada AUD untuk perbelanjaan anaknya yang belajar di Sydney. Berapakah jumlah AUD yang diperoleh?',
      hint: 'Tukar RM ke mata wang asing guna Harga Jualan: 4,500 / 3.00',
      expectedValue: '1500',
      acceptedAnswers: ['1500', '1,500', 'AUD1500', 'AUD 1500', 'AUD1,500'],
      explanation: 'Menukar RM kepada AUD menggunakan Harga Jualan (RM3.00). Jumlah = 4,500 / 3.00 = AUD1,500.',
    },
    kbat: {
      scenario:
        'Dalam tempoh enam bulan, kadar pertukaran Ringgit Malaysia mengukuh daripada USD1 = RM4.70 kepada USD1 = RM4.20 berikutan kemasukan pelaburan asing dan pertumbuhan ekonomi yang kukuh.',
      question:
        'Analisis kesan pengukuhan nilai Ringgit tersebut terhadap pengeksport Malaysia, pengimport bahan mentah dan imbangan dagangan negara. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta (Pengeksport): Barang eksport Malaysia menjadi relatif lebih mahal kepada pembeli luar negara',
        'Huraian: Pembeli asing perlu membayar lebih banyak USD bagi jumlah RM yang sama, menyebabkan kuantiti permintaan eksport cenderung berkurang',
        'Fakta (Pengimport): Harga bahan mentah dan barang modal import menjadi lebih murah dalam sebutan RM',
        'Huraian: Kos pengeluaran firma tempatan yang bergantung kepada input import menurun lalu meningkatkan kecekapan dan meredakan inflasi',
        'Fakta (Imbangan Dagangan): Nilai eksport cenderung berkurang manakala kuantiti import cenderung meningkat',
        'Huraian: Jika pengurangan nilai eksport lebih besar daripada nilai import, lebihan imbangan dagangan negara boleh mengecil',
      ],
    },
  },
];
