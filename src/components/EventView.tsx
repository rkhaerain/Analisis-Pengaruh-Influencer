import { FormEvent, useState } from 'react';
import { CalendarDays, MapPin, Plus } from 'lucide-react';
import { EventStatus, PrEvent } from '../types/humas';

interface EventViewProps {
  events: PrEvent[];
  onAddEvent: (event: PrEvent) => void;
  onChangeStatus: (id: string, status: EventStatus) => void;
}

export default function EventView({
  events,
  onAddEvent,
  onChangeStatus,
}: EventViewProps) {
  const [filter, setFilter] = useState<'Semua' | EventStatus>('Semua');
  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [jenis, setJenis] = useState('Konferensi Pers');
  const [targetMedia, setTargetMedia] = useState(25);

  const filteredEvents =
    filter === 'Semua'
      ? events
      : events.filter((item) => item.status === filter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !tanggal.trim() || !lokasi.trim()) return;
    onAddEvent({
      id: `${Date.now()}`,
      judul: judul.trim(),
      tanggal: tanggal.trim(),
      lokasi: lokasi.trim(),
      jenis,
      targetMedia: Math.max(0, targetMedia),
      status: 'Terjadwal',
    });
    setJudul('');
    setTanggal('');
    setLokasi('');
    setTargetMedia(25);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Form Tambah Event */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
        <h2 className="text-base font-semibold text-slate-900">
          Tambah Agenda Event
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Catat jadwal konferensi pers, media briefing, atau aktivasi publik.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="event-judul"
              className="block text-xs font-medium text-slate-700"
            >
              Nama Kegiatan
            </label>
            <input
              id="event-judul"
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Peluncuran Laporan Tahunan"
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="event-tanggal"
                className="block text-xs font-medium text-slate-700"
              >
                Tanggal
              </label>
              <input
                id="event-tanggal"
                type="text"
                required
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                placeholder="15 Des 2026"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="event-media"
                className="block text-xs font-medium text-slate-700"
              >
                Target Media
              </label>
              <input
                id="event-media"
                type="number"
                min={0}
                value={targetMedia}
                onChange={(e) => setTargetMedia(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="event-lokasi"
              className="block text-xs font-medium text-slate-700"
            >
              Lokasi
            </label>
            <input
              id="event-lokasi"
              type="text"
              required
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              placeholder="Contoh: Jakarta Selatan / Daring"
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="event-jenis"
              className="block text-xs font-medium text-slate-700"
            >
              Jenis Acara
            </label>
            <select
              id="event-jenis"
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            >
              <option value="Konferensi Pers">Konferensi Pers</option>
              <option value="Media Briefing">Media Briefing</option>
              <option value="Temu KOL & Media">Temu KOL &amp; Media</option>
              <option value="Peluncuran Program">Peluncuran Program</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Tambahkan Agenda
          </button>
        </form>
      </section>

      {/* Daftar Agenda */}
      <section className="rounded-xl border border-slate-200 bg-white lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Agenda Event Humas
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Daftar kegiatan komunikasi publik dan relasi media.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['Semua', 'Terjadwal', 'Berlangsung', 'Selesai'] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === tab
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
          {filteredEvents.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              Tidak ada agenda dengan status &ldquo;{filter}&rdquo;.
            </div>
          ) : (
            filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="font-semibold text-slate-900">{ev.judul}</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span>{ev.jenis}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                      {ev.tanggal}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {ev.lokasi}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Target {ev.targetMedia} media
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <select
                    aria-label={`Ubah status ${ev.judul}`}
                    value={ev.status}
                    onChange={(e) =>
                      onChangeStatus(ev.id, e.target.value as EventStatus)
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Terjadwal">Terjadwal</option>
                    <option value="Berlangsung">Berlangsung</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
