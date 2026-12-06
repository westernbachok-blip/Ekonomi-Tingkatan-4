import type { BabData, SubtopicData } from '../types';
import { BAB1_SUBTOPICS } from './bab1';
import { BAB2_SUBTOPICS } from './bab2';
import { BAB3_SUBTOPICS } from './bab3';
import { BAB4_SUBTOPICS } from './bab4';

export const CURRICULUM_CHAPTERS: BabData[] = [
  {
    id: 1,
    code: 'BAB 1',
    title: 'Pengenalan kepada Ekonomi',
    subtitle:
      'Memahami masalah ekonomi (kekurangan, pilihan dan kos lepas), faktor pengeluaran, Keluk Kemungkinan Pengeluaran (KKP) serta sistem ekonomi.',
    accentTheme: 'indigo',
    svgKey: 'bab1',
    subtopics: BAB1_SUBTOPICS,
  },
  {
    id: 2,
    code: 'BAB 2',
    title: 'Pasaran',
    subtitle:
      'Meneroka hukum permintaan dan penawaran, penentu anjakan keluk, keseimbangan pasaran serta keanjalan harga permintaan dan penawaran.',
    accentTheme: 'emerald',
    svgKey: 'bab2',
    subtopics: BAB2_SUBTOPICS,
  },
  {
    id: 3,
    code: 'BAB 3',
    title: 'Wang, Bank dan Pendapatan Individu',
    subtitle:
      'Mengenal fungsi wang, peranan Bank Negara Malaysia & bank perdagangan, jenis pekerjaan & pendapatan individu serta pengurusan kewangan peribadi.',
    accentTheme: 'amber',
    svgKey: 'bab3',
    subtopics: BAB3_SUBTOPICS,
  },
  {
    id: 4,
    code: 'BAB 4',
    title: 'Pengeluaran',
    subtitle:
      'Menganalisis fungsi pengeluaran jangka pendek, kos tetap/berubah/purata/marginal, hasil & untung firma, produktiviti serta eksternaliti.',
    accentTheme: 'violet',
    svgKey: 'bab4',
    subtopics: BAB4_SUBTOPICS,
  },
];

export const ALL_SUBTOPICS: SubtopicData[] = [
  ...BAB1_SUBTOPICS,
  ...BAB2_SUBTOPICS,
  ...BAB3_SUBTOPICS,
  ...BAB4_SUBTOPICS,
];

export function findSubtopicById(id: string): SubtopicData | undefined {
  const normalized = id.trim();
  return ALL_SUBTOPICS.find((s) => s.id === normalized);
}
