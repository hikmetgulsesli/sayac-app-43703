import { TabId } from './MobileBottomNav';

interface DesktopNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function DesktopNav({ activeTab, onTabChange }: DesktopNavProps) {
  return (
    <header className="hidden md:flex justify-between items-center px-6 py-4 w-full max-w-screen-xl mx-auto bg-surface-bright/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-on-surface font-headline tracking-tight">
          Sayaç
        </span>
      </div>

      <nav className="flex items-center gap-6" aria-label="Masaüstü navigasyon">
        <button
          onClick={() => onTabChange('sayac')}
          aria-current={activeTab === 'sayac' ? 'page' : undefined}
          className={`
            font-label font-medium uppercase tracking-widest text-sm transition-colors px-4 py-2 rounded-lg
            ${activeTab === 'sayac'
              ? 'text-primary font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }
          `}
        >
          Sayaç
        </button>
        <button
          onClick={() => onTabChange('gecmis')}
          aria-current={activeTab === 'gecmis' ? 'page' : undefined}
          className={`
            font-label font-medium uppercase tracking-widest text-sm transition-colors px-4 py-2 rounded-lg
            ${activeTab === 'gecmis'
              ? 'text-primary font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }
          `}
        >
          Geçmiş
        </button>
        <button
          onClick={() => onTabChange('ayarlar')}
          aria-current={activeTab === 'ayarlar' ? 'page' : undefined}
          className={`
            font-label font-medium uppercase tracking-widest text-sm transition-colors px-4 py-2 rounded-lg
            ${activeTab === 'ayarlar'
              ? 'text-primary font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }
          `}
        >
          Ayarlar
        </button>
      </nav>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onTabChange('ayarlar')}
          aria-label="Ayarlar"
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-surface-container transition-colors rounded-full flex items-center justify-center group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:rotate-45 transition-transform duration-300">
            settings
          </span>
        </button>
        <button
          onClick={() => onTabChange('gecmis')}
          aria-label="Geçmiş"
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-surface-container transition-colors rounded-full flex items-center justify-center group"
        >
          <span className="material-symbols-outlined text-2xl group-hover:-rotate-12 transition-transform duration-300">
            history
          </span>
        </button>
      </div>
    </header>
  );
}
