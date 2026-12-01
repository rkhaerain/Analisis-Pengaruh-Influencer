import { FormEvent, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { CrisisIssue, CrisisSeverity, CrisisStatus } from '../types/humas';

interface KrisisViewProps {
  issues: CrisisIssue[];
  onAddIssue: (issue: CrisisIssue) => void;
  onUpdateStatus: (id: string, status: CrisisStatus) => void;
}

function getUrgencyDisplay(urgensi: CrisisSeverity) {
  if (urgensi === 'Tinggi') {
    return { text: 'text-red-700', icon: AlertTriangle };
  }
  if (urgensi === 'Sedang') {
    return { text: 'text-amber-700', icon: AlertCircle };
  }
  return { text: 'text-blue-700', icon: CheckCircle2 };
}

export default function KrisisView({
  issues,
  onAddIssue,
  onUpdateStatus,
}: KrisisViewProps) {
  const [judul, setJudul] = useState('');
  const [kanal, setKanal] = useState('Media Sosial');
  const [urgensi, setUrgensi] = useState<CrisisSeverity>('Sedang');
  const [ringkasan, setRingkasan] = useState('');
  const [filterStatus, setFilterStatus] = useState<'Semua' | CrisisStatus>(
    'Semua'
  );

  const filteredIssues =
    filterStatus === 'Semua'
      ? issues
      : issues.filter((item) => item.status === filterStatus);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !ringkasan.trim()) return;
    onAddIssue({
      id: `${Date.now()}`,
      judul: judul.trim(),
      kanal,
      tanggalLapor: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      urgensi,
      status: 'Ditangani',
      ringkasan: ringkasan.trim(),
    });
    setJudul('');
    setRingkasan('');
    setUrgensi('Sedang');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Form Lapor Isu */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
        <h2 className="text-base font-semibold text-slate-900">
          Catat Isu Komunikasi
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Dokumentasikan potensi krisis untuk eskalasi dan siaran klarifikasi.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="crisis-judul"
              className="block text-xs font-medium text-slate-700"
            >
              Judul Isu
            </label>
            <input
              id="crisis-judul"
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Keluhan keterlambatan layanan"
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="crisis-kanal"
                className="block text-xs font-medium text-slate-700"
              >
                Sumber Kanal
              </label>
              <select
                id="crisis-kanal"
                value={kanal}
                onChange={(e) => setKanal(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Media Sosial">Media Sosial</option>
                <option value="Portal Berita">Portal Berita</option>
                <option value="Forum Komunitas">Forum Komunitas</option>
                <option value="Layanan Publik">Layanan Publik</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="crisis-urgensi"
                className="block text-xs font-medium text-slate-700"
              >
                Tingkat Urgensi
              </label>
              <select
                id="crisis-urgensi"
                value={urgensi}
                onChange={(e) =>
                  setUrgensi(e.target.value as CrisisSeverity)
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Tinggi">Tinggi</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="crisis-ringkasan"
              className="block text-xs font-medium text-slate-700"
            >
              Ringkasan &amp; Langkah Awal
            </label>
            <textarea
              id="crisis-ringkasan"
              rows={3}
              required
              value={ringkasan}
              onChange={(e) => setRingkasan(e.target.value)}
              placeholder="Jelaskan konteks isu dan draf pernyataan resmi..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Simpan Laporan Isu
          </button>
        </form>
      </section>

      {/* Daftar Pemantauan Krisis */}
      <section className="rounded-xl border border-slate-200 bg-white lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Pemantauan Isu &amp; Krisis
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Daftar isu aktif beserta status penanganan tim humas.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['Semua', 'Ditangani', 'Pemantauan', 'Selesai'] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterStatus(tab)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    filterStatus === tab
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredIssues.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              Tidak ada isu dengan status &ldquo;{filterStatus}&rdquo;.
            </div>
          ) : (
            filteredIssues.map((issue) => {
              const urgencyMeta = getUrgencyDisplay(issue.urgensi);
              const UrgencyIcon = urgencyMeta.icon;
              return (
                <div
                  key={issue.id}
                  className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-semibold text-slate-900">
                        {issue.judul}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${urgencyMeta.text}`}
                      >
                        <UrgencyIcon className="h-3.5 w-3.5" />
                        Urgensi {issue.urgensi}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{issue.ringkasan}</p>
                    <div className="text-xs text-slate-400">
                      {issue.kanal} · Dilaporkan {issue.tanggalLapor}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <select
                      aria-label={`Ubah status isu ${issue.judul}`}
                      value={issue.status}
                      onChange={(e) =>
                        onUpdateStatus(
                          issue.id,
                          e.target.value as CrisisStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
                    >
                      <option value="Ditangani">Ditangani</option>
                      <option value="Pemantauan">Pemantauan</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
