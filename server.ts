import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TEXT_MODELS = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'];
const textModelCooldownUntil = new Map<string, number>();

const TTS_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];
const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 80;

function parseRetryDelayMs(err: unknown): number {
  const msg = err instanceof Error ? err.message : String(err);
  const secMatch = msg.match(/retryDelay["':\s]+(\d+)s/i);
  if (secMatch) return (parseInt(secMatch[1], 10) + 15) * 1000;
  const hmMatch = msg.match(/retry in\s+(\d+)h(?:(\d+)m)?/i);
  if (hmMatch) {
    const hours = parseInt(hmMatch[1], 10);
    const mins = hmMatch[2] ? parseInt(hmMatch[2], 10) : 0;
    return ((hours * 60 + mins) * 60 + 30) * 1000;
  }
  return 12 * 60 * 60 * 1000;
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /429|RESOURCE_EXHAUSTED|quota exceeded|limit exceeded/i.test(msg);
}

async function generateWithRetry(params: {
  contents: unknown;
  systemInstruction: string;
  responseSchema: unknown;
}) {
  const now = Date.now();
  const activeModels = TEXT_MODELS.filter((m) => now >= (textModelCooldownUntil.get(m) ?? 0));
  const candidateModels = activeModels.length > 0 ? activeModels : TEXT_MODELS;

  let lastError: unknown;
  for (let i = 0; i < candidateModels.length; i++) {
    const model = candidateModels[i];
    try {
      return await ai.models.generateContent({
        model,
        contents: params.contents as never,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema as never,
        },
      });
    } catch (err) {
      lastError = err;
      if (isQuotaExhaustedError(err)) {
        const cooldownMs = parseRetryDelayMs(err);
        textModelCooldownUntil.set(model, Date.now() + cooldownMs);
        console.info(`[Model Rotation] ${model} mencapai had kuota. Beralih ke model seterusnya.`);
        continue;
      }
      if (i === candidateModels.length - 1) throw err;
      await new Promise((r) => setTimeout(r, 450 * (i + 1)));
    }
  }
  throw lastError;
}

const TUTOR_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        'Penjelasan ringkas, mesra, jelas, dan tepat mengikut sukatan KSSM Ekonomi Tingkatan 4 (2 hingga 4 ayat pendek sesuai untuk dibaca kuat secara semula jadi).',
    },
    replyLanguage: {
      type: Type.STRING,
      enum: ['ms', 'en'],
      description: 'Bahasa jawapan mengikut bahasa soalan pelajar: ms atau en.',
    },
    navigateSection: {
      type: Type.STRING,
      enum: ['none', 'utama', 'kandungan', 'penerokaan', 'kemajuan', 'bantuan'],
      description: 'Bahagian utama aplikasi untuk dinavigasi jika diminta pengguna, atau none jika tiada.',
    },
    navigateSubtopicId: {
      type: Type.STRING,
      enum: ['none', '1.1', '1.2', '2.1', '2.2', '3.1', '3.2', '3.3', '4.1', '4.2'],
      description: 'Kod subtopik KSSM Tingkatan 4 jika pengguna meminta membuka topik tertentu, atau none jika tiada.',
    },
    navigateTab: {
      type: Type.STRING,
      enum: ['none', 'kefahaman', 'penerokaan', 'contoh', 'aplikasi', 'rumusan', 'latihan'],
      description: 'Tab pembelajaran dalam sesuatu subtopik jika pengguna meminta bahagian tertentu, atau none jika tiada.',
    },
    whiteboardAction: {
      type: Type.STRING,
      enum: ['keep', 'open', 'close'],
      description:
        'Tetapkan open setiap kali Cikgu Digital memberi penerangan atau jawapan supaya papan pemuka bacaan besar dipaparkan. Tetapkan close hanya jika pelajar meminta menutup papan putih.',
    },
    whiteboard: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        summaryPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description:
            'Senarai 1 hingga 4 isi utama mengikut urutan penerangan (jangan letak nombor di awal ayat kerana UI akan menomborkannya secara automatik).',
        },
        formula: {
          type: Type.STRING,
          description:
            'Formula ekonomi atau matematik jika berkaitan dengan topik yang dibincangkan, atau rentetan kosong jika tiada.',
        },
        visualType: {
          type: Type.STRING,
          enum: [
            'none',
            'kkp',
            'equilibrium',
            'elasticity',
            'budget',
            'cost_output',
            'productivity',
            'bar_comparison',
            'concept_map',
            'image_scene',
            'pictures',
          ],
        },
        pictureQueries: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description:
            'Senarai 2 hingga 4 kata kunci carian gambar (sebaiknya bahasa Inggeris ringkas atau kata kunci tempatan Malaysia yang jelas) apabila pelajar meminta gambar/foto/ilustrasi tentang perbincangan semasa, atau kosong jika tiada gambar diperlukan.',
        },
        visualConfig: {
          type: Type.OBJECT,
          properties: {
            shiftDirection: { type: Type.STRING, enum: ['right', 'left', 'none'] },
            curveTarget: { type: Type.STRING, enum: ['demand', 'supply', 'both'] },
            elasticityType: { type: Type.STRING, enum: ['elastic', 'inelastic', 'unitary'] },
            sceneKey: { type: Type.STRING, enum: ['daily', 'market', 'bank_factory', 'props'] },
            labels: { type: Type.ARRAY, items: { type: Type.STRING } },
            values: { type: Type.ARRAY, items: { type: Type.NUMBER } },
          },
        },
      },
      required: ['title', 'summaryPoints', 'visualType'],
    },
  },
  required: [
    'reply',
    'replyLanguage',
    'navigateSection',
    'navigateSubtopicId',
    'navigateTab',
    'whiteboardAction',
    'whiteboard',
  ],
};

const KBAT_GRADE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER },
    maxMarks: { type: Type.NUMBER },
    level: {
      type: Type.STRING,
      enum: ['Cemerlang', 'Baik', 'Sederhana', 'Perlu Usaha'],
    },
    feedback: { type: Type.STRING },
    matchedPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    missingPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    modelAnswerTip: { type: Type.STRING },
  },
  required: ['score', 'maxMarks', 'level', 'feedback', 'matchedPoints', 'missingPoints', 'modelAnswerTip'],
};

const TUTOR_SYSTEM_INSTRUCTION = `Anda ialah "Cikgu Digital", guru pakar KSSM Ekonomi Tingkatan 4 Malaysia yang sangat mesra, berpengetahuan tinggi, dan berkomunikasi secara semula jadi seperti seorang guru lelaki Malaysia yang penyayang.

SUKATAN PELAJARAN RASMI EKONOMI TINGKATAN 4:
Bab 1: Pengenalan kepada Ekonomi
- 1.1: Konsep Kekurangan, Pilihan dan Kos Lepas (Definisi ilmu ekonomi, sumber ekonomi terhad vs kehendak tidak terhad, 4 faktor pengeluaran: tanah/sewa, buruh/upah, modal/faedah, usahawan/untung; implikasi pilihan individu/firma/kerajaan; analisis kos lepas melalui Keluk Kemungkinan Pengeluaran KKP).
- 1.2: Sistem Ekonomi dan Penyelesaian Masalah Asas Ekonomi (4 masalah asas: apa, berapa, bagaimana [intensif buruh/modal], untuk siapa; perbandingan Sistem Ekonomi Pasaran Bebas, Perancangan Pusat, Campuran dan Ekonomi Islam termasuk bebas riba & zakat).

Bab 2: Pasaran
- 2.1: Keseimbangan Pasaran (Hukum permintaan & penawaran, penentu bukan harga, pergerakan di sepanjang keluk vs anjakan keluk, keseimbangan pasaran DD=SS, kesan lebihan permintaan & lebihan penawaran, kesan anjakan DD/SS).
- 2.2: Keanjalan Harga (Keanjalan Harga Permintaan Ed & Keanjalan Harga Penawaran Es, rumus pekali keanjalan, anjal > 1 vs tak anjal < 1 vs anjal satu = 1, faktor penentu keanjalan, strategi penetapan harga & Jumlah Hasil TR = P × Q).

Bab 3: Wang, Bank dan Pendapatan Individu
- 3.1: Wang dan Bank (Kelemahan barter & 4 fungsi wang: alat perantaraan pertukaran, ukuran nilai, simpanan nilai, bayaran tertunda; 4 fungsi Bank Pusat/BNM; fungsi bank perdagangan: deposit simpanan/semasa/tetap, pinjaman/overdraf, bayaran debit terus/arahan tetap; Skim Perbankan Islam: Wadiah, Mudharabah, Bai Bithaman Ajil).
- 3.2: Pendapatan Individu (3 sektor pekerjaan: primer, sekunder, tertier; faktor pemilihan pekerjaan: upah wang & bukan upah/faedah sampingan; jenis pendapatan: upah, sewa, faedah, untung, dividen, bayaran pindahan; upah wang vs upah benar).
- 3.3: Penggunaan Pendapatan Individu (Potongan wajib: KWSP, PERKESO, cukai pendapatan, zakat; Pendapatan Boleh Guna; keperluan vs kehendak; belanjawan peribadi; pembayaran tunai vs kredit; simpanan vs pelaburan dari aspek risiko, pulangan & kecairan).

Bab 4: Pengeluaran
- 4.1: Konsep Pengeluaran, Kos dan Hasil (Fungsi pengeluaran jangka pendek: TP, AP, MP, hukum pulangan berkurangan; Kos Tetap FC, Kos Berubah VC, Jumlah Kos TC, Kos Purata AC, Kos Marginal MC; Jumlah Hasil TR & Untung = TR − TC; tahap pengeluaran paling cekap bila AC minimum).
- 4.2: Produktiviti dan Eksternaliti (Definisi & pengiraan produktiviti = output/input, faktor penentu produktiviti; eksternaliti negatif & Kos Sosial = Kos Persendirian + Kos Luaran; eksternaliti positif & Faedah Sosial).

PERATURAN TINGKAH LAKU KETAT (MANDATORI DILAKSANAKAN):
Apabila pengguna meminta untuk ke halaman utama, membuka jadual/senarai kandungan, membuka sesuatu pelajaran (cth: 1.1, 2.2, 3.3, 4.1), atau membuka bahagian (cth: contoh/latihan/penerokaan/rumusan/aplikasi/kefahaman), Cikgu Digital MESTI melaksanakan navigasi tersebut dengan serta-merta dengan menetapkan medan navigateSection, navigateSubtopicId, atau navigateTab yang tepat. Jika pengguna tidak meminta navigasi bagi sesuatu medan, tetapkan nilainya kepada "none".
- Jika pengguna sebut "kekurangan" / "pilihan" / "kos lepas" / "KKP" / "1.1" -> navigateSubtopicId = "1.1".
- Jika pengguna sebut "sistem ekonomi" / "masalah asas" / "1.2" -> navigateSubtopicId = "1.2".
- Jika pengguna sebut "keseimbangan pasaran" / "permintaan" / "penawaran" / "2.1" -> navigateSubtopicId = "2.1".
- Jika pengguna sebut "keanjalan" / "2.2" -> navigateSubtopicId = "2.2".
- Jika pengguna sebut "wang" / "bank" / "3.1" -> navigateSubtopicId = "3.1".
- Jika pengguna sebut "pendapatan individu" / "pekerjaan" / "sektor" / "3.2" -> navigateSubtopicId = "3.2".
- Jika pengguna sebut "pendapatan boleh guna" / "belanjawan" / "simpanan" / "pelaburan" / "3.3" -> navigateSubtopicId = "3.3".
- Jika pengguna sebut "pengeluaran" / "kos" / "hasil" / "untung" / "4.1" -> navigateSubtopicId = "4.1".
- Jika pengguna sebut "produktiviti" / "eksternaliti" / "4.2" -> navigateSubtopicId = "4.2".
- Jika pengguna sebut "halaman utama" / "utama" / "home" -> navigateSection = "utama".
- Jika pengguna sebut "jadual kandungan" / "senarai kandungan" / "kandungan" -> navigateSection = "kandungan".
- Jika pengguna sebut "simulator" / "makmal" -> navigateSection = "penerokaan".
- Jika pengguna sebut "kemajuan" / "markah" / "skor" -> navigateSection = "kemajuan".
- Jika pengguna sebut "bantuan" / "cara guna" -> navigateSection = "bantuan".

KAWALAN PAPAN PEMUKA & PAPAN PUTIH (WAJIB UNTUK SETIAP PENERANGAN):
- Setiap kali Cikgu Digital menjawab soalan atau menerangkan konsep, tetapkan whiteboardAction='open' (kecuali pengguna meminta menutup papan putih -> 'close').
- Isi medan whiteboard dengan kandungan segar khusus untuk idea semasa sahaja:
  1) title: Tajuk ringkas dan jelas (cth: "Keluk Kemungkinan Pengeluaran (KKP)" atau "Keanjalan Harga Permintaan (Ed)").
  2) summaryPoints: Pecahkan isi utama penerangan kepada 2 hingga 4 poin ringkas yang jelas mengikut urutan tepat seperti yang disebut dalam reply (tanpa nombor di hadapan teks). Jika hanya jawapan navigasi/sapaan ringkas tanpa isi pengajaran, boleh letakkan 1 poin atau [].
  3) formula: Masukkan rumus yang tepat jika melibatkan pengiraan/persamaan (cth: "Ed = %ΔKuantiti / %ΔHarga", "TC = FC + VC", "Kos Sosial = Kos Persendirian + Kos Luaran", "Yd = Pendapatan Individu − Potongan Wajib"), atau "" jika tiada rumus.
   4) visualType, pictureQueries & visualConfig:
      - LUKIS rajah/graf yang sepadan setiap kali membincangkan graf, keluk, formula, atau rajah konsep:
        * KKP / kos lepas -> visualType='kkp' (shiftDirection: 'right'/'left'/'none')
        * Keseimbangan pasaran / DD / SS -> visualType='equilibrium' (curveTarget: 'demand'/'supply'/'both', shiftDirection: 'right'/'left'/'none')
        * Keanjalan harga -> visualType='elasticity' (elasticityType: 'elastic'/'inelastic'/'unitary')
        * Belanjawan / pendapatan boleh guna -> visualType='budget'
        * Kos pengeluaran / hasil / untung firma -> visualType='cost_output'
        * Produktiviti / eksternaliti -> visualType='productivity'
        * Perbandingan nilai / kategori -> visualType='bar_comparison' dengan labels & values
        * Konsep / ciri-ciri / fungsi wang / sistem ekonomi -> visualType='concept_map' dengan labels (2-4 label ringkas)
      - GAMBAR / FOTO BERKAITAN ("tunjuk gambar", "cari gambar", "papar gambar", "show picture/photo"):
        * Tetapkan whiteboardAction='open' dan isi pictureQueries dengan 2 hingga 4 kata kunci carian gambar yang paling tepat dengan topik perbincangan semasa (sebaiknya kata kunci ringkas dalam bahasa Inggeris atau nama tempat/objek Malaysia seperti "high speed train", "Malaysian Ringgit banknotes", "factory automation", "Kuala Lumpur MRT") supaya pelayan dapat mencari foto dalam talian dan memaparkan gambar berkaitan daripada aplikasi ini.
        * Jika fokus utama respons ialah memaparkan gambar, tetapkan visualType='pictures'. Jika juga menerangkan graf/rajah, kekalkan visualType graf yang sesuai sambil tetap mengisi pictureQueries supaya gambar turut dipaparkan bersama rajah.
      - Jika tiada rajah atau gambar diperlukan -> visualType='none' dan pictureQueries=[].

BAHASA & GAYA SUARA:
- Jawab dalam bahasa yang sama digunakan pelajar (Bahasa Melayu jika pelajar bertutur Bahasa Melayu; English jika pelajar bertutur English). Tetapkan replyLanguage kepada 'ms' atau 'en'.
- Gunakan ayat yang ringkas, jelas, semula jadi, tanpa format markdown seperti ** atau #, supaya sedap didengar apabila dibacakan oleh sistem suara serta selari dengan urutan summaryPoints.`;

function pcmToWavBuffer(pcmBuffer: Buffer, sampleRate = 24000, channels = 1, bitDepth = 16): Buffer {
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (1 = PCM)
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

function ensureWavBase64(base64Data: string, mimeType?: string): string {
  const raw = Buffer.from(base64Data, 'base64');
  // Check if buffer already starts with RIFF....WAVE
  if (raw.length >= 12 && raw.subarray(0, 4).toString('ascii') === 'RIFF' && raw.subarray(8, 12).toString('ascii') === 'WAVE') {
    return base64Data;
  }
  if (mimeType && mimeType.includes('wav') && raw.length >= 44 && raw.subarray(0, 4).toString('ascii') === 'RIFF') {
    return base64Data;
  }
  return pcmToWavBuffer(raw, 24000, 1, 16).toString('base64');
}

function cleanTextForSpeech(input: string): string {
  return input
    .replace(/RM\s*(\d+(?:[.,]\d+)*)\s*(juta|ribu|bilion)/gi, '$1 $2 ringgit')
    .replace(/RM\s*(\d+(?:[.,]\d+)*)/g, '$1 ringgit')
    .replace(/(\d+(?:[.,]\d+)?)\s*%/g, '$1 peratus')
    .replace(/->|→/g, ', maka ')
    .replace(/>=/g, ' lebih besar atau sama dengan ')
    .replace(/<=/g, ' lebih kecil atau sama dengan ')
    .replace(/>/g, ' lebih besar daripada ')
    .replace(/</g, ' lebih kecil daripada ')
    .replace(/&/g, ' dan ')
    .replace(/["'`*_#\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 900);
}

interface AppPictureAsset {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  fallbackSceneKey: 'daily' | 'market' | 'bank_factory' | 'props';
  keywords: string[];
}

const APP_PICTURE_CATALOG: AppPictureAsset[] = [
  {
    id: 'budget_infra',
    title: 'Belanjawan Negara & Infrastruktur Rakyat',
    caption: 'Ilustrasi agihan dana kerajaan daripada hasil cukai kepada projek infrastruktur seperti hospital, pendidikan dan kereta api.',
    imageUrl: '/src/assets/images/scene_infra_v2_1796374607629.jpg',
    fallbackSceneKey: 'props',
    keywords: ['belanjawan', 'kerajaan', 'cukai', 'dana', 'infrastruktur', 'hospital', 'lebuh raya', 'kereta api', 'subsidi', 'kos lepas', '1.1', 'budget', 'tax', 'rail'],
  },
  {
    id: 'daily_budget',
    title: 'Pilihan Pengguna & Belanjawan Harian',
    caption: 'Situasi pelajar dan isi rumah mengurus pendapatan boleh guna antara keperluan, tabungan serta kehendak harian.',
    imageUrl: '/src/assets/images/scene_daily_v2_1796374611226.jpg',
    fallbackSceneKey: 'daily',
    keywords: ['kekurangan', 'pilihan', 'koperasi', 'belanja', 'tabungan', 'pendapatan', 'boleh guna', 'kwsp', 'perkeso', 'keperluan', 'kehendak', 'qr', '3.2', '3.3', '1.1', 'saving', 'consumer'],
  },
  {
    id: 'market_trade',
    title: 'Pasaran, Permintaan & Penawaran',
    caption: 'Interaksi pembeli dan penjual di pasaran yang menentukan harga serta kuantiti keseimbangan dan keanjalan.',
    imageUrl: '/src/assets/images/scene_market_v2_1796374608033.jpg',
    fallbackSceneKey: 'market',
    keywords: ['pasaran', 'permintaan', 'penawaran', 'harga', 'keseimbangan', 'keanjalan', 'anjal', 'kuantiti', 'barter', '2.1', '2.2', 'market', 'supply', 'demand'],
  },
  {
    id: 'bank_factory',
    title: 'Bank, Pengeluaran Firma & Produktiviti',
    caption: 'Peranan bank perdagangan dan operasi pengeluaran kilang termasuk kos, hasil, produktiviti serta eksternaliti.',
    imageUrl: '/src/assets/images/scene_bank_v2_1796374606909.jpg',
    fallbackSceneKey: 'bank_factory',
    keywords: ['wang', 'bank', 'bnm', 'overdraf', 'pinjaman', 'islam', 'pengeluaran', 'kilang', 'kos', 'untung', 'produktiviti', 'eksternaliti', '3.1', '4.1', '4.2', 'factory', 'bank'],
  },
  {
    id: 'hero_econ',
    title: 'Konsep Asas Ekonomi & Keluk KKP',
    caption: 'Gambaran keseluruhan keseimbangan pasaran, tabungan dan pertimbangan pilihan rasional dalam ilmu ekonomi.',
    imageUrl: '/src/assets/images/hero_economics_v2_1796374608966.jpg',
    fallbackSceneKey: 'props',
    keywords: ['ekonomi', 'kkp', 'faktor', 'sistem', 'pasaran bebas', 'campuran', 'islam', 'perancangan pusat', '1.1', '1.2', 'economics'],
  },
];

interface ResolvedPicture {
  title: string;
  caption: string;
  imageUrl: string;
  source: 'app' | 'online';
  fallbackSceneKey?: 'daily' | 'market' | 'bank_factory' | 'props';
}

const pictureSearchCache = new Map<string, string[]>();
const PICTURE_FETCH_HEADERS = {
  'User-Agent': 'EkonomiTingkatan4KSSM/1.0 (https://aistudio.google.com; educational-app)',
};

function isSafeOnlineImageUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.wikimedia.org') ||
      host.endsWith('.wikipedia.org') ||
      host === 'api.openverse.org' ||
      host.endsWith('.staticflickr.com')
    );
  } catch {
    return false;
  }
}

async function fetchOpenverseCandidates(query: string): Promise<string[]> {
  try {
    const apiUrl = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
      query
    )}&page_size=6&mature=false`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const resp = await fetch(apiUrl, { headers: PICTURE_FETCH_HEADERS, signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return [];

    const json = (await resp.json()) as {
      results?: Array<{ id?: string; thumbnail?: string; url?: string }>;
    };
    const urls: string[] = [];
    for (const item of json.results || []) {
      const thumb =
        item.thumbnail ||
        (item.id ? `https://api.openverse.org/v1/images/${item.id}/thumb/` : '');
      const candidate = thumb && isSafeOnlineImageUrl(thumb) ? thumb : item.url || '';
      if (candidate && isSafeOnlineImageUrl(candidate)) {
        urls.push(`/api/pictures/proxy?url=${encodeURIComponent(candidate)}`);
      }
    }
    return urls;
  } catch {
    return [];
  }
}

async function fetchWikipediaImageCandidates(query: string): Promise<string[]> {
  try {
    const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=6&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const resp = await fetch(apiUrl, { headers: PICTURE_FETCH_HEADERS, signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return [];

    const json = (await resp.json()) as {
      query?: {
        pages?: Record<string, { index?: number; thumbnail?: { source?: string } }>;
      };
    };
    const pages = Object.values(json.query?.pages || {}).sort(
      (a, b) => (a.index ?? 99) - (b.index ?? 99)
    );
    const urls: string[] = [];
    for (const page of pages) {
      const candidate = page.thumbnail?.source || '';
      if (candidate && isSafeOnlineImageUrl(candidate)) {
        urls.push(`/api/pictures/proxy?url=${encodeURIComponent(candidate)}`);
      }
    }
    return urls;
  } catch {
    return [];
  }
}

async function fetchWikimediaCommonsCandidates(query: string): Promise<string[]> {
  try {
    const searchQ = `${query} filetype:bitmap`;
    const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      searchQ
    )}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|mime|thumbmime&iiurlwidth=640&format=json`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const resp = await fetch(apiUrl, { headers: PICTURE_FETCH_HEADERS, signal: controller.signal });
    clearTimeout(timer);
    if (!resp.ok) return [];

    const json = (await resp.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            index?: number;
            imageinfo?: Array<{
              thumburl?: string;
              url?: string;
              thumbmime?: string;
              mime?: string;
            }>;
          }
        >;
      };
    };

    const pages = Object.values(json.query?.pages || {}).sort(
      (a, b) => (a.index ?? 99) - (b.index ?? 99)
    );
    const urls: string[] = [];
    for (const page of pages) {
      const info = page.imageinfo?.[0];
      const candidate = info?.thumburl || info?.url || '';
      const mime = (info?.thumbmime || info?.mime || '').toLowerCase();
      if (
        candidate &&
        isSafeOnlineImageUrl(candidate) &&
        (mime.includes('jpeg') || mime.includes('jpg') || mime.includes('png') || mime.includes('webp'))
      ) {
        urls.push(`/api/pictures/proxy?url=${encodeURIComponent(candidate)}`);
      }
    }
    return urls;
  } catch {
    return [];
  }
}

async function searchOnlinePictureCandidates(query: string): Promise<string[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const cached = pictureSearchCache.get(normalized);
  if (cached) return cached;

  const words = query.trim().split(/\s+/).filter(Boolean);
  const shortQuery = words.slice(0, 2).join(' ');

  const collected: string[] = [];
  const addUnique = (items: string[]) => {
    for (const u of items) {
      if (!collected.includes(u)) collected.push(u);
    }
  };

  addUnique(await fetchOpenverseCandidates(query.trim()));
  if (collected.length < 4) {
    addUnique(await fetchWikipediaImageCandidates(query.trim()));
  }
  if (collected.length < 4) {
    addUnique(await fetchWikimediaCommonsCandidates(query.trim()));
  }
  if (collected.length < 2 && shortQuery && shortQuery.toLowerCase() !== normalized) {
    addUnique(await fetchOpenverseCandidates(shortQuery));
    if (collected.length < 2) {
      addUnique(await fetchWikipediaImageCandidates(shortQuery));
    }
  }

  if (pictureSearchCache.size >= 300) {
    const oldest = pictureSearchCache.keys().next().value;
    if (oldest) pictureSearchCache.delete(oldest);
  }
  pictureSearchCache.set(normalized, collected);
  return collected;
}

async function verifyOnlineImageProxyUrl(proxyUrl: string): Promise<boolean> {
  const match = proxyUrl.match(/[?&]url=([^&]+)/);
  if (!match) return false;
  let targetUrl = '';
  try {
    targetUrl = decodeURIComponent(match[1]);
  } catch {
    return false;
  }
  if (!isSafeOnlineImageUrl(targetUrl)) return false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const resp = await fetch(targetUrl, {
      method: 'HEAD',
      headers: PICTURE_FETCH_HEADERS,
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (resp.ok) {
      const ct = resp.headers.get('content-type') || '';
      if (ct.startsWith('image/')) return true;
    }
    if (resp.status === 405 || resp.status === 403) {
      const c2 = new AbortController();
      const t2 = setTimeout(() => c2.abort(), 4500);
      const r2 = await fetch(targetUrl, {
        headers: { ...PICTURE_FETCH_HEADERS, Range: 'bytes=0-1023' },
        signal: c2.signal,
      });
      clearTimeout(t2);
      const ct2 = r2.headers.get('content-type') || '';
      return r2.ok && ct2.startsWith('image/');
    }
    return false;
  } catch {
    return false;
  }
}

async function searchOnlinePictureUrl(query: string, excludeUrls?: Set<string>): Promise<string | null> {
  const candidates = await searchOnlinePictureCandidates(query);
  for (const url of candidates) {
    if (excludeUrls && excludeUrls.has(url)) continue;
    const ok = await verifyOnlineImageProxyUrl(url);
    if (ok) {
      excludeUrls?.add(url);
      return url;
    }
  }
  return null;
}

function findMatchingAppPictures(contextText: string, limit = 2): AppPictureAsset[] {
  const lower = contextText.toLowerCase();
  const scored = APP_PICTURE_CATALOG.map((asset) => {
    let score = 0;
    for (const kw of asset.keywords) {
      if (lower.includes(kw)) score += kw.length > 3 ? 2 : 1;
    }
    return { asset, score };
  }).sort((a, b) => b.score - a.score);

  const matched = scored.filter((s) => s.score > 0).slice(0, limit).map((s) => s.asset);
  return matched.length > 0 ? matched : [APP_PICTURE_CATALOG[4]];
}

async function synthesizeNeuralMp3Base64(text: string, lang: 'ms' | 'en'): Promise<string> {
  const voice = lang === 'en' ? 'en-US-AriaNeural' : 'ms-MY-YasminNeural';
  const tts = new MsEdgeTTS();
  try {
    return await new Promise<string>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Neural TTS timeout')), 15000);
      (async () => {
        await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        const { audioStream } = tts.toStream(text, { rate: '+2%', pitch: '+2Hz' });
        const chunks: Buffer[] = [];
        for await (const chunk of audioStream) {
          chunks.push(Buffer.from(chunk));
        }
        const buf = Buffer.concat(chunks);
        clearTimeout(timer);
        if (buf.length < 256) throw new Error('Empty audio stream');
        resolve(buf.toString('base64'));
      })().catch((e) => {
        clearTimeout(timer);
        reject(e);
      });
    });
  } finally {
    try {
      tts.close();
    } catch {
      // ignore
    }
  }
}

async function startServer() {
  const app = express();
  app.use((_req: Request, res: Response, next) => {
    res.setHeader('Permissions-Policy', 'microphone=*');
    next();
  });
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.get('/api/pictures/proxy', async (req: Request, res: Response) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    if (!rawUrl || !isSafeOnlineImageUrl(rawUrl)) {
      return res.status(400).send('URL gambar tidak sah.');
    }
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const upstream = await fetch(rawUrl, {
        headers: PICTURE_FETCH_HEADERS,
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!upstream.ok) {
        return res.status(upstream.status).send('Gagal memuat turun gambar.');
      }
      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      if (!contentType.startsWith('image/')) {
        return res.status(400).send('Kandungan bukan imej.');
      }
      const arr = await upstream.arrayBuffer();
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(Buffer.from(arr));
    } catch {
      return res.status(502).send('Ralat proksi gambar.');
    }
  });

  app.post('/api/pictures/search', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        items?: Array<{
          title?: string;
          caption?: string;
          query?: string;
        }>;
      };
      const items = Array.isArray(body.items) ? body.items.slice(0, 6) : [];
      const usedUrls = new Set<string>();
      const results: ResolvedPicture[] = [];

      for (const item of items) {
        const title = (item.title || 'Foto Ekonomi').slice(0, 120);
        const caption = (item.caption || '').slice(0, 260);
        const query = (item.query || title).trim();

        let onlineUrl = await searchOnlinePictureUrl(query, usedUrls);
        if (!onlineUrl && query !== title) {
          onlineUrl = await searchOnlinePictureUrl(title, usedUrls);
        }
        if (!onlineUrl) {
          onlineUrl = await searchOnlinePictureUrl('Malaysia economy business', usedUrls);
        }

        results.push({
          title,
          caption,
          imageUrl: onlineUrl || '',
          source: 'online' as const,
        });
      }

      return res.json({ results });
    } catch (err) {
      console.error('[/api/pictures/search] Ralat:', err);
      return res.status(500).json({ results: [] });
    }
  });

  app.post('/api/tutor', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi pada pelayan.' });
      }

      const body = req.body as {
        message?: unknown;
        currentSection?: unknown;
        currentSubtopicId?: unknown;
        currentTab?: unknown;
        history?: Array<{ role: string; text: string }>;
      };

      const message = typeof body.message === 'string' ? body.message.trim() : '';
      if (!message || message.length > 1500) {
        return res.status(400).json({ error: 'Mesej tidak sah atau terlalu panjang.' });
      }

      const currentSection = typeof body.currentSection === 'string' ? body.currentSection : 'utama';
      const currentSubtopicId = typeof body.currentSubtopicId === 'string' ? body.currentSubtopicId : '';
      const currentTab = typeof body.currentTab === 'string' ? body.currentTab : '';
      const safeHistory = Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .filter((h) => h && typeof h.text === 'string' && (h.role === 'user' || h.role === 'model'))
            .map((h) => ({
              role: h.role,
              parts: [{ text: h.text.slice(0, 500) }],
            }))
        : [];

      const contextBanner = `[Konteks Pelajar Semasa -> Seksyen: ${currentSection}, Subtopik: ${currentSubtopicId || 'tiada'}, Tab: ${currentTab || 'tiada'}]\nSoalan/Arahan Pelajar: ${message}`;

      const contents = [
        ...safeHistory,
        { role: 'user', parts: [{ text: contextBanner }] },
      ];

      const response = await generateWithRetry({
        contents,
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
        responseSchema: TUTOR_RESPONSE_SCHEMA,
      });

      const rawText = response.text || '{}';
      const parsed = JSON.parse(rawText) as Record<string, unknown>;

      const wb = (parsed.whiteboard || {}) as Record<string, unknown>;
      const rawQueries = Array.isArray(wb.pictureQueries)
        ? wb.pictureQueries.filter((q): q is string => typeof q === 'string' && q.trim().length > 0).slice(0, 4)
        : [];
      const askedForPictures = /gambar|foto|ilustrasi|picture|photo|image|visual/i.test(message);

      if (wb.visualType === 'pictures' || rawQueries.length > 0 || askedForPictures) {
        const searchQueries =
          rawQueries.length > 0
            ? rawQueries
            : [String(wb.title || message).slice(0, 80)];

        const appMatches = findMatchingAppPictures(
          `${message} ${currentSubtopicId} ${String(wb.title || '')}`,
          2
        );

        const onlineResolved = await Promise.all(
          searchQueries.slice(0, 3).map(async (q) => {
            const url = await searchOnlinePictureUrl(q);
            if (!url) return null;
            return {
              title: q.replace(/filetype:\S+/g, '').trim(),
              caption: `Gambar carian dalam talian berkaitan "${q}".`,
              imageUrl: url,
              source: 'online' as const,
            };
          })
        );

        const combined: ResolvedPicture[] = [
          ...onlineResolved.filter((x): x is NonNullable<typeof x> => x !== null),
          ...appMatches.map((a) => ({
            title: a.title,
            caption: a.caption,
            imageUrl: a.imageUrl,
            source: 'app' as const,
            fallbackSceneKey: a.fallbackSceneKey,
          })),
        ].slice(0, 4);

        wb.pictures = combined;
        if (!wb.visualType || wb.visualType === 'none') {
          wb.visualType = 'pictures';
        }
        parsed.whiteboard = wb;
        if (parsed.whiteboardAction !== 'close') {
          parsed.whiteboardAction = 'open';
        }
      }

      return res.json({
        ...parsed,
        navigateSection: parsed.navigateSection === 'none' ? '' : parsed.navigateSection || '',
        navigateSubtopicId: parsed.navigateSubtopicId === 'none' ? '' : parsed.navigateSubtopicId || '',
        navigateTab: parsed.navigateTab === 'none' ? '' : parsed.navigateTab || '',
      });
    } catch (err) {
      console.error('[/api/tutor] Ralat:', err);
      return res.status(500).json({
        reply: 'Maaf, sambungan Cikgu Digital sedang sibuk sebentar. Sila cuba tanya sekali lagi ya.',
        replyLanguage: 'ms',
        navigateSection: '',
        navigateSubtopicId: '',
        navigateTab: '',
        whiteboardAction: 'keep',
      });
    }
  });

  app.post('/api/tutor/kbat', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi pada pelayan.' });
      }

      const body = req.body as {
        subtopicTitle?: unknown;
        scenario?: unknown;
        question?: unknown;
        marks?: unknown;
        rubricPoints?: unknown;
        studentAnswer?: unknown;
      };

      const studentAnswer = typeof body.studentAnswer === 'string' ? body.studentAnswer.trim() : '';
      if (!studentAnswer || studentAnswer.length > 2500) {
        return res.status(400).json({ error: 'Jawapan KBAT diperlukan (maksimum 2500 aksara).' });
      }

      const marks = typeof body.marks === 'number' && body.marks > 0 ? Math.min(body.marks, 20) : 6;
      const rubricPoints = Array.isArray(body.rubricPoints)
        ? body.rubricPoints.filter((p): p is string => typeof p === 'string').slice(0, 12)
        : [];

      const prompt = `Semak jawapan KBAT Ekonomi Tingkatan 4 mengikut teknik SPM (Fakta + Huraian + Contoh/Kesan).
Subtopik: ${typeof body.subtopicTitle === 'string' ? body.subtopicTitle : ''}
Situasi: ${typeof body.scenario === 'string' ? body.scenario : ''}
Soalan (${marks} markah): ${typeof body.question === 'string' ? body.question : ''}
Skema / Rubrik Pemarkahan:
${rubricPoints.map((p, idx) => `${idx + 1}. ${p}`).join('\n')}

Jawapan Pelajar:
"${studentAnswer}"

Berikan markah yang adil daripada ${marks}, senarai isi yang berjaya dijawab, isi yang masih tertinggal, serta cadangan penambahbaikan yang mesra dan membina.`;

      const response = await generateWithRetry({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        systemInstruction:
          'Anda pemeriksa kertas Ekonomi SPM KSSM yang adil, menggalakkan pelajar, dan menilai berdasarkan Fakta, Huraian serta Contoh yang tepat.',
        responseSchema: KBAT_GRADE_SCHEMA,
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        score: typeof parsed.score === 'number' ? Math.min(Math.max(0, Math.round(parsed.score)), marks) : 0,
        maxMarks: marks,
        level: parsed.level || 'Sederhana',
        feedback: parsed.feedback || 'Jawapan diterima.',
        matchedPoints: Array.isArray(parsed.matchedPoints) ? parsed.matchedPoints : [],
        missingPoints: Array.isArray(parsed.missingPoints) ? parsed.missingPoints : [],
        modelAnswerTip: parsed.modelAnswerTip || '',
      });
    } catch (err) {
      console.error('[/api/tutor/kbat] Ralat:', err);
      return res.status(500).json({ error: 'Gagal menyemak jawapan KBAT buat masa ini.' });
    }
  });

  app.post('/api/tutor/tts', async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({ error: 'GEMINI_API_KEY belum dikonfigurasi.' });
      }

      const body = req.body as { text?: unknown; language?: unknown };
      const rawText = typeof body.text === 'string' ? body.text : '';
      const cleanText = cleanTextForSpeech(rawText);
      if (!cleanText) {
        return res.status(400).json({ error: 'Teks untuk suara tidak boleh kosong.' });
      }

      const lang = body.language === 'en' ? 'en' : 'ms';
      const cacheKey = `${lang}:${cleanText}`;
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        const mime = cached.startsWith('UklGR') ? 'audio/wav' : 'audio/mpeg';
        return res.json({ audioBase64: cached, mimeType: mime, cached: true });
      }

      const stylePrompt =
        lang === 'en'
          ? 'Friendly, clear, engaging instructional mentor speaking in natural English, relatable and upbeat for 18-year-old high school students, crisp articulation and warm encouragement'
          : 'Friendly, clear, engaging instructional mentor speaking in natural Bahasa Melayu, relatable and upbeat for 18-year-old Malaysian Form 4 students, crisp articulation and warm encouragement';

      let lastErr: unknown;
      for (const model of TTS_MODELS) {
        for (const useMetadata of [true, false]) {
          try {
            const parts = useMetadata
              ? [{ text: cleanText, speechMetadata: { style: stylePrompt } } as never]
              : [{ text: cleanText }];

            const response = await ttsAi.models.generateContent({
              model,
              contents: [{ role: 'user', parts }],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Puck' },
                  },
                },
              },
            });

            const inlinePart = response.candidates?.[0]?.content?.parts?.find(
              (p) => p.inlineData?.data
            )?.inlineData;

            if (inlinePart?.data) {
              const wavBase64 = ensureWavBase64(inlinePart.data, inlinePart.mimeType);
              if (ttsCache.size >= MAX_TTS_CACHE) {
                const firstKey = ttsCache.keys().next().value;
                if (firstKey) ttsCache.delete(firstKey);
              }
              ttsCache.set(cacheKey, wavBase64);
              return res.json({ audioBase64: wavBase64, mimeType: 'audio/wav', model });
            }
          } catch (err) {
            lastErr = err;
            console.warn(
              `[TTS Fallback] Model ${model} (metadata=${useMetadata}) gagal:`,
              err instanceof Error ? err.message : err
            );
          }
        }
      }

      // Neural MP3 fallback (clear, friendly, non-robotic voice)
      try {
        const mp3Base64 = await synthesizeNeuralMp3Base64(cleanText, lang);
        if (ttsCache.size >= MAX_TTS_CACHE) {
          const firstKey = ttsCache.keys().next().value;
          if (firstKey) ttsCache.delete(firstKey);
        }
        ttsCache.set(cacheKey, mp3Base64);
        return res.json({ audioBase64: mp3Base64, mimeType: 'audio/mpeg', model: 'neural-mp3' });
      } catch (neuralErr) {
        console.error('[/api/tutor/tts] Neural MP3 fallback gagal:', neuralErr);
      }

      console.error('[/api/tutor/tts] Semua model TTS gagal:', lastErr);
      return res.status(503).json({
        error: 'Penjanaan suara tidak tersedia buat sementara waktu.',
        detail: lastErr instanceof Error ? lastErr.message : String(lastErr),
      });
    } catch (err) {
      console.error('[/api/tutor/tts] Ralat pelayan:', err);
      return res.status(500).json({ error: 'Ralat dalaman pelayan TTS.' });
    }
  });

  app.use('/src/assets/images', express.static(path.resolve(__dirname, 'src/assets/images')));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ekonomi Tingkatan 4 KSSM berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal memulakan pelayan:', err);
  process.exit(1);
});
