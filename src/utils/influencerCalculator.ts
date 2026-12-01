import {
  EffectivenessCategory,
  InfluencerAnalysisResult,
  InfluencerInput,
} from '../types/humas';

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateInfluencerEffectiveness(
  input: InfluencerInput
): InfluencerAnalysisResult {
  const followers = Math.max(0, input.followers);
  const likes = Math.max(0, input.likes);
  const komentar = Math.max(0, input.komentar);
  const reach = Math.max(0, input.reach);
  const relevansiAudiens = clamp(input.relevansiAudiens, 0, 100);
  const sentimenPositif = clamp(input.sentimenPositif, 0, 100);

  // 1. Engagement rate = (likes + komentar) / followers * 100%
  const engagementRate =
    followers > 0 ? ((likes + komentar) / followers) * 100 : 0;

  // Rasio reach terhadap followers (%)
  const reachRatio = followers > 0 ? (reach / followers) * 100 : 0;

  // 2. Normalisasi komponen ke skala 0-100:
  // - Engagement rate: benchmark 5% = 100 poin (bobot 30%)
  // - Reach ratio: benchmark 100% dari followers = 100 poin (bobot 20%)
  // - Relevansi audiens: langsung 0-100% (bobot 25%)
  // - Sentimen positif: langsung 0-100% (bobot 25%)
  const erScore = clamp((engagementRate / 5) * 100, 0, 100);
  const reachScore = clamp(reachRatio, 0, 100);
  const relevanceScore = relevansiAudiens;
  const sentimentScore = sentimenPositif;

  const rawScore =
    erScore * 0.3 +
    reachScore * 0.2 +
    relevanceScore * 0.25 +
    sentimentScore * 0.25;

  const effectivenessScore = Math.round(clamp(rawScore, 0, 100));

  // 3-5. Kategori efektivitas
  let category: EffectivenessCategory;
  let recommendation: string;

  if (effectivenessScore >= 80) {
    category = 'Sangat Efektif';
    recommendation =
      'Influencer memiliki keterlibatan audiens, jangkauan, relevansi, dan sentimen yang kuat. Layak diprioritaskan untuk kampanye utama tim humas.';
  } else if (effectivenessScore >= 60) {
    category = 'Cukup';
    recommendation =
      'Performa cukup baik untuk mendukung kesadaran merek, namun perlu optimalisasi format konten atau penajaman pesan agar lebih berdampak.';
  } else {
    category = 'Rendah, evaluasi ulang';
    recommendation =
      'Skor efektivitas di bawah ambang batas optimal. Pertimbangkan evaluasi ulang kecocokan audiens atau alihkan anggaran ke KOL lain.';
  }

  return {
    engagementRate,
    reachRatio,
    erScore,
    reachScore,
    relevanceScore,
    sentimentScore,
    effectivenessScore,
    category,
    recommendation,
  };
}

export function formatNumberId(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('id-ID').format(Math.round(value));
}

export function formatPercentId(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0%';
  return `${value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}%`;
}
