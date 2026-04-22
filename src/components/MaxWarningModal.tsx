import { useEffect, useRef } from 'react';

interface MaxWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MaxWarningModal({ isOpen, onClose }: MaxWarningModalProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => buttonRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="max-warning-title"
      aria-describedby="max-warning-desc"
      className="fixed inset-0 z-[60] flex items-center justify-center px-4 sm:px-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-inverse-surface/30 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-surface-bright/90 backdrop-blur-[24px] w-full max-w-[420px] rounded-[2rem] p-8 md:p-10 flex flex-col items-center text-center shadow-[0_40px_80px_rgba(0,74,198,0.12)] border border-white/40 ring-1 ring-black/5">
        {/* Warning Icon */}
        <div className="w-20 h-20 rounded-2xl bg-tertiary-fixed flex items-center justify-center mb-6 shadow-inner">
          <span className="material-symbols-outlined text-5xl text-on-tertiary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
            warning
          </span>
        </div>

        <h3 id="max-warning-title" className="text-2xl font-bold text-on-surface mb-3 font-headline tracking-tight">
          Maksimum değere ulaştınız.
        </h3>

        <p id="max-warning-desc" className="text-on-surface-variant font-body mb-8 text-base leading-relaxed max-w-[280px]">
          Bu sayaç için belirlenen üst sınıra geldiniz. Daha fazla artırma işlemi yapılamaz.
        </p>

        <button
          ref={buttonRef}
          onClick={onClose}
          className="w-full py-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold uppercase tracking-[0.05em] text-sm hover:opacity-90 active:scale-[0.98] transition-all shadow-md cursor-pointer"
        >
          Tamam
        </button>
      </div>
    </div>
  );
}
