import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { SLIDES_META } from '../types/presentation';

interface TopProgressHudProps {
  currentSlide: number;
  totalSlides: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const TopProgressHud: React.FC<TopProgressHudProps> = ({
  currentSlide,
  totalSlides,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
  const meta = SLIDES_META[currentSlide];

  return (
    <header className="relative z-30 w-full shrink-0">
      {/* Animated Top Neon Progress Bar */}
      <div className="w-full h-[3px] bg-white/5 relative overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 relative"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ type: 'spring', stiffness: 160, damping: 24 }}
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee,0_0_24px_#22d3ee]" />
        </motion.div>
      </div>

      {/* Compact Glass Header HUD */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-2.5 pb-1 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500/25 to-violet-600/30 border border-cyan-400/30 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
              DEV://2026
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:inline-block text-xs text-slate-400 font-medium">
              Software Development Keynote
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-cyan-300 font-semibold">{meta.tag}</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10.5px] font-mono text-slate-400">
            <span>←</span>
            <span>→</span>
            <span>Space</span>
            <span className="text-slate-600">•</span>
            <span>F Fullscreen</span>
          </div>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl glass-panel text-xs font-medium text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-all cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
