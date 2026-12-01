import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Users,
} from 'lucide-react';
import {
  CrisisIssue,
  NavMenuKey,
  PrEvent,
  SavedKolRecord,
} from '../types/humas';
import { formatPercentId } from '../utils/influencerCalculator';

interface HomeViewProps {
  savedKols: SavedKolRecord[];
  events: PrEvent[];
  crises: CrisisIssue[];
  onNavigate: (menu: NavMenuKey) => void;
}

export default function HomeView({
  savedKols,
  events,
  crises,
  onNavigate,
}: HomeViewProps) {
  const avgScore =
    savedKols.length > 0
      ? Math.round(
          savedKols.reduce((acc, item) => acc + item.effectivenessScore, 0) /
            savedKols.length
        )
      : 0;

  const avgEr =
    savedKols.length > 0
      ? savedKols.reduce((acc, item) => acc + item.engagementRate, 0) /
        savedKols.length
      : 0;

  const activeEvents = events.filter((e) => e.status !== 'Selesai').length;
  const openCrises = crises.filter((c) => c.status !== 'Selesai').length;

  return (
    <div className="space-y-6">
      {/* Banner Ringkas */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Ringkasan Operasional Tim Humas
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Pantau efektivitas kolaborasi influencer, jadwal agenda media, dan
            kesiapan respons isu komunikasi dalam satu ruang kerja.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('kol')}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
        >
          Analisis Influencer
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* 4 Ringkasan Angka */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>KOL Terevaluasi</span>
            <Users className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {savedKols.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Rata-rata ER {formatPercentId(avgEr)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Rata-rata Skor KOL</span>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-3 font-mono text-2xl font-bold text-blue-700 tabular-nums">
            {avgScore}
            <span className="text-sm font-normal text-slate-400"> / 100</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Indeks efektivitas kampanye
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Agenda Event Aktif</span>
            <CalendarDays className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {activeEvents}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Dari total {events.length} kegiatan humas
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Isu Dalam Pantauan</span>
            <AlertTriangle className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-3 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {openCrises}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Membutuhkan tindak lanjut tim
          </p>
        </div>
      </section>

      {/* Akses Cepat Modul */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Agenda Event Terdekat
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('event')}
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Kelola Event
            </button>
          </div>
          <ul className="divide-y divide-slate-100 mt-2">
            {events.slice(0, 3).map((ev) => (
              <li
                key={ev.id}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-slate-900">
                    {ev.judul}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {ev.tanggal} · {ev.lokasi}
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">
                  {ev.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Status Pemantauan Krisis
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('krisis')}
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Buka Krisis
            </button>
          </div>
          <ul className="divide-y divide-slate-100 mt-2">
            {crises.slice(0, 3).map((issue) => (
              <li
                key={issue.id}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-slate-900">
                    {issue.judul}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {issue.kanal} · Urgensi {issue.urgensi}
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
                  {issue.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
