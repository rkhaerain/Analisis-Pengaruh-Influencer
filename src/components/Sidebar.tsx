import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  Home,
  X,
} from 'lucide-react';
import { NavMenuKey } from '../types/humas';

interface SidebarProps {
  activeMenu: NavMenuKey;
  onSelectMenu: (menu: NavMenuKey) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const MENU_ITEMS: {
  key: NavMenuKey;
  label: string;
  description: string;
  icon: typeof Home;
}[] = [
  {
    key: 'home',
    label: 'Home',
    description: 'Ringkasan tim humas',
    icon: Home,
  },
  {
    key: 'kol',
    label: 'KOL',
    description: 'Analisis pengaruh influencer',
    icon: BarChart3,
  },
  {
    key: 'event',
    label: 'Event',
    description: 'Agenda & acara media',
    icon: CalendarDays,
  },
  {
    key: 'krisis',
    label: 'Krisis',
    description: 'Pemantauan isu strategis',
    icon: AlertTriangle,
  },
];

export default function Sidebar({
  activeMenu,
  onSelectMenu,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleNavClick = (key: NavMenuKey) => {
    onSelectMenu(key);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Navigasi utama"
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              H
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              HumasHub
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Tutup menu samping"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 px-3 py-5">
          <p className="px-3 pb-2 text-xs font-semibold text-slate-400">
            Menu Utama
          </p>
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-400 group-hover:text-slate-700'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-sm leading-tight whitespace-nowrap ${
                      isActive ? 'font-semibold text-blue-700' : 'font-medium'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="truncate text-xs text-slate-400 mt-0.5">
                    {item.description}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom Workspace Info */}
        <div className="border-t border-slate-200 px-5 py-4">
          <div className="text-xs font-medium text-slate-700">
            Divisi Komunikasi &amp; Humas
          </div>
          <div className="mt-0.5 text-xs text-slate-400">
            Ruang Kerja Tim Kampanye
          </div>
        </div>
      </aside>
    </>
  );
}
