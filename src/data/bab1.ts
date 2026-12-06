import type { SubtopicData } from '../types';

export const BAB1_SUBTOPICS: SubtopicData[] = [
  {
    id: '1.1',
    babId: 1,
    code: '1.1',
    title: 'Konsep Kekurangan, Pilihan dan Kos Lepas',
    shortDesc:
      'Memahami ilmu ekonomi, sumber ekonomi terhad vs kehendak tidak terhad, 4 faktor pengeluaran serta analisis kos lepas melalui Keluk Kemungkinan Pengeluaran (KKP).',
    teacherIntro:
      'Selamat datang ke Ekonomi Tingkatan 4! Pernahkah kamu berdiri di koperasi sekolah dengan wang RM10, tetapi mahu membeli buku latihan dan air kotak sekali gus? Di situlah bermulanya ilmu ekonomi: kekurangan, pilihan dan kos lepas!',
    studentSummary:
      'Ilmu ekonomi mengkaji cara manusia mengurus sumber ekonomi yang terhad (tanah, buruh, modal, usahawan) untuk memenuhi kehendak yang tidak terhad sehingga mewujudkan pilihan dan kos lepas.',
    definitionTitle: 'Konsep Asas Ekonomi & KKP (DSKP KSSM)',
    definitionText:
      'Ilmu ekonomi ialah kajian tentang bagaimana individu, firma dan kerajaan membuat pilihan dalam memperuntukkan sumber ekonomi yang terhad bagi memenuhi kehendak manusia yang tidak terhad. Keluk Kemungkinan Pengeluaran (KKP) menunjukkan had maksimum gabungan dua barang yang dapat dikeluarkan dengan sumber dan tingkat teknologi sedia ada.',
    breakdownItems: [
      {
        title: '4 Faktor Pengeluaran (Sumber Ekonomi)',
        detail:
          'Tanah (anugerah alam semula jadi, ganjaran: sewa), Buruh (tenaga fizikal & mental manusia, ganjaran: upah), Modal (alat ciptaan manusia seperti mesin & wang, ganjaran: faedah), dan Usahawan (penggabung faktor pengeluaran yang menanggung risiko, ganjaran: untung).',
        color: 'sky',
      },
      {
        title: 'Kekurangan, Pilihan & Kos Lepas',
        detail:
          'Sumber ekonomi terhad menyebabkan unit ekonomi terpaksa membuat pilihan. Kos lepas ialah barang atau perkhidmatan kedua terbaik yang terpaksa dilepaskan apabila sesuatu pilihan dibuat.',
        color: 'violet',
      },
      {
        title: 'Implikasi Pilihan Unit Ekonomi',
        detail:
          'Individu memilih untuk memaksimumkan kepuasan; firma memilih input dan output untuk memaksimumkan keuntungan; kerajaan memilih projek pembangunan untuk memaksimumkan kebajikan masyarakat.',
        color: 'amber',
      },
      {
        title: 'Analisis Keluk Kemungkinan Pengeluaran (KKP)',
        detail:
          'Titik di ATAS keluk KKP menunjukkan pengeluaran cekap (guna tenaga penuh). Titik di DALAM keluk menunjukkan pembaziran/pengangguran, manakala titik di LUAR keluk tidak dapat dicapai dengan sumber sedia ada.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Dilema RM20 Pelajar di Kedai Buku Sekolah',
        tag: 'Individu & Kos Lepas',
        description:
          'Siti mempunyai RM20 sahaja tetapi ingin membeli kalkulator saintifik (RM20) dan beg pensel baharu (RM20). Apabila Siti memilih membeli kalkulator, beg pensel yang tidak dapat dibeli itu ialah kos lepasnya.',
        image: 'daily',
      },
      {
        title: 'Keputusan Kerajaan Membina Hospital atau Lebuh Raya',
        tag: 'Kerajaan & Sumber Terhad',
        description:
          'Dengan peruntukan RM500 juta yang terhad, kerajaan mendahulukan pembinaan hospital baharu di kawasan luar bandar dan menangguhkan projek lebuh raya. Projek lebuh raya menjadi kos lepas.',
        image: 'props',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah negara mampu mengeluarkan kombinasi 100 tan beras dan 40 unit jentera (Titik A), atau 80 tan beras dan 55 unit jentera (Titik B) pada keluk KKP. Jika negara beralih dari Titik A ke Titik B, berapakah kos lepasnya?',
      choices: [
        {
          label: '20 tan beras dilepaskan untuk menambah 15 unit jentera',
          result:
            'Tepat! Untuk menambah pengeluaran jentera daripada 40 kepada 55 unit (+15 unit), pengeluaran beras terpaksa dikurangkan daripada 100 kepada 80 tan. Jadi, kos lepas ialah 20 tan beras.',
        },
        {
          label: '80 tan beras dilepaskan',
          result:
            'Kurang tepat. 80 tan ialah jumlah beras yang masih dikeluarkan di Titik B, bukan jumlah beras yang dikorbankan (100 − 80 = 20 tan).',
        },
        {
          label: 'Tiada kos lepas kerana sumber ekonomi cekap',
          result:
            'Kurang tepat. Justru kerana sumber digunakan sepenuhnya (cekap) di sepanjang KKP, penambahan satu barang pasti memerlukan pengurangan barang lain.',
        },
      ],
    },
    simulatorKey: '1.1',
    examples: [
      {
        title: 'Mengenal Pasti Faktor Pengeluaran & Ganjarannya',
        question:
          'Puan Aminah membuka kilang kek dengan menyewa premis kedai, menggaji 4 orang pekerja, membeli ketuhar industri dan menguruskan operasi harian sambil menanggung risiko perniagaan. Padankan faktor pengeluaran dan ganjarannya.',
        steps: [
          'Langkah 1: Premis kedai dan tapak lokasi ialah faktor Tanah -> ganjarannya ialah Sewa.',
          'Langkah 2: 4 orang pekerja ialah faktor Buruh -> ganjarannya ialah Upah.',
          'Langkah 3: Ketuhar industri ialah faktor Modal -> ganjarannya ialah Faedah.',
          'Langkah 4: Puan Aminah yang menggabungkan semua faktor dan menanggung risiko ialah Usahawan -> ganjarannya ialah Untung.',
        ],
        answer: 'Tanah (Sewa), Buruh (Upah), Modal (Faedah), Usahawan (Untung).',
        examTip:
          'Dalam SPM, ingat akronim T-B-M-U dan ganjarannya S-U-F-U (Sewa, Upah, Faedah, Untung). Modal bukan sahaja wang tunai, malah merangkumi mesin, bangunan dan peralatan.',
      },
      {
        title: 'Mentafsir Titik pada Keluk Kemungkinan Pengeluaran (KKP)',
        question:
          'Sebuah ekonomi mencatatkan kadar pengangguran sebanyak 9% akibat kemelesetan. Di manakah kedudukan titik pengeluaran ekonomi tersebut berbanding keluk KKP?',
        steps: [
          'Langkah 1: Kenal pasti status penggunaan sumber: pengangguran 9% bermakna faktor buruh tidak digunakan sepenuhnya.',
          'Langkah 2: Ketidakcekapan atau pembaziran sumber pengeluaran menyebabkan output sebenar kurang daripada keupayaan maksimum.',
          'Langkah 3: Oleh itu, titik pengeluaran berada di DALAM (di sebelah kiri) keluk KKP.',
        ],
        answer: 'Titik berada di dalam kawasan keluk KKP kerana berlaku ketidakcekapan dan pembaziran sumber.',
        examTip:
          'Sentiasa lukis KKP berbentuk cembung ke asalan (melengkung keluar) bagi menunjukkan konsep kos lepas meningkat, dan labelkan kedua-dua paksi dengan unit barang yang betul.',
      },
    ],
    applications: [
      {
        title: 'Belanjawan Negara & Keutamaan Infrastruktur Rakyat',
        contextTag: 'Dasar Pembangunan Malaysia',
        scenario:
          'Setiap tahun kerajaan membentangkan Belanjawan Negara dengan hasil cukai yang terhad. Kerajaan perlu mengagihkan dana antara sektor pendidikan, kesihatan, pertahanan dan subsidi bersasar.',
        analysisPoints: [
          'Kekurangan hasil kewangan memaksa kerajaan menyusun keutamaan projek yang memberi pulangan sosial tertinggi.',
          'Setiap bilion ringgit yang diperuntukkan kepada projek kereta api laju bermakna perbelanjaan projek lain terpaksa dilepaskan sebagai kos lepas.',
          'Pelaburan dalam TVET dan teknologi digital berupaya menganjakkan keluk KKP negara ke kanan dalam jangka panjang.',
        ],
        image: 'props',
      },
      {
        title: 'Pengurusan Masa & Wang Saku Pelajar Tingkatan 4',
        contextTag: 'Ekonomi Harian Remaja',
        scenario:
          'Amirul mempunyai masa 2 jam pada waktu petang. Dia boleh memilih sama ada mengulang kaji subjek Ekonomi atau bermain permainan video bersama rakan.',
        analysisPoints: [
          'Masa 2 jam ialah sumber terhad walaupun tidak melibatkan wang tunai secara langsung.',
          'Jika Amirul memilih mengulang kaji Ekonomi untuk memaksimumkan kepuasan jangka panjang (keputusan peperiksaan), keseronokan bermain permainan video ialah kos lepas.',
          'Pemahaman kos lepas membantu pelajar membuat keputusan rasional setiap hari.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'Kekurangan, Pilihan & Kos Lepas',
      branches: [
        {
          title: 'Masalah Ekonomi & Faktor',
          items: [
            'Kehendak Tidak Terhad vs Sumber Terhad',
            'Tanah (Sewa) & Buruh (Upah)',
            'Modal (Faedah) & Usahawan (Untung)',
          ],
        },
        {
          title: 'Pilihan & Kos Lepas',
          items: [
            'Individu: Maksimumkan Kepuasan',
            'Firma: Maksimumkan Keuntungan',
            'Kerajaan: Maksimumkan Kebajikan',
          ],
        },
        {
          title: 'Analisis Keluk KKP',
          items: [
            'Di Atas Keluk: Cekap & Guna Tenaga Penuh',
            'Di Dalam Keluk: Tidak Cekap / Pengangguran',
            'Di Luar Keluk: Tidak Boleh Dicapai',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Pengiraan Kos Lepas Seunit (pada KKP)',
        expr: 'Kos Lepas = Perubahan Barang Dilepaskan / Perubahan Barang Ditambah',
        note: 'Menunjukkan berapa unit barang Y yang perlu dikorbankan untuk menambah 1 unit barang X.',
      },
      {
        name: 'Syarat Keseimbangan / Kecekapan KKP',
        expr: 'Titik Atas KKP = Sumber Terhad Digunakan Sepenuhnya (Teknologi Tetap)',
        note: 'KKP beralih ke kanan hanya apabila berlaku pertambahan sumber atau kemajuan teknologi.',
      },
    ],
    glossary: [
      {
        bm: 'Kekurangan',
        bi: 'Scarcity',
        meaning: 'Keadaan apabila sumber ekonomi terhad berbanding dengan kehendak manusia yang tidak terhad.',
      },
      {
        bm: 'Kos Lepas',
        bi: 'Opportunity Cost',
        meaning: 'Barang atau perkhidmatan kedua terbaik yang terpaksa dilepaskan akibat membuat sesuatu pilihan.',
      },
      {
        bm: 'Keluk Kemungkinan Pengeluaran (KKP)',
        bi: 'Production Possibility Curve (PPC)',
        meaning: 'Keluk yang menunjukkan had maksimum gabungan dua barang yang boleh dihasilkan oleh sesebuah ekonomi.',
      },
      {
        bm: 'Usahawan',
        bi: 'Entrepreneur',
        meaning: 'Individu yang menggabungkan faktor pengeluaran lain dan sanggup menanggung risiko demi memperoleh untung.',
      },
    ],
    quizzes: [
      {
        id: '1.1-q1',
        question: 'Mengapakah masalah kekurangan wujud dalam sesebuah ekonomi?',
        options: [
          'Kerana harga barang sentiasa meningkat setiap tahun',
          'Kerana sumber ekonomi adalah terhad manakala kehendak manusia tidak terhad',
          'Kerana firma tidak mahu mengeluarkan barang pengguna',
          'Kerana kerajaan gagal mengawal perbelanjaan rakyat',
        ],
        correctIndex: 1,
        explanation:
          'Masalah kekurangan berpunca daripada ketidakseimbangan antara sumber ekonomi yang terhad dengan kehendak manusia yang tidak terhad.',
      },
      {
        id: '1.1-q2',
        question: 'Apakah ganjaran yang diterima oleh pemilik faktor pengeluaran modal dan buruh?',
        options: [
          'Sewa dan untung',
          'Faedah dan upah',
          'Untung dan faedah',
          'Upah dan dividen',
        ],
        correctIndex: 1,
        explanation:
          'Ganjaran bagi modal ialah faedah, manakala ganjaran bagi buruh ialah upah (tanah menerima sewa dan usahawan menerima untung).',
      },
      {
        id: '1.1-q3',
        question: 'Sebuah titik yang terletak di luar keluk KKP menggambarkan keadaan yang...',
        options: [
          'Cekap dan berlaku guna tenaga penuh',
          'Berlaku pembaziran sumber dan pengangguran',
          'Tidak boleh dicapai dengan sumber dan teknologi sedia ada',
          'Menunjukkan kos lepas sifar',
        ],
        correctIndex: 2,
        explanation:
          'Titik di luar keluk KKP melebihi kapasiti pengeluaran maksimum ekonomi dengan sumber dan teknologi sedia ada.',
      },
      {
        id: '1.1-q4',
        question:
          'Encik Faris memilih untuk menanam kelapa sawit berbanding getah di atas tanahnya seluas 5 hektar. Apakah kos lepas Encik Faris?',
        options: [
          'Hasil daripada tanaman kelapa sawit',
          'Hasil daripada tanaman getah yang terpaksa dilepaskan',
          'Kos membeli baja kelapa sawit',
          'Keluasan tanah 5 hektar',
        ],
        correctIndex: 1,
        explanation:
          'Kos lepas ialah alternatif kedua terbaik yang terpaksa dilepaskan apabila Encik Faris memilih menanam kelapa sawit, iaitu hasil tanaman getah.',
      },
    ],
    calcDrill: {
      prompt:
        'Sebuah firma mampu mengeluarkan kombinasi A (60 unit meja, 20 unit kerusi) atau kombinasi B (45 unit meja, 50 unit kerusi) pada keluk KKP. Hitungkan kos lepas untuk menambah 1 unit kerusi apabila firma bergerak dari A ke B (dalam unit meja).',
      hint: 'Kos lepas seunit kerusi = (60 − 45) ÷ (50 − 20)',
      expectedValue: '0.5',
      acceptedAnswers: ['0.5', '0.50', '0.5 unit', '0.5 meja', '1/2'],
      explanation:
        'Untuk menambah 30 unit kerusi (50 − 20), firma mengorbankan 15 unit meja (60 − 45). Kos lepas seunit kerusi = 15 ÷ 30 = 0.5 unit meja.',
    },
    kbat: {
      scenario:
        'Kerajaan Malaysia sedang menimbangkan untuk melabur RM2 bilion bagi menaik taraf latihan kemahiran digital belia dan memperluas automasi kilang tempatan.',
      question:
        'Terangkan bagaimana pelaburan tersebut mempengaruhi keluk Kemungkinan Pengeluaran (KKP) negara dalam jangka panjang serta nyatakan kos lepas yang mungkin timbul dalam jangka pendek. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Keluk KKP negara akan beralih ke kanan (ke atas)',
        'Huraian: Latihan kemahiran digital meningkatkan kualiti dan produktiviti buruh manakala automasi meningkatkan keupayaan teknologi dan modal',
        'Huraian: Keupayaan pengeluaran maksimum negara meningkat bagi kedua-dua barang modal dan barang pengguna',
        'Fakta: Berlaku kos lepas dalam jangka pendek kerana sumber kewangan RM2 bilion adalah terhad',
        'Huraian: Dana yang digunakan untuk latihan digital dan automasi terpaksa mengorbankan perbelanjaan projek lain seperti subsidi atau pembinaan infrastruktur jalan',
        'Contoh: Penurunan peruntukan sementara bagi projek pembangunan sosial lain merupakan kos lepas pilihan kerajaan tersebut',
      ],
    },
  },
  {
    id: '1.2',
    babId: 1,
    code: '1.2',
    title: 'Sistem Ekonomi dan Penyelesaian Masalah Asas Ekonomi',
    shortDesc:
      'Menghuraikan 4 masalah asas ekonomi dan membandingkan cara penyelesaian dalam Sistem Ekonomi Pasaran Bebas, Perancangan Pusat, Campuran dan Islam.',
    teacherIntro:
      'Mengapakah di Malaysia kita bebas membuka gerai makanan sendiri, tetapi kerajaan masih menetapkan harga kawalan gula dan menyediakan sekolah percuma? Kerana Malaysia mengamalkan Sistem Ekonomi Campuran!',
    studentSummary:
      'Setiap negara menghadapi empat masalah asas ekonomi (apa, berapa, bagaimana, untuk siapa) yang diselesaikan secara berbeza oleh sistem pasaran bebas, perancangan pusat, campuran dan Islam.',
    definitionTitle: 'Masalah Asas & 4 Sistem Ekonomi (DSKP KSSM)',
    definitionText:
      'Masalah asas ekonomi terdiri daripada empat persoalan: apakah barang yang hendak dikeluarkan, berapakah kuantiti yang hendak dikeluarkan, bagaimanakah cara mengeluarkan barang tersebut, dan untuk siapakah barang dikeluarkan. Sistem ekonomi ialah cara sesebuah masyarakat mengatur ekonomi untuk menyelesaikan keempat-empat masalah ini.',
    breakdownItems: [
      {
        title: '4 Masalah Asas Ekonomi',
        detail:
          '(1) Apa yang hendak dikeluarkan (berdasarkan kehendak/keperluan masyarakat), (2) Berapa banyak dikeluarkan (mengikut jumlah permintaan), (3) Bagaimana hendak dikeluarkan (teknik intensif buruh atau intensif modal), (4) Untuk siapa dikeluarkan (corak agihan pendapatan).',
        color: 'sky',
      },
      {
        title: 'Sistem Ekonomi Pasaran Bebas (Kapitalis)',
        detail:
          'Individu dan firma bebas memiliki faktor pengeluaran. Semua masalah asas ekonomi diselesaikan sepenuhnya melalui mekanisme harga (kuasa permintaan dan penawaran) tanpa campur tangan kerajaan, bertujuan memaksimumkan keuntungan dan kepuasan.',
        color: 'violet',
      },
      {
        title: 'Sistem Ekonomi Perancangan Pusat (Sosialis)',
        detail:
          'Kerajaan memiliki semua sumber ekonomi dan membuat semua keputusan pengeluaran melalui badan perancang pusat demi memaksimumkan kebajikan masyarakat. Tiada kebebasan memilih atau persaingan swasta.',
        color: 'amber',
      },
      {
        title: 'Sistem Ekonomi Campuran & Ekonomi Islam',
        detail:
          'Campuran (seperti Malaysia) menggabungkan mekanisme harga dan campur tangan kerajaan bagi mengatasi kegagalan pasaran serta menyediakan barang awam. Ekonomi Islam berteraskan Al-Quran dan Hadis, mengimbangi keuntungan dengan keadilan sosial (zakat, bebas riba, halal/haram).',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Kilang Kasut Memilih Mesin Automatik vs Pekerja',
        tag: 'Bagaimana Mengeluarkan',
        description:
          'Sebuah kilang kasut di Selangor mengira kos pengeluaran dan mendapati penggunaan mesin automatik lebih murah daripada menggaji ramai pekerja. Kilang memilih teknik intensif modal untuk memaksimumkan untung.',
        image: 'bank_factory',
      },
      {
        title: 'Koperasi, Pasar Malam & Hospital Kerajaan Beroperasi Serentak',
        tag: 'Ekonomi Campuran Malaysia',
        description:
          'Peniaga pasar malam bebas menentukan harga buah mengikut permintaan pelanggan, manakala kerajaan mengenakan cukai, memberi subsidi minyak masak dan menyediakan klinik kesihatan RM1.',
        image: 'market',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah negara tidak membenarkan pemilikan harta persendirian, semua kilang dimiliki negara, dan harga barang ditetapkan oleh kerajaan. Apakah sistem ekonomi negara ini?',
      choices: [
        {
          label: 'Sistem Ekonomi Perancangan Pusat',
          result:
            'Tepat! Dalam sistem ekonomi perancangan pusat, kerajaan memiliki semua sumber ekonomi dan menentukan apa, berapa, bagaimana serta untuk siapa barang dikeluarkan.',
        },
        {
          label: 'Sistem Ekonomi Pasaran Bebas',
          result:
            'Kurang tepat. Pasaran bebas memberi kebebasan penuh kepada individu dan firma memiliki sumber serta menggunakan mekanisme harga.',
        },
        {
          label: 'Sistem Ekonomi Campuran',
          result:
            'Kurang tepat. Sistem campuran masih membenarkan pemilikan harta persendirian dan firma swasta beroperasi bersama sektor awam.',
        },
      ],
    },
    simulatorKey: '1.2',
    examples: [
      {
        title: 'Membandingkan Penyelesaian Masalah "Bagaimana Mengeluarkan"',
        question:
          'Bagaimanakah Sistem Ekonomi Pasaran Bebas dan Sistem Ekonomi Perancangan Pusat menyelesaikan masalah "Bagaimana barang hendak dikeluarkan"?',
        steps: [
          'Langkah 1: Kenal pasti dua teknik pengeluaran iaitu intensif buruh (lebih banyak tenaga kerja) dan intensif modal (lebih banyak mesin).',
          'Langkah 2: Dalam Pasaran Bebas, firma swasta memilih teknik yang paling meminimumkan kos pengeluaran dan memaksimumkan keuntungan.',
          'Langkah 3: Dalam Perancangan Pusat, kerajaan memilih teknik berdasarkan matlamat kebajikan rakyat (contohnya memilih intensif buruh untuk mengurangkan pengangguran atau intensif modal untuk mengejar output tinggi).',
        ],
        answer: 'Pasaran bebas memilih teknik kos paling minimum; perancangan pusat mengutamakan matlamat kebajikan sosial kerajaan.',
        examTip:
          'Sentiasa kaitkan 4 masalah asas ekonomi dengan kata kunci tepat: Apa -> jenis barang; Berapa -> kuantiti; Bagaimana -> teknik intensif modal/buruh; Untuk siapa -> kuasa beli / agihan pendapatan.',
      },
      {
        title: 'Ciri Unik Sistem Ekonomi Islam',
        question:
          'Nyatakan tiga perbezaan utama antara Sistem Ekonomi Islam dengan Sistem Ekonomi Pasaran Bebas.',
        steps: [
          'Langkah 1: Prinsip asas — Ekonomi Islam berlandaskan syariat Islam (Al-Quran & Hadis), bukan sekadar memaksimumkan untung duniawi.',
          'Langkah 2: Pemilikan — Harta ialah amanah Allah SWT dan pemilikannya tertakluk kepada hukum halal dan haram serta larangan riba, judi dan penindasan.',
          'Langkah 3: Agihan — Mewajibkan zakat dan menggalakkan sedekah/wakaf bagi menjamin kebajikan golongan asnaf dan keadilan sosial.',
        ],
        answer: 'Berteraskan syariat, bebas riba/unsur haram, dan menekankan keseimbangan kepentingan individu serta masyarakat melalui zakat.',
        examTip:
          'Apabila menjawab soalan Sistem Ekonomi Islam, elakkan menulis jawapan umum. Sertakan istilah tepat seperti halal dan haram, bebas riba, dan agihan zakat.',
      },
    ],
    applications: [
      {
        title: 'Kegagalan Pasaran & Peranan Kerajaan dalam Ekonomi Campuran Malaysia',
        contextTag: 'Analisis Dasar Malaysia',
        scenario:
          'Walaupun sektor swasta cekap menghasilkan telefon pintar dan makanan segera, firma swasta enggan membina jambatan percuma di kawasan pedalaman atau mengawal pencemaran sungai secara sukarela.',
        analysisPoints: [
          'Pasaran bebas gagal menyediakan barang awam kerana masalah penunggang percuma (free rider).',
          'Dalam Ekonomi Campuran Malaysia, kerajaan campur tangan melalui cukai, subsidi, undang-undang alam sekitar dan kawalan harga barang keperluan.',
          'Gabungan sektor awam dan swasta membolehkan kecekapan pasaran dicapai tanpa mengabaikan golongan berpendapatan rendah.',
        ],
        image: 'market',
      },
      {
        title: 'Kewangan Islam & Peranan Zakat dalam Mengagih Kekayaan',
        contextTag: 'Ekonomi Islam di Malaysia',
        scenario:
          'Institusi zakat dan perbankan Islam di Malaysia menawarkan pembiayaan patuh syariah tanpa riba serta menyalurkan dana zakat perniagaan kepada usahawan mikro asnaf.',
        analysisPoints: [
          'Menunjukkan bagaimana prinsip Sistem Ekonomi Islam menyelesaikan masalah "Untuk siapa barang dikeluarkan" secara adil.',
          'Mengurangkan jurang pendapatan antara golongan kaya dan miskin serta merangsang kuasa beli isi rumah asnaf.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'Sistem Ekonomi',
      branches: [
        {
          title: '4 Masalah Asas Ekonomi',
          items: [
            'Apa yang hendak dikeluarkan',
            'Berapa banyak dikeluarkan',
            'Bagaimana & Untuk siapa dikeluarkan',
          ],
        },
        {
          title: 'Pasaran Bebas vs Pusat',
          items: [
            'Pasaran Bebas: Mekanisme Harga & Untung',
            'Pusat: Pemilikan Kerajaan & Kebajikan',
            'Campuran: Swasta + Kerajaan (Malaysia)',
          ],
        },
        {
          title: 'Sistem Ekonomi Islam',
          items: [
            'Al-Quran, Hadis & Halal/Haram',
            'Bebas Riba, Gharar & Penindasan',
            'Zakat untuk Keadilan Sosial',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Prinsip Penyelesaian Pasaran Bebas',
        expr: 'Mekanisme Harga (DD = SS) -> Menentukan Apa, Berapa, Bagaimana, Untuk Siapa',
        note: 'Harga bertindak sebagai isyarat kepada pengeluar dan pengguna tanpa campur tangan kerajaan.',
      },
      {
        name: 'Formula Keuntungan Firma',
        expr: 'Keuntungan = Jumlah Hasil − Jumlah Kos',
        note: 'Mendorong firma memilih teknik pengeluaran paling cekap (kos terendah).',
      },
    ],
    glossary: [
      {
        bm: 'Mekanisme Harga',
        bi: 'Price Mechanism',
        meaning: 'Penentuan harga barang dan perkhidmatan melalui interaksi bebas kuasa permintaan dan penawaran.',
      },
      {
        bm: 'Intensif Modal',
        bi: 'Capital-Intensive',
        meaning: 'Teknik pengeluaran yang menggunakan lebih banyak jentera dan peralatan berbanding tenaga buruh.',
      },
      {
        bm: 'Intensif Buruh',
        bi: 'Labour-Intensive',
        meaning: 'Teknik pengeluaran yang menggunakan lebih banyak tenaga buruh berbanding jentera.',
      },
      {
        bm: 'Sistem Ekonomi Campuran',
        bi: 'Mixed Economic System',
        meaning: 'Sistem ekonomi yang menggabungkan kebebasan pasaran swasta dengan campur tangan kerajaan.',
      },
    ],
    quizzes: [
      {
        id: '1.2-q1',
        question: 'Masalah asas ekonomi "Bagaimana barang hendak dikeluarkan" merujuk kepada pemilihan...',
        options: [
          'Jenis barang yang paling disukai oleh pengguna',
          'Teknik pengeluaran sama ada intensif buruh atau intensif modal',
          'Golongan masyarakat yang berpendapatan tinggi',
          'Kuantiti eksport ke luar negara',
        ],
        correctIndex: 1,
        explanation:
          'Masalah "bagaimana" berkaitan cara menghasilkan barang sama ada menggunakan teknik intensif buruh atau intensif modal bagi meminimumkan kos.',
      },
      {
        id: '1.2-q2',
        question: 'Bagaimanakah masalah "Untuk siapa barang dikeluarkan" diselesaikan dalam sistem ekonomi pasaran bebas?',
        options: [
          'Melalui sistem catuan sama rata oleh kerajaan',
          'Berdasarkan agihan pendapatan dan kuasa beli pengguna',
          'Berdasarkan keperluan kesihatan warga emas',
          'Mengikut agihan zakat dan wakaf',
        ],
        correctIndex: 1,
        explanation:
          'Dalam pasaran bebas, barang dikeluarkan untuk sesiapa sahaja yang mampu membayar harganya, iaitu bergantung kepada corak agihan pendapatan.',
      },
      {
        id: '1.2-q3',
        question: 'Mengapakah kerajaan campur tangan dalam sistem ekonomi campuran seperti Malaysia?',
        options: [
          'Untuk menghapuskan semua syarikat swasta',
          'Untuk menyediakan barang awam, mengawal eksternaliti negatif dan melindungi pengguna',
          'Untuk melarang rakyat memiliki harta persendirian',
          'Untuk menggantikan mekanisme harga sepenuhnya',
        ],
        correctIndex: 1,
        explanation:
          'Campur tangan kerajaan diperlukan bagi mengatasi kegagalan pasaran seperti penyediaan barang awam, kawalan pencemaran dan pengurangan jurang pendapatan.',
      },
      {
        id: '1.2-q4',
        question: 'Ciri manakah yang membezakan Sistem Ekonomi Islam daripada Sistem Ekonomi Pasaran Bebas?',
        options: [
          'Wujudnya persaingan yang tidak terbatas antara firma',
          'Pengiktirafan pemilikan harta yang mutlak tanpa batas agama',
          'Kegiatan ekonomi tertakluk kepada hukum syarak, halal/haram dan kewajipan zakat',
          'Tiada langsung kebebasan pengguna dalam membuat pilihan',
        ],
        correctIndex: 2,
        explanation:
          'Ekonomi Islam mengiktiraf hak milik individu sebagai amanah tetapi tertakluk kepada syariat Islam termasuk pengharaman riba dan pengagihan zakat.',
      },
    ],
    calcDrill: {
      prompt:
        'Sebuah kilang pakaian menilai dua teknik pengeluaran untuk 1,000 helai baju: Teknik X menggunakan 10 buruh (RM1,500 seorang) dan 2 mesin (RM2,500 sebuah). Teknik Y menggunakan 4 buruh (RM1,500 seorang) dan 5 mesin (RM2,500 sebuah). Hitungkan jumlah kos bagi teknik yang PALING cekap (kos terendah) dalam RM.',
      hint: 'Kira Kos X = (10×1500)+(2×2500) dan Kos Y = (4×1500)+(5×2500), kemudian pilih nilai yang lebih kecil.',
      expectedValue: '18500',
      acceptedAnswers: ['18500', '18,500', 'RM18500', 'RM18,500', 'RM 18500'],
      explanation:
        'Kos Teknik X = RM15,000 + RM5,000 = RM20,000. Kos Teknik Y = RM6,000 + RM12,500 = RM18,500. Maka Teknik Y (intensif modal) lebih cekap dengan kos RM18,500.',
    },
    kbat: {
      scenario:
        'Di sebuah bandar raya, pencemaran sungai akibat pembuangan sisa toksik kilang swasta semakin serius dan pengangkutan bas awam luar bandar pula tidak mencukupi kerana tidak menguntungkan firma swasta.',
      question:
        'Jelaskan mengapa masalah tersebut berlaku jika negara hanya mengamalkan sistem ekonomi pasaran bebas, dan cadangkan tiga langkah kerajaan dalam sistem ekonomi campuran untuk mengatasinya. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Pasaran bebas mengalami kegagalan pasaran kerana firma swasta hanya mementingkan keuntungan maksimum',
        'Huraian: Firma mengabaikan kos sosial seperti pencemaran sungai (eksternaliti negatif) untuk menjimatkan kos pelupusan sisa',
        'Huraian: Firma juga enggan menyediakan pengangkutan awam luar bandar yang kurang menguntungkan',
        'Langkah 1: Kerajaan menguatkuasakan undang-undang alam sekitar, mengenakan denda atau cukai pencemaran ke atas kilang',
        'Langkah 2: Kerajaan menyediakan sendiri perkhidmatan bas awam sebagai barang sosial atau memberi subsidi kepada pengendali bas luar bandar',
        'Langkah 3: Kerajaan memberi insentif cukai kepada firma yang memasang teknologi mesra alam',
      ],
    },
  },
];
