import type { SubtopicData } from '../types';

export const BAB4_SUBTOPICS: SubtopicData[] = [
  {
    id: '4.1',
    babId: 4,
    code: '4.1',
    title: 'Konsep Pengeluaran, Kos dan Hasil',
    shortDesc:
      'Menganalisis fungsi pengeluaran jangka pendek (TP, AP, MP), mengira kos tetap/berubah/purata/marginal (FC, VC, TC, AC, MC), serta hasil & keuntungan firma.',
    teacherIntro:
      'Jika sebuah kilang kek menambah terlalu ramai pekerja di dapur yang sempit, adakah pengeluaran kek terus naik berganda atau pekerja mula berlaga bahu? Jom lihat hukum pengeluaran jangka pendek, kos dan untung firma!',
    studentSummary:
      'Dalam jangka pendek terdapat input tetap dan input berubah; firma mengira kos tetap, kos berubah, jumlah kos, kos purata serta kos marginal untuk memaksimumkan keuntungan (TR − TC) pada tahap paling cekap.',
    definitionTitle: 'Pengeluaran Jangka Pendek, Kos & Hasil Firma (DSKP)',
    definitionText:
      'Pengeluaran ialah proses menggabungkan input (faktor pengeluaran) untuk menghasilkan output (barang dan perkhidmatan). Jangka pendek ialah tempoh pengeluaran di mana sekurang-kurangnya satu input adalah tetap (cth: mesin/tanah) manakala input lain boleh berubah (cth: buruh).',
    breakdownItems: [
      {
        title: 'Keluaran Jumlah (TP), Purata (AP) & Marginal (MP)',
        detail:
          'TP ialah jumlah output dihasilkan; AP = TP / Bilangan Input Berubah (L); MP = ΔTP / ΔL (tambahan output apabila menambah 1 unit buruh). Apabila terlalu ramai buruh ditambah pada modal tetap, MP mula menurun (hukum pulangan berkurangan).',
        color: 'sky',
      },
      {
        title: 'Kos Tetap (FC), Kos Berubah (VC) & Jumlah Kos (TC)',
        detail:
          'Kos Tetap (FC) tidak berubah mengikut output (sewa bangunan, insurans) dan wujud walaupun output sifar. Kos Berubah (VC) berubah secara langsung dengan output (bahan mentah, upah buruh). Jumlah Kos TC = FC + VC.',
        color: 'violet',
      },
      {
        title: 'Kos Purata (AC) & Kos Marginal (MC)',
        detail:
          'Kos Purata AC = TC / Q (kos seunit output). Kos Marginal MC = ΔTC / ΔQ (tambahan jumlah kos apabila menambah 1 unit output). Tahap pengeluaran paling cekap berlaku apabila Kos Purata (AC) adalah MINIMUM.',
        color: 'amber',
      },
      {
        title: 'Jumlah Hasil (TR) & Untung Firma',
        detail:
          'Jumlah Hasil TR = Harga (P) × Kuantiti (Q). Untung Firma = Jumlah Hasil (TR) − Jumlah Kos (TC). Untung maksimum tercapai apabila perbezaan positif (TR − TC) adalah paling besar.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Kedai Kopi Menambah Barista Ketika Waktu Puncak',
        tag: 'Input Tetap & Berubah',
        description:
          'Kedai kopi mempunyai 1 mesin espreso tetap (input tetap). Menambah pekerja ke-2 menggandakan output cawan kopi, tetapi menambah pekerja ke-5 menyebabkan pekerja terpaksa menunggu giliran menggunakan mesin yang sama.',
        image: 'market',
      },
      {
        title: 'Sewa Premis Kilang vs Pembelian Tepung & Gula',
        tag: 'Kos Tetap vs Kos Berubah',
        description:
          'Sama ada kilang biskut membakar 100 balang atau 1,000 balang sebulan, sewa kilang RM3,000 tetap sama (FC), sedangkan kos tepung, mentega dan botol (VC) bertambah mengikut jumlah balang.',
        image: 'bank_factory',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah kilang perabot membayar sewa RM4,000 sebulan dan insurans RM500 sebulan. Pada bulan cuti penyelenggaraan, kilang tidak mengeluarkan sebarang perabot (Q = 0). Berapakah Jumlah Kos (TC) kilang pada bulan itu?',
      choices: [
        {
          label: 'RM4,500 (sama dengan Jumlah Kos Tetap, FC)',
          result:
            'Tepat! Apabila Q = 0, Kos Berubah (VC) = RM0, tetapi Kos Tetap (FC = 4,000 + 500 = RM4,500) tetap perlu dibayar. Maka TC = 4,500 + 0 = RM4,500.',
        },
        {
          label: 'RM0 kerana tiada pengeluaran dibuat',
          result:
            'Kurang tepat. Hanya Kos Berubah menjadi RM0 apabila tiada pengeluaran; Kos Tetap seperti sewa tetap wajib dibayar.',
        },
        {
          label: 'Tidak dapat dikira tanpa mengetahui harga jualan',
          result:
            'Kurang tepat. Harga jualan diperlukan untuk mengira Jumlah Hasil (TR), bukan Jumlah Kos (TC).',
        },
      ],
    },
    simulatorKey: '4.1',
    examples: [
      {
        title: 'Jadual Lengkap Pengeluaran Jangka Pendek & Kos',
        question:
          'Dengan sewa kilang tetap (FC) RM200, apabila 2 pekerja menghasilkan 20 unit output, Kos Berubah (VC) ialah RM300. Jika pekerja ke-3 ditambah dan output naik kepada 32 unit dengan VC RM440, hitung AC pada 20 unit dan MC daripada 20 ke 32 unit.',
        steps: [
          'Langkah 1: Pada Q = 20, TC = FC + VC = 200 + 300 = RM500.',
          'Langkah 2: Kos Purata (AC) pada Q = 20 ialah TC / Q = 500 / 20 = RM25.00 seunit.',
          'Langkah 3: Pada Q = 32, TC baharu = 200 + 440 = RM640.',
          'Langkah 4: Kos Marginal (MC) = ΔTC / ΔQ = (640 − 500) / (32 − 20) = 140 / 12 = RM11.67 seunit.',
        ],
        answer: 'AC = RM25.00 seunit; MC = RM11.67 seunit.',
        examTip:
          'Dalam jadual kos SPM, apabila Q = 0, nilai TC terus memberitahu kamu nilai Kos Tetap (FC) bagi semua baris! Jadi FC = TC₀.',
      },
      {
        title: 'Mengira Untung & Menentukan Tahap Paling Cekap',
        question:
          'Sebuah firma menjual 50 unit beg pada harga RM60 seunit. Kos tetap ialah RM800 dan kos berubah RM1,700. Hitungkan untung firma dan kos puratanya.',
        steps: [
          'Langkah 1: Jumlah Hasil (TR) = 50 × RM60 = RM3,000.',
          'Langkah 2: Jumlah Kos (TC) = RM800 + RM1,700 = RM2,500.',
          'Langkah 3: Untung = TR − TC = RM3,000 − RM2,500 = RM500.',
          'Langkah 4: Kos Purata (AC) = RM2,500 / 50 = RM50 seunit.',
        ],
        answer: 'Untung = RM500; Kos Purata = RM50 seunit.',
        examTip:
          'Bezakan dua konsep penting: Tahap paling cekap -> Kos Purata (AC) paling minimum. Tahap memaksimumkan untung -> perbezaan (TR − TC) paling besar.',
      },
    ],
    applications: [
      {
        title: 'Ekonomi Skala dalam Kilang Pembuatan Malaysia',
        contextTag: 'Pengeluaran Berskala Besar',
        scenario:
          'Kilang sarung tangan dan kilang makanan segera di Malaysia mengeluarkan ratusan ribu unit sehari untuk mengekalkan kos seunit (AC) yang rendah.',
        analysisPoints: [
          'Apabila output (Q) bertambah dengan cekap, Kos Tetap (FC) diagihkan kepada lebih banyak unit keluaran lalu menurunkan Kos Purata (AC).',
          'Pengurangan AC membolehkan firma menjual pada harga kompetitif dan meraih margin keuntungan lebih baik.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Pengurusan Kos Tetap bagi Usahawan PKS & Gerai Makanan',
        contextTag: 'Keusahawanan Tempatan',
        scenario:
          'Penjual burger jalanan mempunyai kos tetap rendah berbanding restoran di pusat beli-belah yang menanggung sewa premis RM15,000 sebulan.',
        analysisPoints: [
          'Kos tetap tinggi memerlukan jumlah jualan minimum yang besar sekadar untuk mencapai titik pulang modal (TR = TC).',
          'Usahawan perlu mengawal kedua-dua kos berubah (pembaziran bahan mentah) dan kos tetap bagi menjamin kelangsungan perniagaan.',
        ],
        image: 'daily',
      },
    ],
    conceptMap: {
      center: 'Pengeluaran, Kos & Hasil',
      branches: [
        {
          title: 'Pengeluaran Jangka Pendek',
          items: [
            'Input Tetap + Input Berubah',
            'AP = TP / L',
            'MP = ΔTP / ΔL',
          ],
        },
        {
          title: 'Struktur Kos Firma',
          items: [
            'TC = FC + VC',
            'AC = TC / Q (Cekap bila AC min)',
            'MC = ΔTC / ΔQ',
          ],
        },
        {
          title: 'Hasil & Untung',
          items: [
            'TR = Harga (P) × Kuantiti (Q)',
            'Untung = TR − TC',
            'Pulang Modal bila TR = TC',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Rumus Pengeluaran Purata & Marginal',
        expr: 'AP = TP / L   |   MP = ΔTP / ΔL',
        note: 'TP = Jumlah Keluaran, L = Bilangan Input Berubah (Buruh).',
      },
      {
        name: 'Rumus Kos & Keuntungan Firma',
        expr: 'TC = FC + VC   |   AC = TC / Q   |   MC = ΔTC / ΔQ   |   Untung = (P × Q) − TC',
        note: 'Kos Tetap Purata (AFC) sentiasa menurun apabila kuantiti output Q meningkat.',
      },
    ],
    glossary: [
      {
        bm: 'Kos Tetap (FC)',
        bi: 'Fixed Cost',
        meaning: 'Kos yang tidak berubah walaupun jumlah output berubah dalam jangka pendek, seperti sewa kilang.',
      },
      {
        bm: 'Kos Berubah (VC)',
        bi: 'Variable Cost',
        meaning: 'Kos yang berubah secara langsung mengikut perubahan jumlah output, seperti bahan mentah dan upah buruh.',
      },
      {
        bm: 'Kos Marginal (MC)',
        bi: 'Marginal Cost',
        meaning: 'Perubahan dalam jumlah kos akibat pertambahan satu unit output (ΔTC / ΔQ).',
      },
      {
        bm: 'Keluaran Marginal (MP)',
        bi: 'Marginal Product',
        meaning: 'Tambahan jumlah keluaran hasil daripada pertambahan satu unit input berubah (ΔTP / ΔL).',
      },
    ],
    quizzes: [
      {
        id: '4.1-q1',
        question: 'Apakah perbezaan antara pengeluaran jangka pendek dengan jangka panjang?',
        options: [
          'Jangka pendek mempunyai sekurang-kurangnya satu input tetap manakala jangka panjang semua input adalah berubah',
          'Jangka pendek melebihi 10 tahun manakala jangka panjang kurang daripada setahun',
          'Jangka pendek tiada kos tetap langsung',
          'Jangka panjang tidak memerlukan buruh',
        ],
        correctIndex: 0,
        explanation:
          'Dalam ekonomi, jangka pendek ditakrifkan berdasarkan kewujudan sekurang-kurangnya satu input tetap (seperti saiz kilang/mesin), bukan tempoh kalendar tetap.',
      },
      {
        id: '4.1-q2',
        question: 'Pada tingkat pengeluaran 0 unit, Jumlah Kos sebuah firma ialah RM1,200. Apakah nilai RM1,200 tersebut?',
        options: [
          'Kos Berubah',
          'Kos Tetap',
          'Kos Marginal',
          'Jumlah Hasil',
        ],
        correctIndex: 1,
        explanation:
          'Apabila Q = 0, VC = 0, jadi keseluruhan Jumlah Kos (TC = FC + 0) ialah Kos Tetap (FC).',
      },
      {
        id: '4.1-q3',
        question: 'Tahap pengeluaran yang paling CEKAP bagi sesebuah firma dicapai apabila...',
        options: [
          'Kos Tetap adalah paling tinggi',
          'Kos Purata (AC) berada pada tahap paling minimum',
          'Jumlah Hasil (TR) bersamaan dengan sifar',
          'Bilangan pekerja adalah paling sedikit',
        ],
        correctIndex: 1,
        explanation:
          'Kecekapan pengeluaran diukur daripada kos seunit yang terendah, iaitu apabila Kos Purata (AC = TC / Q) mencapai nilai minimum.',
      },
      {
        id: '4.1-q4',
        question: 'Jika 4 orang buruh menghasilkan 60 unit keluaran dan 5 orang buruh menghasilkan 72 unit, berapakah Keluaran Marginal (MP) buruh ke-5?',
        options: ['15 unit', '14.4 unit', '12 unit', '72 unit'],
        correctIndex: 2,
        explanation:
          'MP = ΔTP / ΔL = (72 − 60) / (5 − 4) = 12 unit.',
      },
    ],
    calcDrill: {
      prompt:
        'Sebuah kilang kasut menghasilkan 100 pasang kasut pada harga jualan RM90 sepasang. Kos tetap kilang ialah RM2,200 dan kos berubah ialah RM4,800. Hitungkan keuntungan kilang tersebut (dalam RM).',
      hint: 'TR = 100 × 90. TC = 2,200 + 4,800. Untung = TR − TC.',
      expectedValue: '2000',
      acceptedAnswers: ['2000', '2,000', 'RM2000', 'RM2,000', 'RM 2000'],
      explanation:
        'TR = 100 × RM90 = RM9,000. TC = RM2,200 + RM4,800 = RM7,000. Untung = RM9,000 − RM7,000 = RM2,000.',
    },
    kbat: {
      scenario:
        'Kilang Roti Sedap mempunyai dua buah ketuhar tetap. Dengan 3 pekerja, pengeluaran ialah 150 buku roti sehari. Apabila pekerja ke-4 dan ke-5 diambil, pengeluaran meningkat kepada 190 dan 210 buku roti. Namun apabila pekerja ke-6 diambil, pengeluaran hanya bertambah kepada 215 buku roti dengan kos upah tambahan yang tinggi.',
      question:
        'Analisis fenomena pengeluaran yang berlaku apabila bilangan pekerja ditambah dan terangkan kesannya terhadap kos marginal (MC) serta cadangkan dua cara meningkatkan pengeluaran secara lebih cekap. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Berlaku hukum pulangan berkurangan dalam pengeluaran jangka pendek',
        'Huraian: Keluaran marginal (MP) semakin menurun daripada 40 unit (pekerja ke-4), kepada 20 unit (pekerja ke-5) dan hanya 5 unit (pekerja ke-6) kerana input ketuhar adalah tetap',
        'Huraian: Apabila tambahan output sangat kecil sedangkan kos upah pekerja tambahan tetap sama, Kos Marginal (MC) meningkat mendadak dan menjejaskan keuntungan',
        'Cadangan 1: Firma patut beralih ke jangka panjang dengan menambah input tetap seperti membeli ketuhar baharu atau meluaskan dapur',
        'Cadangan 2: Melatih pekerja sedia ada dan menggunakan teknologi pengadun automatik bagi meningkatkan keluaran purata setiap pekerja',
        'Contoh: Menghentikan pengambilan pekerja tambahan pada tahap MP sangat rendah mengelakkan kos berubah meningkat tanpa pulangan hasil sepadan',
      ],
    },
  },
  {
    id: '4.2',
    babId: 4,
    code: '4.2',
    title: 'Produktiviti dan Eksternaliti',
    shortDesc:
      'Memahami konsep dan pengiraan produktiviti, faktor yang mempengaruhi produktiviti buruh serta analisis eksternaliti positif dan negatif (kos sosial vs faedah sosial).',
    teacherIntro:
      'Mengapakah dua kilang yang mempunyai bilangan pekerja yang sama boleh menghasilkan jumlah output yang berbeza, dan apakah pula kesannya jika sebuah kilang melepaskan asap tebal ke kawasan perumahan bersebelahan?',
    studentSummary:
      'Produktiviti mengukur kecekapan penggunaan input untuk menghasilkan output, manakala eksternaliti ialah kesan luaran (positif atau negatif) daripada aktiviti pengeluaran atau penggunaan terhadap pihak ketiga.',
    definitionTitle: 'Konsep Produktiviti & Eksternaliti (DSKP KSSM)',
    definitionText:
      'Produktiviti ialah keupayaan untuk menghasilkan output daripada sejumlah input yang diberikan (nisbah output kepada input). Eksternaliti ialah kos atau faedah yang ditanggung atau dinikmati oleh pihak ketiga yang tidak terlibat secara langsung dalam transaksi pengeluaran atau penggunaan sesuatu barang.',
    breakdownItems: [
      {
        title: 'Pengukuran Produktiviti',
        detail:
          'Produktiviti = Jumlah Output / Jumlah Input (contoh: unit barang per pekerja atau per jam bekerja). Peningkatan produktiviti membolehkan lebih banyak output dihasilkan dengan kos seunit yang lebih rendah.',
        color: 'sky',
      },
      {
        title: 'Faktor Mempengaruhi Produktiviti',
        detail:
          'Tenaga kerja (latihan kemahiran, kesihatan & motivasi), sistem pengurusan cekap, teknologi dan automasi moden, struktur organisasi, persekitaran kerja selesa serta kelengkapan modal mencukupi.',
        color: 'violet',
      },
      {
        title: 'Eksternaliti Negatif & Kos Sosial',
        detail:
          'Kesan sampingan buruk kepada pihak ketiga seperti pencemaran sungai oleh kilang, kesesakan lalu lintas dan pencemaran bunyi. Kos Sosial = Kos Persendirian + Kos Luaran (melebihi kos firma semata-mata).',
        color: 'amber',
      },
      {
        title: 'Eksternaliti Positif & Faedah Sosial',
        detail:
          'Kesan sampingan baik kepada pihak ketiga seperti pembinaan stesen MRT yang menaikkan nilai hartanah sekitar, program vaksinasi, pendidikan tinggi dan penanaman pokok di bandar. Faedah Sosial = Faedah Persendirian + Faedah Luaran.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Penggunaan Mesin Pembungkus Automatik di Kilang PKS',
        tag: 'Peningkatan Produktiviti',
        description:
          'Selepas menggantikan pembungkusan manual dengan mesin pengimbas automatik, 10 orang pekerja yang sama kini dapat menyiapkan 2,000 kotak sehari berbanding hanya 800 kotak sebelumnya.',
        image: 'bank_factory',
      },
      {
        title: 'Pembinaan Laluan MRT & Taman Rekreasi Bandar',
        tag: 'Eksternaliti Positif',
        description:
          'Penduduk sekitar stesen MRT baharu menikmati perjalanan lebih pantas, kurang kesesakan dan peningkatan nilai kedai berhampiran walaupun tidak terlibat membina projek itu.',
        image: 'props',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah kilang memproses getah mengalirkan sisa berbau busuk ke sungai sehingga menjejaskan tangkapan ikan penduduk kampung di hilir sungai. Apakah istilah ekonomi bagi situasi ini?',
      choices: [
        {
          label: 'Eksternaliti negatif (Kos Sosial > Kos Persendirian)',
          result:
            'Tepat! Penduduk kampung ialah pihak ketiga yang menanggung kerugian (kos luaran) akibat pencemaran kilang. Kos sosial melebihi kos persendirian yang dibayar kilang.',
        },
        {
          label: 'Eksternaliti positif kepada ekonomi kampung',
          result:
            'Kurang tepat. Pencemaran sungai mendatangkan kemudaratan, bukan faedah kepada penduduk kampung.',
        },
        {
          label: 'Peningkatan produktiviti buruh nelayan',
          result:
            'Kurang tepat. Pencemaran sungai sebenarnya merosakkan hasil tangkapan dan menurunkan produktiviti nelayan.',
        },
      ],
    },
    simulatorKey: '4.2',
    examples: [
      {
        title: 'Mengira & Membandingkan Produktiviti Buruh',
        question:
          'Kilang A menggunakan 8 pekerja untuk menghasilkan 480 unit kipas sehari. Kilang B menggunakan 12 pekerja untuk menghasilkan 660 unit kipas sehari. Kilang manakah yang lebih produktif?',
        steps: [
          'Langkah 1: Produktiviti Kilang A = 480 unit ÷ 8 pekerja = 60 unit seorang sehari.',
          'Langkah 2: Produktiviti Kilang B = 660 unit ÷ 12 pekerja = 55 unit seorang sehari.',
          'Langkah 3: Bandingkan kedua-dua nilai: 60 > 55.',
        ],
        answer: 'Kilang A lebih produktif (60 unit per pekerja berbanding 55 unit di Kilang B).',
        examTip:
          'Sentiasa tuliskan unit produktiviti dengan jelas (cth: unit/pekerja atau RM/jam) supaya jawapan pengiraan mendapat markah penuh.',
      },
      {
        title: 'Analisis Kos Sosial vs Faedah Sosial',
        question:
          'Sebuah projek pembinaan lebuh raya menghasilkan faedah persendirian RM100 juta, faedah luaran RM40 juta (jimat masa orang ramai), kos persendirian RM80 juta dan kos luaran RM25 juta (bunyi bising & habuk). Hitungkan Faedah Sosial dan Kos Sosial.',
        steps: [
          'Langkah 1: Faedah Sosial = Faedah Persendirian + Faedah Luaran = RM100j + RM40j = RM140 juta.',
          'Langkah 2: Kos Sosial = Kos Persendirian + Kos Luaran = RM80j + RM25j = RM105 juta.',
          'Langkah 3: Oleh sebab Faedah Sosial (RM140j) > Kos Sosial (RM105j), projek memberi faedah bersih RM35 juta kepada masyarakat.',
        ],
        answer: 'Faedah Sosial = RM140 juta; Kos Sosial = RM105 juta.',
        examTip:
          'Kerajaan menilai projek awam berdasarkan perbandingan Faedah Sosial dan Kos Sosial, bukan keuntungan firma persendirian semata-mata.',
      },
    ],
    applications: [
      {
        title: 'Penggunaan AI & Automasi dalam Sektor Pembuatan Malaysia',
        contextTag: 'Produktiviti Nasional',
        scenario:
          'Banyak kilang di Malaysia beralih kepada Industri 4.0 melalui latihan semula pekerja (upskilling) dan peralatan berautomasi bagi menaikkan daya saing eksport.',
        analysisPoints: [
          'Peningkatan produktiviti buruh membolehkan syarikat membayar gaji lebih tinggi tanpa menaikkan harga barang secara melampau.',
          'Pengurusan yang tersusun dan persekitaran kerja selamat mengurangkan kadar kecacatan produk serta pembaziran masa.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Langkah Kerajaan Menangani Eksternaliti Negatif Industri',
        contextTag: 'Kelestarian Alam Sekitar',
        scenario:
          'Bagi mengurangkan pelepasan karbon dan sisa kilang, kerajaan menggabungkan penguatkuasaan Akta Kualiti Alam Sekeliling dengan insentif teknologi hijau.',
        analysisPoints: [
          'Denda dan cukai pencemaran memaksa firma mengambil kira kos luaran dalam pengiraan kos pengeluaran mereka.',
          'Subsidi panel solar dan kenderaan elektrik menggalakkan aktiviti yang menghasilkan eksternaliti positif kepada kesihatan awam.',
        ],
        image: 'props',
      },
    ],
    conceptMap: {
      center: 'Produktiviti & Eksternaliti',
      branches: [
        {
          title: 'Produktiviti',
          items: [
            'Nisbah Output kepada Input',
            'Faktor: Teknologi, Latihan, Pengurusan',
            'Kesan: Kos Seunit Turun, Gaji & Untung Naik',
          ],
        },
        {
          title: 'Eksternaliti Negatif',
          items: [
            'Pencemaran Air/Udara & Kesesakan',
            'Kos Sosial = Kos Persendirian + Kos Luaran',
            'Kawalan: Denda, Cukai, Undang-Undang',
          ],
        },
        {
          title: 'Eksternaliti Positif',
          items: [
            'Vaksinasi, Pendidikan, MRT & Taman Hijau',
            'Faedah Sosial = Faedah Persendirian + Luaran',
            'Galakan: Subsidi & Penyediaan Kerajaan',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Rumus Produktiviti Input',
        expr: 'Produktiviti = Jumlah Output / Jumlah Input',
        note: 'Boleh diukur mengikut bilangan pekerja, jam bekerja, atau kos modal digunakan.',
      },
      {
        name: 'Rumus Kos Sosial & Faedah Sosial',
        expr: 'Kos Sosial = Kos Persendirian + Kos Luaran  |  Faedah Sosial = Faedah Persendirian + Faedah Luaran',
        note: 'Eksternaliti wujud apabila kos luaran atau faedah luaran bukan sifar.',
      },
    ],
    glossary: [
      {
        bm: 'Produktiviti',
        bi: 'Productivity',
        meaning: 'Keupayaan menghasilkan output daripada sejumlah input tertentu dalam tempoh masa yang ditetapkan.',
      },
      {
        bm: 'Eksternaliti Negatif',
        bi: 'Negative Externality',
        meaning: 'Kesan sampingan buruk daripada pengeluaran atau penggunaan yang ditanggung oleh pihak ketiga tanpa pampasan.',
      },
      {
        bm: 'Eksternaliti Positif',
        bi: 'Positive Externality',
        meaning: 'Faedah sampingan yang dinikmati oleh pihak ketiga daripada aktiviti pengeluaran atau penggunaan pihak lain.',
      },
      {
        bm: 'Kos Sosial',
        bi: 'Social Cost',
        meaning: 'Jumlah keseluruhan kos yang ditanggung masyarakat iaitu hasil tambah kos persendirian dan kos luaran.',
      },
    ],
    quizzes: [
      {
        id: '4.2-q1',
        question: 'Bagaimanakah peningkatan produktiviti buruh memberi kesan kepada kos pengeluaran firma?',
        options: [
          'Kos pengeluaran seunit output meningkat dengan cepat',
          'Kos pengeluaran seunit output menurun dan daya saing firma meningkat',
          'Jumlah output menurun dengan bilangan pekerja sama',
          'Firma terpaksa mengurangkan penggunaan teknologi',
        ],
        correctIndex: 1,
        explanation:
          'Apabila setiap pekerja menghasilkan lebih banyak output bagi input yang sama, kos seunit menurun dan firma menjadi lebih berdaya saing.',
      },
      {
        id: '4.2-q2',
        question: 'Manakah antara situasi berikut merupakan contoh EKSTERNALITI POSITIF?',
        options: [
          'Asap kilang simen menyebabkan penduduk mengalami masalah pernafasan',
          'Pemilik rumah menanam pokok bunga dan menjaga kebersihan taman yang turut menceriakan jiran',
          'Lori berat merosakkan jalan kampung tanpa membayar pampasan',
          'Kesesakan trafik yang melambatkan perjalanan ambulans',
        ],
        correctIndex: 1,
        explanation:
          'Keceriaan dan udara nyaman daripada pokok bunga yang ditanam turut dinikmati jiran (pihak ketiga) tanpa perlu membayar.',
      },
      {
        id: '4.2-q3',
        question: 'Apabila berlaku eksternaliti negatif seperti pencemaran asap kilang, hubungan antara Kos Sosial dan Kos Persendirian ialah...',
        options: [
          'Kos Sosial < Kos Persendirian',
          'Kos Sosial = Kos Persendirian',
          'Kos Sosial > Kos Persendirian',
          'Kos Sosial = Sifar',
        ],
        correctIndex: 2,
        explanation:
          'Kos Sosial = Kos Persendirian + Kos Luaran. Oleh sebab wujud kos luaran (kesihatan/alam sekitar) yang positif, maka Kos Sosial melebihi Kos Persendirian.',
      },
      {
        id: '4.2-q4',
        question: 'Langkah manakah paling berkesan untuk meningkatkan produktiviti tenaga kerja dalam sesebuah organisasi?',
        options: [
          'Mengurangkan penyelenggaraan mesin bagi menjimatkan kos jangka pendek',
          'Menyediakan latihan kemahiran berkala, insentif prestasi dan kelengkapan teknologi moden',
          'Menghapuskan sistem pengurusan kualiti',
          'Memanjangkan waktu bekerja tanpa rehat',
        ],
        correctIndex: 1,
        explanation:
          'Latihan kemahiran, motivasi dan teknologi moden meningkatkan kecekapan serta kualiti output pekerja.',
      },
    ],
    calcDrill: {
      prompt:
        'Sebuah kilang roti menghasilkan 1,260 buku roti dalam sehari menggunakan 15 orang pekerja yang bekerja selama 7 jam setiap seorang. Hitungkan produktiviti per jam buruh (dalam buku roti per jam buruh).',
      hint: 'Jumlah jam buruh = 15 × 7 = 105 jam. Produktiviti = 1,260 ÷ 105.',
      expectedValue: '12',
      acceptedAnswers: ['12', '12 buku', '12 unit', '12 roti'],
      explanation:
        'Jumlah jam buruh = 15 × 7 = 105 jam buruh. Produktiviti = 1,260 ÷ 105 = 12 buku roti per jam buruh.',
    },
    kbat: {
      scenario:
        'Sebuah kawasan perindustrian baharu yang beroperasi berdekatan kawasan perumahan telah mencipta 800 peluang pekerjaan dan merancakkan perniagaan gerai makanan, namun lori kontena dan pelepasan habuk kilang menyebabkan kesesakan jalan serta gangguan kesihatan penduduk.',
      question:
        'Nilaikan kesan ekonomi dan sosial daripada kewujudan kawasan perindustrian tersebut menggunakan konsep eksternaliti serta cadangkan langkah mengurangkan kesan negatifnya. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta (Eksternaliti Positif / Faedah Sosial): Kewujudan kawasan perindustrian menjana faedah luaran kepada komuniti setempat',
        'Huraian: Peniaga gerai makanan dan pemilik rumah sewa memperoleh peningkatan pendapatan hasil kehadiran 800 pekerja kilang',
        'Fakta (Eksternaliti Negatif / Kos Sosial): Pelepasan habuk kilang dan kesesakan lori merupakan kos luaran yang ditanggung penduduk sebagai pihak ketiga',
        'Huraian: Penduduk menghadapi peningkatan kos perubatan dan kelewatan masa perjalanan menyebabkan Kos Sosial melebihi Kos Persendirian firma',
        'Cadangan 1: Kerajaan atau pihak berkuasa tempatan membina laluan khas lori berat dan menguatkuasakan penapisan habuk mengikut undang-undang alam sekitar',
        'Cadangan 2: Mewujudkan zon penampan hijau (tanaman pokok) antara kilang dengan kawasan perumahan serta mengenakan denda bagi pelanggaran piawaian',
      ],
    },
  },
];
