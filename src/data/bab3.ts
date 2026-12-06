import type { SubtopicData } from '../types';

export const BAB3_SUBTOPICS: SubtopicData[] = [
  {
    id: '3.1',
    babId: 3,
    code: '3.1',
    title: 'Wang dan Bank',
    shortDesc:
      'Memahami 4 fungsi wang berbanding sistem barter, peranan Bank Negara Malaysia (Bank Pusat) serta perkhidmatan bank perdagangan termasuk perbankan Islam.',
    teacherIntro:
      'Bayangkan jika kamu perlu membawa 10 ekor ayam ke kedai hanya untuk membeli sepasang kasut sekolah! Sistem barter amat rumit sebelum wujudnya wang dan sistem perbankan moden.',
    studentSummary:
      'Wang mengatasi kelemahan sistem barter melalui empat fungsi utama, manakala Bank Negara Malaysia mengawal kestabilan kewangan dan bank perdagangan mengurus deposit, pinjaman serta pembayaran.',
    definitionTitle: 'Konsep Wang, Bank Pusat & Bank Perdagangan (DSKP)',
    definitionText:
      'Wang ialah apa-apa benda yang diterima umum oleh masyarakat sebagai alat perantaraan pertukaran. Bank Pusat (Bank Negara Malaysia) ialah institusi kewangan milik kerajaan yang menyelia sistem kewangan negara, manakala bank perdagangan ialah institusi kewangan swasta yang menerima deposit dan menawarkan pinjaman untuk mencari keuntungan.',
    breakdownItems: [
      {
        title: '4 Fungsi Utama Wang',
        detail:
          '(1) Alat perantaraan pertukaran (mengatasi kehendak serentak sistem barter), (2) Alat ukuran nilai (menilai harga dalam unit RM), (3) Alat simpanan nilai (disimpan tanpa rosak), dan (4) Alat bayaran tertunda (urus niaga kredit/ansuran).',
        color: 'sky',
      },
      {
        title: '4 Fungsi Bank Pusat (Bank Negara Malaysia)',
        detail:
          '(1) Mengeluarkan mata wang sah (RM), (2) Mengawal kestabilan nilai mata wang melalui rizab & kadar faedah, (3) Jurubank kepada kerajaan (mengurus akaun & hutang negara), dan (4) Jurubank kepada bank perdagangan (penjelasan cek & pemberi pinjaman terakhir).',
        color: 'violet',
      },
      {
        title: 'Fungsi Bank Perdagangan (Konvensional)',
        detail:
          'Menerima deposit (akaun simpanan, akaun semasa/cek, akaun tetap), memberi pinjaman (overdraf, pinjaman peribadi, pinjaman perumahan, mendiskaun bil), membuat & menerima bayaran (arahan tetap, debit terus, pindahan kredit, kad kredit) serta perkhidmatan lain (peti simpanan keselamatan, pertukaran asing).',
        color: 'amber',
      },
      {
        title: 'Skim Perbankan Islam (SPI)',
        detail:
          'Berteraskan prinsip syariah tanpa riba dan unsur ketidakpastian (gharar). Prinsip utama: Wadiah (simpanan selamat), Mudharabah (perkongsian untung pelaburan), Bai Bithaman Ajil / Murabahah (jualan harga tangguh/mark-up), dan Musyarakah (perkongsian modal & untung rugi).',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Membayar Makanan Menggunakan QR Pay & Kad Debit',
        tag: 'Alat Perantaraan Pertukaran',
        description:
          'Di kantin atau pusat beli-belah, pelajar dan ibu bapa membayar harga barang yang tertera dalam RM menggunakan imbasan kod QR yang ditolak terus daripada akaun bank perdagangan.',
        image: 'daily',
      },
      {
        title: 'Peniaga Mendapatkan Overdraf & Pembiayaan Islam di Bank',
        tag: 'Fungsi Bank Perdagangan',
        description:
          'Pemilik kedai runcit menggunakan kemudahan akaun semasa (cek dan overdraf) untuk membayar pembekal stok, sementara rakannya memilih pembiayaan Murabahah yang bebas riba.',
        image: 'bank_factory',
      },
    ],
    miniInteractive: {
      prompt:
        'Sebuah syarikat membeli mesin pembungkusan secara ansuran bulanan selama 36 bulan dengan harga ditetapkan dalam Ringgit Malaysia. Fungsi wang manakah yang paling menonjol dalam urus niaga kredit ini?',
      choices: [
        {
          label: 'Alat bayaran tertunda',
          result:
            'Tepat! Urus niaga secara kredit atau ansuran melibatkan pembayaran pada masa hadapan. Kestabilan nilai wang membolehkan kontrak bayaran tertunda dipersetujui.',
        },
        {
          label: 'Alat simpanan nilai sahaja',
          result:
            'Kurang tepat. Simpanan nilai merujuk kepada menabung wang hari ini untuk kegunaan masa hadapan, bukan pembelian barang secara ansuran/kredit.',
        },
        {
          label: 'Kehendak serentak barter',
          result:
            'Kurang tepat. Kehendak serentak ialah kelemahan sistem barter yang telah dihapuskan oleh wang.',
        },
      ],
    },
    simulatorKey: '3.1',
    examples: [
      {
        title: 'Membezakan Jenis Deposit & Kemudahan Pinjaman Bank Perdagangan',
        question:
          'Encik Hafiz mahu mengeluarkan cek untuk membayar pembekal dan memerlukan perlindungan kecairan sekiranya baki akaun tidak mencukupi sementara. Akaun dan kemudahan pinjaman apakah yang sesuai?',
        steps: [
          'Langkah 1: Hanya Akaun Semasa (Deposit Semasa) membenarkan pemegang akaun mengeluarkan bayaran menggunakan cek.',
          'Langkah 2: Kemudahan pinjaman khusus untuk pemegang akaun semasa mengeluarkan wang melebihi baki simpanan sehingga had dibenarkan ialah Overdraf.',
          'Langkah 3: Faedah overdraf hanya dikenakan atas jumlah wang yang terlebih dikeluarkan sahaja.',
        ],
        answer: 'Akaun Semasa dan kemudahan pinjaman Overdraf.',
        examTip:
          'Bezakan tiga akaun deposit bank perdagangan: Akaun Simpanan (faedah rendah, guna kad ATM), Akaun Semasa (boleh guna cek & overdraf, tiada faedah), dan Akaun Tetap (faedah paling tinggi, tempoh matang tetap).',
      },
      {
        title: 'Memadankan Prinsip Perbankan Islam',
        question:
          'Bank Islam membeli sebuah van berharga RM90,000 dan menjualnya semula kepada Encik Lee pada harga RM105,000 secara bayaran ansuran bulanan selama 5 tahun. Namakan prinsip syariah yang digunakan.',
        steps: [
          'Langkah 1: Bank membeli aset terlebih dahulu dan menjualnya kepada pelanggan pada harga termasuk margin keuntungan yang dipersetujui bersama secara tangguh.',
          'Langkah 2: Prinsip jualan dengan harga tangguh dan kadar keuntungan yang tetap serta telus ini ialah Bai Bithaman Ajil (BBA) atau Murabahah.',
        ],
        answer: 'Prinsip Bai Bithaman Ajil (jualan dengan harga tangguh) / Murabahah.',
        examTip:
          'Hafal 4 prinsip syariah utama SPM: Wadiah (amanah/simpanan), Mudharabah (kongsi untung antara pemodal dan pengusaha), Bai Bithaman Ajil (jual harga tangguh), dan Takjiri/Ijarah (sewa beli/pajakan).',
      },
    ],
    applications: [
      {
        title: 'Peranan Bank Negara Malaysia Menjaga Kestabilan Ringgit & Sistem Pembayaran',
        contextTag: 'Institusi Kewangan Negara',
        scenario:
          'Bank Negara Malaysia (BNM) mengawal pengeluaran wang tunai, menyelia sistem penjelasan cek serta memantau nisbah rizab bank perdagangan di seluruh Malaysia.',
        analysisPoints: [
          'Sebagai jurubank kepada kerajaan, BNM mengurus penerimaan hasil cukai, pembayaran perbelanjaan kerajaan dan terbitan surat jaminan kerajaan.',
          'Sebagai pemberi pinjaman terakhir kepada bank perdagangan yang menghadapi kekurangan kecairan sementara, BNM mencegah kegagalan sistem perbankan negara.',
        ],
        image: 'bank_factory',
      },
      {
        title: 'Transformasi Tanpa Tunai (e-Dompet & DuitNow) di Malaysia',
        contextTag: 'Kewangan Digital',
        scenario:
          'Penjaja kecil dan pasar raya di Malaysia kini menerima bayaran melalui DuitNow QR, pindahan kredit dan debit terus bagi bil utiliti.',
        analysisPoints: [
          'Walaupun berbentuk digital, transaksi tetap berlandaskan wang yang disimpan dalam bank perdagangan dan diselia oleh BNM.',
          'Kemudahan membuat dan menerima bayaran seperti debit terus dan arahan tetap menjimatkan masa pengguna serta mengurangkan risiko membawa wang tunai banyak.',
        ],
        image: 'market',
      },
    ],
    conceptMap: {
      center: 'Wang dan Bank',
      branches: [
        {
          title: '4 Fungsi Wang',
          items: [
            'Alat Perantaraan Pertukaran',
            'Alat Ukuran Nilai (RM)',
            'Alat Simpanan Nilai & Bayaran Tertunda',
          ],
        },
        {
          title: 'Bank Pusat (BNM)',
          items: [
            'Pengeluar Mata Wang Sah',
            'Kawal Kestabilan Nilai Mata Wang',
            'Jurubank Kerajaan & Bank Perdagangan',
          ],
        },
        {
          title: 'Bank Perdagangan & SPI',
          items: [
            'Deposit (Simpanan, Semasa, Tetap)',
            'Pinjaman (Overdraf, Peribadi, Perumahan)',
            'Perbankan Islam: Wadiah, Mudharabah, BBA',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Faedah Mudah Pinjaman / Simpanan Tetap',
        expr: 'Faedah = Prinsipal × Kadar Faedah (%) × Tempoh (Tahun)',
        note: 'Dalam simpanan tetap, tempoh lebih panjang biasanya menawarkan kadar pulangan lebih tinggi.',
      },
      {
        name: 'Perkongsian Untung Mudharabah',
        expr: 'Untung Pelabur = Jumlah Keuntungan × Nisbah Dipersetujui',
        note: 'Keuntungan diagih mengikut nisbah yang dipersetujui awal, bukan kadar faedah tetap (bebas riba).',
      },
    ],
    glossary: [
      {
        bm: 'Sistem Barter',
        bi: 'Barter System',
        meaning: 'Pertukaran barang dengan barang secara langsung tanpa menggunakan wang yang memerlukan kehendak serentak.',
      },
      {
        bm: 'Overdraf',
        bi: 'Bank Overdraft',
        meaning: 'Kemudahan pinjaman jangka pendek untuk pemegang akaun semasa mengeluarkan wang melebihi baki akaun sehingga had tertentu.',
      },
      {
        bm: 'Wadiah',
        bi: 'Safekeeping (Wadiah)',
        meaning: 'Prinsip perbankan Islam di mana pelanggan menyimpan wang sebagai amanah dengan bank dan boleh menerima hibah (hadiah).',
      },
      {
        bm: 'Mudharabah',
        bi: 'Profit-Sharing (Mudharabah)',
        meaning: 'Kontrak perkongsian di mana pemilik modal menyerahkan dana kepada bank untuk diniagakan dan keuntungan dikongsi mengikut nisbah.',
      },
    ],
    quizzes: [
      {
        id: '3.1-q1',
        question: 'Apakah kelemahan utama sistem barter yang berjaya diatasi oleh fungsi wang sebagai alat perantaraan pertukaran?',
        options: [
          'Kadar faedah pinjaman yang terlalu tinggi',
          'Masalah kehendak serentak antara dua pihak',
          'Kekurangan mesin ATM di luar bandar',
          'Cukai jualan yang dikenakan oleh kerajaan',
        ],
        correctIndex: 1,
        explanation:
          'Dalam sistem barter, kedua-dua pihak mesti mengingini barang pihak lain secara serentak. Wang menghapuskan syarat kehendak serentak ini.',
      },
      {
        id: '3.1-q2',
        question: 'Antara berikut, yang manakah merupakan fungsi Bank Negara Malaysia (Bank Pusat)?',
        options: [
          'Membuka akaun simpanan individu untuk pelajar sekolah',
          'Menawarkan kad kredit kepada kakitangan swasta',
          'Menjadi jurubank kepada kerajaan dan mengawal kestabilan nilai mata wang',
          'Mengagihkan pinjaman sewa beli kereta secara langsung',
        ],
        correctIndex: 2,
        explanation:
          'Bank Negara Malaysia tidak berurusan terus dengan orang ramai seperti bank perdagangan, sebaliknya bertindak sebagai jurubank kepada kerajaan dan bank perdagangan.',
      },
      {
        id: '3.1-q3',
        question: 'Kemudahan pembayaran automatik di mana bank membayar jumlah bil elektrik yang berbeza setiap bulan bagi pihak pelanggan ialah...',
        options: [
          'Arahan tetap',
          'Debit terus',
          'Overdraf',
          'Bil pertukaran',
        ],
        correctIndex: 1,
        explanation:
          'Debit terus digunakan untuk pembayaran bil yang jumlahnya berubah-ubah setiap bulan (seperti bil elektrik/air), manakala arahan tetap adalah untuk bayaran amaun tetap (seperti sewa rumah).',
      },
      {
        id: '3.1-q4',
        question: 'Prinsip perbankan Islam manakah yang melibatkan pembahagian keuntungan antara penyimpan modal dengan pihak bank mengikut nisbah yang dipersetujui?',
        options: [
          'Wadiah',
          'Mudharabah',
          'Overdraf',
          'Cek berpalang',
        ],
        correctIndex: 1,
        explanation:
          'Mudharabah ialah kontrak perkongsian untung antara pemodal (pelanggan) dan pengusaha (bank) mengikut nisbah yang dipersetujui.',
      },
    ],
    calcDrill: {
      prompt:
        'Puan Laila mendepositkan RM20,000 ke dalam Akaun Simpanan Tetap selama 2 tahun dengan kadar faedah 3.2% setahun (faedah mudah). Hitungkan jumlah keseluruhan wang (prinsipal + faedah) yang akan diterimanya selepas 2 tahun (dalam RM).',
      hint: 'Faedah = 20,000 × 3.2% × 2. Jumlah = Prinsipal + Faedah.',
      expectedValue: '21280',
      acceptedAnswers: ['21280', '21,280', 'RM21280', 'RM21,280', 'RM 21280'],
      explanation:
        'Faedah 2 tahun = RM20,000 × 0.032 × 2 = RM1,280. Jumlah keseluruhan = RM20,000 + RM1,280 = RM21,280.',
    },
    kbat: {
      scenario:
        'Syarikat Maju Jaya sering berdepan masalah aliran tunai apabila cek daripada pelanggan hanya dapat ditunaikan selepas beberapa hari, sedangkan gaji pekerja perlu dibayar segera.',
      question:
        'Cadangkan dua jenis kemudahan atau akaun bank perdagangan yang perlu dimiliki oleh syarikat tersebut dan jelaskan bagaimana kedua-duanya membantu melancarkan operasi perniagaan. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta 1: Syarikat perlu membuka Akaun Semasa (Deposit Semasa)',
        'Huraian: Akaun semasa membolehkan syarikat menerima bayaran cek pelanggan dan membayar pembekal dengan cek secara selamat tanpa membawa tunai',
        'Huraian: Syarikat juga boleh menggunakan kemudahan pindahan kredit untuk mengkreditkan gaji terus ke akaun bank semua pekerja serentak',
        'Fakta 2: Syarikat boleh memohon kemudahan Overdraf daripada bank perdagangan',
        'Huraian: Overdraf membolehkan syarikat mengeluarkan wang melebihi baki akaun semasa sehingga had diluluskan bagi menampung kekurangan tunai jangka pendek',
        'Contoh: Faedah overdraf hanya dikira ke atas jumlah yang terlebih dikeluarkan dan untuk bilangan hari digunakan sahaja, menjimatkan kos kewangan',
      ],
    },
  },
  {
    id: '3.2',
    babId: 3,
    code: '3.2',
    title: 'Pendapatan Individu',
    shortDesc:
      'Mengelaskan pekerjaan mengikut sektor primer, sekunder dan tertier, menganalisis faktor pemilihan pekerjaan serta mengenal pasti jenis-jenis pendapatan individu.',
    teacherIntro:
      'Mengapakah ramai graduan sanggup berpindah ke bandar besar walaupun kos hidupnya tinggi, manakala sebahagian lagi memilih kerjaya yang dekat dengan keluarga? Jom kaji ekonomi di sebalik pemilihan pekerjaan dan sumber pendapatan!',
    studentSummary:
      'Pekerjaan di Malaysia terbahagi kepada sektor primer, sekunder dan tertier; pemilihan kerjaya dipengaruhi oleh faktor upah dan bukan upah, dan individu boleh menjana pendapatan daripada upah, sewa, faedah, untung, dividen dan bayaran pindahan.',
    definitionTitle: 'Sektor Pekerjaan, Pemilihan Kerjaya & Jenis Pendapatan',
    definitionText:
      'Pendapatan individu ialah jumlah pendapatan yang diterima oleh seseorang individu dalam tempoh masa tertentu hasil daripada kegiatan produktif (sumbangan faktor pengeluaran) atau bayaran pindahan tanpa sumbangan produktif semasa.',
    breakdownItems: [
      {
        title: '3 Sektor Pekerjaan di Malaysia',
        detail:
          'Sektor Primer (ekstraksi bahan mentah: pertanian, perhutanan, perikanan, perlombongan), Sektor Sekunder (memproses bahan mentah menjadi barang siap/separuh siap: pembuatan & pembinaan), dan Sektor Tertier (perkhidmatan: pendidikan, kesihatan, kewangan, pelancongan, ICT).',
        color: 'sky',
      },
      {
        title: 'Faktor-Faktor Pemilihan Pekerjaan',
        detail:
          'Faktor Upah Wang (gaji pokok & bonus) dan Faktor Bukan Upah (faedah sampingan seperti perubatan & pencen, jarak/lokasi tempat kerja, suasana kerja selamat, prospek kenaikan pangkat, kelayakan akademik, minat serta jaminan kerja).',
        color: 'violet',
      },
      {
        title: 'Pendapatan Produktif (Ganjaran Faktor Pengeluaran)',
        detail:
          'Upah/Gaji (ganjaran buruh: upah benar vs upah wang), Sewa (ganjaran menyewakan tanah/bangunan), Faedah (ganjaran tabungan wang/modal), Untung & Dividen (ganjaran usahawan/pemegang saham).',
        color: 'amber',
      },
      {
        title: 'Bayaran Pindahan (Tanpa Sumbangan Produktif)',
        detail:
          'Pendapatan yang diterima tanpa menyumbangkan faktor pengeluaran pada masa kini, contohnya biasiswa pelajar, wang saku ibu bapa, pencen pesara, bantuan kebajikan masyarakat (STR/JKM) dan zakat.',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Peralihan Guna Tenaga Malaysia ke Sektor Tertier',
        tag: 'Struktur Ekonomi Malaysia',
        description:
          'Dahulu majoriti rakyat Malaysia bekerja di sektor pertanian (primer), tetapi kini lebih 60% tenaga kerja berada dalam sektor perkhidmatan (tertier) seperti logistik, perbankan dan perisian.',
        image: 'bank_factory',
      },
      {
        title: 'Graduan Memilih Tawaran Kerja dengan Elaun & Jarak Dekat',
        tag: 'Faktor Pemilihan Pekerjaan',
        description:
          'Nurul menerima dua tawaran: Gaji RM3,200 jauh di kota atau gaji RM2,900 berhampiran rumah dengan elaun perubatan keluarga dan cuti tahunan 20 hari. Dia menilai gabungan faktor upah dan bukan upah.',
        image: 'daily',
      },
    ],
    miniInteractive: {
      prompt:
        'Encik Razak menerima pencen bulanan selepas bersara daripada perkhidmatan awam dan pada masa yang sama menerima sewa bulanan daripada rumah kedainya. Bagaimana pendapatan beliau dikelaskan?',
      choices: [
        {
          label: 'Pencen ialah bayaran pindahan; sewa rumah kedai ialah pendapatan produktif',
          result:
            'Tepat! Pencen diterima tanpa sumbangan tenaga produktif semasa (bayaran pindahan), manakala sewa ialah ganjaran faktor tanah/harta yang disumbangkan.',
        },
        {
          label: 'Kedua-duanya ialah upah buruh semasa',
          result:
            'Kurang tepat. Encik Razak tidak lagi bekerja secara aktif untuk pencen, dan sewa ialah ganjaran harta/tanah.',
        },
        {
          label: 'Kedua-duanya ialah dividen saham',
          result:
            'Kurang tepat. Dividen ialah agihan keuntungan kepada pemegang saham syarikat, bukan pencen atau sewa hartanah.',
        },
      ],
    },
    simulatorKey: '3.2',
    examples: [
      {
        title: 'Mengira Pendapatan Individu daripada Pelbagai Sumber',
        question:
          'Dalam sebulan, Cik Mei menerima gaji RM4,200, sewa bilik RM600, faedah simpanan tetap RM80, dan bantuan wang saku daripada abangnya RM300. Hitungkan jumlah pendapatan produktif dan jumlah pendapatan individu Cik Mei.',
        steps: [
          'Langkah 1: Kenal pasti pendapatan produktif = Gaji (RM4,200) + Sewa (RM600) + Faedah (RM80) = RM4,880.',
          'Langkah 2: Kenal pasti bayaran pindahan = Wang saku daripada abang = RM300.',
          'Langkah 3: Jumlah Pendapatan Individu = Pendapatan Produktif + Bayaran Pindahan = RM4,880 + RM300 = RM5,180.',
        ],
        answer: 'Pendapatan produktif = RM4,880; Jumlah pendapatan individu = RM5,180.',
        examTip:
          'Ingat rumus penting: Pendapatan Individu = Upah + Sewa + Faedah + Untung/Dividen + Bayaran Pindahan.',
      },
      {
        title: 'Membezakan Upah Wang dengan Upah Benar',
        question:
          'Gaji Puan Zara naik daripada RM3,000 kepada RM3,300 (+10%), tetapi indeks harga barang (kos sara hidup) naik daripada 100 kepada 110 (+10%). Adakah kuasa beli Puan Zara meningkat?',
        steps: [
          'Langkah 1: Hitung Upah Benar asal = (RM3,000 / 100) × 100 = RM3,000.',
          'Langkah 2: Hitung Upah Benar baharu = (RM3,300 / 110) × 100 = RM3,000.',
          'Langkah 3: Kuasa beli (upah benar) kekal tidak berubah kerana kenaikan gaji diimbangi sepenuhnya oleh kenaikan harga barang.',
        ],
        answer: 'Kuasa beli kekal sama (Upah Benar tetap RM3,000) walaupun upah wang meningkat.',
        examTip:
          'Upah Wang (upah nominal) ialah nilai wang diterima, manakala Upah Benar mengukur kuantiti barang dan perkhidmatan yang mampu dibeli oleh upah wang tersebut.',
      },
    ],
    applications: [
      {
        title: 'Pelaburan Amanah Saham & Dividen sebagai Pendapatan Pasif',
        contextTag: 'Kewangan Isi Rumah Malaysia',
        scenario:
          'Ramai pekerja di Malaysia melaburkan sebahagian gaji bulanan dalam unit amanah seperti ASB atau saham syarikat tersenarai di Bursa Malaysia untuk memperoleh dividen tahunan.',
        analysisPoints: [
          'Dividen ialah sebahagian keuntungan syarikat yang diagihkan kepada pemegang saham.',
          'Mempelbagaikan sumber pendapatan (upah + dividen + faedah/hibah) mengurangkan kebergantungan kepada gaji semata-mata.',
        ],
        image: 'daily',
      },
      {
        title: 'Kepentingan Sektor Tertier & Ekonomi Gig kepada Belia',
        contextTag: 'Pasaran Buruh Moden',
        scenario:
          'Pertumbuhan e-dagang, penghantaran makanan, pengkomputeran awan dan pelancongan mencipta jutaan peluang pekerjaan dalam sektor tertier di Malaysia.',
        analysisPoints: [
          'Sektor tertier menyumbang bahagian terbesar kepada guna tenaga dan KDNK negara maju.',
          'Belia perlu menguasai kemahiran digital supaya memperoleh pekerjaan berpendapatan tinggi dengan faedah sampingan serta jaminan kerja lebih baik.',
        ],
        image: 'market',
      },
    ],
    conceptMap: {
      center: 'Pendapatan Individu',
      branches: [
        {
          title: '3 Sektor Pekerjaan',
          items: [
            'Primer: Pertanian, Perikanan, Perlombongan',
            'Sekunder: Pembuatan & Pembinaan',
            'Tertier: Perkhidmatan (Terbesar di Malaysia)',
          ],
        },
        {
          title: 'Pemilihan Pekerjaan',
          items: [
            'Faktor Upah Wang (Gaji & Bonus)',
            'Faedah Sampingan, Suasana & Jarak',
            'Minat, Kelayakan & Prospek Kerjaya',
          ],
        },
        {
          title: 'Jenis Pendapatan',
          items: [
            'Upah, Sewa, Faedah, Untung & Dividen',
            'Bayaran Pindahan (Biasiswa, Pencen, Bantuan)',
            'Upah Benar = (Upah Wang / Harga Purata)',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Rumus Jumlah Pendapatan Individu',
        expr: 'Pendapatan Individu = Upah + Sewa + Faedah + Untung/Dividen + Bayaran Pindahan',
        note: 'Merangkumi ganjaran produktif dan bayaran pindahan.',
      },
      {
        name: 'Rumus Upah Benar (Kuasa Beli)',
        expr: 'Upah Benar = (Upah Wang / Harga Purata Barang) atau (Upah Wang / IHP) × 100',
        note: 'Menunjukkan kuasa beli sebenar pendapatan seseorang pekerja.',
      },
    ],
    glossary: [
      {
        bm: 'Sektor Tertier',
        bi: 'Tertiary Sector',
        meaning: 'Sektor ekonomi yang menawarkan pelbagai perkhidmatan seperti pendidikan, kewangan, pengangkutan dan pelancongan.',
      },
      {
        bm: 'Bayaran Pindahan',
        bi: 'Transfer Payment',
        meaning: 'Pendapatan yang diterima individu tanpa menyumbangkan faktor pengeluaran dalam proses pengeluaran semasa.',
      },
      {
        bm: 'Upah Benar',
        bi: 'Real Wage',
        meaning: 'Kuantiti barang dan perkhidmatan yang dapat dibeli menggunakan upah wang yang diterima.',
      },
      {
        bm: 'Faedah Sampingan',
        bi: 'Fringe Benefits',
        meaning: 'Ganjaran bukan wang yang disediakan majikan seperti rawatan perubatan percuma, kuarters dan elaun pengangkutan.',
      },
    ],
    quizzes: [
      {
        id: '3.2-q1',
        question: 'Antara pekerjaan berikut, manakah yang tergolong dalam Sektor Sekunder?',
        options: [
          'Nelayan laut dalam dan peladang kelapa sawit',
          'Juruteknik kilang pemasangan kenderaan dan pekerja pembinaan jambatan',
          'Guru sekolah menengah dan pegawai bank',
          'Pemandu pelancong dan doktor pakar',
        ],
        correctIndex: 1,
        explanation:
          'Sektor sekunder melibatkan aktiviti memproses bahan mentah menjadi barang siap atau separuh siap (perkilangan/pembuatan) serta pembinaan.',
      },
      {
        id: '3.2-q2',
        question: 'Pendapatan manakah yang dikategorikan sebagai bayaran pindahan?',
        options: [
          'Gaji jurutera perisian',
          'Keuntungan kedai roti',
          'Biasiswa kerajaan kepada pelajar universiti',
          'Sewa bangunan pejabat',
        ],
        correctIndex: 2,
        explanation:
          'Biasiswa diterima oleh pelajar tanpa menyumbangkan sebarang faktor pengeluaran dalam proses pengeluaran semasa.',
      },
      {
        id: '3.2-q3',
        question: 'Apakah faktor BUKAN upah yang boleh menarik pekerja memilih sesuatu kerjaya?',
        options: [
          'Gaji pokok bulanan RM4,500',
          'Persekitaran kerja selamat, faedah perubatan dan jarak dekat dari rumah',
          'Komisen jualan 5% setiap bulan',
          'Bonus tahunan 3 bulan gaji',
        ],
        correctIndex: 1,
        explanation:
          'Suasana kerja, faedah sampingan perubatan, dan jarak ke tempat kerja ialah faktor bukan upah yang turut mempengaruhi kepuasan bekerja.',
      },
      {
        id: '3.2-q4',
        question: 'Jika harga purata barang meningkat 12% sedangkan upah wang kekal tidak berubah, apakah kesannya kepada upah benar?',
        options: [
          'Upah benar meningkat',
          'Upah benar menurun kerana kuasa beli merosot',
          'Upah benar kekal sama',
          'Upah benar menjadi dua kali ganda',
        ],
        correctIndex: 1,
        explanation:
          'Apabila harga barang naik tanpa kenaikan upah wang, jumlah barang yang mampu dibeli oleh pekerja berkurang — maka upah benar menurun.',
      },
    ],
    calcDrill: {
      prompt:
        'Encik Kamal menerima upah RM3,600 sebulan. Jika harga purata seunit barang keperluan asas ialah RM12, berapakah upah benar Encik Kamal (dalam unit barang)?',
      hint: 'Upah Benar = Upah Wang ÷ Harga Purata Barang = 3,600 ÷ 12',
      expectedValue: '300',
      acceptedAnswers: ['300', '300 unit'],
      explanation: 'Upah benar = RM3,600 ÷ RM12 = 300 unit barang.',
    },
    kbat: {
      scenario:
        'Syafiqah, seorang graduan kejuruteraan, mendapat tawaran kerja di sebuah syarikat swasta di Kuala Lumpur dengan gaji RM3,800 tetapi tiada kuarters, berbanding tawaran di sektor awam di negeri kelahirannya dengan gaji RM2,900 berserta elaun perumahan, pencen dan rawatan perubatan keluarga.',
      question:
        'Bandingkan pertimbangan ekonomi yang perlu dibuat oleh Syafiqah sebelum memilih salah satu tawaran kerja tersebut. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Fakta: Tawaran swasta di Kuala Lumpur menawarkan upah wang lebih tinggi (RM3,800) serta peluang kenaikan pangkat dan pendedahan industri pantas',
        'Huraian: Namun kos sara hidup di ibu kota seperti sewa rumah, tol dan pengangkutan tinggi, yang boleh mengurangkan upah benar dan simpanannya',
        'Fakta: Tawaran sektor awam menawarkan faedah sampingan dan jaminan kerja yang kukuh',
        'Huraian: Elaun perumahan, pencen dan rawatan perubatan percuma mengurangkan beban perbelanjaan bulanan keluarga serta kos pengangkutan yang rendah di negeri asal',
        'Fakta: Syafiqah perlu menimbang kos lepas bagi kedua-dua pilihan',
        'Contoh: Jika memilih sektor awam, perbezaan gaji awal RM900 menjadi kos lepas, namun kebolehupayaan menabung bersih dan kesejahteraan keluarga mungkin lebih tinggi',
      ],
    },
  },
  {
    id: '3.3',
    babId: 3,
    code: '3.3',
    title: 'Penggunaan Pendapatan Individu',
    shortDesc:
      'Mengira pendapatan boleh guna selepas potongan wajib, membezakan keperluan vs kehendak, menyedia belanjawan peribadi, memilih tunai vs kredit serta strategi simpanan dan pelaburan.',
    teacherIntro:
      'Gaji tertera pada surat tawaran ialah RM3,500, tetapi mengapa yang masuk ke akaun bank cuma sekitar RM3,050? Dan bagaimana memastikan wang itu cukup hingga hujung bulan serta berkembang untuk masa depan?',
    studentSummary:
      'Pendapatan boleh guna (pendapatan individu ditolak potongan wajib seperti KWSP, PERKESO, cukai dan zakat) digunakan untuk perbelanjaan keperluan/kehendak, pembayaran tunai/kredit serta simpanan dan pelaburan.',
    definitionTitle: 'Pendapatan Boleh Guna & Pengurusan Kewangan Peribadi',
    definitionText:
      'Pendapatan boleh guna ialah pendapatan sebenar yang boleh dibelanjakan atau ditabung oleh individu selepas menolak semua potongan wajib. Belanjawan peribadi ialah anggaran perbelanjaan dan pendapatan individu bagi sesuatu tempoh untuk memastikan perbelanjaan tidak melebihi pendapatan.',
    breakdownItems: [
      {
        title: 'Potongan Wajib & Pendapatan Boleh Guna',
        detail:
          'Pendapatan Boleh Guna = Pendapatan Individu − Potongan Wajib (caruman KWSP/EPF, caruman PERKESO/SOCSO, Cukai Pendapatan Perseorangan PCB, dan Zakat bagi umat Islam).',
        color: 'sky',
      },
      {
        title: 'Keperluan vs Kehendak & Belanjawan Peribadi',
        detail:
          'Keperluan mesti dipenuhi untuk terus hidup (makanan asas, tempat tinggal, pakaian, pendidikan, kesihatan). Kehendak meningkatkan keselesaan/taraf hidup (kereta mewah, melancong). Belanjawan peribadi mendahulukan tabungan dan keperluan sebelum kehendak.',
        color: 'violet',
      },
      {
        title: 'Kaedah Pembayaran: Tunai vs Kredit',
        detail:
          'Tunai (wang kertas/kad debit): harga lebih murah, tiada caj faedah, mengelak hutang tetapi terhad pada baki wang semasa. Kredit (kad kredit/ansuran): boleh memiliki barang mahal segera dan meringankan aliran tunai bulanan tetapi dikenakan faedah dan berisiko berbelanja melebihi kemampuan.',
        color: 'amber',
      },
      {
        title: 'Simpanan vs Pelaburan (Risiko, Pulangan & Kecairan)',
        detail:
          'Simpanan (bank/Tabung Haji) mempunyai risiko rendah, kecairan tinggi dan pulangan sederhana. Pelaburan (saham, hartanah, unit amanah, emas) bertujuan menjana pulangan lebih tinggi tetapi melibatkan tahap risiko yang berbeza serta kecairan lebih rendah (contoh: hartanah).',
        color: 'rose',
      },
    ],
    situations: [
      {
        title: 'Menyemak Slip Gaji Pertama Pekerja Baharu',
        tag: 'Potongan Wajib',
        description:
          'Pada hujung bulan pertama bekerja, Daniel melihat potongan 11% KWSP dan caruman PERKESO pada slip gajinya sebelum baki gaji bersih masuk ke akaun bank.',
        image: 'daily',
      },
      {
        title: 'Membeli Telefon Pintar Secara Tunai vs Pelan Ansuran 24 Bulan',
        tag: 'Tunai vs Kredit',
        description:
          'Aina membandingkan bayaran tunai RM2,400 berbanding pelan kredit RM125 sebulan selama 24 bulan (jumlah RM3,000). Dia sedar bayaran kredit menambah kos RM600 sebagai faedah.',
        image: 'market',
      },
    ],
    miniInteractive: {
      prompt:
        'Seorang pekerja muda ingin meletakkan dana kecemasan 3 bulan gajinya di tempat yang boleh dikeluarkan bila-bila masa tanpa risiko kehilangan modal. Instrumen manakah paling sesuai?',
      choices: [
        {
          label: 'Akaun Simpanan Bank atau Tabung Haji (Kecairan tinggi, risiko rendah)',
          result:
            'Tepat! Dana kecemasan memerlukan kecairan tinggi (mudah ditukar kepada tunai serta-merta) dan risiko paling rendah, iaitu sifat utama simpanan.',
        },
        {
          label: 'Membeli sebidang tanah pertanian di luar bandar',
          result:
            'Kurang tepat. Hartanah mempunyai kecairan yang sangat rendah — mengambil masa berbulan-bulan untuk dijual jika berlaku kecemasan.',
        },
        {
          label: 'Melabur semua dana ke dalam saham berisiko tinggi',
          result:
            'Kurang tepat. Saham boleh mengalami kejatuhan harga jangka pendek dan tidak sesuai untuk dana kecemasan.',
        },
      ],
    },
    simulatorKey: '3.3',
    examples: [
      {
        title: 'Pengiraan Pendapatan Boleh Guna daripada Slip Gaji',
        question:
          'Gaji bulanan Encik Faizal ialah RM4,000. Potongan wajibnya terdiri daripada KWSP (11%), PERKESO (RM20), cukai pendapatan PCB (RM75), dan zakat pendapatan (RM100). Hitungkan pendapatan boleh guna Encik Faizal.',
        steps: [
          'Langkah 1: Hitung caruman KWSP = 11% × RM4,000 = RM440.',
          'Langkah 2: Jumlah potongan wajib = RM440 + RM20 + RM75 + RM100 = RM635.',
          'Langkah 3: Pendapatan Boleh Guna = RM4,000 − RM635 = RM3,365.',
        ],
        answer: 'RM3,365 sebulan.',
        examTip:
          'Jangan masukkan bayaran ansuran kereta, bil telefon atau sewa rumah ke dalam "potongan wajib"! Potongan wajib hanyalah KWSP, PERKESO, Cukai Pendapatan dan Zakat.',
      },
      {
        title: 'Menilai Kos Pembelian Tunai vs Kredit',
        question:
          'Sebuah motosikal berharga RM6,000 secara tunai. Jika dibeli secara kredit, pembeli perlu membayar deposit RM1,000 dan ansuran RM250 sebulan selama 24 bulan. Hitungkan jumlah faedah tambahan jika membeli secara kredit.',
        steps: [
          'Langkah 1: Jumlah ansuran = RM250 × 24 = RM6,000.',
          'Langkah 2: Jumlah harga kredit = Deposit (RM1,000) + Ansuran (RM6,000) = RM7,000.',
          'Langkah 3: Lebihan bayaran (faedah kredit) = RM7,000 − RM6,000 = RM1,000.',
        ],
        answer: 'Pembelian kredit menelan kos tambahan sebanyak RM1,000.',
        examTip:
          'Apabila membandingkan pembelian tunai dan kredit dalam soalan struktur SPM, nyatakan kelebihan dan kekurangan kedua-dua kaedah secara seimbang.',
      },
    ],
    applications: [
      {
        title: 'Kepentingan Caruman KWSP & PERKESO kepada Pekerja Malaysia',
        contextTag: 'Perlindungan Sosial Pekerja',
        scenario:
          'Setiap pekerja sektor swasta di Malaysia dilindungi oleh KWSP untuk persaraan hari tua dan PERKESO bagi kemalangan tempat kerja atau hilang upaya.',
        analysisPoints: [
          'Caruman wajib mengurangkan pendapatan boleh guna semasa tetapi menjamin keselamatan kewangan apabila bersara atau ditimpa musibah.',
          'Majikan turut menyumbang caruman tambahan ke akaun KWSP pekerja sebagai manfaat jangka panjang.',
        ],
        image: 'daily',
      },
      {
        title: 'Membina Portfolio Simpanan & Pelaburan Berimbang',
        contextTag: 'Literasi Kewangan',
        scenario:
          'Cik Nadia membahagikan 20% pendapatannya kepada dua bahagian: 10% di Akaun Simpanan Bank dan 10% di Unit Amanah Saham bagi matlamat membeli rumah dalam tempoh 7 tahun.',
        analysisPoints: [
          'Gabungan simpanan dan pelaburan mengimbangi tiga faktor utama: risiko, pulangan dan tahap kecairan.',
          'Simpanan mengekalkan kecairan kecemasan, manakala pelaburan berupaya menewaskan kadar inflasi jangka panjang.',
        ],
        image: 'props',
      },
    ],
    conceptMap: {
      center: 'Penggunaan Pendapatan',
      branches: [
        {
          title: 'Pendapatan Boleh Guna',
          items: [
            'Pendapatan Individu − Potongan Wajib',
            'KWSP, PERKESO, Cukai Pendapatan, Zakat',
            'Digunakan untuk Belanja & Tabungan',
          ],
        },
        {
          title: 'Belanjawan & Pembayaran',
          items: [
            'Utamakan Tabungan & Keperluan',
            'Tunai: Jimat Faedah, Kawal Hutang',
            'Kredit: Fleksibel tetapi Ada Faedah',
          ],
        },
        {
          title: 'Simpanan & Pelaburan',
          items: [
            'Simpanan: Risiko Rendah, Kecairan Tinggi',
            'Pelaburan: Pulangan Tinggi, Risiko Lebih Tinggi',
            'Instrumen: Unit Amanah, Saham, Hartanah, Emas',
          ],
        },
      ],
    },
    formulas: [
      {
        name: 'Rumus Pendapatan Boleh Guna (Yd)',
        expr: 'Yd = Pendapatan Individu − (KWSP + PERKESO + Cukai Pendapatan + Zakat)',
        note: 'Pendapatan boleh guna dibahagikan kepada Perbelanjaan Penggunaan (C) dan Tabungan (S): Yd = C + S.',
      },
      {
        name: 'Kesan Pelaburan vs Inflasi',
        expr: 'Pulangan Sebenar = Kadar Pulangan Pelaburan (%) − Kadar Inflasi (%)',
        note: 'Pelaburan bijak menghasilkan pulangan melebihi kadar inflasi untuk memelihara kuasa beli.',
      },
    ],
    glossary: [
      {
        bm: 'Pendapatan Boleh Guna',
        bi: 'Disposable Income',
        meaning: 'Pendapatan sebenar yang tinggal untuk dibelanjakan atau ditabung selepas menolak semua potongan wajib.',
      },
      {
        bm: 'Belanjawan Peribadi',
        bi: 'Personal Budget',
        meaning: 'Anggaran pendapatan dan perbelanjaan individu dalam tempoh tertentu bagi mencapai matlamat kewangan.',
      },
      {
        bm: 'Kecairan',
        bi: 'Liquidity',
        meaning: 'Keupayaan sesuatu aset ditukarkan kepada wang tunai dengan cepat tanpa kehilangan nilai yang ketara.',
      },
      {
        bm: 'Zakat',
        bi: 'Zakat',
        meaning: 'Potongan wajib ke atas harta atau pendapatan umat Islam yang memenuhi syarat nisab dan haul untuk diagihkan kepada asnaf.',
      },
    ],
    quizzes: [
      {
        id: '3.3-q1',
        question: 'Manakah antara berikut BUKAN sebahagian daripada potongan wajib ke atas pendapatan individu?',
        options: [
          'Caruman KWSP',
          'Caruman PERKESO',
          'Bayaran ansuran pinjaman kereta',
          'Cukai pendapatan individu',
        ],
        correctIndex: 2,
        explanation:
          'Ansuran pinjaman kereta ialah perbelanjaan daripada pendapatan boleh guna, bukannya potongan wajib undang-undang.',
      },
      {
        id: '3.3-q2',
        question: 'Mengapakah seorang pembeli memilih membayar secara tunai berbanding kad kredit bagi pembelian perabot?',
        options: [
          'Untuk membayar faedah yang lebih tinggi kepada bank',
          'Untuk mengelakkan beban hutang dan menjimatkan caj faedah',
          'Kerana tunai mempunyai tempoh bayaran balik 5 tahun',
          'Untuk mengurangkan pendapatan boleh guna',
        ],
        correctIndex: 1,
        explanation:
          'Pembayaran tunai mengelakkan caj faedah atau caj lewat bayar serta memastikan perbelanjaan mengikut kemampuan tunai semasa.',
      },
      {
        id: '3.3-q3',
        question: 'Pelaburan hartanah (rumah kedai) lazimnya dikaitkan dengan ciri...',
        options: [
          'Kecairan sangat tinggi dan modal amat kecil',
          'Kecairan rendah kerana mengambil masa untuk dijual, tetapi berpotensi memberi pulangan sewa dan kenaikan nilai modal',
          'Tiada risiko langsung dan dijamin tidak berubah nilai',
          'Sama seperti menyimpan dalam akaun semasa',
        ],
        correctIndex: 1,
        explanation:
          'Hartanah memerlukan modal besar dan sukar dicairkan serta-merta, namun berupaya memberi pulangan tinggi dalam jangka panjang.',
      },
      {
        id: '3.3-q4',
        question: 'Apakah langkah pertama yang bijak apabila menyedia belanjawan peribadi selepas menerima gaji?',
        options: [
          'Membeli barang kehendak dahulu sebelum menyemak bil',
          'Mengasingkan peratusan tabungan/simpanan dan memperuntukkan bayaran keperluan asas terlebih dahulu',
          'Menggunakan kad kredit sehingga had maksimum',
          'Mengabaikan rekod perbelanjaan harian',
        ],
        correctIndex: 1,
        explanation:
          'Belanjawan peribadi yang sihat mengutamakan tabungan serta keperluan asas terlebih dahulu supaya perbelanjaan kehendak terkawal.',
      },
    ],
    calcDrill: {
      prompt:
        'Puan Farah memperoleh pendapatan kasar RM5,000 sebulan. Potongan wajibnya ialah KWSP 11%, PERKESO RM25, dan Cukai Pendapatan RM95. Hitungkan Pendapatan Boleh Guna Puan Farah (dalam RM).',
      hint: 'KWSP = 0.11 × 5,000 = RM550. Tolak semua potongan wajib daripada RM5,000.',
      expectedValue: '4330',
      acceptedAnswers: ['4330', '4,330', 'RM4330', 'RM4,330', 'RM 4330'],
      explanation:
        'KWSP = RM550. Jumlah potongan wajib = 550 + 25 + 95 = RM670. Pendapatan boleh guna = 5,000 − 670 = RM4,330.',
    },
    kbat: {
      scenario:
        'Haziq baru mula bekerja dengan pendapatan boleh guna RM2,800 sebulan. Namun selepas enam bulan, dia mempunyai tunggakan kad kredit RM4,500 kerana kerap membeli gajet terkini dan makan di kafe mewah.',
      question:
        'Jelaskan tiga kesilapan pengurusan kewangan yang dilakukan oleh Haziq dan cadangkan tiga langkah untuk memulihkan kedudukan kewangannya. [6 markah]',
      marks: 6,
      rubricPoints: [
        'Kesilapan 1: Haziq mendahulukan kehendak (gajet terkini dan kafe mewah) berbanding keperluan dan tabungan',
        'Kesilapan 2: Haziq gagal menyediakan atau mematuhi belanjawan peribadi sehingga berbelanja melebihi kemampuan pendapatan boleh guna',
        'Kesilapan 3: Haziq menyalahgunakan kaedah pembayaran kredit tanpa melangsaikan baki tepat pada masanya sehingga menanggung caj faedah tinggi',
        'Langkah 1: Menyediakan belanjawan peribadi baharu dengan mengutamakan 10%–20% simpanan serta perbelanjaan keperluan sahaja',
        'Langkah 2: Menghentikan penggunaan kad kredit buat sementara waktu dan bertukar kepada pembayaran tunai atau kad debit',
        'Langkah 3: Menyusun jadual pelan bayaran balik tunggakan kad kredit secara konsisten setiap bulan dan mengelakkan pembelian impulsif',
      ],
    },
  },
];
