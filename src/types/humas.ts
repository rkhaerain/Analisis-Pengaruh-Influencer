export type NavMenuKey = 'home' | 'kol' | 'event' | 'krisis';

export interface InfluencerInput {
  namaKol: string;
  followers: number;
  likes: number;
  komentar: number;
  reach: number;
  relevansiAudiens: number;
  sentimenPositif: number;
}

export type EffectivenessCategory =
  | 'Sangat Efektif'
  | 'Cukup'
  | 'Rendah, evaluasi ulang';

export interface InfluencerAnalysisResult {
  engagementRate: number;
  reachRatio: number;
  erScore: number;
  reachScore: number;
  relevanceScore: number;
  sentimentScore: number;
  effectivenessScore: number;
  category: EffectivenessCategory;
  recommendation: string;
}

export interface SavedKolRecord {
  id: string;
  namaKol: string;
  followers: number;
  reach: number;
  engagementRate: number;
  sentimenPositif: number;
  effectivenessScore: number;
  category: EffectivenessCategory;
  createdAt: string;
}

export type EventStatus = 'Terjadwal' | 'Berlangsung' | 'Selesai';

export interface PrEvent {
  id: string;
  judul: string;
  tanggal: string;
  lokasi: string;
  jenis: string;
  targetMedia: number;
  status: EventStatus;
}

export type CrisisSeverity = 'Tinggi' | 'Sedang' | 'Rendah';
export type CrisisStatus = 'Ditangani' | 'Pemantauan' | 'Selesai';

export interface CrisisIssue {
  id: string;
  judul: string;
  kanal: string;
  tanggalLapor: string;
  urgensi: CrisisSeverity;
  status: CrisisStatus;
  ringkasan: string;
}
