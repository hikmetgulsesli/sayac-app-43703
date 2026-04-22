interface ZeroStateProps {
  onIncrement: () => void;
}

export function ZeroState({ onIncrement }: ZeroStateProps) {
  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-12 mt-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-on-surface font-headline font-semibold text-2xl tracking-tight">
          Yeni Bir Oturum
        </h1>
        <p className="text-secondary font-body text-base">
          Saymaya başlamak için dokunun.
        </p>
      </div>

      {/* Circle Counter */}
      <div className="relative flex flex-col items-center justify-center w-full aspect-square max-w-[320px] bg-surface-container-lowest rounded-full shadow-[0_20px_40px_rgba(0,74,198,0.06)] border border-outline-variant/10 group cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]">
        <div
          className="text-[8rem] md:text-[10rem] font-display font-extrabold text-primary-fixed-dim leading-none tracking-tighter select-none animate-pulse-soft"
          aria-label="Sayaç sıfırlandı"
        >
          0
        </div>
        <div className="absolute bottom-12 text-primary font-label text-xs uppercase tracking-[0.2em] opacity-60">
          Sıfırlandı
        </div>
        {/* Interaction overlay */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 rounded-full transition-colors duration-300" />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 w-full justify-center mt-4">
        <button
          aria-label="Sayaç değerini bir azalt"
          disabled
          className="w-16 h-16 rounded-full bg-surface-container-low text-outline flex items-center justify-center cursor-not-allowed opacity-50 transition-all"
        >
          <span className="material-symbols-outlined text-3xl">remove</span>
        </button>

        <button
          onClick={onIncrement}
          aria-label="Sayaç değerini bir artır"
          className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0_15px_30px_rgba(0,74,198,0.2)] flex items-center justify-center hover:shadow-[0_20px_40px_rgba(0,74,198,0.3)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            add
          </span>
        </button>
      </div>
    </div>
  );
}
