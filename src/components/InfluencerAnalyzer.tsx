import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  Eye,
  Heart,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  EffectivenessCategory,
  InfluencerInput,
  SavedKolRecord,
} from '../types/humas';
import {
  calculateInfluencerEffectiveness,
  formatNumberId,
  formatPercentId,
} from '../utils/influencerCalculator';

interface InfluencerAnalyzerProps {
  savedKols: SavedKolRecord[];
  onSaveKol: (record: SavedKolRecord) => void;
  onDeleteKol: (id: string) => void;
}

const DEFAULT_INPUT: InfluencerInput = {
  namaKol: 'Nadia Kusuma (@nadiakusuma)',
  followers: 50000,
  likes: 2150,
  komentar: 165,
  reach: 42500,
  relevansiAudiens: 86,
  sentimenPositif: 88,
};

const PRESETS: { label: string; data: InfluencerInput }[] = [
  {
    label: 'Sangat Efektif',
    data: {
      namaKol: 'Nadia Kusuma (@nadiakusuma)',
      followers: 50000,
      likes: 2150,
      komentar: 165,
      reach: 42500,
      relevansiAudiens: 86,
      sentimenPositif: 88,
    },
  },
  {
    label: 'Cukup',
    data: {
      namaKol: 'Raka Pratama (@rakapratama)',
      followers: 120000,
      likes: 2800,
      komentar: 140,
      reach: 68000,
      relevansiAudiens: 74,
      sentimenPositif: 76,
    },
  },
  {
    label: 'Perlu Evaluasi',
    data: {
      namaKol: 'Dimas Wijaya (@dimasw)',
      followers: 250000,
      likes: 1600,
      komentar: 55,
      reach: 45000,
      relevansiAudiens: 48,
      sentimenPositif: 52,
    },
  },
];

function getCategoryStyle(category: EffectivenessCategory) {
  if (category === 'Sangat Efektif') {
    return {
      textClass: 'text-emerald-700',
      surfaceClass: 'bg-emerald-50 border-emerald-200',
      strokeHex: '#2563eb',
      accentHex: '#15803d',
      icon: CheckCircle2,
    };
  }
  if (category === 'Cukup') {
    return {
      textClass: 'text-amber-700',
      surfaceClass: 'bg-amber-50 border-amber-200',
      strokeHex: '#2563eb',
      accentHex: '#b45309',
      icon: AlertCircle,
    };
  }
  return {
    textClass: 'text-red-700',
    surfaceClass: 'bg-red-50 border-red-200',
    strokeHex: '#dc2626',
    accentHex: '#b91c1c',
    icon: AlertTriangle,
  };
}

export default function InfluencerAnalyzer({
  savedKols,
  onSaveKol,
  onDeleteKol,
}: InfluencerAnalyzerProps) {
  const [formData, setFormData] = useState<InfluencerInput>(DEFAULT_INPUT);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const resultSectionRef = useRef<HTMLDivElement>(null);

  const result = useMemo(
    () => calculateInfluencerEffectiveness(formData),
    [formData]
  );

  const categoryStyle = getCategoryStyle(result.category);
  const CategoryIcon = categoryStyle.icon;

  // SVG gauge geometry
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (result.effectivenessScore / 100) * circumference;

  const handleNumberChange = (
    field: keyof Omit<InfluencerInput, 'namaKol'>,
    rawValue: string
  ) => {
    const parsed = rawValue === '' ? 0 : Number(rawValue);
    if (Number.isNaN(parsed)) return;
    const bounded =
      field === 'relevansiAudiens' || field === 'sentimenPositif'
        ? Math.min(100, Math.max(0, parsed))
        : Math.max(0, parsed);
    setFormData((prev) => ({
      ...prev,
      [field]: bounded,
    }));
  };

  const handleReset = () => {
    setFormData({
      namaKol: '',
      followers: 0,
      likes: 0,
      komentar: 0,
      reach: 0,
      relevansiAudiens: 0,
      sentimenPositif: 0,
    });
    setSavedNotice(null);
  };

  const handleCalculateSubmit = (e: FormEvent) => {
    e.preventDefault();
    resultSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  };

  const handleSaveCurrent = () => {
    const namaBersih =
      formData.namaKol.trim() || `KOL #${savedKols.length + 1}`;
    const newRecord: SavedKolRecord = {
      id: `${Date.now()}`,
      namaKol: namaBersih,
      followers: formData.followers,
      reach: formData.reach,
      engagementRate: result.engagementRate,
      sentimenPositif: formData.sentimenPositif,
      effectivenessScore: result.effectivenessScore,
      category: result.category,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    onSaveKol(newRecord);
    setSavedNotice(`"${namaBersih}" berhasil disimpan ke daftar evaluasi.`);
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  return (
    <div className="space-y-8">
      {/* Main 2-Column Analyzer: Left Form, Right Results */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* KIRI: Form Input */}
        <section
          aria-labelledby="form-influencer-heading"
          className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2
                id="form-influencer-heading"
                className="text-base font-semibold text-slate-900"
              >
                Input Data Influencer
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Isi metrik kinerja akun untuk menghitung skor efektivitas.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {/* Preset Cepat */}
          <div className="mt-4">
            <span className="block text-xs font-medium text-slate-500 mb-2">
              Simulasi Cepat
            </span>
            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFormData(preset.data)}
                  className="rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white hover:text-blue-700 hover:shadow-xs whitespace-nowrap truncate"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleCalculateSubmit} className="mt-5 space-y-4">
            {/* Nama KOL (Opsional) */}
            <div>
              <label
                htmlFor="namaKol"
                className="block text-xs font-medium text-slate-700"
              >
                Nama Influencer / Akun{' '}
                <span className="font-normal text-slate-400">(opsional)</span>
              </label>
              <input
                id="namaKol"
                type="text"
                value={formData.namaKol}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, namaKol: e.target.value }))
                }
                placeholder="Contoh: Nadia Kusuma (@nadiakusuma)"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
              />
            </div>

            {/* Followers & Reach */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="followers"
                  className="block text-xs font-medium text-slate-700"
                >
                  Jumlah Followers
                </label>
                <input
                  id="followers"
                  type="number"
                  min={0}
                  value={formData.followers || ''}
                  onChange={(e) =>
                    handleNumberChange('followers', e.target.value)
                  }
                  placeholder="50000"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reach"
                  className="block text-xs font-medium text-slate-700"
                >
                  Reach
                </label>
                <input
                  id="reach"
                  type="number"
                  min={0}
                  value={formData.reach || ''}
                  onChange={(e) => handleNumberChange('reach', e.target.value)}
                  placeholder="42500"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                />
              </div>
            </div>

            {/* Likes & Komentar */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="likes"
                  className="block text-xs font-medium text-slate-700"
                >
                  Jumlah Likes
                </label>
                <input
                  id="likes"
                  type="number"
                  min={0}
                  value={formData.likes || ''}
                  onChange={(e) => handleNumberChange('likes', e.target.value)}
                  placeholder="2150"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="komentar"
                  className="block text-xs font-medium text-slate-700"
                >
                  Jumlah Komentar
                </label>
                <input
                  id="komentar"
                  type="number"
                  min={0}
                  value={formData.komentar || ''}
                  onChange={(e) =>
                    handleNumberChange('komentar', e.target.value)
                  }
                  placeholder="165"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                />
              </div>
            </div>

            {/* Relevansi Audiens (%) */}
            <div className="pt-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="relevansiAudiens"
                  className="text-xs font-medium text-slate-700"
                >
                  Relevansi Audiens (%)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    id="relevansiAudiens"
                    type="number"
                    min={0}
                    max={100}
                    value={formData.relevansiAudiens}
                    onChange={(e) =>
                      handleNumberChange('relevansiAudiens', e.target.value)
                    }
                    className="w-16 rounded-md border border-slate-200 px-2 py-1 text-right font-mono text-xs font-semibold text-blue-700 tabular-nums focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={formData.relevansiAudiens}
                onChange={(e) =>
                  handleNumberChange('relevansiAudiens', e.target.value)
                }
                aria-label="Geser relevansi audiens"
                className="mt-2 h-1.5 w-full cursor-pointer rounded-lg bg-slate-200"
              />
            </div>

            {/* Sentimen Positif (%) */}
            <div className="pt-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sentimenPositif"
                  className="text-xs font-medium text-slate-700"
                >
                  Sentimen Positif (%)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    id="sentimenPositif"
                    type="number"
                    min={0}
                    max={100}
                    value={formData.sentimenPositif}
                    onChange={(e) =>
                      handleNumberChange('sentimenPositif', e.target.value)
                    }
                    className="w-16 rounded-md border border-slate-200 px-2 py-1 text-right font-mono text-xs font-semibold text-blue-700 tabular-nums focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={formData.sentimenPositif}
                onChange={(e) =>
                  handleNumberChange('sentimenPositif', e.target.value)
                }
                aria-label="Geser sentimen positif"
                className="mt-2 h-1.5 w-full cursor-pointer rounded-lg bg-slate-200"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
              >
                Hitung Analisis
              </button>
              <button
                type="button"
                onClick={handleSaveCurrent}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap"
              >
                <BookmarkPlus className="h-4 w-4" />
                Simpan KOL
              </button>
            </div>

            {savedNotice && (
              <p
                role="status"
                className="text-xs font-medium text-emerald-700"
              >
                {savedNotice}
              </p>
            )}
          </form>
        </section>

        {/* KANAN: Hasil Analisis (Skor Besar di Tengah + Kategori + 3 Kartu Kecil) */}
        <div
          ref={resultSectionRef}
          className="space-y-5 lg:col-span-7"
          aria-live="polite"
        >
          {/* Skor Besar di Tengah & Kategori */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Hasil Analisis Pengaruh
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {formData.namaKol.trim()
                    ? formData.namaKol
                    : 'Profil Influencer'}
                  <span aria-hidden="true"> · </span>
                  <span>
                    {formatNumberId(formData.followers)} followers
                  </span>
                </p>
              </div>
              <span className="text-xs font-medium text-slate-500">
                Skala Efektivitas 0–100
              </span>
            </div>

            {/* Skor Besar di Tengah */}
            <div className="flex flex-col items-center py-6 text-center">
              <div className="relative flex h-48 w-48 items-center justify-center">
                <svg
                  className="h-full w-full -rotate-90"
                  viewBox="0 0 180 180"
                  role="img"
                  aria-label={`Skor efektivitas ${result.effectivenessScore} dari 100`}
                >
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="#eff6ff"
                    strokeWidth="12"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke={categoryStyle.strokeHex}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-300 ease-out"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs font-medium text-slate-500">
                    Skor Efektivitas
                  </span>
                  <span className="mt-0.5 font-mono text-5xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {result.effectivenessScore}
                  </span>
                  <span className="mt-0.5 font-mono text-xs text-slate-400 tabular-nums">
                    dari 100
                  </span>
                </div>
              </div>

              {/* Kategori */}
              <div
                className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-4 py-2 ${categoryStyle.surfaceClass}`}
              >
                <CategoryIcon
                  className={`h-4 w-4 shrink-0 ${categoryStyle.textClass}`}
                />
                <span
                  className={`text-sm font-semibold ${categoryStyle.textClass}`}
                >
                  {result.category}
                </span>
              </div>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
                {result.recommendation}
              </p>
            </div>

            {/* Rincian Kontribusi Skor */}
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-4">
              <div>
                <div className="text-xs text-slate-500">Bobot Engagement</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {Math.round(result.erScore)}/100
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Bobot Reach</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {Math.round(result.reachScore)}/100
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Relevansi Audiens</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {Math.round(result.relevanceScore)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Sentimen Positif</div>
                <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {Math.round(result.sentimentScore)}%
                </div>
              </div>
            </div>
          </section>

          {/* 3 Kartu Kecil: Engagement Rate, Reach, Sentimen */}
          <section
            aria-label="Ringkasan tiga metrik utama"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {/* Kartu 1: Engagement Rate */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Engagement Rate
                </span>
                <Activity className="h-4 w-4 text-blue-600" />
              </div>
              <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {formatPercentId(result.engagementRate)}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                {formatNumberId(formData.likes + formData.komentar)} interaksi
                dari {formatNumberId(formData.followers)} followers
              </p>
            </div>

            {/* Kartu 2: Reach */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Reach
                </span>
                <Eye className="h-4 w-4 text-blue-600" />
              </div>
              <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {formatNumberId(formData.reach)}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                Rasio jangkauan {formatPercentId(result.reachRatio, 1)} terhadap
                followers
              </p>
            </div>

            {/* Kartu 3: Sentimen */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Sentimen
                </span>
                <Heart className="h-4 w-4 text-blue-600" />
              </div>
              <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {Math.round(formData.sentimenPositif)}%
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                Positif · Relevansi audiens{' '}
                {Math.round(formData.relevansiAudiens)}%
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Daftar KOL Tersimpan untuk Perbandingan Tim Humas */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Daftar Evaluasi KOL
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Rekap analisis influencer yang disimpan selama sesi kampanye.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {savedKols.length} profil tercatat
          </span>
        </div>

        {savedKols.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-slate-500">
            Belum ada influencer tersimpan. Klik &ldquo;Simpan KOL&rdquo; pada
            formulir untuk mencatat hasil analisis.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <th className="px-6 py-3">Influencer</th>
                  <th className="px-4 py-3 text-right">Followers</th>
                  <th className="px-4 py-3 text-right">Engagement</th>
                  <th className="px-4 py-3 text-right">Reach</th>
                  <th className="px-4 py-3 text-right">Sentimen</th>
                  <th className="px-4 py-3 text-right">Skor</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-6 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {savedKols.map((item) => {
                  const style = getCategoryStyle(item.category);
                  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-blue-50/30"
                    >
                      <td className="px-6 py-3 font-medium text-slate-900">
                        <div>{item.namaKol}</div>
                        <div className="text-xs font-normal text-slate-400">
                          {item.createdAt}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-slate-700 tabular-nums">
                        {formatNumberId(item.followers)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-slate-700 tabular-nums">
                        {formatPercentId(item.engagementRate)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-slate-700 tabular-nums">
                        {formatNumberId(item.reach)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-slate-700 tabular-nums">
                        {Math.round(item.sentimenPositif)}%
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-sm font-bold text-blue-700 tabular-nums">
                        {item.effectivenessScore}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${style.textClass}`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteKol(item.id)}
                          aria-label={`Hapus ${item.namaKol}`}
                          className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
