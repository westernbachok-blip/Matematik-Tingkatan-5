import type { SubtopicData } from '../types';

export const BAB1_SUBTOPICS: SubtopicData[] = [
  {
    id: '1.1',
    babId: 1,
    code: '1.1',
    title: 'Peranan Kerajaan dalam Ekonomi',
    shortDesc:
      'Bagaimana kerajaan bertindak sebagai pengeluar barang awam & sosial, majikan sektor awam, dan pengawal selia bagi mencapai objektif makroekonomi.',
    teacherIntro:
      'Selamat datang ke Ekonomi Tingkatan 5! Pernahkah kamu terfikir siapa yang membina jalan raya bertar, membekalkan lampu jalan, dan memastikan harga ayam tidak melambung sesuka hati? Itulah peranan kerajaan!',
    studentSummary:
      'Kerajaan memainkan tiga peranan utama: pengeluar barang awam & monopoli semula jadi, majikan sektor awam, dan pengawal selia ekonomi melalui undang-undang, cukai serta subsidi.',
    definitionTitle: 'Konsep Teras Peranan Kerajaan (DSKP KSSM)',
    definitionText:
      'Kerajaan ialah unit ekonomi yang mentadbir negara dengan kuasa menggubal dasar dan undang-undang bagi memastikan kebajikan masyarakat terpelihara serta mencapai empat objektif makroekonomi negara.',
    breakdownItems: [
      {
        title: 'Pengeluar Barang Awam & Sosial',
        detail:
          'Barang awam seperti jalan raya, jambatan dan lampu jalan bersifat tidak boleh dikecualikan penggunaannya dan tiada persaingan. Barang sosial seperti pendidikan percuma dan air terawat meningkatkan taraf hidup rakyat.',
        color: 'sky',
      },
      {
        title: 'Monopoli Semula Jadi Kerajaan',
        detail:
          'Kerajaan mengeluarkan barangan berkos tetap tinggi melalui syarikat berkaitan kerajaan (GLC) seperti Tenaga Nasional Berhad (TNB) dan KTM supaya rakyat menikmati harga berpatutan tanpa pertindihan infrastruktur.',
        color: 'violet',
      },
      {
        title: 'Majikan Sektor Awam',
        detail:
          'Menawarkan peluang pekerjaan dalam bidang pentadbiran, kesihatan, pendidikan dan keselamatan berserta faedah sampingan seperti pencen, elaun perumahan, COLA dan cuti bergaji.',
        color: 'amber',
      },
      {
        title: 'Mengawal Selia Pengeluar & Eksternaliti',
        detail:
          'Mengawal harga barang kawalan (Akta Kawalan Harga dan Anti Pencatutan 2011), menetapkan harga maksimum/minimum, kuota, pelesenan, subsidi serta mengenakan cukai terhadap eksternaliti negatif seperti pencemaran.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Lampu Jalan & Taman Awam Taman Perumahan',
        tag: 'Barang Awam',
        description:
          'Aiman berjoging di taman awam pada waktu malam yang diterangi lampu jalan. Semua penduduk boleh menikmatinya tanpa bayaran langsung dan penggunaan Aiman tidak mengurangkan faedah kepada jiran lain.',
        image: 'daily',
      },
      {
        title: 'Kawalan Harga Musim Perayaan & Kilang Hijau',
        tag: 'Kawal Selia & Eksternaliti',
        description:
          'Menjelang Aidilfitri, KPDN menetapkan harga siling ayam standard supaya pengguna tidak terbeban, manakala Jabatan Alam Sekitar menguatkuasakan undang-undang ke atas kilang yang melepaskan asap berlebihan.',
        image: 'market',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah firma swasta enggan membina rumah api di pesisir pantai kerana tidak dapat menghalang kapal lain menggunakannya tanpa membayar tol. Apakah tindakan tepat kerajaan?',
      choices: [
        {
          label: 'Mengeluarkan rumah api sebagai barang awam',
          result:
            'Tepat sekali! Barang awam tidak bersifat pengecualian dan tidak membawa keuntungan terus kepada firma swasta, maka kerajaan bertanggungjawab menyediakannya demi keselamatan maritim.',
        },
        {
          label: 'Menyerahkan kepada pasaran bebas sepenuhnya',
          result:
            'Kurang tepat. Pasaran bebas mengalami kegagalan pasaran bagi barang awam kerana masalah penunggang percuma (free rider) menyebabkan firma tidak memperoleh keuntungan.',
        },
        {
          label: 'Mengenakan harga minimum ke atas kapal dagang',
          result:
            'Tidak sesuai. Harga minimum digunakan untuk melindungi pendapatan pengeluar seperti pesawah padi, bukan untuk membina barang awam.',
        },
      ],
    },
    simulatorKey: '1.1',
    examples: [
      {
        title: 'Analisis Dasar Harga Maksimum & Harga Minimum',
        question:
          'Harga keseimbangan minyak masak botol ialah RM32. Kerajaan menetapkan harga maksimum pada RM27 bagi meringankan kos sara hidup pengguna. Jelaskan kesannya kepada pasaran.',
        steps: [
          'Langkah 1: Bandingkan harga maksimum (RM27) dengan harga keseimbangan pasaran (RM32).',
          'Langkah 2: Oleh sebab harga maksimum lebih rendah daripada harga keseimbangan, kuantiti diminta (DD) melebihi kuantiti ditawar (SS).',
          'Langkah 3: Keadaan ini mewujudkan lebihan permintaan (kekurangan bekalan di pasaran).',
          'Langkah 4: Kerajaan boleh menyalurkan subsidi kepada pengeluar atau pengimport supaya penawaran mencukupi pada harga RM27.',
        ],
        answer: 'Berlaku lebihan permintaan sebanyak perbezaan antara Qd dan Qs pada harga RM27.',
        examTip:
          'Ingat dalam peperiksaan SPM: Dasar Harga Maksimum (harga siling) sentiasa ditetapkan di BAWAH harga keseimbangan untuk melindungi pengguna, manakala Dasar Harga Minimum (harga lantai) ditetapkan di ATAS harga keseimbangan untuk melindungi pengeluar seperti petani.',
      },
      {
        title: 'Mengenal Pasti 4 Objektif Makroekonomi Negara',
        question:
          'Data menunjukkan kadar pengangguran Malaysia ialah 3.3% dan kadar inflasi terkawal pada 2.1%. Nyatakan dua objektif makroekonomi yang telah dicapai.',
        steps: [
          'Langkah 1: Guna tenaga penuh dicapai apabila kadar pengangguran berada di bawah paras 4% (3.3% < 4%).',
          'Langkah 2: Kestabilan harga dicapai apabila kadar inflasi rendah dan terkawal pada sekitar 2%–3% tanpa turun naik melampau.',
        ],
        answer: 'Guna tenaga penuh dan kestabilan harga.',
        examTip:
          'Empat objektif makroekonomi wajib hafal: (1) Guna tenaga penuh (<4%), (2) Kestabilan harga, (3) Pertumbuhan ekonomi berterusan, dan (4) Kestabilan imbangan pembayaran.',
      },
    ],
    applications: [
      {
        title: 'Skim Harga Maksimum Musim Perayaan (SHMMP) KPDN',
        contextTag: 'Isu Semasa Malaysia',
        scenario:
          'Setiap tahun menjelang Tahun Baharu Cina, Hari Raya Aidilfitri dan Deepavali, Kementerian Perdagangan Dalam Negeri dan Kos Sara Hidup (KPDN) mewartakan barangan kawalan seperti ayam, telur dan sayur terpilih di bawah Akta Kawalan Harga dan Anti Pencatutan 2011.',
        analysisPoints: [
          'Melindungi pengguna berpendapatan rendah daripada manipulasi harga dan pencatutan oleh peniaga tidak beretika.',
          'Menstabilkan indeks harga makanan yang menyumbang wajaran terbesar (30.2%) dalam IHP negara.',
          'Jika bekalan menyusut akibat harga siling terlalu rendah, kerajaan melengkapinya dengan subsidi pengeluar atau permit import (AP) tambahan.',
        ],
        image: 'market',
      },
      {
        title: 'Peralihan Tenaga Hijau & Cukai Karbon dalam Industri Malaysia',
        contextTag: 'Kelestarian & Eksternaliti',
        scenario:
          'Bagi mengurangkan pelepasan gas rumah kaca dari kilang berat dan loji janakuasa, kerajaan memperkenalkan insentif solar NETR serta menilai cukai karbon untuk mengawal eksternaliti negatif.',
        analysisPoints: [
          'Pencemaran udara ialah kos luaran (eksternaliti negatif) yang ditanggung masyarakat tetapi tidak dikira dalam kos pengeluaran firma.',
          'Cukai pencemaran memaksa firma menginternalisasi kos sosial, sekali gus mengurangkan pengeluaran yang mencemarkan alam.',
          'Subsidi teknologi hijau dan piawaian SIRIM menggalakkan pengeluaran yang lebih mesra alam dan mampan.',
        ],
        image: 'bank_factory',
      },
    ],
    conceptMap: {
      center: 'Peranan Kerajaan',
      branches: [
        {
          title: 'Pengeluar & Majikan',
          items: ['Barang awam (jalan, pertahanan)', 'Barang sosial (sekolah, klinik)', 'Monopoli semula jadi (TNB, KTM)', 'Majikan sektor awam & pencen'],
        },
        {
          title: 'Objektif Makroekonomi',
          items: ['Guna tenaga penuh (<4%)', 'Kestabilan harga (kawal inflasi)', 'Pertumbuhan ekonomi', 'Kestabilan imbangan pembayaran'],
        },
        {
          title: 'Kawal Selia & Eksternaliti',
          items: ['Harga maksimum & minimum', 'Kuota & pelesenan (SIRIM/Halal)', 'Cukai eksternaliti negatif', 'Subsidi kepada pengeluar'],
        },
      ],
    },
    formulas: [
      {
        name: 'Syarat Guna Tenaga Penuh',
        expr: 'Kadar Pengangguran < 4.0%',
        note: 'Ekonomi masih dianggap mencapai guna tenaga penuh jika hanya wujud pengangguran geseran di bawah 4%.',
      },
      {
        name: 'Keseimbangan Kawalan Harga',
        expr: 'P_maks < P_0  ⇒  Qd > Qs (Lebihan Permintaan)',
        note: 'P_min > P_0 pula menghasilkan Qs > Qd (Lebihan Penawaran).',
      },
    ],
    glossary: [
      {
        bm: 'Barang Awam',
        bi: 'Public Goods',
        meaning: 'Barang yang dapat dinikmati semua individu tanpa pengecualian dan tanpa persaingan penggunaan.',
      },
      {
        bm: 'Monopoli Semula Jadi',
        bi: 'Natural Monopoly',
        meaning: 'Satu firma tunggal mengeluarkan barangan berkos tetap tinggi secara paling cekap tanpa pembaziran sumber.',
      },
      {
        bm: 'Eksternaliti Negatif',
        bi: 'Negative Externality',
        meaning: 'Kesan sampingan buruk daripada aktiviti pengeluaran atau penggunaan yang ditanggung oleh pihak ketiga.',
      },
      {
        bm: 'Dasar Harga Maksimum',
        bi: 'Maximum Price Policy (Price Ceiling)',
        meaning: 'Penetapan harga tertinggi oleh kerajaan di bawah paras keseimbangan bagi melindungi pengguna.',
      },
    ],
    quizzes: [
      {
        id: '1.1-q1',
        question: 'Antara berikut, manakah ciri utama barang awam yang disediakan oleh kerajaan?',
        options: [
          'Penawarannya terhad kepada pembayar cukai sahaja',
          'Tidak bersifat pengecualian dan tidak wujud persaingan penggunaan',
          'Dikeluarkan oleh firma swasta untuk memaksimumkan untung',
          'Mempunyai harga pasaran yang tinggi',
        ],
        correctIndex: 1,
        explanation:
          'Barang awam seperti lampu jalan dan keselamatan awam boleh digunakan sesiapa sahaja tanpa menghalang orang lain menikmatinya (non-excludable & non-rivalrous).',
      },
      {
        id: '1.1-q2',
        question: 'Mengapakah kerajaan mewujudkan monopoli semula jadi seperti pembekalan elektrik oleh TNB?',
        options: [
          'Untuk menghapuskan semua pekerja sektor swasta',
          'Untuk mengelakkan pertindihan infrastruktur dan menjimatkan kos tetap',
          'Supaya firma boleh menaikkan tarif elektrik sesuka hati',
          'Untuk membolehkan eksport barangan mewah meningkat',
        ],
        correctIndex: 1,
        explanation:
          'Utiliti seperti elektrik dan air memerlukan kos modal infrastruktur yang sangat tinggi; satu pembekal tunggal menikmati ekonomi bidangan bagi menjaga kebajikan rakyat.',
      },
      {
        id: '1.1-q3',
        question: 'Apakah kesan serta-merta apabila kerajaan menetapkan dasar harga minimum melebihi harga keseimbangan?',
        options: [
          'Berlaku lebihan permintaan di pasaran',
          'Berlaku lebihan penawaran di pasaran',
          'Kuantiti diminta melebihi kuantiti ditawar',
          'Harga pasaran jatuh dengan mendadak',
        ],
        correctIndex: 1,
        explanation:
          'Harga minimum berada di atas harga keseimbangan, menyebabkan pengeluar sanggup menawarkan lebih banyak barang (Qs > Qd) lalu mewujudkan lebihan penawaran.',
      },
      {
        id: '1.1-q4',
        question: 'Tindakan kerajaan mewajibkan penapis asap di kilang sawit bertujuan untuk mengatasi masalah...',
        options: [
          'Pengangguran geseran',
          'Eksternaliti negatif',
          'Monopoli semula jadi',
          'Deflasi ekonomi',
        ],
        correctIndex: 1,
        explanation:
          'Pencemaran asap daripada aktiviti perkilangan ialah eksternaliti negatif terhadap penduduk sekitar yang perlu dikawal selia melalui undang-undang.',
      },
    ],
    calcDrill: {
      prompt:
        'Pada harga siling RM10 seunit, kuantiti diminta ayam segar ialah 850 kg manakala kuantiti ditawar oleh peniaga ialah 620 kg. Berapakah jumlah lebihan permintaan (dalam kg)?',
      hint: 'Lebihan permintaan = Kuantiti diminta (Qd) − Kuantiti ditawar (Qs)',
      expectedValue: '230',
      acceptedAnswers: ['230', '230 kg', '230kg'],
      explanation: 'Lebihan permintaan = 850 kg − 620 kg = 230 kg.',
    },
    kbat: {
      scenario:
        'Sebuah kawasan perindustrian baharu mencatatkan pertambahan peluang pekerjaan yang pesat, namun sungai berhampiran mula tercemar dengan sisa buangan toksik sehingga menjejaskan nelayan tempatan.',
      question:
        'Cadangkan langkah kawal selia yang boleh diambil oleh kerajaan untuk menangani isu tersebut sambil mengekalkan aktiviti ekonomi. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Kerajaan menguatkuasakan undang-undang dan pelesenan alam sekitar (cth: Akta Kualiti Alam Sekeliling)',
        'Huraian: Syarat lesen mewajibkan kilang memasang loji rawatan sisa sebelum dibenarkan beroperasi atau ditarik lesen jika ingkar',
        'Fakta: Kerajaan mengenakan cukai pencemaran (cukai eksternaliti negatif) ke atas kilang',
        'Huraian: Cukai meningkatkan kos pengeluaran kilang supaya firma mengurangkan sisa buangan atau beralih kepada teknologi bersih',
        'Fakta: Kerajaan memberi subsidi atau insentif cukai bagi teknologi mesra alam / penentuan zon perindustrian',
        'Contoh: Kilang yang melabur dalam sistem kitar semula sisa air mendapat pengecualian cukai atau ditempatkan jauh dari zon perikanan',
      ],
    },
  },
  {
    id: '1.2.1',
    babId: 1,
    code: '1.2.1',
    title: 'Indeks Harga Pengguna (IHP) & Inflasi',
    shortDesc:
      'Mengukur kos sara hidup melalui 12 kumpulan barangan IHP, mengira kadar inflasi, membezakan 3 jenis inflasi serta kesannya kepada ekonomi.',
    teacherIntro:
      'Kenapa harga nasi lemak dan minuman di kantin atau kedai hari ini berbeza berbanding lima tahun lalu? Dalam topik ini, kita belajar cara ahli ekonomi mengukur kenaikan harga menggunakan IHP!',
    studentSummary:
      'IHP mengukur perubahan harga purata sekumpulan barang dan perkhidmatan isi rumah berbanding tahun dasar (100). Kenaikan berterusan tingkat harga umum dipanggil inflasi.',
    definitionTitle: 'Definisi IHP & Inflasi (KSSM)',
    definitionText:
      'Indeks Harga Pengguna (IHP) mengukur perubahan harga purata sekumpulan barang dan perkhidmatan terpilih (12 kumpulan utama COICOP) yang digunakan oleh isi rumah pada suatu tahun berbanding tahun dasar (= 100). Inflasi ialah kenaikan tingkat harga umum secara berterusan dan tidak terbatas.',
    breakdownItems: [
      {
        title: '12 Kumpulan Barangan IHP (Wajaran Utama)',
        detail:
          'Wajaran terbesar ialah Makanan & Minuman Bukan Alkohol (30.2%), diikuti Perumahan, Air, Elektrik & Bahan Api (23.8%), dan Pengangkutan (13.7%).',
        color: 'sky',
      },
      {
        title: 'Inflasi Tarikan Permintaan',
        detail:
          'Berlaku apabila permintaan agregat melebihi penawaran agregat dalam ekonomi yang telah mencapai guna tenaga penuh, sering didorong oleh kenaikan pendapatan atau perbelanjaan kerajaan.',
        color: 'rose',
      },
      {
        title: 'Inflasi Tolakan Kos',
        detail:
          'Berlaku apabila kos pengeluaran meningkat (kenaikan upah buruh, harga bahan mentah atau margin keuntungan firma) menyebabkan pengeluar memindahkan beban kos kepada pengguna melalui harga lebih tinggi.',
        color: 'amber',
      },
      {
        title: 'Inflasi Diimport',
        detail:
          'Berlaku apabila harga barang siap atau input perantaraan yang diimport dari luar negara meningkat akibat inflasi di negara pengeksport atau kejatuhan nilai Ringgit Malaysia.',
        color: 'violet',
      },
    ],
    situations: [
      {
        title: 'Belanja Barangan Runcit Mingguan Keluarga',
        tag: 'Wajaran IHP',
        description:
          'Ibu Faris mendapati bil pasar raya bagi beras, minyak, sayur dan ayam naik 4% berbanding tahun lalu. Kerana makanan memegang wajaran 30.2% dalam IHP, kesannya sangat dirasai isi rumah.',
        image: 'market',
      },
      {
        title: 'Kos Tepung Import Meningkat di Kedai Roti',
        tag: 'Inflasi Tolakan Kos & Diimport',
        description:
          'Harga gandum import meningkat 15% di pasaran dunia. Pembuat roti terpaksa menaikkan harga roti ban daripada RM1.80 kepada RM2.10 untuk menampung kos input.',
        image: 'daily',
      },
    ],
    miniInteractive: {
      prompt:
        'Kesatuan sekerja menuntut kenaikan upah sebanyak 12% sedangkan produktiviti pekerja tidak berubah, menyebabkan harga barang di kilang dinaikkan. Apakah jenis inflasi yang berlaku?',
      choices: [
        {
          label: 'Inflasi Tolakan Kos',
          result:
            'Betul! Kenaikan upah tanpa peningkatan produktiviti meningkatkan kos pengeluaran seunit firma, lalu menolak harga jualan barang naik.',
        },
        {
          label: 'Inflasi Tarikan Permintaan',
          result:
            'Kurang tepat. Inflasi tarikan permintaan berpunca daripada lebihan perbelanjaan agregat pada paras guna tenaga penuh, bukan kenaikan kos input firma.',
        },
        {
          label: 'Inflasi Diimport',
          result:
            'Kurang tepat. Inflasi diimport berpunca daripada kenaikan harga barang atau bahan mentah yang dibeli dari luar negara.',
        },
      ],
    },
    simulatorKey: '1.2.1',
    examples: [
      {
        title: 'Pengiraan Kadar Inflasi daripada Data IHP',
        question:
          'IHP Malaysia pada tahun 2022 ialah 127.2 dan meningkat kepada 130.4 pada tahun 2023. Hitungkan kadar inflasi tahun 2023.',
        steps: [
          'Langkah 1: Kenal pasti IHP tahun semasa (IHP₁ = 130.4) dan tahun sebelumnya (IHP₀ = 127.2).',
          'Langkah 2: Guna rumus Kadar Inflasi = [(IHP₁ − IHP₀) / IHP₀] × 100%.',
          'Langkah 3: Kira [(130.4 − 127.2) / 127.2] × 100% = (3.2 / 127.2) × 100% = 2.52%.',
        ],
        answer: '2.52% (Inflasi sederhana / terkawal).',
        examTip:
          'Sentiasa bundarkan jawapan peratus kepada dua tempat perpuluhan dan tulis unit "%" di akhir jawapan.',
      },
      {
        title: 'Mengesan Kesan Inflasi ke Atas Pendapatan Benar & Tabungan',
        question:
          'Encik Lim mendapat kenaikan gaji 2%, tetapi kadar inflasi tahunan ialah 5%. Apakah kesan kepada kuasa beli beliau?',
        steps: [
          'Langkah 1: Kenaikan gaji nominal (+2%) lebih kecil berbanding kenaikan harga umum (+5%).',
          'Langkah 2: Pendapatan benar (kuasa beli) Encik Lim sebenarnya merosot sekitar 3%.',
          'Langkah 3: Nilai sebenar wang tabungan tunai turut susut kerana jumlah wang sama membeli kuantiti barang lebih sedikit.',
        ],
        answer: 'Pendapatan benar dan nilai sebenar tabungan merosot.',
        examTip:
          '6 kesan inflasi utama dalam buku teks: (1) Harga barang naik, (2) Nilai tabungan susut, (3) Pendapatan benar golongan berpendapatan tetap jatuh, (4) Mengurangkan pengangguran jangka pendek (inflasi sederhana), (5) Eksport merosot jika harga eksport mahal, (6) Kadar faedah cenderung dinaikkan oleh bank pusat.',
      },
    ],
    applications: [
      {
        title: 'Pemantauan IHP Malaysia oleh Jabatan Perangkaan (DOSM)',
        contextTag: 'Data Ekonomi Malaysia',
        scenario:
          'DOSM menerbitkan Indeks Harga Pengguna setiap bulan dengan menjejak ratusan jenis barangan di seluruh negeri supaya penggubal dasar dapat menilai tekanan kos sara hidup rakyat.',
        analysisPoints: [
          'Inflasi sederhana (2%–3%) menandakan ekonomi sihat kerana menggalakkan firma melabur dan mencipta pekerjaan.',
          'Jika IHP kumpulan makanan melonjak tajam, isi rumah B40 menerima kesan paling tinggi kerana sebahagian besar pendapatan dibelanjakan untuk makanan.',
          'Data IHP menjadi rujukan utama Bank Negara Malaysia sebelum melaraskan Kadar Dasar Semalaman (OPR).',
        ],
        image: 'market',
      },
      {
        title: 'Kesan Kejatuhan Nilai Ringgit ke Atas Input Pertanian Import',
        contextTag: 'Inflasi Diimport',
        scenario:
          'Apabila nilai Ringgit melemah berbanding Dolar AS, harga baja import dan makanan ternakan (jagung & soya) meningkat, seterusnya menekan harga ayam, telur dan sayur tempatan.',
        analysisPoints: [
          'Kos bahan mentah import meningkat dalam sebutan Ringgit walaupun harga di luar negara kekal.',
          'Pengeluar tempatan menghadapi inflasi diimport yang kemudiannya mencetuskan inflasi tolakan kos dalam rantaian bekalan makanan.',
          'Pengeluaran agro-makanan domestik membantu mengurangkan kebergantungan kepada import dan meredakan tekanan harga.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'IHP & Inflasi',
      branches: [
        {
          title: 'IHP (Tahun Dasar = 100)',
          items: ['12 kumpulan barang COICOP', 'Makanan & Minuman (30.2%)', 'Perumahan & Utiliti (23.8%)', 'Pengangkutan (13.7%)'],
        },
        {
          title: '3 Jenis Inflasi',
          items: ['Tarikan permintaan', 'Tolakan kos (upah/bahan)', 'Diimport (input asing)'],
        },
        {
          title: '6 Kesan Inflasi',
          items: ['Harga barang naik', 'Pendapatan benar merosot', 'Nilai tabungan susut', 'Eksport kurang berdaya saing', 'Kadar faedah dinaikkan', 'Pengangguran rendah (inflasi sederhana)'],
        },
      ],
    },
    formulas: [
      {
        name: 'Kadar Inflasi Tahunan',
        expr: 'Kadar Inflasi = [(IHP₁ − IHP₀) / IHP₀] × 100%',
        note: 'IHP₀ = Indeks Harga Pengguna tahun sebelumnya; IHP₁ = Indeks Harga Pengguna tahun semasa.',
      },
      {
        name: 'Indeks Harga Mudah',
        expr: 'IHP = (P₁ / P₀) × 100',
        note: 'Tahun dasar sentiasa bernilai 100.',
      },
    ],
    glossary: [
      {
        bm: 'Indeks Harga Pengguna (IHP)',
        bi: 'Consumer Price Index (CPI)',
        meaning: 'Penunjuk statistik yang mengukur perubahan harga purata bakul barangan dan perkhidmatan isi rumah.',
      },
      {
        bm: 'Tahun Dasar',
        bi: 'Base Year',
        meaning: 'Tahun rujukan yang stabil dengan nilai indeks ditetapkan kepada 100.',
      },
      {
        bm: 'Inflasi Tarikan Permintaan',
        bi: 'Demand-Pull Inflation',
        meaning: 'Kenaikan harga umum disebabkan permintaan agregat melebihi penawaran agregat pada guna tenaga penuh.',
      },
      {
        bm: 'Hiperinflasi',
        bi: 'Hyperinflation',
        meaning: 'Kenaikan tingkat harga umum yang terlalu tinggi dan tidak terkawal sehingga nilai mata wang runtuh.',
      },
    ],
    quizzes: [
      {
        id: '1.2.1-q1',
        question: 'Kumpulan perbelanjaan manakah yang mempunyai wajaran paling tinggi dalam pengiraan IHP Malaysia?',
        options: [
          'Komunikasi',
          'Makanan dan minuman bukan alkohol',
          'Rekreasi dan kebudayaan',
          'Pakaian dan kasut',
        ],
        correctIndex: 1,
        explanation:
          'Makanan dan minuman bukan alkohol menyumbang wajaran terbesar iaitu sekitar 30.2% dalam bakul IHP Malaysia.',
      },
      {
        id: '1.2.1-q2',
        question: 'Jika IHP tahun 2021 ialah 120.0 dan tahun 2022 ialah 126.0, berapakah kadar inflasi pada tahun 2022?',
        options: ['4.76%', '5.00%', '6.00%', '5.25%'],
        correctIndex: 1,
        explanation: '[(126.0 − 120.0) / 120.0] × 100% = (6 / 120) × 100% = 5.00%.',
      },
      {
        id: '1.2.1-q3',
        question: 'Siapakah golongan yang paling terjejas kuasa belinya semasa berlakunya inflasi tinggi?',
        options: [
          'Peniaga yang menaikkan margin untung',
          'Pesara dan pekerja berpendapatan tetap',
          'Peminjam yang membayar ansuran tetap',
          'Pemilik hartanah yang nilainya meningkat',
        ],
        correctIndex: 1,
        explanation:
          'Golongan berpendapatan tetap dan pesara menerima jumlah wang nominal yang sama sedangkan harga barangan meningkat, menyebabkan pendapatan benar mereka jatuh.',
      },
      {
        id: '1.2.1-q4',
        question: 'Antara berikut, situasi manakah menerangkan inflasi diimport?',
        options: [
          'Kerajaan meningkatkan pemberian bantuan tunai secara besar-besaran',
          'Harga minyak mentah dunia dan alat ganti kenderaan dari luar negara melonjak',
          'Pengeluar tempatan menaikkan margin keuntungan untuk meraih untung lebih',
          'Penduduk tempatan berbelanja melebihi kapasiti pengeluaran kilang tempatan',
        ],
        correctIndex: 1,
        explanation:
          'Inflasi diimport berlaku apabila kenaikan harga barang siap atau bahan mentah import dari luar negara mendorong kenaikan harga domestik.',
      },
    ],
    calcDrill: {
      prompt:
        'IHP pada tahun 2023 ialah 131.0 dan meningkat kepada 134.93 pada tahun 2024. Hitungkan kadar inflasi pada tahun 2024 (dalam %, tepat kepada 1 tempat perpuluhan).',
      hint: 'Kira ((134.93 - 131.0) / 131.0) × 100',
      expectedValue: '3.0',
      acceptedAnswers: ['3', '3.0', '3.0%', '3%', '3.00', '3.00%'],
      explanation: '[(134.93 − 131.0) / 131.0] × 100% = (3.93 / 131.0) × 100% = 3.0%.',
    },
    kbat: {
      scenario:
        'Pada suku ketiga tahun ini, permintaan pengguna terhadap barangan elektronik dan makanan melonjak ketika ekonomi negara berada pada paras guna tenaga penuh, sementara kos logistik antarabangsa turut meningkat.',
      question:
        'Terangkan bagaimana dua jenis inflasi berbeza boleh tercetus daripada situasi tersebut dan kesannya terhadap tabungan isi rumah. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Berlaku inflasi tarikan permintaan',
        'Huraian: Permintaan agregat yang tinggi melebihi penawaran agregat semasa ekonomi pada guna tenaga penuh menolak harga umum naik',
        'Fakta: Berlaku inflasi tolakan kos / inflasi diimport',
        'Huraian: Kenaikan kos logistik antarabangsa meningkatkan kos pengeluaran dan harga barang import lalu dipindahkan kepada harga jualan',
        'Fakta: Kesan terhadap tabungan isi rumah ialah nilai sebenar tabungan merosot dan keupayaan menabung berkurang',
        'Huraian: Isi rumah terpaksa membelanjakan lebih banyak wang untuk perbelanjaan harian dan wang tunai yang disimpan membeli lebih sedikit barang',
      ],
    },
  },
  {
    id: '1.2.2',
    babId: 1,
    code: '1.2.2',
    title: 'Pengangguran, KDNK & Pertumbuhan Ekonomi',
    shortDesc:
      'Memahami pengiraan kadar pengangguran, jenis pengangguran, kaedah mengukur KDNK (pendekatan perbelanjaan & keluaran) serta faktor pertumbuhan ekonomi.',
    teacherIntro:
      'Bagaimana kita tahu ekonomi Malaysia sedang berkembang pesat atau mengalami kemelesetan? Kita melihat dua angka besar: kadar pengangguran tenaga buruh dan Keluaran Dalam Negara Kasar (KDNK)!',
    studentSummary:
      'Kadar pengangguran mengukur peratusan tenaga buruh yang aktif mencari kerja tetapi belum bekerja. KDNK mengukur nilai pasaran semua barang dan perkhidmatan akhir yang dikeluarkan dalam sempadan Malaysia dalam tempoh setahun.',
    definitionTitle: 'Definisi Pengangguran & KDNK',
    definitionText:
      'Pengangguran berlaku apabila individu dalam lingkungan umur bekerja (15–64 tahun) yang sanggup dan aktif mencari pekerjaan gagal mendapatkannya. KDNK ialah jumlah nilai pasaran semua barang dan perkhidmatan akhir yang dikeluarkan di dalam sesebuah negara dalam tempoh setahun, tidak kira oleh faktor tempatan atau asing.',
    breakdownItems: [
      {
        title: 'Pengangguran Kitaran (Edaran)',
        detail:
          'Berlaku akibat kemelesetan ekonomi di mana permintaan agregat merosot teruk sehingga firma terpaksa mengecilkan operasi dan memberhentikan pekerja.',
        color: 'rose',
      },
      {
        title: 'Pengangguran Berstruktur & Geseran',
        detail:
          'Berstruktur berlaku akibat perubahan struktur ekonomi atau teknologi automasi yang menyebabkan kemahiran pekerja tidak lagi sepadan. Geseran berlaku sementara semasa pekerja bertukar kerja atau graduan baru mencari kerja.',
        color: 'amber',
      },
      {
        title: 'KDNK: Pendekatan Keluaran & Perbelanjaan',
        detail:
          'Pendekatan Keluaran menjumlahkan nilai ditambah setiap sektor (utama, kedua, ketiga) untuk mengelakkan pengiraan dua kali. Pendekatan Perbelanjaan menjumlahkan C + I + G + (X − M).',
        color: 'sky',
      },
      {
        title: 'Faktor & Akibat Pertumbuhan Ekonomi',
        detail:
          'Didorong oleh sumber alam, kuantiti & kualiti buruh, kemajuan teknologi, pelaburan serta sikap sosial; kesannya meningkatkan infrastruktur, taraf pendidikan, keusahawanan dan kestabilan.',
        color: 'violet',
      },
    ],
    situations: [
      {
        title: 'Graduan Universiti Menghadiri Temu Duga Kerja',
        tag: 'Pengangguran Geseran',
        description:
          'Nadia baru menamatkan pengajian kejuruteraan dua bulan lalu dan sedang memilih antara dua tawaran temu duga. Situasi sementara ini dikelaskan sebagai pengangguran geseran.',
        image: 'daily',
      },
      {
        title: 'Sektor Pembuatan Semikonduktor & Perkhidmatan Digital',
        tag: 'Sumbangan KDNK',
        description:
          'Kilang cip elektronik di Pulau Pinang menambah nilai bahan mentah kepada mikrocip bernilai tinggi. Hanya nilai ditambah diambil kira dalam KDNK bagi mengelakkan pengiraan dua kali.',
        image: 'bank_factory',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah kilang pemasangan kereta memperkenalkan robotik automatik sepenuhnya, menyebabkan 80 orang jurukimpal manual kehilangan kerja kerana tiada kemahiran pengaturcaraan robot. Apakah jenis pengangguran ini?',
      choices: [
        {
          label: 'Pengangguran Berstruktur',
          result:
            'Tepat! Perubahan teknologi menyebabkan ketidakpadanan kemahiran (skills mismatch) antara pekerja sedia ada dengan keperluan industri.',
        },
        {
          label: 'Pengangguran Geseran',
          result:
            'Kurang tepat. Pengangguran geseran bersifat sukarela dan sementara bagi individu yang bertukar kerja atau baharu tamat belajar.',
        },
        {
          label: 'Pengangguran Kitaran',
          result:
            'Kurang tepat. Pengangguran kitaran berpunca daripada kemelesetan ekonomi menyeluruh, bukan penggantian teknologi.',
        },
      ],
    },
    simulatorKey: '1.2.2',
    examples: [
      {
        title: 'Pengiraan Tenaga Buruh & Kadar Pengangguran',
        question:
          'Di Negara X, bilangan penduduk bekerja ialah 14.4 juta orang manakala bilangan penganggur ialah 0.6 juta orang. Hitungkan kadar pengangguran Negara X.',
        steps: [
          'Langkah 1: Hitung Tenaga Buruh = Guna Tenaga + Penganggur = 14.4 juta + 0.6 juta = 15.0 juta orang.',
          'Langkah 2: Guna rumus Kadar Pengangguran = (Bilangan Penganggur / Tenaga Buruh) × 100%.',
          'Langkah 3: Kira (0.6 / 15.0) × 100% = 4.0%.',
        ],
        answer: 'Tenaga buruh = 15.0 juta orang; Kadar pengangguran = 4.0%.',
        examTip:
          'Awas perangkap SPM! Suri rumah sepenuh masa, pelajar universiti dan pesara TIDAK termasuk dalam tenaga buruh.',
      },
      {
        title: 'Mengelakkan Pengiraan Dua Kali dalam KDNK',
        question:
          'Peladang menjual getah mentah berharga RM200 kepada kilang tayar. Kilang menghasilkan tayar bernilai RM550 dan dijual kepada pengguna. Hitung nilai ditambah keseluruhan.',
        steps: [
          'Langkah 1: Nilai ditambah sektor utama (peladang) = RM200.',
          'Langkah 2: Nilai ditambah sektor kedua (kilang tayar) = RM550 − RM200 = RM350.',
          'Langkah 3: Jumlah sumbangan kepada KDNK = RM200 + RM350 = RM550 (sama dengan nilai barang akhir).',
        ],
        answer: 'RM550 (bukan RM750).',
        examTip:
          'Jangan sekali-kali menjumlahkan nilai barang perantaraan dengan nilai barang akhir dalam KDNK!',
      },
    ],
    applications: [
      {
        title: 'Program Reskilling & Upskilling TVET Menangani Pengangguran Berstruktur',
        contextTag: 'Pasaran Buruh Malaysia',
        scenario:
          'Seiring pendigitalan industri dan automasi, kerajaan melalui HRD Corp dan institusi TVET melatih semula pekerja tempatan dalam bidang kecerdasan buatan (AI), kenderaan elektrik (EV) dan analisis data.',
        analysisPoints: [
          'Merapatkan jurang kemahiran (pengangguran berstruktur) supaya pekerja tempatan kekal relevan.',
          'Meningkatkan produktiviti buruh per jam yang menyumbang kepada pertumbuhan ekonomi jangka panjang.',
          'Mengurangkan kebergantungan kepada pekerja asing berkemahiran rendah.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Peranan Sektor Perkhidmatan dalam KDNK Malaysia',
        contextTag: 'Struktur Ekonomi Malaysia',
        scenario:
          'Sektor perkhidmatan seperti pelancongan, kewangan, logistik dan e-dagang menyumbang lebih 58% daripada KDNK Malaysia, diikuti sektor pembuatan dan pertanian.',
        analysisPoints: [
          'Menunjukkan transformasi struktur ekonomi daripada berasaskan komoditi utama kepada ekonomi berpendapatan tinggi berasaskan pengetahuan.',
          'Kepelbagaian sektor menjadikan pertumbuhan KDNK lebih berdaya tahan apabila harga komoditi dunia turun.',
          'Pelaburan prasarana digital seperti rangkaian 5G mempercepat perkembangan sektor ketiga.',
        ],
        image: 'props',
      },
    ],
    conceptMap: {
      center: 'Pengangguran & KDNK',
      branches: [
        {
          title: 'Tenaga Buruh (15–64 Thn)',
          items: ['Guna tenaga + Penganggur', 'Kecuali pelajar, suri rumah, pesara', 'Jenis: Kitaran, Berstruktur, Geseran'],
        },
        {
          title: 'Pengiraan KDNK',
          items: ['Dalam sempadan negara setahun', 'Pendekatan Keluaran (nilai ditambah)', 'Pendekatan Perbelanjaan C+I+G+(X−M)', 'KDNK Nominal vs KDNK Benar'],
        },
        {
          title: 'Pertumbuhan Ekonomi',
          items: ['Sebab: Sumber, Buruh, Teknologi, Pelaburan', 'Akibat: Infrastruktur, Pendidikan, Kestabilan'],
        },
      ],
    },
    formulas: [
      {
        name: 'Tenaga Buruh',
        expr: 'Tenaga Buruh = Guna Tenaga + Bilangan Penganggur',
        note: 'Merangkumi penduduk berumur 15–64 tahun yang bekerja atau aktif mencari pekerjaan.',
      },
      {
        name: 'Kadar Pengangguran',
        expr: 'Kadar Pengangguran = (Penganggur / Tenaga Buruh) × 100%',
        note: 'Guna tenaga penuh tercapai apabila kadar ini kurang daripada 4%.',
      },
      {
        name: 'Kadar Pertumbuhan KDNK',
        expr: 'Pertumbuhan = [(KDNK₁ − KDNK₀) / KDNK₀] × 100%',
        note: 'KDNK benar digunakan untuk mengasingkan kesan inflasi.',
      },
    ],
    glossary: [
      {
        bm: 'Tenaga Buruh',
        bi: 'Labour Force',
        meaning: 'Penduduk berumur 15 hingga 64 tahun yang sedang bekerja atau sedang aktif mencari pekerjaan.',
      },
      {
        bm: 'Pengangguran Berstruktur',
        bi: 'Structural Unemployment',
        meaning: 'Pengangguran akibat perubahan struktur industri atau teknologi sehingga kemahiran pekerja tidak sepadan.',
      },
      {
        bm: 'Keluaran Dalam Negara Kasar (KDNK)',
        bi: 'Gross Domestic Product (GDP)',
        meaning: 'Nilai pasaran semua barang dan perkhidmatan akhir yang dikeluarkan dalam sempadan negara dalam setahun.',
      },
      {
        bm: 'Nilai Ditambah',
        bi: 'Value Added',
        meaning: 'Pertambahan nilai output pada setiap peringkat pengeluaran bagi mengelakkan pengiraan dua kali.',
      },
    ],
    quizzes: [
      {
        id: '1.2.2-q1',
        question: 'Kumpulan manakah yang TIDAK diklasifikasikan sebagai tenaga buruh di Malaysia?',
        options: [
          'Graduan yang sedang menunggu panggilan temu duga kerja',
          'Pelajar tingkatan lima yang berumur 17 tahun dan bersekolah sepenuh masa',
          'Pekerja kilang yang diberhentikan minggu lalu dan sedang memohon kerja baharu',
          'Peniaga gerai makanan yang berumur 40 tahun',
        ],
        correctIndex: 1,
        explanation:
          'Pelajar sepenuh masa, suri rumah tangga sepenuh masa dan pesara dikecualikan daripada pengiraan tenaga buruh walaupun berumur 15–64 tahun.',
      },
      {
        id: '1.2.2-q2',
        question: 'Mengapakah KDNK pendekatan keluaran hanya menjumlahkan nilai ditambah bagi setiap sektor?',
        options: [
          'Untuk memaksimumkan nilai cukai syarikat',
          'Untuk mengelakkan masalah pengiraan dua kali (double counting)',
          'Kerana sektor pertanian tidak menghasilkan barang akhir',
          'Supaya pendapatan firma asing tidak dimasukkan dalam KDNK',
        ],
        correctIndex: 1,
        explanation:
          'Jika nilai barang perantaraan dan barang akhir dijumlahkan sekali gus, nilai input akan dikira berulang kali dan membesar-besarkan KDNK.',
      },
      {
        id: '1.2.2-q3',
        question: 'Gaji seorang jurutera warganegara Jepun yang bekerja di sebuah kilang di Shah Alam akan direkodkan dalam...',
        options: [
          'KDNK Jepun sahaja',
          'KDNK Malaysia',
          'Akaun subsidi kerajaan Malaysia',
          'Tidak direkodkan dalam mana-mana KDNK',
        ],
        correctIndex: 1,
        explanation:
          'KDNK mengukur nilai keluaran di dalam sempadan geografi Malaysia tanpa mengira kewarganegaraan pekerja atau pemilik faktor pengeluaran.',
      },
      {
        id: '1.2.2-q4',
        question: 'Apakah perbezaan utama antara KDNK nominal dengan KDNK benar?',
        options: [
          'KDNK benar diukur mengikut harga tetap tahun dasar tanpa kesan inflasi',
          'KDNK nominal sentiasa lebih kecil daripada KDNK benar',
          'KDNK benar hanya mengira sektor perkhidmatan sahaja',
          'KDNK nominal tidak memasukkan perbelanjaan kerajaan',
        ],
        correctIndex: 0,
        explanation:
          'KDNK benar menggunakan harga malar tahun dasar supaya pertumbuhan fizikal output dapat diukur dengan tepat tanpa gangguan kenaikan harga (inflasi).',
      },
    ],
    calcDrill: {
      prompt:
        'Tenaga buruh sesebuah negara ialah 16,000,000 orang dan bilangan penduduk yang bekerja ialah 15,440,000 orang. Berapakah kadar pengangguran negara tersebut (dalam %)?',
      hint: 'Cari bilangan penganggur dahulu (16,000,000 − 15,440,000), kemudian bahagikan dengan 16,000,000 × 100%.',
      expectedValue: '3.5',
      acceptedAnswers: ['3.5', '3.5%', '3.50', '3.50%'],
      explanation: 'Penganggur = 560,000 orang. Kadar pengangguran = (560,000 / 16,000,000) × 100% = 3.5%.',
    },
    kbat: {
      scenario:
        'Kadar pengangguran belia menunjukkan peningkatan berikutan majikan menuntut kemahiran digital terkini, namun pada masa yang sama KDNK negara mencatatkan pertumbuhan positif 4.8%.',
      question:
        'Mengapakah situasi ini boleh berlaku dan apakah kesan sosial sekiranya pengangguran belia berterusan? [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Wujud pengangguran berstruktur akibat ketidakpadanan kemahiran antara graduan dengan keperluan teknologi industri',
        'Huraian: Pertumbuhan KDNK dipacu sektor berintensif modal dan automasi yang tidak menyerap banyak tenaga kerja kurang mahir',
        'Fakta: Kesan sosial ialah peningkatan kadar jenayah dan masalah sosial seperti penyalahgunaan dadah',
        'Huraian: Belia yang tiada pendapatan tetap mengalami tekanan psikologi, hilang keyakinan diri dan mudah terpengaruh gejala negatif',
        'Fakta: Menjejaskan kestabilan keluarga dan meningkatkan beban kebajikan kerajaan',
        'Contoh: Kerajaan terpaksa menyalurkan lebih banyak bantuan sara hidup serta program latihan semula kepada golongan belia menganggur',
      ],
    },
  },
  {
    id: '1.3.1',
    babId: 1,
    code: '1.3.1',
    title: 'Dasar Fiskal, Cukai & Belanjawan Negara',
    shortDesc:
      'Memahami penggunaan cukai dan perbelanjaan kerajaan untuk menstabilkan ekonomi melalui belanjawan defisit, lebihan atau seimbang.',
    teacherIntro:
      'Setiap bulan Oktober, Menteri Kewangan membentangkan Belanjawan Negara di Parlimen. Mari kita fahami bagaimana cukai dan perbelanjaan kerajaan menggerakkan ekonomi semasa inflasi atau kemelesetan!',
    studentSummary:
      'Dasar fiskal dilaksanakan kerajaan dengan mengubah kadar cukai (langsung & tak langsung) serta perbelanjaan kerajaan (mengurus & pembangunan) bagi mengawal permintaan agregat.',
    definitionTitle: 'Konsep Dasar Fiskal & Belanjawan Negara',
    definitionText:
      'Dasar fiskal ialah langkah kerajaan mengubah perbelanjaan kerajaan dan kadar cukai untuk mempengaruhi aktiviti ekonomi dan mencapai objektif makroekonomi. Belanjawan negara ialah penyata anggaran hasil dan perbelanjaan kerajaan bagi satu tahun kewangan.',
    breakdownItems: [
      {
        title: 'Hasil Cukai Langsung vs Tak Langsung',
        detail:
          'Cukai langsung (beban tidak boleh dipindah) seperti cukai pendapatan individu, cukai syarikat & duti setem. Cukai tak langsung (beban boleh dipindah) seperti duti eksais, duti import & cukai jualan/perkhidmatan.',
        color: 'sky',
      },
      {
        title: 'Cukai Progresif, Regresif & Berkadar Malar',
        detail:
          'Progresif: kadar cukai meningkat apabila pendapatan meningkat (cth: cukai pendapatan individu). Regresif: kadar beban cukai menurun apabila pendapatan meningkat (cth: cukai jualan/GST). Malar: kadar tetap pada semua paras pendapatan (cth: cukai syarikat tetap).',
        color: 'violet',
      },
      {
        title: 'Perbelanjaan Mengurus vs Pembangunan',
        detail:
          'Mengurus ialah perbelanjaan berulang seperti emolumen penjawat awam (terbesar), bayaran khidmat hutang dan pencen. Pembangunan ialah pelaburan modal jangka panjang seperti lebuh raya, sekolah dan hospital.',
        color: 'amber',
      },
      {
        title: 'Jenis Belanjawan & Dasar Fiskal',
        detail:
          'Dasar fiskal mengembang (turun cukai, naik perbelanjaan -> Belanjawan Defisit) mengatasi pengangguran/kemelesetan. Dasar fiskal menguncup (naik cukai, turun perbelanjaan -> Belanjawan Lebihan) mengatasi inflasi.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Slip Gaji & Resit Pembelian Barang Kedai',
        tag: 'Cukai Langsung & Tak Langsung',
        description:
          'Encik Hafiz melihat potongan PCB cukai pendapatan pada slip gajinya (cukai langsung). Ketika membeli telefon pintar, terdapat caj cukai jualan dalam resit (cukai tak langsung).',
        image: 'daily',
      },
      {
        title: 'Pembinaan Sekolah & Hospital Daerah Baharu',
        tag: 'Perbelanjaan Pembangunan',
        description:
          'Kerajaan membina hospital daerah dan menaik taraf jaringan jalan luar bandar menggunakan peruntukan perbelanjaan pembangunan untuk meningkatkan keupayaan ekonomi masa depan.',
        image: 'props',
      },
    ],
    miniInteractive: {
      prompt:
        'Ekonomi Malaysia menghadapi ancaman kemelesetan dan pengangguran kitaran meningkat. Apakah gabungan dasar fiskal paling tepat oleh kerajaan?',
      choices: [
        {
          label: 'Mengurangkan cukai & menambah perbelanjaan pembangunan (Dasar Fiskal Mengembang)',
          result:
            'Tepat! Pengurangan cukai meningkatkan pendapatan boleh guna pengguna manakala perbelanjaan kerajaan mencipta peluang pekerjaan dan memacu permintaan agregat.',
        },
        {
          label: 'Menaikkan kadar cukai dan memotong projek awam (Dasar Fiskal Menguncup)',
          result:
            'Kurang tepat. Dasar fiskal menguncup akan mengurangkan lagi perbelanjaan dalam ekonomi dan memburukkan pengangguran; ia hanya sesuai ketika inflasi tinggi.',
        },
        {
          label: 'Mengekalkan belanjawan lebihan yang tinggi',
          result:
            'Tidak sesuai semasa kemelesetan kerana kerajaan menarik keluar lebih banyak cukai daripada aliran pusingan pendapatan berbanding jumlah yang dibelanjakan.',
        },
      ],
    },
    simulatorKey: '1.3.1',
    examples: [
      {
        title: 'Membezakan Kadar Cukai Progresif, Regresif dan Malar',
        question:
          'Ali berpendapatan RM2,000 dan Abu berpendapatan RM10,000 membeli makanan yang dikenakan cukai jualan RM100 setiap seorang. Tentukan bentuk cukai tersebut.',
        steps: [
          'Langkah 1: Hitung peratus beban cukai Ali = (RM100 / RM2,000) × 100% = 5.0%.',
          'Langkah 2: Hitung peratus beban cukai Abu = (RM100 / RM10,000) × 100% = 1.0%.',
          'Langkah 3: Apabila pendapatan meningkat, peratusan cukai yang ditanggung semakin menurun (5% -> 1%).',
        ],
        answer: 'Cukai Regresif (cukai tak langsung memberi beban lebih besar kepada berpendapatan rendah).',
        examTip:
          'Hafal kunci mudah: Progresif = merapatkan jurang pendapatan; Regresif = melebarkan jurang pendapatan; Malar = kadar peratusan sama.',
      },
      {
        title: 'Menentukan Kedudukan Belanjawan Negara',
        question:
          'Anggaran hasil kerajaan ialah RM307 bilion, perbelanjaan mengurus RM290 bilion dan perbelanjaan pembangunan RM90 bilion. Tentukan jenis belanjawan.',
        steps: [
          'Langkah 1: Jumlah Perbelanjaan Kerajaan (G) = RM290 bilion + RM90 bilion = RM380 bilion.',
          'Langkah 2: Bandingkan Hasil (T = RM307 bilion) dengan Perbelanjaan (G = RM380 bilion).',
          'Langkah 3: Baki Belanjawan = RM307 bilion − RM380 bilion = −RM73 bilion.',
        ],
        answer: 'Belanjawan Defisit sebanyak RM73 bilion.',
        examTip:
          'Belanjawan Defisit (T < G) digunakan untuk merangsang ekonomi semasa kemelesetan. Belanjawan Lebihan (T > G) digunakan untuk menyejukkan inflasi.',
      },
    ],
    applications: [
      {
        title: 'Belanjawan MADANI & Subsidi Bersasar di Malaysia',
        contextTag: 'Dasar Fiskal Semasa',
        scenario:
          'Kerajaan melaksanakan penyasaran subsidi bahan api dan elektrik serta menyalurkan bantuan tunai terus kepada isi rumah B40 dan M40 sambil mengekalkan peruntukan pembangunan infrastruktur awam.',
        analysisPoints: [
          'Mengurangkan ketirisan perbelanjaan mengurus supaya defisit fiskal dapat dikurangkan secara beransur-ansur.',
          'Menyalurkan penjimatan ke dalam perbelanjaan pembangunan (pendidikan, kesihatan, pengangkutan awam) yang mempunyai kesan pengganda tinggi.',
          'Mencapai keadilan agihan pendapatan melalui gabungan cukai progresif dan bantuan bersasar.',
        ],
        image: 'props',
      },
      {
        title: 'Pelaksanaan e-Invois untuk Memperluas Asas Hasil Negara',
        contextTag: 'Pentadbiran Cukai LHDN',
        scenario:
          'Lembaga Hasil Dalam Negeri Malaysia (LHDN) memperkenalkan sistem e-Invois berperingkat bagi meningkatkan ketelusan rekod perniagaan dan mengurangkan ekonomi bayangan.',
        analysisPoints: [
          'Meningkatkan kutipan cukai langsung (cukai syarikat dan pendapatan perniagaan) tanpa perlu menaikkan kadar cukai secara mendadak.',
          'Hasil bukan cukai dan hasil cukai yang kukuh mengurangkan keperluan kerajaan berhutang (khidmat hutang).',
        ],
        image: 'bank_factory',
      },
    ],
    conceptMap: {
      center: 'Dasar Fiskal',
      branches: [
        {
          title: 'Sumber Hasil Kerajaan',
          items: ['Cukai langsung (pendapatan, syarikat, duti setem)', 'Cukai tak langsung (eksais, import/eksport)', 'Hasil bukan cukai (denda, lesen, royalti, dividen)'],
        },
        {
          title: 'Perbelanjaan Kerajaan',
          items: ['Mengurus (emolumen, hutang, pencen, subsidi)', 'Pembangunan (ekonomi, sosial, keselamatan)'],
        },
        {
          title: 'Belanjawan Negara',
          items: ['Defisit (T < G): Atasi pengangguran', 'Lebihan (T > G): Atasi inflasi', 'Seimbang (T = G)'],
        },
      ],
    },
    formulas: [
      {
        name: 'Baki Belanjawan Negara',
        expr: 'Baki = Jumlah Hasil Kerajaan − (Perbelanjaan Mengurus + Pembangunan)',
        note: 'Negatif = Belanjawan Defisit; Positif = Belanjawan Lebihan; Sifar = Belanjawan Seimbang.',
      },
      {
        name: 'Kadar Beban Cukai Efektif',
        expr: 'Kadar Cukai (%) = (Jumlah Cukai Dibayar / Pendapatan) × 100%',
        note: 'Digunakan untuk menentukan sama ada cukai bersifat progresif, regresif atau berkadar malar.',
      },
    ],
    glossary: [
      {
        bm: 'Cukai Langsung',
        bi: 'Direct Tax',
        meaning: 'Cukai yang beban pembayarannya tidak boleh dipindahkan kepada pihak lain.',
      },
      {
        bm: 'Cukai Progresif',
        bi: 'Progressive Tax',
        meaning: 'Sistem cukai di mana kadar peratusan cukai meningkat apabila pendapatan individu bertambah.',
      },
      {
        bm: 'Perbelanjaan Mengurus',
        bi: 'Operating Expenditure',
        meaning: 'Perbelanjaan semasa kerajaan yang berulang setiap tahun untuk melicinkan pentadbiran negara.',
      },
      {
        bm: 'Belanjawan Defisit',
        bi: 'Deficit Budget',
        meaning: 'Keadaan apabila jumlah perbelanjaan kerajaan melebihi jumlah hasil kerajaan.',
      },
    ],
    quizzes: [
      {
        id: '1.3.1-q1',
        question: 'Antara berikut, manakah contoh hasil BUKAN cukai kerajaan Malaysia?',
        options: [
          'Cukai pendapatan syarikat',
          'Duti import kenderaan asing',
          'Bayaran lesen memandu, denda mahkamah dan dividen Petronas',
          'Cukai keuntungan hartanah (RPGT)',
        ],
        correctIndex: 2,
        explanation:
          'Hasil bukan cukai merangkumi kutipan daripada denda/penalti, lesen dan permit, sewa aset kerajaan, royalti serta dividen pelaburan kerajaan.',
      },
      {
        id: '1.3.1-q2',
        question: 'Komponen terbesar dalam perbelanjaan mengurus kerajaan Persekutuan ialah...',
        options: [
          'Pembinaan jambatan baharu',
          'Emolumen (gaji dan imbuhan penjawat awam)',
          'Pemberian biasiswa luar negara',
          'Perolehan peralatan pertahanan',
        ],
        correctIndex: 1,
        explanation:
          'Emolumen iaitu gaji serta imbuhan kakitangan awam merupakan komponen paling besar dalam perbelanjaan mengurus setiap tahun.',
      },
      {
        id: '1.3.1-q3',
        question: 'Mengapakah cukai pendapatan individu di Malaysia bersifat progresif?',
        options: [
          'Semua pembayar cukai membayar jumlah RM yang sama',
          'Kadar cukai (%) meningkat seiring pertambahan pendapatan bercukai',
          'Beban cukainya boleh dipindahkan kepada majikan',
          'Golongan berpendapatan rendah membayar peratusan cukai lebih tinggi',
        ],
        correctIndex: 1,
        explanation:
          'Cukai progresif mengenakan kadar cukai lebih tinggi ke atas lapisan pendapatan yang lebih tinggi bagi merapatkan jurang agihan pendapatan.',
      },
      {
        id: '1.3.1-q4',
        question: 'Apakah tindakan dasar fiskal yang paling sesuai sekiranya negara mengalami inflasi tarikan permintaan yang tinggi?',
        options: [
          'Melaksanakan belanjawan defisit dengan menurunkan kadar cukai',
          'Melaksanakan belanjawan lebihan dengan menaikkan cukai dan mengurangkan perbelanjaan kerajaan',
          'Menambahkan pemberian subsidi kepada barangan mewah',
          'Menurunkan cukai syarikat secara menyeluruh',
        ],
        correctIndex: 1,
        explanation:
          'Untuk mengatasi inflasi, kerajaan melaksanakan dasar fiskal menguncup (belanjawan lebihan) bagi mengurangkan kuasa beli dan permintaan agregat.',
      },
    ],
    calcDrill: {
      prompt:
        'Seorang individu berpendapatan RM4,000 sebulan membayar cukai pendapatan RM160. Berapakah kadar cukai efektifnya (dalam %)?',
      hint: '(Jumlah cukai / Pendapatan) × 100%',
      expectedValue: '4',
      acceptedAnswers: ['4', '4%', '4.0', '4.0%'],
      explanation: '(160 / 4,000) × 100% = 4%.',
    },
    kbat: {
      scenario:
        'Dalam pembentangan Belanjawan Negara, kerajaan mengurangkan cukai pendapatan individu bagi golongan M40 sebanyak 2% dan pada masa sama meningkatkan peruntukan perbelanjaan pembangunan untuk pengangkutan awam.',
      question:
        'Analisis kesan langkah dasar fiskal tersebut terhadap penggunaan isi rumah, pelaburan firma dan tahap guna tenaga negara. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Penggunaan isi rumah meningkat',
        'Huraian: Pengurangan cukai pendapatan meningkatkan pendapatan boleh guna golongan M40 untuk membeli lebih banyak barang dan perkhidmatan',
        'Fakta: Pelaburan firma swasta turut meningkat',
        'Huraian: Peningkatan permintaan pengguna dan prasarana pengangkutan awam yang lebih cekap mengurangkan kos logistik serta memberi keyakinan kepada pelabur',
        'Fakta: Tahap guna tenaga meningkat / pengangguran menurun',
        'Huraian: Projek pembangunan dan pengembangan operasi firma mewujudkan lebih banyak peluang pekerjaan ke arah guna tenaga penuh',
      ],
    },
  },
  {
    id: '1.3.2',
    babId: 1,
    code: '1.3.2',
    title: 'Dasar Kewangan (BNM) & Kadar Faedah',
    shortDesc:
      'Meneroka bagaimana Bank Negara Malaysia mengawal bekalan wang menggunakan 5 alat dasar kewangan termasuk OPR dan kesan kadar faedah.',
    teacherIntro:
      'Selain kerajaan mengurus cukai, Bank Negara Malaysia (BNM) mengawal jumlah wang dalam ekonomi! Kenapa kenaikan 0.25% pada OPR menjadi tajuk berita hangat rakyat Malaysia? Jom kita teroka!',
    studentSummary:
      'Dasar kewangan dikawal oleh Bank Negara Malaysia (BNM) untuk mempengaruhi penawaran wang dan kadar faedah menggunakan lima alat utama bagi menstabilkan harga serta ekonomi.',
    definitionTitle: 'Konsep Dasar Kewangan & Bank Pusat',
    definitionText:
      'Dasar kewangan ialah langkah Bank Negara Malaysia (BNM) mengawal penawaran wang dan kadar faedah dalam ekonomi melalui instrumen kewangan tertentu bagi mencapai kestabilan harga dan pertumbuhan ekonomi mampan.',
    breakdownItems: [
      {
        title: 'Nisbah Rizab Berkanun & Rizab Tunai',
        detail:
          'Rizab berkanun ialah peratusan deposit yang wajib disimpan bank perdagangan di BNM. Rizab tunai ialah wang tunai yang wajib disimpan di bank sendiri. Menaikkan nisbah ini mengurangkan keupayaan bank memberi pinjaman.',
        color: 'sky',
      },
      {
        title: 'Syarat Sewa Beli & Surat Jaminan Kerajaan',
        detail:
          'BNM boleh memendekkan tempoh bayaran balik pinjaman kereta/sewa beli atau menjual surat jaminan kerajaan di pasaran terbuka untuk menyerap lebihan tunai ketika inflasi.',
        color: 'violet',
      },
      {
        title: 'Kadar Faedah (OPR & Kadar Asas BR)',
        detail:
          'BNM menetapkan Kadar Dasar Semalaman (OPR) yang menjadi rujukan Kadar Asas (Base Rate, menggantikan BLR sejak 2 Jan 2015). Pinjaman boleh dikenakan kadar faedah tetap atau terapung.',
        color: 'amber',
      },
      {
        title: 'Kesan kepada Pengguna & Firma',
        detail:
          'Kadar faedah tinggi menggalakkan tabungan, mengurangkan pinjaman & perbelanjaan pengguna serta mengurangkan pelaburan firma (atasi inflasi). Kadar faedah rendah merangsang ekonomi semasa kemelesetan.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Ansuran Pinjaman Kereta & Rumah Keluarga',
        tag: 'Kadar Faedah Tetap vs Terapung',
        description:
          'Pinjaman kereta abang Encik Rizal menggunakan kadar faedah tetap sepanjang 7 tahun, manakala pinjaman perumahan menggunakan kadar terapung yang berubah apabila BNM melaraskan OPR.',
        image: 'bank_factory',
      },
      {
        title: 'Diskaun Simpanan Tetap vs Belanja Kad Kredit',
        tag: 'Kesan Kadar Faedah',
        description:
          'Apabila kadar faedah naik, kadar pulangan simpanan tetap meningkat dan ramai pengguna memilih untuk menabung berbanding membuat pinjaman baharu.',
        image: 'daily',
      },
    ],
    miniInteractive: {
      prompt:
        'Inflasi tarikan permintaan sedang meningkat tinggi akibat pinjaman pengguna terlalu mudah diluluskan. Apakah tindakan BNM menerusi nisbah rizab berkanun?',
      choices: [
        {
          label: 'Menaikkan nisbah rizab berkanun (Dasar Kewangan Menguncup)',
          result:
            'Betul! Bank perdagangan terpaksa menyimpan lebih banyak dana di BNM, menyebabkan keupayaan memberi pinjaman berkurang dan penawaran wang mengecut.',
        },
        {
          label: 'Menurunkan nisbah rizab berkanun kepada paras paling rendah',
          result:
            'Salah! Penurunan nisbah rizab berkanun membolehkan bank mencipta lebih banyak pinjaman dan menyuntik lebih banyak wang ke dalam pasaran, memburukkan lagi inflasi.',
        },
        {
          label: 'Membeli semula semua surat jaminan kerajaan',
          result:
            'Kurang tepat. Membeli surat jaminan kerajaan menyuntik wang tunai ke dalam pasaran (dasar mengembang), sedangkan inflasi memerlukan BNM MENJUAL surat jaminan.',
        },
      ],
    },
    simulatorKey: '1.3.2',
    examples: [
      {
        title: 'Mengira Kesan Perubahan Nisbah Rizab Berkanun kepada Pinjaman Bank',
        question:
          'Sebuah bank perdagangan menerima deposit RM100,000. Bandingkan baki dana yang boleh dipinjamkan jika BNM menaikkan nisbah rizab berkanun daripada 2% kepada 5%.',
        steps: [
          'Langkah 1: Pada nisbah 2%, rizab wajib = 2% × RM100,000 = RM2,000 -> Boleh pinjam RM98,000.',
          'Langkah 2: Pada nisbah 5%, rizab wajib = 5% × RM100,000 = RM5,000 -> Boleh pinjam RM95,000.',
          'Langkah 3: Dana pinjaman berkurang sebanyak RM3,000 bagi setiap RM100,000 deposit, lalu menyekat aliran wang semasa inflasi.',
        ],
        answer: 'Dana boleh pinjam berkurang daripada RM98,000 kepada RM95,000.',
        examTip:
          'Dalam soalan dasar kewangan, sentiasa nyatakan nama alat dengan tepat (contoh: BNM menaikkan kadar faedah / menjual surat jaminan kerajaan) dan kaitkannya dengan penawaran wang serta permintaan agregat.',
      },
      {
        title: 'Membandingkan Pinjaman Kadar Tetap dan Kadar Terapung',
        question:
          'Puan Aminah meminjam RM50,000 selama 5 tahun pada kadar faedah rata tetap 4% setahun. Hitung jumlah faedah dan bayaran balik keseluruhan.',
        steps: [
          'Langkah 1: Faedah setahun = 4% × RM50,000 = RM2,000.',
          'Langkah 2: Jumlah faedah 5 tahun = RM2,000 × 5 = RM10,000.',
          'Langkah 3: Jumlah bayaran balik = RM50,000 + RM10,000 = RM60,000 (Ansuran bulanan = RM60,000 / 60 bulan = RM1,000).',
        ],
        answer: 'Jumlah faedah = RM10,000; Jumlah bayaran balik = RM60,000.',
        examTip:
          'Sejak 2 Januari 2015, Bank Negara Malaysia menggantikan Kadar Pinjaman Asas (BLR) dengan Kadar Asas (Base Rate / BR) yang lebih telus bagi pinjaman kadar terapung.',
      },
    ],
    applications: [
      {
        title: 'Keputusan Jawatankuasa Dasar Monetari (MPC) BNM Terhadap OPR',
        contextTag: 'Dasar Monetari Malaysia',
        scenario:
          'Mesyuarat MPC Bank Negara Malaysia meneliti kadar inflasi domestik, pertumbuhan KDNK serta kadar faedah global sebelum menetapkan sama ada mengekalkan, menaikkan atau menurunkan Kadar Dasar Semalaman (OPR).',
        analysisPoints: [
          'Apabila OPR dinaikkan, bank perdagangan menaikkan Kadar Asas (BR), menjadikan kos pinjaman perumahan dan modal perniagaan lebih mahal.',
          'Langkah ini membendung tekanan inflasi dan menyokong kestabilan nilai Ringgit berbanding mata wang asing.',
          'Semasa ekonomi perlahan (cth: krisis pandemik), BNM menurunkan OPR untuk meringankan ansuran hutang isi rumah dan merangsang pelaburan.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Kawalan Kredit Sewa Beli Kenderaan & Kad Kredit',
        contextTag: 'Kestabilan Kewangan',
        scenario:
          'BNM menetapkan garis panduan pinjaman bertanggungjawab termasuk had maksimum tempoh pembiayaan kenderaan 9 tahun serta syarat pendapatan minimum bagi kad kredit.',
        analysisPoints: [
          'Mencegah hutang isi rumah daripada meningkat secara tidak terkawal.',
          'Mengurangkan risiko pinjaman tidak berbayar (NPL) dalam sistem perbankan Malaysia.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'Dasar Kewangan (BNM)',
      branches: [
        {
          title: '5 Alat Dasar Kewangan',
          items: ['Nisbah rizab berkanun', 'Nisbah rizab tunai', 'Syarat sewa beli', 'Surat jaminan kerajaan', 'Kadar faedah (OPR / BR)'],
        },
        {
          title: 'Mengembang (Kemelesetan)',
          items: ['Turun rizab & kadar faedah', 'Beli surat jaminan kerajaan', 'Longgar syarat sewa beli', 'Penawaran wang bertambah'],
        },
        {
          title: 'Menguncup (Inflasi)',
          items: ['Naik rizab & kadar faedah', 'Jual surat jaminan kerajaan', 'Ketat syarat sewa beli', 'Penawaran wang berkurang'],
        },
      ],
    },
    formulas: [
      {
        name: 'Faedah Rata Tetap (Sewa Beli)',
        expr: 'Jumlah Faedah = Prinsipal × Kadar Faedah (%) × Tempoh (Tahun)',
        note: 'Digunakan lazimnya bagi pinjaman kenderaan dan pinjaman peribadi kadar tetap.',
      },
      {
        name: 'Kadar Asas Pinjaman Terapung',
        expr: 'Kadar Faedah Efektif = Kadar Asas (BR) + Spread Bank',
        note: 'BR menggantikan BLR sejak 2 Januari 2015 dan dipengaruhi oleh OPR BNM.',
      },
    ],
    glossary: [
      {
        bm: 'Nisbah Rizab Berkanun',
        bi: 'Statutory Reserve Ratio (SRR)',
        meaning: 'Peratusan daripada jumlah deposit bank perdagangan yang wajib disimpan di Bank Negara Malaysia.',
      },
      {
        bm: 'Surat Jaminan Kerajaan',
        bi: 'Government Securities / Bonds',
        meaning: 'Sijil hutang yang diterbitkan oleh kerajaan dan dijual beli oleh bank pusat untuk mengawal kecairan wang.',
      },
      {
        bm: 'Kadar Asas (BR)',
        bi: 'Base Rate',
        meaning: 'Kadar faedah rujukan bank perdagangan yang ditentukan oleh kos dana penanda aras dan keperluan rizab.',
      },
      {
        bm: 'Dasar Kewangan Menguncup',
        bi: 'Contractionary Monetary Policy',
        meaning: 'Langkah BNM mengurangkan penawaran wang dalam ekonomi bagi membendung inflasi.',
      },
    ],
    quizzes: [
      {
        id: '1.3.2-q1',
        question: 'Institusi manakah yang bertanggungjawab menggubal dan melaksanakan dasar kewangan di Malaysia?',
        options: [
          'Kementerian Kewangan Malaysia',
          'Bank Negara Malaysia (BNM)',
          'Suruhanjaya Sekuriti',
          'Bursa Malaysia',
        ],
        correctIndex: 1,
        explanation:
          'Dasar kewangan dikendalikan oleh bank pusat negara iaitu Bank Negara Malaysia (BNM), manakala dasar fiskal dikendalikan oleh Kerajaan (Kementerian Kewangan).',
      },
      {
        id: '1.3.2-q2',
        question: 'Untuk mengatasi masalah kemelesetan ekonomi dan pengangguran, apakah tindakan BNM terhadap surat jaminan kerajaan?',
        options: [
          'Menjual surat jaminan kerajaan kepada orang ramai',
          'Membeli surat jaminan kerajaan daripada pasaran terbuka',
          'Menaikkan kadar faedah pinjaman sewa beli',
          'Menaikkan nisbah rizab tunai bank perdagangan',
        ],
        correctIndex: 1,
        explanation:
          'Apabila BNM membeli surat jaminan kerajaan, BNM membayar wang tunai ke dalam sistem perbankan, meningkatkan penawaran wang untuk merangsang ekonomi.',
      },
      {
        id: '1.3.2-q3',
        question: 'Bagaimanakah kenaikan kadar faedah oleh BNM mempengaruhi firma pengeluaran?',
        options: [
          'Kos meminjam modal meningkat lalu pelaburan baharu firma berkurang',
          'Firma dapat meminjam lebih murah untuk membina kilang baharu',
          'Permintaan pengguna terhadap barang tahan lama meningkat mendadak',
          'Firma diwajibkan menyimpan semua keuntungan di BNM',
        ],
        correctIndex: 0,
        explanation:
          'Kadar faedah yang tinggi meningkatkan kos pinjaman modal, menyebabkan firma menangguhkan rancangan pelaburan dan mengurangkan tekanan inflasi.',
      },
      {
        id: '1.3.2-q4',
        question: 'Apakah tindakan terhadap syarat sewa beli bagi membendung inflasi yang tinggi?',
        options: [
          'Memanjangkan tempoh bayaran balik dan mengurangkan wang pendahuluan',
          'Memendekkan tempoh bayaran balik dan menaikkan had minimum wang pendahuluan',
          'Menghapuskan faedah pinjaman kereta sepenuhnya',
          'Membenarkan pinjaman tanpa had pendapatan',
        ],
        correctIndex: 1,
        explanation:
          'Mengetatkan syarat sewa beli (deposit minimum lebih tinggi, tempoh bayaran lebih pendek) mengurangkan keupayaan isi rumah berbelanja secara kredit.',
      },
    ],
    calcDrill: {
      prompt:
        'Encik Danial membuat pinjaman kenderaan RM60,000 selama 5 tahun pada kadar faedah tetap 3.5% setahun. Hitungkan jumlah keseluruhan faedah yang perlu dibayar (dalam RM).',
      hint: 'Faedah = 60,000 × 3.5% × 5',
      expectedValue: '10500',
      acceptedAnswers: ['10500', '10,500', 'RM10500', 'RM10,500', 'RM 10500'],
      explanation: 'Faedah setahun = 0.035 × 60,000 = RM2,100. Untuk 5 tahun = RM2,100 × 5 = RM10,500.',
    },
    kbat: {
      scenario:
        'Bagi mengawal inflasi yang meningkat kepada 4.2%, Bank Negara Malaysia telah menaikkan Kadar Dasar Semalaman (OPR) sebanyak 50 mata asas (0.50%).',
      question:
        'Jelaskan bagaimana kenaikan OPR dapat menstabilkan tingkat harga umum dan kesannya kepada isi rumah yang sedang membayar pinjaman kadar terapung. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Kenaikan OPR meningkatkan kadar faedah pinjaman bank perdagangan',
        'Huraian: Kos meminjam meningkat menyebabkan pengguna mengurangkan pinjaman baharu dan firma mengurangkan pelaburan',
        'Fakta: Permintaan agregat dalam ekonomi berkurang lalu tekanan inflasi mereda',
        'Huraian: Pengguna juga cenderung menabung lebih banyak kerana pulangan simpanan tetap lebih menarik',
        'Fakta: Isi rumah yang mempunyai pinjaman kadar terapung perlu membayar ansuran bulanan yang lebih tinggi',
        'Contoh: Peminjam perumahan mengalami pengurangan pendapatan boleh guna untuk perbelanjaan lain apabila Kadar Asas (BR) diselaraskan naik',
      ],
    },
  },
];
