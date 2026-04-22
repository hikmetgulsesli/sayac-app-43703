export type TabId = 'sayac' | 'gecmis' | 'ayarlar';

interface MobileBottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function MobileBottomNav({ activeTab, onTabChange }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobil navigasyon"
      className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t-0 rounded-t-3xl shadow-[-20px_40px_rgba(0,74,198,0.06)]"
    >
      <div className="flex justify-around items-center px-4 pb-6 pt-2">
        {/* Sayaç Tab */}
        <button
          onClick={() => onTabChange('sayac')}
          aria-label="Sayaç"
          aria-current={activeTab === 'sayac' ? 'page' : undefined}
          className={`
            flex flex-col items-center justify-center rounded-2xl px-6 py-2 transition-transform duration-150
            ${activeTab === 'sayac'
              ? 'bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-300 scale-95'
              : 'text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-300'
            }
          `}
        >
          <span
            className="material-symbols-outlined mb-1"
            style={{ fontVariationSettings: activeTab === 'sayac' ? "'FILL' 1" : "'FILL' 0" }}
          >
            calculate
          </span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest">Sayaç</span>
        </button>

        {/* Geçmiş Tab */}
        <button
          onClick={() => onTabChange('gecmis')}
          aria-label="Geçmiş"
          aria-current={activeTab === 'gecmis' ? 'page' : undefined}
          className={`
            flex flex-col items-center justify-center rounded-2xl px-6 py-2 transition-colors
            ${activeTab === 'gecmis'
              ? 'bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-300'
              : 'text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-300'
            }
          `}
        >
          <span
            className="material-symbols-outlined mb-1"
            style={{ fontVariationSettings: activeTab === 'gecmis' ? "'FILL' 1" : "'FILL' 0" }}
          >
            history
          </span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest">Geçmiş</span>
        </button>

        {/* Ayarlar Tab */}
        <button
          onClick={() => onTabChange('ayarlar')}
          aria-label="Ayarlar"
          aria-current={activeTab === 'ayarlar' ? 'page' : undefined}
          className={`
            flex flex-col items-center justify-center rounded-2xl px-6 py-2 transition-colors
            ${activeTab === 'ayarlar'
              ? 'bg-blue-50 dark:bg-blue-900/30 text-[#2563EB] dark:text-blue-300'
              : 'text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-300'
            }
          `}
        >
          <span
            className="material-symbols-outlined mb-1"
            style={{ fontVariationSettings: activeTab === 'ayarlar' ? "'FILL' 1" : "'FILL' 0" }}
          >
            settings
          </span>
          <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest">Ayarlar</span>
        </button>
      </div>
    </nav>
  );
}
