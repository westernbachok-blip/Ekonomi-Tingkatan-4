import type { SubtopicData } from '../types';

export const BAB2_SUBTOPICS: SubtopicData[] = [
  {
    id: '2.1',
    babId: 2,
    code: '2.1',
    title: 'Keseimbangan Pasaran',
    shortDesc:
      'Memahami hukum permintaan & penawaran, perbezaan pergerakan vs anjakan keluk, mekanisme keseimbangan pasaran (DD = SS) serta kesan lebihan permintaan dan penawaran.',
    teacherIntro:
      'Mengapakah harga durian Musang King melonjak apabila permintaan pelancong meningkat, tetapi jatuh merudum ketika musim lambakan buah? Rahsianya terletak pada pertemuan antara keluk permintaan (DD) dan keluk penawaran (SS)!',
    studentSummary:
      'Keseimbangan pasaran tercapai apabila kuantiti diminta sama dengan kuantiti ditawar (Qd = Qs) pada suatu tingkat harga, dan berubah apabila faktor bukan harga menganjakkan keluk DD atau SS.',
    definitionTitle: 'Konsep Permintaan, Penawaran & Keseimbangan (DSKP)',
    definitionText:
      'Permintaan (DD) ialah kesanggupan dan kemampuan pengguna membeli sesuatu barang pada pelbagai tingkat harga dalam tempoh masa tertentu. Penawaran (SS) ialah kesanggupan dan kemampuan pengeluar mengeluarkan dan menjual barang pada pelbagai tingkat harga. Keseimbangan pasaran berlaku apabila keluk DD bersilang dengan keluk SS.',
    breakdownItems: [
      {
        title: 'Hukum Permintaan & Penentu Permintaan',
        detail:
          'Hukum permintaan menyatakan harga dan kuantiti diminta berhubungan SONGSANG (keluk DD mencerun ke bawah). Perubahan harga menyebabkan pergerakan di sepanjang keluk, manakala faktor bukan harga (pendapatan, cita rasa, harga barang lain, jangkaan masa depan, musim) menganjakkan keluk DD.',
        color: 'sky',
      },
      {
        title: 'Hukum Penawaran & Penentu Penawaran',
        detail:
          'Hukum penawaran menyatakan harga dan kuantiti ditawar berhubungan LANGSUNG/POSITIF (keluk SS mencerun ke atas). Faktor bukan harga seperti kos pengeluaran, teknologi, cuaca, matlamat pengeluar dan dasar kerajaan (cukai/subsidi) menganjakkan keluk SS.',
        color: 'violet',
      },
      {
        title: 'Mekanisme Keseimbangan Pasaran (E₀)',
        detail:
          'Jika harga melebihi harga keseimbangan, berlaku LEBIHAN PENAWARAN (Qs > Qd) yang menekan harga turun. Jika harga di bawah keseimbangan, berlaku LEBIHAN PERMINTAAN (Qd > Qs) yang menolak harga naik ke E₀.',
        color: 'amber',
      },
      {
        title: 'Analisis Anjakan Keluk Keseimbangan',
        detail:
          'Anjakan DD ke kanan menaikkan harga dan kuantiti keseimbangan. Anjakan SS ke kanan menurunkan harga tetapi meningkatkan kuantiti keseimbangan.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Jualan Baju Raya & Musim Perayaan',
        tag: 'Anjakan Permintaan (DD)',
        description:
          'Menjelang Aidilfitri, cita rasa dan keperluan pengguna terhadap baju kurung serta kuih raya meningkat mendadak. Keluk DD beralih ke kanan menyebabkan kuantiti urus niaga meningkat.',
        image: 'market',
      },
      {
        title: 'Cuaca Buruk Menjejaskan Bekalan Sayur Cameron Highlands',
        tag: 'Anjakan Penawaran (SS)',
        description:
          'Hujan lebat berterusan merosakkan tanaman sayur dan mengurangkan bekalan ke pasar borong. Keluk SS beralih ke kiri, lalu harga sayur naik di pasaran.',
        image: 'daily',
      },
    ],
    miniInteractive: {
      prompt:
        'Kerajaan memberikan subsidi baja kepada petani sayur-sayuran bagi mengurangkan kos pengeluaran mereka. Apakah kesan langsungnya terhadap keluk dan keseimbangan pasaran sayur?',
      choices: [
        {
          label: 'Keluk SS beralih ke kanan; harga keseimbangan turun, kuantiti naik',
          result:
            'Tepat! Subsidi menurunkan kos pengeluaran pengeluar, mendorong peningkatan penawaran (SS₀ → SS₁ ke kanan). Akibatnya harga keseimbangan turun dan kuantiti bertambah.',
        },
        {
          label: 'Keluk DD beralih ke kanan; harga dan kuantiti naik',
          result:
            'Kurang tepat. Subsidi baja diberikan kepada pengeluar (petani), jadi ia merupakan penentu penawaran (SS), bukan permintaan (DD).',
        },
        {
          label: 'Berlaku pergerakan di sepanjang keluk SS yang sama',
          result:
            'Kurang tepat. Subsidi ialah faktor bukan harga, maka ia menganjakkan keseluruhan keluk SS ke kanan, bukan pergerakan di sepanjang keluk.',
        },
      ],
    },
    simulatorKey: '2.1',
    examples: [
      {
        title: 'Membentuk Jadual Pasaran & Mengesan Lebihan',
        question:
          'Jadual menunjukkan harga RM2 (Qd=80, Qs=20), RM4 (Qd=50, Qs=50), dan RM6 (Qd=20, Qs=80). Tentukan harga keseimbangan dan keadaan pasaran pada harga RM2.',
        steps: [
          'Langkah 1: Cari tingkat harga di mana Kuantiti Diminta (Qd) = Kuantiti Ditawar (Qs). Pada RM4, Qd = 50 dan Qs = 50.',
          'Langkah 2: Maka harga keseimbangan ialah RM4 dan kuantiti keseimbangan ialah 50 unit.',
          'Langkah 3: Pada harga RM2, Qd (80 unit) melebihi Qs (20 unit). Berlaku lebihan permintaan sebanyak 80 − 20 = 60 unit, yang akan mendorong harga naik semula ke RM4.',
        ],
        answer: 'Harga keseimbangan RM4 (50 unit); pada RM2 berlaku lebihan permintaan sebanyak 60 unit.',
        examTip:
          'Permintaan pasaran diperoleh dengan menjumlahkan secara mendatar kuantiti diminta semua individu pada setiap tingkat harga. Begitu juga bagi penawaran pasaran.',
      },
      {
        title: 'Membezakan Perubahan Kuantiti Diminta vs Perubahan Permintaan',
        question:
          'Harga kopi turun daripada RM5 kepada RM3 menyebabkan pembelian meningkat, manakala harga teh pula naik mendadak. Terangkan perbezaan kesan kedua-dua situasi pada keluk permintaan kopi.',
        steps: [
          'Langkah 1: Penurunan harga kopi sendiri (RM5 → RM3) menyebabkan PERUBAHAN KUANTITI DIMINTA — berlaku pergerakan ke bawah di sepanjang keluk permintaan kopi yang sama.',
          'Langkah 2: Kenaikan harga teh (barang pengganti) merupakan faktor bukan harga — ia menyebabkan PERUBAHAN PERMINTAAN kopi dan menganjakkan keluk DD kopi ke kanan.',
        ],
        answer: 'Harga barang itu sendiri menyebabkan pergerakan di sepanjang keluk; faktor bukan harga menganjakkan keluk.',
        examTip:
          'Kesalahan paling kerap pelajar SPM ialah tertukar istilah "perubahan kuantiti diminta" dengan "perubahan permintaan". Sentiasa semak sama ada puncanya harga barang itu sendiri atau faktor lain!',
      },
    ],
    applications: [
      {
        title: 'Kenaikan Harga Petrol & Kesan terhadap Pasaran Kereta Elektrik (EV)',
        contextTag: 'Barang Pengganti & Penggenap',
        scenario:
          'Apabila kos bahan api kenderaan meningkat, ramai pengguna mula mempertimbangkan kenderaan elektrik (EV) sebagai pengganti kepada kereta petrol konvensional.',
        analysisPoints: [
          'Kereta petrol dan petrol ialah barang penggenap; kenaikan harga petrol menurunkan permintaan terhadap kereta petrol (DD ke kiri).',
          'Kereta EV dan kereta petrol ialah barang pengganti; kenaikan kos penggunaan kereta petrol meningkatkan permintaan terhadap kereta EV (DD ke kanan).',
          'Kesan akhirnya bergantung pada saiz anjakan relatif keluk DD dan SS di pasaran.',
        ],
        image: 'market',
      },
      {
        title: 'Kemajuan Teknologi Pembuatan Cip Semikonduktor',
        contextTag: 'Industri Malaysia',
        scenario:
          'Penggunaan robotik dan automasi di kilang elektronik Pulau Pinang meningkatkan output komponen dengan kos seunit yang lebih rendah.',
        analysisPoints: [
          'Kemajuan teknologi ialah penentu penawaran yang menganjakkan keluk SS ke kanan.',
          'Penawaran bertambah mengurangkan kos pengeluaran dan menurunkan harga keseimbangan peranti elektronik di pasaran global.',
        ],
        image: 'bank_factory',
      },
    ],
    conceptMap: {
      center: 'Keseimbangan Pasaran',
      branches: [
        {
          title: 'Permintaan (DD)',
          items: [
            'Hubungan Songsang Harga & Qd',
            'Penentu: Pendapatan, Cita Rasa, Harga Barang Lain',
            'Anjakan Kanan = Permintaan Naik',
          ],
        },
        {
          title: 'Penawaran (SS)',
          items: [
            'Hubungan Langsung Harga & Qs',
            'Penentu: Kos Input, Teknologi, Subsidi/Cukai',
            'Anjakan Kanan = Penawaran Naik',
          ],
        },
        {
          title: 'Mekanisme Keseimbangan',
          items: [
            'E₀ tercapai apabila Qd = Qs',
            'P > P₀: Lebihan Penawaran -> P turun',
            'P < P₀: Lebihan Permintaan -> P naik',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Syarat Keseimbangan Pasaran',
        expr: 'Kuantiti Diminta Pasaran (Qd) = Kuantiti Ditawar Pasaran (Qs)',
        note: 'Pada titik E₀, tiada kecenderungan untuk harga naik atau turun.',
      },
      {
        name: 'Lebihan Permintaan / Penawaran',
        expr: 'Lebihan Permintaan = Qd − Qs  |  Lebihan Penawaran = Qs − Qd',
        note: 'Lebihan permintaan berlaku di bawah P₀; lebihan penawaran berlaku di atas P₀.',
      },
    ],
    glossary: [
      {
        bm: 'Hukum Permintaan',
        bi: 'Law of Demand',
        meaning: 'Apabila harga sesuatu barang naik, kuantiti diminta berkurang dan sebaliknya, andaian ceteris paribus.',
      },
      {
        bm: 'Barang Pengganti',
        bi: 'Substitute Goods',
        meaning: 'Barang yang boleh menggantikan fungsi barang lain seperti teh dengan kopi atau bas dengan kereta api.',
      },
      {
        bm: 'Barang Penggenap',
        bi: 'Complementary Goods',
        meaning: 'Barang yang perlu digunakan bersama-sama barang lain seperti kereta dengan petrol atau pencetak dengan dakwat.',
      },
      {
        bm: 'Keseimbangan Pasaran',
        bi: 'Market Equilibrium',
        meaning: 'Keadaan apabila kuantiti diminta sama dengan kuantiti ditawar pada suatu tingkat harga tertentu.',
      },
    ],
    quizzes: [
      {
        id: '2.1-q1',
        question: 'Apakah yang berlaku apabila harga pasaran ditetapkan lebih TINGGI daripada harga keseimbangan?',
        options: [
          'Berlaku lebihan permintaan dan harga cenderung naik',
          'Berlaku lebihan penawaran dan harga cenderung turun',
          'Kuantiti diminta sama dengan kuantiti ditawar',
          'Keluk permintaan beralih ke kanan',
        ],
        correctIndex: 1,
        explanation:
          'Pada harga di atas keseimbangan, pengeluar menawarkan lebih banyak barang berbanding kesanggupan pengguna membeli (Qs > Qd), lalu mewujudkan lebihan penawaran yang menekan harga turun.',
      },
      {
        id: '2.1-q2',
        question: 'Antara berikut, faktor manakah yang menyebabkan PERGERAKAN di sepanjang keluk permintaan yang sama?',
        options: [
          'Kenaikan pendapatan pengguna',
          'Perubahan harga barang itu sendiri',
          'Kempen pengiklanan besar-besaran',
          'Kenaikan harga barang pengganti',
        ],
        correctIndex: 1,
        explanation:
          'Hanya perubahan harga barang itu sendiri menyebabkan pergerakan di sepanjang keluk permintaan (perubahan kuantiti diminta). Faktor lain menganjakkan keluk.',
      },
      {
        id: '2.1-q3',
        question: 'Jika harga dakwat pencetak meningkat dengan ketara, apakah kesannya ke atas permintaan pencetak?',
        options: [
          'Keluk permintaan pencetak beralih ke kanan',
          'Keluk permintaan pencetak beralih ke kiri',
          'Keluk penawaran pencetak beralih ke kanan',
          'Tiada perubahan kerana barang tidak berkaitan',
        ],
        correctIndex: 1,
        explanation:
          'Pencetak dan dakwat ialah barang penggenap. Kenaikan harga dakwat mengurangkan permintaan terhadap pencetak lalu menganjakkan keluk DD pencetak ke kiri.',
      },
      {
        id: '2.1-q4',
        question: 'Pengenalan jentera menuai moden oleh pesawah padi akan menyebabkan keluk...',
        options: [
          'Permintaan beras beralih ke kiri',
          'Penawaran beras beralih ke kanan',
          'Penawaran beras beralih ke kiri',
          'Permintaan beras beralih ke kanan',
        ],
        correctIndex: 1,
        explanation:
          'Kemajuan teknologi meningkatkan daya pengeluaran dan mengurangkan kos, menganjakkan keluk penawaran (SS) ke kanan.',
      },
    ],
    calcDrill: {
      prompt:
        'Dalam pasaran topi keledar pada harga RM80, dua orang pengguna iaitu Ali meminta 12 unit dan Bala meminta 18 unit, manakala dua pengeluar iaitu Firma M menawarkan 14 unit dan Firma N menawarkan 10 unit. Hitungkan jumlah lebihan permintaan pasaran (dalam unit).',
      hint: 'Qd pasaran = 12 + 18; Qs pasaran = 14 + 10. Lebihan permintaan = Qd − Qs.',
      expectedValue: '6',
      acceptedAnswers: ['6', '6 unit', '+6'],
      explanation:
        'Permintaan pasaran Qd = 12 + 18 = 30 unit. Penawaran pasaran Qs = 14 + 10 = 24 unit. Lebihan permintaan = 30 − 24 = 6 unit.',
    },
    kbat: {
      scenario:
        'Menjelang musim tengkujuh, tangkapan ikan oleh nelayan di Pantai Timur berkurang secara drastik, manakala permintaan ikan segar oleh isi rumah kekal tinggi.',
      question:
        'Dengan bantuan analisis keluk permintaan dan penawaran, jelaskan bagaimana keadaan ini mempengaruhi harga dan kuantiti keseimbangan ikan di pasaran serta cadangkan satu tindakan peniaga atau kerajaan untuk menstabilkan bekalan. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Musim tengkujuh mengurangkan penawaran ikan dan menganjakkan keluk penawaran (SS₀) ke kiri menjadi SS₁',
        'Huraian: Pada harga keseimbangan asal P₀, kuantiti diminta melebihi kuantiti ditawar (berlaku lebihan permintaan)',
        'Huraian: Lebihan permintaan mendorong harga keseimbangan meningkat daripada P₀ kepada P₁ manakala kuantiti keseimbangan berkurang daripada Q₀ kepada Q₁',
        'Fakta: Kerajaan atau persatuan nelayan boleh mengambil langkah menstabilkan bekalan',
        'Huraian: Kerajaan boleh mengimport ikan sejuk beku sementara atau mewujudkan stok simpanan sejuk beku (Q-Fish) sebelum musim tengkujuh',
        'Contoh: Penawaran ikan tambahan dari stok sejuk beku membantu menganjakkan semula keluk SS ke kanan supaya harga tidak melambung tinggi',
      ],
    },
  },
  {
    id: '2.2',
    babId: 2,
    code: '2.2',
    title: 'Keanjalan Harga',
    shortDesc:
      'Mengira dan mentafsir pekali keanjalan harga permintaan (Ed) dan penawaran (Es), faktor penentu keanjalan serta hubungan dengan strategi jumlah hasil (TR) firma.',
    teacherIntro:
      'Mengapakah syarikat penerbangan kerap membuat jualan murah tiket kapal terbang untuk menaikkan hasil jualan, tetapi kedai ubat tidak menurunkan harga ubat insulin? Jawapannya ada pada keanjalan harga!',
    studentSummary:
      'Keanjalan harga mengukur darjah tindak balas kuantiti diminta atau ditawar terhadap perubahan harga, yang membantu firma menetapkan strategi harga bagi memaksimumkan jumlah hasil (TR).',
    definitionTitle: 'Keanjalan Harga Permintaan (Ed) & Penawaran (Es)',
    definitionText:
      'Keanjalan harga permintaan (Ed) mengukur peratus perubahan kuantiti diminta kesan daripada peratus perubahan harga. Keanjalan harga penawaran (Es) pula mengukur peratus perubahan kuantiti ditawar kesan daripada peratus perubahan harga.',
    breakdownItems: [
      {
        title: 'Anjal (Ed / Es > 1) — Keluk Landai',
        detail:
          'Peratus perubahan kuantiti LEBIH BESAR daripada peratus perubahan harga (%ΔQ > %ΔP). Contoh: barang mewah, telefon pintar, barang yang mempunyai banyak pengganti.',
        color: 'sky',
      },
      {
        title: 'Tak Anjal (Ed / Es < 1) — Keluk Curam',
        detail:
          'Peratus perubahan kuantiti LEBIH KECIL daripada peratus perubahan harga (%ΔQ < %ΔP). Contoh: barang keperluan asas seperti beras, garam, ubat-ubatan dan petrol.',
        color: 'violet',
      },
      {
        title: 'Faktor Penentu Keanjalan Permintaan & Penawaran',
        detail:
          'Penentu Ed: bilangan barang pengganti, nisbah perbelanjaan terhadap pendapatan, jenis barang (keperluan vs mewah), ketagihan & jangka masa. Penentu Es: tambahan kos pengeluaran, corak penggunaan faktor pengeluaran, jangka masa, bilangan firma & mobiliti faktor.',
        color: 'amber',
      },
      {
        title: 'Strategi Harga & Jumlah Hasil Firma (TR = P × Q)',
        detail:
          'Bagi barang ANJAL (Ed > 1): firma patut MENURUNKAN harga untuk meningkatkan jumlah hasil (TR). Bagi barang TAK ANJAL (Ed < 1): firma patut MENAIKKAN harga untuk meningkatkan jumlah hasil (TR).',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Diskaun Kilat Tiket Wayang & Pakej Percutian',
        tag: 'Permintaan Anjal (Ed > 1)',
        description:
          'Apabila pawagam memberi diskaun 20% untuk tiket hari biasa, jumlah penonton melonjak sebanyak 50%! Penurunan harga meningkatkan jumlah hasil jualan tiket.',
        image: 'daily',
      },
      {
        title: 'Kenaikan Harga Garam & Ubat Hospital',
        tag: 'Permintaan Tak Anjal (Ed < 1)',
        description:
          'Walaupun harga garam naik 20%, isi rumah tetap membeli hampir kuantiti yang sama (turun hanya 4%) kerana garam barang keperluan tanpa pengganti rapat.',
        image: 'market',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah kafe mendapati kopi istimewanya mempunyai nilai pekali keanjalan harga permintaan Ed = 2.0 (Anjal). Apakah strategi harga terbaik untuk MENINGKATKAN jumlah hasil (TR)?',
      choices: [
        {
          label: 'Menurunkan harga kopi sedikit demi menarik lebih ramai pembeli',
          result:
            'Tepat! Apabila Ed = 2.0 (Anjal), penurunan harga sebanyak 10% akan meningkatkan kuantiti diminta sebanyak 20% (lebih besar!), menyebabkan Jumlah Hasil (TR = P × Q) meningkat.',
        },
        {
          label: 'Menaikkan harga kopi sebanyak 20%',
          result:
            'Kurang tepat. Bagi barang anjal (Ed > 1), kenaikan harga 20% akan menyebabkan kehilangan pelanggan sebanyak 40%, lalu menjatuhkan jumlah hasil kafe.',
        },
        {
          label: 'Mengekalkan harga kerana hasil tidak berubah',
          result:
            'Kurang tepat. Jumlah hasil hanya kekal malar apabila Ed = 1 (Anjal Satu), bukan Ed = 2.0.',
        },
      ],
    },
    simulatorKey: '2.2',
    examples: [
      {
        title: 'Pengiraan Pekali Keanjalan Harga Permintaan (Ed)',
        question:
          'Harga sebuah beg sekolah turun daripada RM100 kepada RM80, menyebabkan kuantiti diminta meningkat daripada 200 unit kepada 280 unit. Hitungkan nilai pekali Ed dan nyatakan jenis keanjalannya.',
        steps: [
          'Langkah 1: Hitung % perubahan kuantiti = [(280 − 200) / 200] × 100% = +40%.',
          'Langkah 2: Hitung % perubahan harga = [(80 − 100) / 100] × 100% = −20%.',
          'Langkah 3: Ed = |%ΔQ / %ΔP| = |40% / (−20%)| = 2.0 (tanda negatif diabaikan atau dinyatakan sebagai nilai mutlak 2.0 > 1).',
          'Langkah 4: Oleh sebab Ed = 2.0 (> 1), permintaan beg sekolah ini adalah ANJAL.',
        ],
        answer: 'Ed = 2.0 (Anjal).',
        examTip:
          'Dalam kertas Ekonomi SPM, sentiasa tulis rumus penuh: Ed = [(Q₁ − Q₀) / Q₀] ÷ [(P₁ − P₀) / P₀]. Walaupun hasil pengiraan bernilai negatif kerana hukum permintaan, tafsirkan darjah keanjalan berdasarkan nilai mutlaknya (>1 anjal, <1 tak anjal).',
      },
      {
        title: 'Menghubungkan Keanjalan dengan Perubahan Jumlah Hasil (TR)',
        question:
          'Berdasarkan Contoh 1 (P₀=RM100, Q₀=200; P₁=RM80, Q₁=280), buktikan kesan penurunan harga ke atas Jumlah Hasil (TR) peniaga.',
        steps: [
          'Langkah 1: TR asal (TR₀) = RM100 × 200 = RM20,000.',
          'Langkah 2: TR baharu (TR₁) = RM80 × 280 = RM22,400.',
          'Langkah 3: Perubahan TR = RM22,400 − RM20,000 = +RM2,400 (meningkat).',
        ],
        answer: 'Jumlah hasil meningkat sebanyak RM2,400 kerana permintaan adalah anjal (Ed = 2.0).',
        examTip:
          'Kerajaan juga menggunakan konsep keanjalan untuk cukai: cukai ke atas barang tak anjal (seperti rokok) menjana hasil cukai tinggi tanpa pengurangan kuantiti yang besar.',
      },
    ],
    applications: [
      {
        title: 'Strategi Harga Tambang Pengangkutan & Hotel Musim Cuti',
        contextTag: 'Perniagaan & Pelancongan',
        scenario:
          'Pengusaha hotel dan syarikat penerbangan mengenakan harga berbeza antara waktu puncak cuti sekolah (permintaan tak anjal) berbanding hari bekerja biasa (permintaan anjal).',
        analysisPoints: [
          'Pada hari biasa, pelancong fleksibel dan mempunyai banyak pilihan (Ed > 1), maka diskaun harga menarik lebih ramai pelanggan dan menaikkan TR.',
          'Pada musim cuti sekolah atau perayaan, permintaan menjadi tak anjal (Ed < 1) kerana tarikh perjalanan terikat, membolehkan firma mengenakan harga lebih tinggi untuk meningkatkan hasil.',
        ],
        image: 'market',
      },
      {
        title: 'Penawaran Pertanian Jangka Pendek vs Barang Kilang',
        contextTag: 'Keanjalan Penawaran (Es)',
        scenario:
          'Apabila harga buah mangga Harumanis melonjak pada bulan April, pekebun tidak dapat menambah hasil tuaian dengan cepat berbanding kilang plastik yang boleh menambah syif pekerja.',
        analysisPoints: [
          'Hasil pertanian mempunyai tempoh matang biologi dan mudah rosak, menyebabkan penawarannya TAK ANJAL (Es < 1).',
          'Barang perkilangan boleh ditambah menggunakan stok sedia ada dan kerja lebih masa, menyebabkan penawarannya lebih ANJAL (Es > 1).',
        ],
        image: 'bank_factory',
      },
    ],
    conceptMap: {
      center: 'Keanjalan Harga',
      branches: [
        {
          title: 'Jenis Keanjalan (Ed & Es)',
          items: [
            'Anjal (> 1): %ΔQ > %ΔP (Keluk Landai)',
            'Tak Anjal (< 1): %ΔQ < %ΔP (Keluk Curam)',
            'Anjal Satu (= 1): %ΔQ = %ΔP',
          ],
        },
        {
          title: 'Penentu Utama',
          items: [
            'Ed: Pengganti, Keperluan/Mewah, % Pendapatan',
            'Es: Tambahan Kos, Jangka Masa, Mobiliti Faktor',
            'Stok Mudah Rosak -> Es Tak Anjal',
          ],
        },
        {
          title: 'Strategi Jumlah Hasil (TR)',
          items: [
            'TR = Harga (P) × Kuantiti (Q)',
            'Anjal: Turun Harga -> TR Naik',
            'Tak Anjal: Naik Harga -> TR Naik',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Rumus Keanjalan Harga Permintaan (Ed) / Penawaran (Es)',
        expr: 'E = [(Q₁ − Q₀) / Q₀] ÷ [(P₁ − P₀) / P₀]',
        note: 'Guna nilai mutlak untuk mentafsir darjah keanjalan (>1 anjal, <1 tak anjal, =1 anjal satu).',
      },
      {
        name: 'Rumus Jumlah Hasil Firma (Total Revenue)',
        expr: 'TR = P × Q',
        note: 'Kesan perubahan harga ke atas TR bergantung sepenuhnya pada sama ada Ed > 1 atau Ed < 1.',
      },
    ],
    glossary: [
      {
        bm: 'Keanjalan Harga Permintaan (Ed)',
        bi: 'Price Elasticity of Demand',
        meaning: 'Ukuran darjah tindak balas kuantiti diminta terhadap perubahan harga barang tersebut.',
      },
      {
        bm: 'Keanjalan Harga Penawaran (Es)',
        bi: 'Price Elasticity of Supply',
        meaning: 'Ukuran darjah tindak balas kuantiti ditawar terhadap perubahan harga barang tersebut.',
      },
      {
        bm: 'Permintaan Tak Anjal',
        bi: 'Inelastic Demand',
        meaning: 'Keadaan apabila peratus perubahan kuantiti diminta lebih kecil daripada peratus perubahan harga (Ed < 1).',
      },
      {
        bm: 'Jumlah Hasil (TR)',
        bi: 'Total Revenue',
        meaning: 'Jumlah wang yang diterima oleh firma hasil daripada jualan barang atau perkhidmatan (Harga × Kuantiti).',
      },
    ],
    quizzes: [
      {
        id: '2.2-q1',
        question: 'Jika harga barang naik 20% dan kuantiti diminta berkurang hanya 5%, nilai pekali Ed dan jenis keanjalannya ialah...',
        options: [
          'Ed = 4.0 (Anjal)',
          'Ed = 0.25 (Tak Anjal)',
          'Ed = 1.0 (Anjal Satu)',
          'Ed = 0.75 (Anjal)',
        ],
        correctIndex: 1,
        explanation:
          'Ed = |−5% / +20%| = 0.25. Oleh sebab 0.25 < 1, permintaan adalah tak anjal.',
      },
      {
        id: '2.2-q2',
        question: 'Apakah bentuk keluk permintaan bagi barang keperluan asas yang tidak mempunyai pengganti rapat?',
        options: [
          'Sangat landai dengan nilai Ed > 1',
          'Mendatar selari dengan paksi kuantiti',
          'Curam dengan nilai Ed < 1',
          'Mencerun ke atas dari kiri ke kanan',
        ],
        correctIndex: 2,
        explanation:
          'Barang keperluan tanpa pengganti rapat bersifat tak anjal (Ed < 1), maka keluk permintaannya curam.',
      },
      {
        id: '2.2-q3',
        question: 'Sebuah syarikat jualan air minuman mendapati pekali keanjalan harga permintaannya ialah 0.6. Untuk memaksimumkan jumlah hasil, syarikat patut...',
        options: [
          'Menurunkan harga kerana permintaan anjal',
          'Menaikkan harga kerana permintaan tak anjal',
          'Menghentikan pengeluaran serta-merta',
          'Menjual pada harga sifar',
        ],
        correctIndex: 1,
        explanation:
          'Ed = 0.6 (< 1) bermakna permintaan tak anjal. Kenaikan harga menyebabkan pengurangan kuantiti yang lebih kecil, sekali gus meningkatkan jumlah hasil (TR).',
      },
      {
        id: '2.2-q4',
        question: 'Mengapakah penawaran sayur-sayuran segar dalam jangka masa sangat singkat cenderung bersifat tak anjal?',
        options: [
          'Kerana sayur mudah rosak dan memerlukan masa untuk ditanam serta dituai',
          'Kerana sayur mempunyai terlalu banyak pengganti tiruan',
          'Kerana pengguna enggan makan sayur apabila harga turun',
          'Kerana kilang boleh mengeluarkan sayur dalam masa satu jam',
        ],
        correctIndex: 0,
        explanation:
          'Faktor masa dan sifat mudah rosak membatasi keupayaan pengeluar menambah atau menyimpan bekalan apabila harga berubah.',
      },
    ],
    calcDrill: {
      prompt:
        'Apabila harga sebiji kek meningkat daripada RM40 kepada RM50, kuantiti yang ditawarkan oleh kedai kek meningkat daripada 100 biji kepada 140 biji. Hitungkan pekali keanjalan harga penawaran (Es).',
      hint: 'Es = [(140 − 100) / 100] ÷ [(50 − 40) / 40]',
      expectedValue: '1.6',
      acceptedAnswers: ['1.6', '1.60', '1.6 (Anjal)', '8/5'],
      explanation:
        '%ΔQs = (40 / 100) × 100% = 40%. %ΔP = (10 / 40) × 100% = 25%. Es = 40% ÷ 25% = 1.6 (Anjal).',
    },
    kbat: {
      scenario:
        'Sebuah taman tema keluarga mempunyai kapasiti 2,000 pengunjung sehari tetapi hanya menerima purata 900 pengunjung pada harga tiket RM80. Kajian mendapati keanjalan harga permintaan tiket taman tema tersebut ialah Ed = 1.8.',
      question:
        'Cadangkan langkah penetapan harga yang wajar diambil oleh pihak pengurusan taman tema untuk meningkatkan jumlah hasil (TR) dan terangkan kesannya secara ekonomi. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Taman tema patut menurunkan harga tiket masuk (contohnya kepada RM60 atau RM65)',
        'Huraian: Nilai pekali Ed = 1.8 (> 1) menunjukkan permintaan tiket adalah anjal kerana ia merupakan barang hiburan/mewah yang mempunyai banyak pengganti',
        'Huraian: Penurunan harga tiket sebanyak 10% akan meningkatkan peratus kuantiti pengunjung lebih besar daripada 10% (iaitu 18%)',
        'Fakta: Jumlah hasil (TR = P × Q) taman tema akan meningkat dengan ketara',
        'Huraian: Taman tema masih mempunyai kapasiti terbiar (1,100 tempat kosong), jadi penambahan pengunjung memaksimumkan penggunaan kemudahan sedia ada',
        'Contoh: Pengunjung tambahan juga berpotensi meningkatkan jualan makanan, minuman dan cenderamata di dalam taman tema',
      ],
    },
  },
];
