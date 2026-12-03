import type { BabData, SubtopicData } from '../types';
import { BAB1_SUBTOPICS } from './bab1';
import { BAB2_SUBTOPICS } from './bab2';

export const CURRICULUM_CHAPTERS: BabData[] = [
  {
    id: 1,
    code: 'BAB 1',
    title: 'Ekonomi dan Kerajaan',
    subtitle:
      'Memahami peranan kerajaan sebagai pengeluar, majikan & pengawal selia, penunjuk ekonomi (IHP, inflasi, pengangguran, KDNK) serta dasar fiskal dan kewangan.',
    accentTheme: 'indigo',
    svgKey: 'bab1',
    subtopics: BAB1_SUBTOPICS,
  },
  {
    id: 2,
    code: 'BAB 2',
    title: 'Malaysia dan Ekonomi Global',
    subtitle:
      'Meneroka globalisasi, MNC & FDI, perdagangan antarabangsa, sekatan tarif/subsidi/kuota, imbangan pembayaran dan pasaran pertukaran asing.',
    accentTheme: 'emerald',
    svgKey: 'bab2',
    subtopics: BAB2_SUBTOPICS,
  },
];

export const ALL_SUBTOPICS: SubtopicData[] = [
  ...BAB1_SUBTOPICS,
  ...BAB2_SUBTOPICS,
];

export function findSubtopicById(id: string): SubtopicData | undefined {
  const normalized = id.trim();
  if (normalized === '1.2') return ALL_SUBTOPICS.find((s) => s.id === '1.2.1');
  if (normalized === '1.3') return ALL_SUBTOPICS.find((s) => s.id === '1.3.1');
  return ALL_SUBTOPICS.find((s) => s.id === normalized);
}
