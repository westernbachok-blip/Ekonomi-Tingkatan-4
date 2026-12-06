import type { LessonCardAudioKey, SubtopicData } from '../types';

export interface PictureSpecItem {
  title: string;
  caption: string;
  query: string;
}

type CardSpecMap = Partial<Record<LessonCardAudioKey | 'simulator', PictureSpecItem[]>>;

const SUBTOPIC_CARD_PICTURES: Record<string, CardSpecMap> = {
  '1.1': {
    intro: [
      {
        title: 'Koperasi & Kedai Buku Sekolah',
        caption: 'Pelajar membuat pilihan pembelian apabila wang saku RM10 terhad.',
        query: 'student stationery notebook calculator',
      },
      {
        title: 'Wang Tunai Ringgit Malaysia',
        caption: 'Sumber kewangan yang terhad berbanding kehendak pelajar yang pelbagai.',
        query: 'Malaysian Ringgit banknotes',
      },
      {
        title: 'Alat Tulis & Buku Latihan',
        caption: 'Pilihan barang pembelajaran yang perlu diutamakan terlebih dahulu.',
        query: 'school books pens desk',
      },
      {
        title: 'Ilustrasi Pilihan Ekonomi Harian',
        caption: 'Gambaran suasana pelajar menimbang pilihan dan kos lepas.',
        query: 'student budget shopping stationery',
      },
    ],
    situation1: [
      {
        title: 'Kalkulator Saintifik Pelajar',
        caption: 'Barang pilihan pertama Siti dengan wang RM20 yang terhad.',
        query: 'scientific calculator desk',
      },
      {
        title: 'Beg Pensel Sekolah (Kos Lepas)',
        caption: 'Alternatif kedua terbaik yang terpaksa dilepaskan oleh Siti.',
        query: 'pencil case stationery school',
      },
      {
        title: 'Wang Kertas RM20',
        caption: 'Sumber kewangan terhad yang memaksa pengguna membuat pilihan rasional.',
        query: 'Malaysian Ringgit 20 banknote',
      },
      {
        title: 'Kedai Buku & Alat Tulis',
        caption: 'Suasana pembelian pelajar di kedai buku sekolah.',
        query: 'bookstore shelves stationery',
      },
    ],
    situation2: [
      {
        title: 'Pembinaan Hospital Baharu',
        caption: 'Keutamaan kerajaan untuk kebajikan kesihatan masyarakat luar bandar.',
        query: 'modern hospital building healthcare',
      },
      {
        title: 'Projek Lebuh Raya (Kos Lepas)',
        caption: 'Projek infrastruktur yang ditangguhkan akibat dana kerajaan terhad.',
        query: 'highway overpass expressway Malaysia',
      },
      {
        title: 'Peruntukan Dana RM500 Juta',
        caption: 'Sumber kewangan negara perlu diagihkan kepada projek berimpak tinggi.',
        query: 'Malaysian Parliament building',
      },
      {
        title: 'Perancangan Pembangunan Awam',
        caption: 'Pilihan kerajaan antara kemudahan kesihatan dan jalan raya.',
        query: 'hospital highway infrastructure',
      },
    ],
    definition: [
      {
        title: 'Faktor Tanah (Sumber Alam)',
        caption: 'Tanah pertanian, hutan dan hasil galian yang menerima ganjaran sewa.',
        query: 'palm oil plantation Malaysia aerial',
      },
      {
        title: 'Faktor Buruh (Tenaga Kerja)',
        caption: 'Tenaga fizikal dan mental pekerja yang menerima ganjaran upah.',
        query: 'engineers workers factory team',
      },
      {
        title: 'Faktor Modal (Jentera & Mesin)',
        caption: 'Mesin, peralatan dan kilang ciptaan manusia yang menerima ganjaran faedah.',
        query: 'industrial factory machinery automation',
      },
      {
        title: 'Faktor Usahawan (Pengurus Risiko)',
        caption: 'Usahawan menggabungkan faktor pengeluaran dan menerima ganjaran untung.',
        query: 'small business owner bakery shop',
      },
    ],
    'contoh-1': [
      {
        title: 'Premis Kedai (Faktor Tanah)',
        caption: 'Tapak lokasi perniagaan kedai kek yang dibayar ganjaran sewa.',
        query: 'bakery shop storefront interior',
      },
      {
        title: 'Pekerja Pembuat Kek (Faktor Buruh)',
        caption: 'Empat orang pekerja yang menyumbang tenaga kerja dan menerima upah.',
        query: 'pastry chef baker kitchen',
      },
      {
        title: 'Ketuhar Industri (Faktor Modal)',
        caption: 'Peralatan mesin pembakar kek sebagai modal fizikal perniagaan.',
        query: 'commercial bakery oven bread',
      },
      {
        title: 'Pengusaha Kek (Usahawan)',
        caption: 'Pemilik yang mengurus operasi dan menanggung risiko demi untung.',
        query: 'artisan cake bakery display',
      },
    ],
    'contoh-2': [
      {
        title: 'Tenaga Buruh Menganggur',
        caption: 'Sumber buruh tidak digunakan sepenuhnya meletakkan output di dalam KKP.',
        query: 'closed factory industrial gate',
      },
      {
        title: 'Kapasiti Pengeluaran Kilang Terhad',
        caption: 'Pembaziran kapasiti mesin mengurangkan output sebenar ekonomi.',
        query: 'empty warehouse industrial hall',
      },
      {
        title: 'Keluk Kemungkinan Pengeluaran (KKP)',
        caption: 'Titik atas keluk cekap; titik dalam keluk berlaku pengangguran.',
        query: 'economics production curve chart',
      },
      {
        title: 'Kemajuan Teknologi Anjak KKP',
        caption: 'Automasi dan inovasi memperluas had keupayaan pengeluaran negara.',
        query: 'robotics assembly line factory',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Hasil Cukai Negara',
        caption: 'Kutipan hasil cukai sebagai sumber dana kerajaan yang terhad setiap tahun.',
        query: 'taxation finance coins calculator',
      },
      {
        title: 'Agihan Dana Belanjawan Awam',
        caption: 'Pembahagian dana antara pendidikan, kesihatan, pertahanan dan subsidi bersasar.',
        query: 'Malaysian Parliament Kuala Lumpur',
      },
      {
        title: 'Hasil Kewangan Negara',
        caption: 'Kekurangan hasil kewangan memaksa kerajaan menyusun keutamaan projek berpulangan sosial tinggi.',
        query: 'Malaysian Ringgit banknotes finance',
      },
      {
        title: 'Projek Kereta Api Laju',
        caption: 'Peruntukan berbilion ringgit kepada kereta api laju mewujudkan kos lepas terhadap projek lain.',
        query: 'high speed train railway',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Ulang Kaji Subjek Ekonomi',
        caption: 'Pilihan rasional pelajar menggunakan masa 2 jam untuk kejayaan akademik.',
        query: 'student studying books desk',
      },
      {
        title: 'Permainan Video (Kos Lepas)',
        caption: 'Aktiviti riadah yang terpaksa dilepaskan ketika memilih mengulang kaji.',
        query: 'video game controller gaming',
      },
      {
        title: 'Pengurusan Masa Terhad',
        caption: 'Jam menunjukkan masa merupakan sumber ekonomi terhad bukan wang.',
        query: 'desk clock study planner',
      },
      {
        title: 'Tabungan & Wang Saku Pelajar',
        caption: 'Mengurus wang saku harian secara berhemat sejak di bangku sekolah.',
        query: 'piggy bank coins savings',
      },
    ],
    simulator: [
      {
        title: 'Pengeluaran Barang Modal (Jentera)',
        caption: 'Paksi menegak KKP mewakili barang modal seperti mesin dan kilang.',
        query: 'industrial robot manufacturing',
      },
      {
        title: 'Pengeluaran Barang Pengguna',
        caption: 'Paksi mendatar KKP mewakili barang pengguna untuk kepuasan isi rumah.',
        query: 'supermarket groceries consumer goods',
      },
      {
        title: 'Pertumbuhan Ekonomi & Teknologi',
        caption: 'Inovasi digital menganjakkan keluk KKP ke kanan dalam jangka panjang.',
        query: 'solar power technology green energy',
      },
      {
        title: 'Kapasiti Pengeluaran Industri',
        caption: 'Pilihan pengeluaran optimum antara barang modal dan barang pengguna.',
        query: 'manufacturing plant machinery',
      },
    ],
  },

  '1.2': {
    intro: [
      {
        title: 'Gerai Makanan Pasaran Bebas',
        caption: 'Peniaga bebas menjual dan menentukan harga mengikut permintaan pelanggan.',
        query: 'Malaysian street food stall market',
      },
      {
        title: 'Barang Kawalan & Subsidi Kerajaan',
        caption: 'Campur tangan kerajaan memastikan barang keperluan asas kekal mampu milik.',
        query: 'cooking oil grocery store shelf',
      },
      {
        title: 'Sekolah & Kemudahan Awam',
        caption: 'Kerajaan menyediakan perkhidmatan sosial percuma dalam ekonomi campuran.',
        query: 'school classroom students Malaysia',
      },
      {
        title: 'Suasana Ekonomi Campuran Malaysia',
        caption: 'Gabungan sektor swasta yang dinamik dan perkhidmatan awam kerajaan.',
        query: 'Kuala Lumpur city skyline',
      },
    ],
    situation1: [
      {
        title: 'Teknik Intensif Modal (Mesin Automatik)',
        caption: 'Penggunaan jentera automatik di kilang kasut bagi mengurangkan kos seunit.',
        query: 'automated shoe manufacturing factory',
      },
      {
        title: 'Teknik Intensif Buruh (Pekerja)',
        caption: 'Penggunaan lebih ramai tenaga kerja manusia dalam pengeluaran.',
        query: 'garment workers sewing factory',
      },
      {
        title: 'Industri Pembuatan Kasut',
        caption: 'Menyelesaikan masalah asas "Bagaimana barang hendak dikeluarkan".',
        query: 'sneakers shoes factory production',
      },
      {
        title: 'Pengurusan Kos Pengeluaran Kilang',
        caption: 'Firma membandingkan kos upah buruh dan kos jentera untuk untung maksimum.',
        query: 'industrial warehouse conveyor belt',
      },
    ],
    situation2: [
      {
        title: 'Pasar Malam & Peniaga Tempatan',
        caption: 'Mekanisme harga bebas menentukan harga buah-buahan dan makanan.',
        query: 'pasar malam night market Malaysia',
      },
      {
        title: 'Klinik & Hospital Kerajaan',
        caption: 'Perkhidmatan kesihatan bersubsidi disediakan kerajaan untuk kebajikan rakyat.',
        query: 'public hospital clinic healthcare',
      },
      {
        title: 'Pengawalaturan & Subsidi Keperluan',
        caption: 'Subsidi minyak masak dan kawalan harga membantu golongan berpendapatan rendah.',
        query: 'supermarket rice sugar aisle',
      },
      {
        title: 'Koperasi & Perniagaan Komuniti',
        caption: 'Kepelbagaian unit ekonomi bekerjasama dalam sistem campuran Malaysia.',
        query: 'local farmers market produce',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Barang Awam (Jambatan & Jalan)',
        caption: 'Infrastruktur awam dibina kerajaan kerana masalah penunggang percuma swasta.',
        query: 'Penang bridge Malaysia highway',
      },
      {
        title: 'Kawalan Pencemaran Sungai',
        caption: 'Kerajaan menguatkuasakan undang-undang alam sekitar untuk mengatasi kegagalan pasaran.',
        query: 'river water treatment plant',
      },
      {
        title: 'Pengeluaran Barang Swasta',
        caption: 'Firma swasta cekap mengeluarkan telefon pintar dan barangan pengguna.',
        query: 'smartphone electronics store',
      },
      {
        title: 'Pasar Raya & Kuasa Beli Rakyat',
        caption: 'Campur tangan kerajaan melindungi pengguna melalui kawalan harga siling.',
        query: 'grocery market shopping',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Institusi Perbankan Islam Malaysia',
        caption: 'Pembiayaan patuh syariah tanpa unsur riba dan penindasan.',
        query: 'Islamic finance Kuala Lumpur tower',
      },
      {
        title: 'Agihan Zakat & Kebajikan Asnaf',
        caption: 'Dana zakat diagihkan kepada usahawan mikro asnaf untuk keadilan sosial.',
        query: 'small business tailoring workshop',
      },
      {
        title: 'Ekonomi Berteraskan Syariah',
        caption: 'Mengimbangi keuntungan perniagaan dengan tanggungjawab sosial dan halal.',
        query: 'masjid Putra Putrajaya Malaysia',
      },
      {
        title: 'Usahawan Mikro Tempatan',
        caption: 'Modal zakat membantu meningkatkan taraf hidup dan kuasa beli keluarga asnaf.',
        query: 'street vendor food stall',
      },
    ],
    simulator: [
      {
        title: 'Pasaran Bebas (Kapitalis)',
        caption: 'Bursa saham dan firma swasta bersaing bebas berdasarkan mekanisme harga.',
        query: 'stock exchange trading market',
      },
      {
        title: 'Perancangan Pusat (Sosialis)',
        caption: 'Kerajaan pusat menentukan kuota pengeluaran dan pengagihan barang asas.',
        query: 'government planning assembly building',
      },
      {
        title: 'Ekonomi Campuran Malaysia',
        caption: 'Kerjasama sektor awam dan swasta untuk pertumbuhan seimbang.',
        query: 'Kuala Lumpur Petronas towers skyline',
      },
      {
        title: 'Sistem Ekonomi Islam',
        caption: 'Urus niaga bebas riba dan pembahagian adil menerusi institusi zakat.',
        query: 'Islamic architecture Putrajaya',
      },
    ],
  },

  '2.1': {
    intro: [
      {
        title: 'Durian Musang King Malaysia',
        caption: 'Permintaan tinggi pelancong dan pengguna melonjakkan harga durian.',
        query: 'durian fruit market Malaysia',
      },
      {
        title: 'Gerai Buah Musim Lambakan',
        caption: 'Penawaran berlebihan ketika musim puncak menyebabkan harga durian menurun.',
        query: 'tropical fruit stall market',
      },
      {
        title: 'Interaksi Pembeli & Penjual',
        caption: 'Titik persilangan permintaan dan penawaran menentukan harga keseimbangan.',
        query: 'traditional wet market vendors',
      },
      {
        title: 'Suasana Pasaran & Peniaga',
        caption: 'Gambaran permintaan dan penawaran menentukan keseimbangan pasaran.',
        query: 'Malaysia fresh market stall',
      },
    ],
    situation1: [
      {
        title: 'Baju Kurung & Pakaian Perayaan',
        caption: 'Cita rasa pengguna menjelang Aidilfitri menganjakkan keluk DD ke kanan.',
        query: 'baju kurung Malay traditional dress',
      },
      {
        title: 'Kuih Raya & Bazar Aidilfitri',
        caption: 'Peningkatan permintaan bermusim meningkatkan kuantiti urus niaga di bazar.',
        query: 'Malaysian kuih cookies festival',
      },
      {
        title: 'Bazar Beli-Belah Meriah',
        caption: 'Peningkatan bilangan pembeli pada setiap tingkat harga semasa musim perayaan.',
        query: 'Kuala Lumpur shopping street bazaar',
      },
      {
        title: 'Kain Tekstil & Jahitan Tempatan',
        caption: 'Penjual menambah stok bagi memenuhi lonjakan permintaan bermusim.',
        query: 'colorful batik fabric market',
      },
    ],
    situation2: [
      {
        title: 'Kebun Sayur Cameron Highlands',
        caption: 'Kawasan pengeluaran utama sayur-sayuran segar tanah tinggi Malaysia.',
        query: 'Cameron Highlands vegetable farm Malaysia',
      },
      {
        title: 'Hujan Lebat & Cuaca Buruk',
        caption: 'Cuaca buruk merosakkan hasil tanaman lalu menganjakkan keluk SS ke kiri.',
        query: 'heavy monsoon rain storm clouds',
      },
      {
        title: 'Pasar Borong Sayur Segar',
        caption: 'Kekurangan bekalan sayur menaikkan harga keseimbangan di pasar.',
        query: 'fresh vegetables wholesale market',
      },
      {
        title: 'Pengangkutan Bekalan Pertanian',
        caption: 'Gangguan bekalan menjejaskan penghantaran sayur ke bandar utama.',
        query: 'harvested vegetables crates',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Stesen Minyak Petrol (Barang Penggenap)',
        caption: 'Kenaikan harga petrol mengurangkan permintaan terhadap kereta petrol.',
        query: 'petrol gas station fuel pump',
      },
      {
        title: 'Kereta Elektrik EV (Barang Pengganti)',
        caption: 'Pengguna beralih kepada kenderaan elektrik apabila kos bahan api meningkat.',
        query: 'electric car charging station',
      },
      {
        title: 'Kesesakan Kereta Petrol Konvensional',
        caption: 'Kereta konvensional dan petrol ialah barang penggenap yang digunakan bersama.',
        query: 'highway traffic cars Malaysia',
      },
      {
        title: 'Bateri & Infrastruktur Pengecasan EV',
        caption: 'Permintaan kereta elektrik menganjakkan keluk DD kenderaan hijau ke kanan.',
        query: 'electric vehicle charger plug',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Kilang Semikonduktor & Cip Mikro',
        caption: 'Industri elektronik Pulau Pinang meningkatkan output melalui teknologi moden.',
        query: 'semiconductor microchip wafer cleanroom',
      },
      {
        title: 'Robotik & Automasi Industri',
        caption: 'Kemajuan teknologi menurunkan kos pengeluaran dan menganjakkan keluk SS ke kanan.',
        query: 'industrial robotic arm electronics',
      },
      {
        title: 'Pemasangan Papan Litar Elektronik',
        caption: 'Penawaran komponen bertambah menurunkan harga keseimbangan peranti.',
        query: 'circuit board manufacturing assembly',
      },
      {
        title: 'Peranti Pintar untuk Pasaran Global',
        caption: 'Pengguna mendapat manfaat harga peranti lebih berpatutan apabila penawaran naik.',
        query: 'laptop smartphone electronics devices',
      },
    ],
    simulator: [
      {
        title: 'Keseimbangan Pasaran di Pasar Awam',
        caption: 'Pertemuan kesanggupan pembeli dan pengeluar membentuk harga pasaran.',
        query: 'farmers market produce scale',
      },
      {
        title: 'Subsidi & Teknologi Pertanian',
        caption: 'Faktor penentu yang menganjakkan keluk penawaran ke kanan.',
        query: 'modern greenhouse agriculture',
      },
      {
        title: 'Lebihan Permintaan di Kaunter Jualan',
        caption: 'Apabila harga di bawah keseimbangan, pengguna berpusu membeli lebih banyak.',
        query: 'crowded market sale shoppers',
      },
      {
        title: 'Lebihan Penawaran Stok Barang',
        caption: 'Harga terlalu tinggi menyebabkan stok tidak terjual dan harga cenderung turun.',
        query: 'warehouse boxes inventory stock',
      },
    ],
  },

  '2.2': {
    intro: [
      {
        title: 'Promosi Tiket Penerbangan (Anjal)',
        caption: 'Diskaun tiket penerbangan menarik ramai penumpang kerana Ed > 1.',
        query: 'commercial airplane airport terminal',
      },
      {
        title: 'Ubat Insulin & Farmasi (Tak Anjal)',
        caption: 'Pesakit tetap membeli ubat keperluan walaupun harga berubah (Ed < 1).',
        query: 'pharmacy medicine insulin healthcare',
      },
      {
        title: 'Tanda Harga & Strategi Diskaun',
        caption: 'Firma menentukan harga mengikut keanjalan untuk memaksimumkan hasil (TR).',
        query: 'retail discount price tag sale',
      },
      {
        title: 'Kaunter Jualan & Pembayaran Runcit',
        caption: 'Jumlah hasil (TR = P × Q) bergantung pada tindak balas kuantiti pembeli.',
        query: 'cash register retail store',
      },
    ],
    situation1: [
      {
        title: 'Tiket Pawagam & Diskaun Hari Biasa',
        caption: 'Diskaun 20% meningkatkan kehadiran penonton wayang secara mendadak.',
        query: 'cinema theater seats movie',
      },
      {
        title: 'Pakej Percutian & Pelancongan',
        caption: 'Barang hiburan dan pelancongan mempunyai banyak pengganti dan bersifat anjal.',
        query: 'tropical beach resort Malaysia',
      },
      {
        title: 'Penonton di Pawagam',
        caption: 'Peratus kenaikan kuantiti melebihi peratus penurunan harga meningkatkan hasil.',
        query: 'movie theater popcorn tickets',
      },
      {
        title: 'Promosi Pelancongan Pantai',
        caption: 'Strategi menurunkan harga pada musim luar puncak menarik lebih ramai pelancong.',
        query: 'Langkawi cable car tourism',
      },
    ],
    situation2: [
      {
        title: 'Garam Masakan (Keperluan Asas)',
        caption: 'Garam tiada pengganti rapat dan merangkumi peratus kecil pendapatan isi rumah.',
        query: 'sea salt crystals kitchen spice',
      },
      {
        title: 'Beras & Makanan Ruji',
        caption: 'Pengguna tetap membeli makanan ruji walaupun harga naik sedikit.',
        query: 'rice grains bowl staple food',
      },
      {
        title: 'Ubat-Ubatan & Klinik Hospital',
        caption: 'Permintaan tak anjal (Ed < 1) kerana penting untuk nyawa dan kesihatan.',
        query: 'hospital pharmacy pills prescription',
      },
      {
        title: 'Petrol Kenderaan Harian',
        caption: 'Dalam jangka pendek, pengguna sukar mengurangkan penggunaan petrol dengan mendadak.',
        query: 'fuel nozzle filling car tank',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Hotel & Resort Cuti Sekolah',
        caption: 'Permintaan tak anjal semasa cuti sekolah membolehkan harga bilik lebih tinggi.',
        query: 'hotel resort swimming pool',
      },
      {
        title: 'Pengangkutan Kereta Api & Penerbangan',
        caption: 'Tambang berbeza antara waktu puncak perayaan dengan hari bekerja biasa.',
        query: 'KLIA airport terminal departure',
      },
      {
        title: 'Tempahan Tiket & Pelancong',
        caption: 'Pengguna yang fleksibel tarikh memilih perjalanan hari biasa yang lebih murah.',
        query: 'traveler suitcase airport',
      },
      {
        title: 'Pantai & Destinasi Keluarga Malaysia',
        caption: 'Strategi penetapan harga membantu pengusaha memaksimumkan hasil sepanjang tahun.',
        query: 'family beach vacation sea',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Ladang Mangga Harumanis Perlis',
        caption: 'Tempoh matang biologi menyebabkan penawaran buah bermusim tak anjal (Es < 1).',
        query: 'mango orchard harvest tropical fruit',
      },
      {
        title: 'Kilang Pengeluaran Plastik & Barangan',
        caption: 'Kilang mudah menambah syif pekerja menjadikan penawarannya lebih anjal (Es > 1).',
        query: 'plastic injection molding factory',
      },
      {
        title: 'Hasil Pertanian Mudah Rosak',
        caption: 'Sifat mudah rosak dan kekangan simpanan mengehadkan keanjalan penawaran.',
        query: 'fresh mangoes basket market',
      },
      {
        title: 'Stok Inventori Kilang Moden',
        caption: 'Barang tahan lama boleh disimpan di gudang dan dijual segera apabila harga naik.',
        query: 'factory warehouse pallets inventory',
      },
    ],
    simulator: [
      {
        title: 'Kopi Kafe (Contoh Barang Anjal)',
        caption: 'Banyak kafe pengganti menyebabkan pembeli sensitif terhadap perubahan harga.',
        query: 'espresso coffee cup cafe',
      },
      {
        title: 'Kedai Kek & Bakeri',
        caption: 'Pengeluar menambah pengeluaran kek apabila harga meningkat (Es anjal).',
        query: 'chocolate cake bakery display',
      },
      {
        title: 'Barang Keperluan Harian (Tak Anjal)',
        caption: 'Minyak masak, gula dan beras kurang bertindak balas terhadap perubahan harga.',
        query: 'supermarket grocery shelves',
      },
      {
        title: 'Taman Tema Keluarga (Kapasiti)',
        caption: 'Menurunkan harga tiket ketika kapasiti terbiar dapat menaikkan jumlah hasil.',
        query: 'amusement park roller coaster',
      },
    ],
  },

  '3.1': {
    intro: [
      {
        title: 'Sistem Barter Zaman Dahulu',
        caption: 'Pertukaran barang secara langsung memerlukan kehendak serentak yang rumit.',
        query: 'traditional village chicken market trade',
      },
      {
        title: 'Mata Wang Ringgit Malaysia (RM)',
        caption: 'Wang diterima umum sebagai alat perantaraan pertukaran dan ukuran nilai.',
        query: 'Malaysian Ringgit banknotes coins',
      },
      {
        title: 'Kasut Sekolah & Barang Dagangan',
        caption: 'Dengan wang, pembeli tidak lagi perlu membawa ternakan untuk membeli kasut.',
        query: 'school shoes store display',
      },
      {
        title: 'Bangunan Bank Moden',
        caption: 'Sistem perbankan menyimpan nilai wang dan memudahkan urus niaga kewangan.',
        query: 'bank building financial district',
      },
    ],
    situation1: [
      {
        title: 'Pembayaran Kod QR DuitNow',
        caption: 'Transaksi tanpa tunai menggunakan telefon pintar di kantin dan kedai.',
        query: 'QR code mobile payment smartphone',
      },
      {
        title: 'Kad Debit & Terminal Bayaran',
        caption: 'Bayaran ditolak terus daripada akaun simpanan bank perdagangan.',
        query: 'contactless credit card payment terminal',
      },
      {
        title: 'Urus Niaga Pasar Raya',
        caption: 'Harga dipamerkan dalam RM sebagai alat ukuran nilai yang seragam.',
        query: 'supermarket checkout cashier',
      },
      {
        title: 'Simpanan Wang Digital',
        caption: 'Wang dalam akaun bank kekal selamat untuk kegunaan masa hadapan.',
        query: 'online banking mobile phone',
      },
    ],
    situation2: [
      {
        title: 'Buku Cek Akaun Semasa',
        caption: 'Peniaga menggunakan cek dan kemudahan overdraf untuk membayar pembekal.',
        query: 'bank checkbook writing signature',
      },
      {
        title: 'Kedai Runcit & Pembekal Stok',
        caption: 'Kemudahan pinjaman jangka pendek membantu aliran tunai perniagaan kecil.',
        query: 'grocery store owner shelves',
      },
      {
        title: 'Pembiayaan Perbankan Islam',
        caption: 'Skim Murabahah dan Bai Bithaman Ajil menawarkan pembiayaan bebas riba.',
        query: 'Islamic banking skyscraper Kuala Lumpur',
      },
      {
        title: 'Kaunter Perkhidmatan Bank Perdagangan',
        caption: 'Bank menerima deposit dan menawarkan pelbagai kemudahan kredit.',
        query: 'bank teller customer service',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Bank Negara Malaysia (Bank Pusat)',
        caption: 'Bank Pusat mengawal dasar monetari dan kestabilan sistem kewangan negara.',
        query: 'Bank Negara Malaysia building Kuala Lumpur',
      },
      {
        title: 'Pengeluaran Mata Wang Sah RM',
        caption: 'BNM bertanggungjawab mengeluarkan wang kertas dan syiling Ringgit Malaysia.',
        query: 'Malaysian Ringgit currency notes',
      },
      {
        title: 'Rizab Emas & Pertukaran Asing',
        caption: 'BNM mengurus rizab negara bagi mengekalkan kestabilan nilai Ringgit.',
        query: 'gold bullion bars bank vault',
      },
      {
        title: 'Sistem Penjelasan Bank Perdagangan',
        caption: 'BNM menjadi jurubank kepada kerajaan serta pemberi pinjaman terakhir bank.',
        query: 'Kuala Lumpur financial district skyline',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Imbasan e-Dompet Penjaja Kecil',
        caption: 'Penjaja tempatan menerima bayaran segera melalui DuitNow QR tanpa wang tunai.',
        query: 'QR payment street food vendor',
      },
      {
        title: 'Mesin ATM & Kad Bank',
        caption: 'Akses mudah kepada wang simpanan bank perdagangan di seluruh negara.',
        query: 'ATM cash machine banking',
      },
      {
        title: 'Perbankan Mudah Alih & Bil Utiliti',
        caption: 'Debit terus dan arahan tetap memudahkan bayaran bil elektrik dan sewa.',
        query: 'mobile banking app smartphone',
      },
      {
        title: 'Keselamatan Tanpa Tunai',
        caption: 'Mengurangkan risiko kehilangan wang tunai dalam urus niaga harian.',
        query: 'tap to pay smartphone terminal',
      },
    ],
    simulator: [
      {
        title: 'Akaun Simpanan & Kad ATM',
        caption: 'Kecairan tinggi untuk pengeluaran harian dengan kadar faedah sederhana.',
        query: 'ATM debit card cash',
      },
      {
        title: 'Simpanan Tetap (Fixed Deposit)',
        caption: 'Kadar faedah lebih tinggi bagi wang yang disimpan mengikut tempoh matang.',
        query: 'savings jar coins growth plant',
      },
      {
        title: 'Skim Mudharabah (Perbankan Islam)',
        caption: 'Pulangan dikongsi mengikut nisbah keuntungan yang dipersetujui tanpa riba.',
        query: 'handshake business agreement office',
      },
      {
        title: 'Institusi Bank & Kewangan',
        caption: 'Peranan institusi perbankan dalam menjana pulangan simpanan pelanggan.',
        query: 'modern bank building architecture',
      },
    ],
  },

  '3.2': {
    intro: [
      {
        title: 'Graduan & Kerjaya di Bandar Raya',
        caption: 'Upah wang tinggi di bandar besar menarik pekerja mahir berhijrah.',
        query: 'Kuala Lumpur office workers city',
      },
      {
        title: 'Keseimbangan Kerja & Keluarga',
        caption: 'Jarak dekat rumah dan suasana kerja selesa ialah faktor bukan upah.',
        query: 'happy family home neighborhood',
      },
      {
        title: 'Slip Gaji & Bonus Tahunan',
        caption: 'Ganjaran berbentuk wang yang mempengaruhi pemilihan pekerjaan.',
        query: 'payroll salary calculation office',
      },
      {
        title: 'Faedah Sampingan Kesihatan',
        caption: 'Perlindungan perubatan dan cuti tahunan turut dinilai oleh pencari kerja.',
        query: 'doctor medical clinic checkup',
      },
    ],
    situation1: [
      {
        title: 'Sektor Primer (Pertanian & Perikanan)',
        caption: 'Pengeluaran bahan mentah terus daripada alam semula jadi.',
        query: 'Malaysian fisherman boat sea',
      },
      {
        title: 'Sektor Sekunder (Perkilangan & Pembinaan)',
        caption: 'Memproses bahan mentah menjadi barang siap di kilang dan tapak bina.',
        query: 'car assembly factory workers',
      },
      {
        title: 'Sektor Tertier (Perkhidmatan & ICT)',
        caption: 'Menyumbang bahagian terbesar guna tenaga di Malaysia hari ini.',
        query: 'software engineer computer office',
      },
      {
        title: 'Sektor Logistik & Pelancongan',
        caption: 'Perkhidmatan moden yang mencipta pelbagai kerjaya berpendapatan tinggi.',
        query: 'cargo container port logistics',
      },
    ],
    situation2: [
      {
        title: 'Pejabat Korporat di Pusat Bandar',
        caption: 'Gaji pokok lebih tinggi tetapi perlu mengambil kira kos sewa dan tol.',
        query: 'corporate office skyscrapers KLCC',
      },
      {
        title: 'Kerjaya Dekat Rumah & Komuniti',
        caption: 'Menjimatkan masa perjalanan dan perbelanjaan pengangkutan harian.',
        query: 'commuter train station Malaysia',
      },
      {
        title: 'Insurans & Elaun Perubatan Keluarga',
        caption: 'Faedah bukan upah yang meringankan beban kos kesihatan isi rumah.',
        query: 'medical stethoscope health insurance',
      },
      {
        title: 'Latihan & Prospek Kenaikan Pangkat',
        caption: 'Peluang pembangunan kerjaya jangka panjang menjadi tarikan pekerja.',
        query: 'office team presentation meeting',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Pelaburan Unit Amanah (ASB)',
        caption: 'Menjana dividen tahunan sebagai pendapatan pasif di samping gaji.',
        query: 'investment portfolio chart laptop',
      },
      {
        title: 'Bursa Malaysia & Saham Syarikat',
        caption: 'Pemegang saham menerima dividen daripada agihan keuntungan syarikat.',
        query: 'stock market financial chart',
      },
      {
        title: 'Pendapatan Sewa Hartanah',
        caption: 'Menyewakan rumah atau premis kedai menjana aliran tunai bulanan.',
        query: 'apartment residential building',
      },
      {
        title: 'Biasiswa & Pencen (Bayaran Pindahan)',
        caption: 'Pendapatan tanpa sumbangan produktif semasa seperti biasiswa pelajar.',
        query: 'university graduation students scholarship',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Ekonomi Gig & Penghantaran Makanan',
        caption: 'Platform digital mencipta peluang kerja fleksibel dalam sektor tertier.',
        query: 'motorcycle food delivery courier',
      },
      {
        title: 'Perniagaan E-Dagang Belia',
        caption: 'Peniaga muda memasarkan produk ke seluruh negara secara dalam talian.',
        query: 'ecommerce packing parcel boxes',
      },
      {
        title: 'Pengkomputeran Awan & Kemahiran Digital',
        caption: 'Pekerjaan teknologi maklumat menawarkan upah serta faedah kompetitif.',
        query: 'data center server room technology',
      },
      {
        title: 'Hospitaliti & Pelancongan Malaysia',
        caption: 'Sektor perkhidmatan terus berkembang sebagai pemacu utama KDNK.',
        query: 'tour guide hotel hospitality',
      },
    ],
    simulator: [
      {
        title: 'Upah Pekerja (Ganjaran Buruh)',
        caption: 'Pendapatan produktif utama daripada sumbangan tenaga kerja.',
        query: 'office worker desk laptop',
      },
      {
        title: 'Sewa & Dividen Pelaburan',
        caption: 'Pendapatan tambahan daripada pemilikan aset tanah dan modal.',
        query: 'real estate house keys rent',
      },
      {
        title: 'Bayaran Pindahan (Biasiswa)',
        caption: 'Bantuan kewangan tanpa pulangan produktif semasa.',
        query: 'student study university library',
      },
      {
        title: 'Kuasa Beli & Harga Barang',
        caption: 'Upah benar menurun jika harga barang naik lebih cepat daripada gaji.',
        query: 'supermarket shopping basket groceries',
      },
    ],
  },

  '3.3': {
    intro: [
      {
        title: 'Slip Gaji & Potongan Wajib',
        caption: 'Gaji bersih ialah baki selepas menolak KWSP, PERKESO, cukai dan zakat.',
        query: 'paycheck calculator accounting desk',
      },
      {
        title: 'Buku Belanjawan Peribadi',
        caption: 'Merancang perbelanjaan supaya pendapatan boleh guna mencukupi hingga hujung bulan.',
        query: 'personal budget notebook pen',
      },
      {
        title: 'Tabung Kecemasan Masa Depan',
        caption: 'Mengasingkan simpanan terlebih dahulu sebelum berbelanja untuk kehendak.',
        query: 'saving money jar coins',
      },
      {
        title: 'Pengurusan Bajet Harian',
        caption: 'Mengimbangi keperluan asas, simpanan dan kehendak secara bijak.',
        query: 'financial planning notebook calculator',
      },
    ],
    situation1: [
      {
        title: 'Caruman Persaraan KWSP',
        caption: 'Potongan wajib 11% pekerja memastikan simpanan hari tua terjamin.',
        query: 'retirement savings senior happy',
      },
      {
        title: 'Perlindungan Sosial PERKESO',
        caption: 'Melindungi pekerja terhadap kemalangan tempat kerja atau hilang upaya.',
        query: 'workplace safety helmet engineer',
      },
      {
        title: 'Cukai Pendapatan Perseorangan',
        caption: 'Potongan cukai berjadual (PCB) menyumbang kepada pembangunan negara.',
        query: 'tax form documents pen',
      },
      {
        title: 'Bayaran Zakat Pendapatan',
        caption: 'Kewajipan umat Islam bagi membantu golongan asnaf yang memerlukan.',
        query: 'charity donation helping hands',
      },
    ],
    situation2: [
      {
        title: 'Pembelian Tunai Tanpa Faedah',
        caption: 'Membeli telefon pintar secara tunai menjimatkan RM600 caj faedah.',
        query: 'paying cash banknotes wallet',
      },
      {
        title: 'Pelan Ansuran & Kad Kredit',
        caption: 'Kemudahan kredit meringankan bayaran bulanan tetapi menambah kos faedah.',
        query: 'credit cards wallet payment',
      },
      {
        title: 'Telefon Pintar Pilihan Pengguna',
        caption: 'Perlu menilai sama ada pembelian berasaskan keperluan kerja atau kehendak.',
        query: 'smartphone retail store display',
      },
      {
        title: 'Pengiraan Kos Faedah Kredit',
        caption: 'Membandingkan jumlah bayaran keseluruhan sebelum memilih kaedah bayar.',
        query: 'calculator financial comparison',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Bangunan KWSP & Simpanan Pekerja',
        caption: 'Simpanan persaraan wajib dengan agihan dividen tahunan.',
        query: 'Malaysian pension retirement finance',
      },
      {
        title: 'Keselamatan Pekerja Industri',
        caption: 'Skim PERKESO memberi pampasan perubatan dan faedah hilang upaya.',
        query: 'factory safety vest workers',
      },
      {
        title: 'Kehidupan Persaraan Sejahtera',
        caption: 'Caruman konsisten sejak muda menjamin kestabilan kewangan hari tua.',
        query: 'happy retired couple garden',
      },
      {
        title: 'Kewangan Keluarga Terjamin',
        caption: 'Perlindungan sosial mengurangkan risiko kewangan jika berlaku musibah.',
        query: 'family financial planning home',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Akaun Simpanan Bank (Kecairan Tinggi)',
        caption: 'Risiko rendah dan mudah dikeluarkan segera untuk kecemasan.',
        query: 'savings bank passbook cash',
      },
      {
        title: 'Pelaburan Hartanah (Rumah)',
        caption: 'Kecairan lebih rendah tetapi berpotensi menjana sewa dan kenaikan modal.',
        query: 'modern residential house Malaysia',
      },
      {
        title: 'Pelaburan Emas & Unit Amanah',
        caption: 'Membantu menewaskan inflasi dalam jangka masa sederhana dan panjang.',
        query: 'gold coins bars investment',
      },
      {
        title: 'Portfolio Seimbang Risiko & Pulangan',
        caption: 'Membahagikan wang antara simpanan kecairan tinggi dan pelaburan produktif.',
        query: 'financial growth chart coins',
      },
    ],
    simulator: [
      {
        title: 'Keperluan Asas (Makanan & Rumah)',
        caption: 'Perbelanjaan wajib yang mesti diutamakan dalam belanjawan peribadi.',
        query: 'healthy grocery food basket',
      },
      {
        title: 'Tabungan Tetap Bulanan',
        caption: 'Simpanan 10% hingga 20% daripada pendapatan boleh guna setiap bulan.',
        query: 'piggy bank saving coins',
      },
      {
        title: 'Barang Kehendak (Hobi & Hiburan)',
        caption: 'Dibelanjakan hanya selepas keperluan asas dan tabungan dipenuhi.',
        query: 'headphones coffee lifestyle shopping',
      },
      {
        title: 'Elak Defisit Kad Kredit',
        caption: 'Mengawal perbelanjaan melebihi kemampuan supaya bebas hutang tertunggak.',
        query: 'calculator bills budgeting',
      },
    ],
  },

  '4.1': {
    intro: [
      {
        title: 'Dapur Kilang Kek & Barista',
        caption: 'Input tetap seperti ketuhar atau mesin kopi terhad dalam jangka pendek.',
        query: 'commercial bakery kitchen pastry',
      },
      {
        title: 'Penambahan Pekerja (Input Berubah)',
        caption: 'Menambah terlalu ramai pekerja pada modal tetap menurunkan keluaran marginal.',
        query: 'bakery workers preparing dough',
      },
      {
        title: 'Pengeluaran Output Kek',
        caption: 'Mengukur Keluaran Jumlah (TP), Purata (AP) dan Marginal (MP).',
        query: 'fresh baked cakes trays bakery',
      },
      {
        title: 'Operasi Kilang & Struktur Kos',
        caption: 'Gabungan input menghasilkan output pada kos paling cekap.',
        query: 'modern factory production line',
      },
    ],
    situation1: [
      {
        title: 'Mesin Espreso (Input Tetap)',
        caption: 'Kapasiti mesin kekal sama dalam jangka pendek walaupun pelanggan ramai.',
        query: 'espresso coffee machine barista',
      },
      {
        title: 'Barista Bertugas di Kaunter',
        caption: 'Menambah barista kedua menggandakan output, namun pekerja ke-5 mulai sesak.',
        query: 'barista making coffee cafe',
      },
      {
        title: 'Pesanan Kopi Waktu Puncak',
        caption: 'Contoh klasik hukum pulangan berkurangan apabila buruh melebihi mesin.',
        query: 'coffee shop busy customers',
      },
      {
        title: 'Cawan Kopi Dihasilkan (Output)',
        caption: 'Tambahan output setiap pekerja (MP) mula menurun pada tahap tertentu.',
        query: 'latte coffee cups counter',
      },
    ],
    situation2: [
      {
        title: 'Sewa Premis Kilang (Kos Tetap)',
        caption: 'Sewa RM3,000 wajib dibayar setiap bulan walaupun pengeluaran sifar.',
        query: 'industrial factory building warehouse',
      },
      {
        title: 'Tepung & Gula (Kos Berubah)',
        caption: 'Kos bahan mentah meningkat selari dengan bilangan balang biskut dihasilkan.',
        query: 'flour sugar baking ingredients',
      },
      {
        title: 'Balang Biskut Siap Dibungkus',
        caption: 'Pembungkusan termasuk dalam kos berubah setiap unit output.',
        query: 'glass jars cookies packaging',
      },
      {
        title: 'Mesin Pembakar Industri',
        caption: 'Susut nilai dan insurans jentera kekal sebagai komponen kos tetap.',
        query: 'industrial bakery production oven',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Kilang Sarung Tangan Malaysia',
        caption: 'Pengeluaran besar-besaran mengagihkan kos tetap kepada ratusan ribu unit.',
        query: 'rubber glove manufacturing factory',
      },
      {
        title: 'Barisan Pemasangan Automatik',
        caption: 'Ekonomi skala menurunkan Kos Purata (AC) seunit keluaran.',
        query: 'automated factory conveyor production',
      },
      {
        title: 'Pengedaran Pukal Eksport',
        caption: 'Kos purata rendah memberi kelebihan harga kompetitif di pasaran global.',
        query: 'shipping containers logistics port',
      },
      {
        title: 'Kawalan Kualiti & Kecekapan',
        caption: 'Tahap paling cekap tercapai apabila Kos Purata (AC) berada pada paras minimum.',
        query: 'factory engineer quality inspection',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Gerai Burger Jalanan (Kos Tetap Rendah)',
        caption: 'Mudah mencapai titik pulang modal kerana sewa tapak yang rendah.',
        query: 'street burger stall cooking',
      },
      {
        title: 'Restoran Pusat Beli-Belah',
        caption: 'Menanggung kos tetap sewa RM15,000 memerlukan jumlah jualan tinggi.',
        query: 'shopping mall restaurant dining',
      },
      {
        title: 'Kawalan Pembaziran Bahan Mentah',
        caption: 'Mengurus kos berubah membantu peniaga PKS mengekalkan margin untung.',
        query: 'restaurant chef kitchen prep',
      },
      {
        title: 'Jualan Harian & Titik Pulang Modal',
        caption: 'Untung bermula sebaik sahaja Jumlah Hasil (TR) melebihi Jumlah Kos (TC).',
        query: 'small cafe cashier payment',
      },
    ],
    simulator: [
      {
        title: 'Sewa Bangunan (Kos Tetap FC)',
        caption: 'Garisan mendatar pada graf kos kerana nilainya malar bagi semua output.',
        query: 'factory warehouse exterior',
      },
      {
        title: 'Bahan Mentah & Upah (Kos Berubah VC)',
        caption: 'Meningkat apabila kuantiti pengeluaran firma bertambah.',
        query: 'manufacturing raw materials workers',
      },
      {
        title: 'Tahap AC Minimum (Paling Cekap)',
        caption: 'Titik terendah keluk Kos Purata berbentuk U menandakan kecekapan optimum.',
        query: 'engineering blueprint precision manufacturing',
      },
      {
        title: 'Keuntungan Bersih Firma (TR − TC)',
        caption: 'Perbezaan positif antara hasil jualan dan jumlah kos pengeluaran.',
        query: 'business profit growth coins',
      },
    ],
  },

  '4.2': {
    intro: [
      {
        title: 'Perbandingan Kecekapan Kilang',
        caption: 'Kilang berteknologi moden menghasilkan lebih output per pekerja berbanding manual.',
        query: 'modern robotic factory manufacturing',
      },
      {
        title: 'Pencemaran Asap Kilang (Eksternaliti Negatif)',
        caption: 'Kesan sampingan buruk kepada penduduk sekitar yang tidak terlibat dalam jual beli.',
        query: 'factory smokestack air pollution',
      },
      {
        title: 'Kawasan Perumahan Bersebelahan Industri',
        caption: 'Penduduk ialah pihak ketiga yang menanggung kos luaran kesihatan dan alam sekitar.',
        query: 'suburban residential neighborhood houses',
      },
      {
        title: 'Taman Hijau & Kelestarian',
        caption: 'Penanaman pokok dan zon penampan mewujudkan eksternaliti positif.',
        query: 'urban green park trees city',
      },
    ],
    situation1: [
      {
        title: 'Mesin Pembungkus Automatik',
        caption: 'Penggunaan teknologi moden menggandakan output daripada 800 ke 2,000 kotak sehari.',
        query: 'automated packaging machine factory',
      },
      {
        title: 'Pembungkusan Manual Sebelum Automasi',
        caption: 'Proses manual memerlukan lebih masa dengan produktiviti buruh lebih rendah.',
        query: 'workers packing cardboard boxes warehouse',
      },
      {
        title: 'Latihan Kemahiran Pekerja',
        caption: 'Pekerja terlatih mengendalikan mesin baharu dengan lebih pantas dan tepat.',
        query: 'technician training tablet factory',
      },
      {
        title: 'Kotak Produk Siap Dihantar',
        caption: 'Output meningkat bagi bilangan pekerja yang sama menurunkan kos seunit.',
        query: 'cardboard boxes warehouse logistics',
      },
    ],
    situation2: [
      {
        title: 'Laluan Stesen MRT Kuala Lumpur',
        caption: 'Pengangkutan awam moden menjimatkan masa dan mengurangkan kesesakan jalan.',
        query: 'MRT train station Kuala Lumpur Malaysia',
      },
      {
        title: 'Taman Rekreasi Bandar Hijau',
        caption: 'Meningkatkan kualiti udara dan kesihatan penduduk sekitar secara percuma.',
        query: 'KLCC park urban trees Malaysia',
      },
      {
        title: 'Kedai & Hartanah Sekitar Stesen',
        caption: 'Nilai premis meningkat sebagai faedah luaran pembinaan stesen MRT.',
        query: 'city commercial shopfront transit',
      },
      {
        title: 'Program Vaksinasi & Pendidikan Awam',
        caption: 'Meningkatkan kesihatan masyarakat dan produktiviti negara secara keseluruhan.',
        query: 'vaccination healthcare clinic',
      },
    ],
    'aplikasi-1': [
      {
        title: 'Industri 4.0 & Robotik Malaysia',
        caption: 'Automasi meningkatkan daya saing produk pembuatan di pasaran eksport.',
        query: 'industrial robotics factory floor',
      },
      {
        title: 'Program Upskilling Tenaga Kerja',
        caption: 'Peningkatan kemahiran membolehkan pekerja menerima gaji lebih lumayan.',
        query: 'technical vocational training electronics',
      },
      {
        title: 'Sistem Pengurusan Kualiti',
        caption: 'Mengurangkan produk rosak dan pembaziran masa dalam pengeluaran.',
        query: 'quality control laboratory engineer',
      },
      {
        title: 'Peralatan Modal Berteknologi Tinggi',
        caption: 'Mengukur peningkatan produktiviti output per jam buruh.',
        query: 'CNC milling machine precision',
      },
    ],
    'aplikasi-2': [
      {
        title: 'Pemantauan Kualiti Sungai & Air',
        caption: 'Penguatkuasaan Akta Kualiti Alam Sekeliling mengawal pembuangan sisa toksik.',
        query: 'clean river forest Malaysia',
      },
      {
        title: 'Panel Solar & Tenaga Hijau',
        caption: 'Subsidi tenaga boleh baharu menghasilkan eksternaliti positif jangka panjang.',
        query: 'solar panels renewable energy farm',
      },
      {
        title: 'Penapisan Asap & Teknologi Bersih',
        caption: 'Cukai pencemaran mendorong kilang memasang penapis asap mesra alam.',
        query: 'wind turbines clean energy sky',
      },
      {
        title: 'Kenderaan Elektrik Rendah Karbon',
        caption: 'Mengurangkan pelepasan karbon bandar demi kesihatan awam.',
        query: 'electric bus public transport',
      },
    ],
    simulator: [
      {
        title: 'Kecekapan Output Pekerja',
        caption: 'Nisbah jumlah output dibahagikan dengan bilangan pekerja atau jam kerja.',
        query: 'factory team assembly line',
      },
      {
        title: 'Pencemaran Sisa Kilang (Kos Luaran)',
        caption: 'Menjadikan Kos Sosial melebihi Kos Persendirian firma.',
        query: 'industrial pollution wastewater river',
      },
      {
        title: 'Infrastruktur Awam (Faedah Luaran)',
        caption: 'Menjadikan Faedah Sosial melebihi Faedah Persendirian.',
        query: 'modern railway train bridge',
      },
      {
        title: 'Keseimbangan Kos & Faedah Sosial',
        caption: 'Dasar kerajaan memastikan aktiviti ekonomi mampan dan sejahtera.',
        query: 'sustainable green city skyline',
      },
    ],
  },
};

function defaultCardsForSubtopic(subtopic: SubtopicData, cardKey: LessonCardAudioKey | 'simulator'): PictureSpecItem[] {
  if (cardKey.startsWith('rumusan-')) {
    const branchIdx =
      cardKey === 'rumusan-branch1' ? 0 : cardKey === 'rumusan-branch2' ? 1 : 2;
    const branch = subtopic.conceptMap.branches[branchIdx];
    if (cardKey === 'rumusan-formulas') {
      return [
        {
          title: subtopic.formulas[0]?.name || 'Formula Utama',
          caption: subtopic.formulas[0]?.expr || subtopic.shortDesc,
          query: 'economics mathematics equation chalkboard',
        },
        ...(SUBTOPIC_CARD_PICTURES[subtopic.id]?.simulator?.slice(0, 3) || []),
      ].slice(0, 4);
    }
    if (cardKey === 'rumusan-glossary') {
      return subtopic.glossary.slice(0, 4).map((g) => ({
        title: `${g.bm} (${g.bi})`,
        caption: g.meaning,
        query: g.bi,
      }));
    }
    if (branch) {
      const base = SUBTOPIC_CARD_PICTURES[subtopic.id]?.intro || [];
      return branch.items.slice(0, 3).map((item, idx) => ({
        title: `${branch.title}: ${item.split(':')[0]}`,
        caption: item,
        query: base[idx]?.query || `${subtopic.title} Malaysia`,
      })).concat(base[3] ? [base[3]] : []);
    }
  }

  if (cardKey === 'contoh-1' || cardKey === 'contoh-2') {
    const exIdx = cardKey === 'contoh-1' ? 0 : 1;
    const ex = subtopic.examples[exIdx];
    const pool = SUBTOPIC_CARD_PICTURES[subtopic.id]?.definition || SUBTOPIC_CARD_PICTURES[subtopic.id]?.intro || [];
    if (ex && pool.length >= 4) {
      return pool.map((p, i) => ({
        ...p,
        caption: ex.steps[i] ? ex.steps[i].replace(/^Langkah\s*\d+:\s*/i, '') : p.caption,
      }));
    }
  }

  return (
    SUBTOPIC_CARD_PICTURES[subtopic.id]?.[cardKey] ||
    SUBTOPIC_CARD_PICTURES[subtopic.id]?.definition ||
    SUBTOPIC_CARD_PICTURES[subtopic.id]?.intro ||
    [
      {
        title: subtopic.title,
        caption: subtopic.shortDesc,
        query: 'Kuala Lumpur Malaysia economy',
      },
      {
        title: 'Pasaran & Perdagangan',
        caption: 'Aktiviti jual beli dan interaksi unit ekonomi.',
        query: 'Malaysian market trade',
      },
      {
        title: 'Kewangan & Pengeluaran',
        caption: 'Institusi kewangan dan pengeluaran firma.',
        query: 'modern factory bank Malaysia',
      },
      {
        title: 'Pilihan Isi Rumah',
        caption: 'Pengurusan sumber terhad dalam kehidupan harian.',
        query: 'student budget coins',
      },
    ]
  );
}

export function getLessonPictureSpecs(
  subtopic: SubtopicData,
  cardKey: LessonCardAudioKey | 'simulator'
): PictureSpecItem[] {
  const specific = SUBTOPIC_CARD_PICTURES[subtopic.id]?.[cardKey];
  if (specific && specific.length > 0) {
    return specific.slice(0, 4);
  }
  return defaultCardsForSubtopic(subtopic, cardKey).slice(0, 4);
}
