import { useState } from 'react';
import { useCounter } from '@/hooks/useCounter';
import { CounterDisplay } from '@/components/CounterDisplay';
import { CounterControls } from '@/components/CounterControls';
import { MobileBottomNav, TabId } from '@/components/MobileBottomNav';
import { DesktopNav } from '@/components/DesktopNav';
import { MaxWarningModal } from '@/components/MaxWarningModal';
import { ZeroState } from '@/components/ZeroState';
import { ResetToast } from '@/components/ResetToast';

function App() {
  const { value, lastAction, increment, decrement, reset, isMaxReached } = useCounter();
  const [activeTab, setActiveTab] = useState<TabId>('sayac');
  const [showMaxModal, setShowMaxModal] = useState(false);
  const [prevLastAction, setPrevLastAction] = useState(lastAction);

  // Show max modal when incrementing at max
  const handleIncrement = () => {
    if (isMaxReached) {
      setShowMaxModal(true);
      return;
    }
    increment();
  };

  // Track reset action for toast
  if (lastAction === 'reset' && prevLastAction !== 'reset') {
    setPrevLastAction('reset');
  }
  const showResetToast = lastAction === 'reset';

  const isZero = value === 0;

  const showCounterPage = activeTab === 'sayac';

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body antialiased">
      {/* Desktop Nav */}
      <DesktopNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Mobile Header */}
      <header className="md:hidden flex justify-between items-center px-6 py-4 w-full bg-surface-bright/80 backdrop-blur-xl sticky top-0 z-40">
        <span className="text-xl font-bold text-on-surface font-headline tracking-tight">Sayaç</span>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('gecmis')}
            aria-label="Geçmiş"
            className="p-2 text-secondary hover:text-primary transition-colors rounded-full"
          >
            <span className="material-symbols-outlined text-2xl">history</span>
          </button>
          <button
            onClick={() => setActiveTab('ayarlar')}
            aria-label="Ayarlar"
            className="p-2 text-secondary hover:text-primary transition-colors rounded-full"
          >
            <span className="material-symbols-outlined text-2xl">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 pb-32 md:pb-6 relative z-10">
        {showCounterPage && (
          <>
            {isZero ? (
              <ZeroState onIncrement={handleIncrement} />
            ) : (
              <div className="bg-surface-container-lowest rounded-[2rem] p-12 md:p-16 flex flex-col items-center shadow-[0_20px_40px_rgba(0,74,198,0.06)] max-w-md w-full relative z-20">
                <CounterDisplay value={value} isMaxReached={isMaxReached} />
                <CounterControls
                  value={value}
                  onIncrement={handleIncrement}
                  onDecrement={decrement}
                  onReset={reset}
                />
              </div>
            )}
          </>
        )}

        {activeTab === 'gecmis' && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-on-surface mb-4">Geçmiş</h2>
            <p className="text-secondary">Henüz kayıtlı bir geçmiş bulunmamaktadır.</p>
          </div>
        )}

        {activeTab === 'ayarlar' && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-on-surface mb-4">Ayarlar</h2>
            <p className="text-secondary">Ayarlar sayfası yakında eklenecektir.</p>
          </div>
        )}
      </main>

      {/* Reset Toast */}
      <ResetToast show={showResetToast} />

      {/* Max Warning Modal */}
      <MaxWarningModal isOpen={showMaxModal} onClose={() => setShowMaxModal(false)} />

      {/* Mobile Bottom Nav */}
      <MobileBottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
