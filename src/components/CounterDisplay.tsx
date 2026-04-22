import { useEffect, useRef } from 'react';

interface CounterDisplayProps {
  value: number;
  isMaxReached: boolean;
}

export function CounterDisplay({ value, isMaxReached }: CounterDisplayProps) {
  const prevValueRef = useRef(value);
  const numberRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prevValueRef.current !== value && numberRef.current) {
      numberRef.current.classList.remove('scale-pulse');
      // Trigger reflow
      void numberRef.current.offsetWidth;
      numberRef.current.classList.add('scale-pulse');
    }
    prevValueRef.current = value;
  }, [value]);

  const formatted = value.toLocaleString('tr-TR');

  return (
    <div className="text-center mb-12">
      <h1
        ref={numberRef}
        aria-live="polite"
        aria-label={`Sayaç değeri: ${formatted}`}
        className={`
          text-on-surface font-display font-extrabold leading-none tracking-tighter
          scale-pulse
          ${isMaxReached ? 'text-primary' : ''}
        `}
        style={{ fontSize: 'clamp(5rem, 15vw, 7rem)' }}
      >
        {formatted}
      </h1>
      <p className="text-secondary text-lg mt-2 font-body font-medium">
        Toplam Sayı
      </p>
    </div>
  );
}
