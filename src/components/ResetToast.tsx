import { useEffect, useState } from 'react';

interface ResetToastProps {
  show: boolean;
}

export function ResetToast({ show }: ResetToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-full max-w-sm px-4 animate-slide-down"
    >
      <div className="bg-success-container text-on-success-container rounded-xl shadow-[0_10px_30px_rgba(16,185,129,0.15)] flex items-center p-4 gap-3 border border-success-container/50 backdrop-blur-md">
        <div className="bg-white/50 rounded-full p-1.5 flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
        </div>
        <span className="font-body font-medium text-sm">Sayaç başarıyla sıfırlandı.</span>
      </div>
    </div>
  );
}
