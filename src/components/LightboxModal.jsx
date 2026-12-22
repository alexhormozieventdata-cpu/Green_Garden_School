import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (currentIndex === null || currentIndex === undefined) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || currentIndex === undefined || !items[currentIndex]) {
    return null;
  }

  const item = items[currentIndex];

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="animate-scale-in relative max-w-4xl w-full bg-[#1C231F] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[72vh] w-auto object-contain"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-[#0B3B2A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#FFD84D]">
              {item.category}
            </span>
            <h3 className="font-serif text-lg font-bold">{item.title}</h3>
            {item.caption && (
              <p className="text-xs sm:text-sm text-white/80 mt-0.5">{item.caption}</p>
            )}
          </div>
          <span className="text-xs text-white/70 shrink-0">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
