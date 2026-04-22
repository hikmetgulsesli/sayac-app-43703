import { MAX_VALUE } from '@/types';

interface CounterControlsProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export function CounterControls({ value, onIncrement, onDecrement, onReset }: CounterControlsProps) {
  const isMaxReached = value >= MAX_VALUE;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Arttır */}
      <button
        onClick={onIncrement}
        disabled={isMaxReached}
        aria-label="Sayaç değerini bir artır"
        className={`
          w-full rounded-2xl py-5 px-8 flex items-center justify-center gap-3
          transition-transform duration-200 shadow-sm border-0 group relative overflow-hidden
          ${isMaxReached
            ? 'bg-surface-variant/50 text-outline cursor-not-allowed opacity-40'
            : 'bg-gradient-to-br from-primary to-primary-container text-on-primary hover:scale-95 hover:shadow-md'
          }
        `}
      >
        <span className="material-symbols-outlined text-[2rem] font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
          add
        </span>
        <span className="font-label font-bold uppercase tracking-widest text-lg">Arttır</span>
      </button>

      {/* Azalt ve Sıfırla */}
      <div className="flex gap-4 w-full">
        <button
          onClick={onDecrement}
          aria-label="Sayaç değerini bir azalt"
          className="
            flex-1 bg-surface-container-high text-on-secondary-container rounded-2xl py-4
            flex items-center justify-center gap-2 hover:scale-95
            transition-transform duration-200 border-0 cursor-pointer
          "
        >
          <span className="material-symbols-outlined text-xl">remove</span>
          <span className="font-label font-bold uppercase tracking-widest text-sm">Azalt</span>
        </button>

        <button
          onClick={onReset}
          aria-label="Sayaç değerini sıfırla"
          className="
            flex-1 bg-transparent text-primary rounded-2xl py-4
            flex items-center justify-center gap-2 hover:scale-95
            transition-transform duration-200 border border-outline-variant/30 cursor-pointer
          "
        >
          <span className="material-symbols-outlined text-xl">refresh</span>
          <span className="font-label font-bold uppercase tracking-widest text-sm">Sıfırla</span>
        </button>
      </div>
    </div>
  );
}
