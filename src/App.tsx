import { useState } from 'react';
import { Menu } from 'lucide-react';
import EventView from './components/EventView';
import HomeView from './components/HomeView';
import InfluencerAnalyzer from './components/InfluencerAnalyzer';
import KrisisView from './components/KrisisView';
import Sidebar from './components/Sidebar';
import {
  CrisisIssue,
  CrisisStatus,
  EventStatus,
  NavMenuKey,
  PrEvent,
  SavedKolRecord,
} from './types/humas';

const INITIAL_KOLS: SavedKolRecord[] = [
  {
    id: 'kol-1',
    namaKol: 'Nadia Kusuma (@nadiakusuma)',
    followers: 50000,
    reach: 42500,
    engagementRate: 4.63,
    sentimenPositif: 88,
    effectivenessScore: 88,
    category: 'Sangat Efektif',
    createdAt: '1 Des 2026',
  },
  {
    id: 'kol-2',
    namaKol: 'Raka Pratama (@rakapratama)',
    followers: 120000,
    reach: 68000,
    engagementRate: 2.45,
    sentimenPositif: 76,
    effectivenessScore: 63,
    category: 'Cukup',
    createdAt: '30 Nov 2026',
  },
];

const INITIAL_EVENTS: PrEvent[] = [
  {
    id: 'ev-1',
    judul: 'Konferensi Pers Peluncuran Program Kemitraan Publik',
    tanggal: '12 Des 2026',
    lokasi: 'Aula Utama Jakarta Pusat',
    jenis: 'Konferensi Pers',
    targetMedia: 35,
    status: 'Terjadwal',
  },
  {
    id: 'ev-2',
    judul: 'Media Briefing Kinerja Layanan Kuartal IV',
    tanggal: '4 Des 2026',
    lokasi: 'Daring (Zoom Media Room)',
    jenis: 'Media Briefing',
    targetMedia: 20,
    status: 'Berlangsung',
  },
  {
    id: 'ev-3',
    judul: 'Temu KOL & Komunitas Literasi Digital',
    tanggal: '22 Nov 2026',
    lokasi: 'Bandung Creative Hub',
    jenis: 'Temu KOL & Media',
    targetMedia: 18,
    status: 'Selesai',
  },
];

const INITIAL_CRISES: CrisisIssue[] = [
  {
    id: 'cr-1',
    judul: 'Lonjakan pertanyaan publik terkait perubahan jadwal layanan',
    kanal: 'Media Sosial',
    tanggalLapor: '1 Des 2026',
    urgensi: 'Sedang',
    status: 'Ditangani',
    ringkasan:
      'Tim humas menyiapkan infografis klarifikasi dan tanya-jawab resmi untuk kanal resmi instansi.',
  },
  {
    id: 'cr-2',
    judul: 'Kabar tidak akurat mengenai biaya registrasi mitra',
    kanal: 'Forum Komunitas',
    tanggalLapor: '28 Nov 2026',
    urgensi: 'Tinggi',
    status: 'Pemantauan',
    ringkasan:
      'Siaran pers bantahan telah dipublikasikan; pemantauan percakapan dilanjutkan 48 jam ke depan.',
  },
];

const PAGE_TITLES: Record<NavMenuKey, { title: string; subtitle: string }> = {
  home: {
    title: 'Home',
    subtitle: 'Ringkasan aktivitas komunikasi, kampanye KOL, dan kesiapan media.',
  },
  kol: {
    title: 'Analisis Pengaruh Influencer',
    subtitle:
      'Ukur engagement rate, jangkauan, relevansi audiens, dan sentimen untuk memilih KOL terbaik.',
  },
  event: {
    title: 'Manajemen Event Humas',
    subtitle:
      'Kelola jadwal konferensi pers, media briefing, dan pelibatan komunitas.',
  },
  krisis: {
    title: 'Pemantauan Isu & Krisis',
    subtitle:
      'Pantau isu komunikasi publik dan koordinasikan langkah respons tim.',
  },
};

export default function App() {
  const [activeMenu, setActiveMenu] = useState<NavMenuKey>('kol');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [savedKols, setSavedKols] = useState<SavedKolRecord[]>(INITIAL_KOLS);
  const [events, setEvents] = useState<PrEvent[]>(INITIAL_EVENTS);
  const [crises, setCrises] = useState<CrisisIssue[]>(INITIAL_CRISES);

  const handleSaveKol = (record: SavedKolRecord) => {
    setSavedKols((prev) => [record, ...prev]);
  };

  const handleDeleteKol = (id: string) => {
    setSavedKols((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddEvent = (newEvent: PrEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
  };

  const handleChangeEventStatus = (id: string, status: EventStatus) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status } : ev))
    );
  };

  const handleAddIssue = (newIssue: CrisisIssue) => {
    setCrises((prev) => [newIssue, ...prev]);
  };

  const handleUpdateCrisisStatus = (id: string, status: CrisisStatus) => {
    setCrises((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const currentPage = PAGE_TITLES[activeMenu];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Context Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>HumasHub</span>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-blue-700 capitalize">
                  {activeMenu === 'kol' ? 'KOL' : currentPage.title}
                </span>
              </div>
              <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                {currentPage.title}
              </h1>
            </div>
          </div>

          {activeMenu !== 'kol' && (
            <button
              type="button"
              onClick={() => setActiveMenu('kol')}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              Analisis KOL
            </button>
          )}
        </header>

        {/* Main Viewport */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <p className="mb-6 text-sm text-slate-600">{currentPage.subtitle}</p>

          {activeMenu === 'home' && (
            <HomeView
              savedKols={savedKols}
              events={events}
              crises={crises}
              onNavigate={setActiveMenu}
            />
          )}

          {activeMenu === 'kol' && (
            <InfluencerAnalyzer
              savedKols={savedKols}
              onSaveKol={handleSaveKol}
              onDeleteKol={handleDeleteKol}
            />
          )}

          {activeMenu === 'event' && (
            <EventView
              events={events}
              onAddEvent={handleAddEvent}
              onChangeStatus={handleChangeEventStatus}
            />
          )}

          {activeMenu === 'krisis' && (
            <KrisisView
              issues={crises}
              onAddIssue={handleAddIssue}
              onUpdateStatus={handleUpdateCrisisStatus}
            />
          )}
        </main>
      </div>
    </div>
  );
}
