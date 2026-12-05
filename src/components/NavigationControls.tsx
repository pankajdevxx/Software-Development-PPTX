import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDES_META } from '../types/presentation';

interface NavigationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onSelectSlide,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <footer className="relative z-30 w-full shrink-0 pb-3 pt-1 px-4 flex items-center justify-center">
      <div className="glass-panel rounded-full px-2.5 py-1.5 flex items-center gap-2 sm:gap-3 shadow-[0_12px_35px_rgba(0,0,0,0.65)]">
        {/* Previous Button */}
        <button
          type="button"
          onClick={onPrev}
          disabled={currentSlide === 0}
          aria-label="Previous slide"
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            currentSlide === 0
              ? 'text-slate-600 cursor-not-allowed opacity-50'
              : 'text-slate-200 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-400/30 cursor-pointer active:scale-95'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Slide Indicator Dots */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-1">
          {SLIDES_META.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className="relative flex items-center justify-center"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {hoveredIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute -top-9 whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-900/95 border border-cyan-400/30 text-[11px] font-mono text-cyan-200 shadow-xl pointer-events-none"
                  >
                    {slide.id}. {slide.shortTitle}
                  </motion.div>
                )}

                <button
                  type="button"
                  onClick={() => onSelectSlide(idx)}
                  aria-label={`Go to slide ${slide.id}: ${slide.shortTitle}`}
                  className="relative py-1.5 px-0.5 cursor-pointer group"
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`block h-2 rounded-full transition-colors ${
                      isActive
                        ? 'w-7 bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.7)]'
                        : 'w-2 bg-slate-600/80 group-hover:bg-cyan-300/70'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Slide Number Pill */}
        <span className="hidden md:inline-block font-mono text-[11px] text-slate-400 px-1.5">
          <span className="text-cyan-300 font-semibold">
            {String(currentSlide + 1).padStart(2, '0')}
          </span>
          /{String(totalSlides).padStart(2, '0')}
        </span>

        {/* Next Button */}
        <button
          type="button"
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next slide"
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            currentSlide === totalSlides - 1
              ? 'text-slate-600 cursor-not-allowed opacity-50'
              : 'text-slate-100 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 hover:border-cyan-300/60 hover:shadow-[0_0_16px_rgba(34,211,238,0.28)] cursor-pointer active:scale-95'
          }`}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
