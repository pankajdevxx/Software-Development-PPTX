import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import { fadeUpItem, staggerContainer } from '../utils/motion';

interface Slide1HeroProps {
  onNext: () => void;
}

const SUBTITLE_TEXT = 'Design • Code • Test • Deploy • Scale';
const PILLARS = ['Design', 'Code', 'Test', 'Deploy', 'Scale'];

export const Slide1Hero: React.FC<Slide1HeroProps> = ({ onNext }) => {
  const [typedCount, setTypedCount] = useState(0);
  const [activeVerbIndex, setActiveVerbIndex] = useState(0);

  useEffect(() => {
    setTypedCount(0);
    const timer = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= SUBTITLE_TEXT.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 36);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typedCount < SUBTITLE_TEXT.length) return;
    const cycle = setInterval(() => {
      setActiveVerbIndex((i) => (i + 1) % PILLARS.length);
    }, 1400);
    return () => clearInterval(cycle);
  }, [typedCount]);

  const isTypingDone = typedCount >= SUBTITLE_TEXT.length;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-center items-center relative px-4 sm:px-8"
    >
      {/* Decorative orbiting cyber telemetry rings behind hero card */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] rounded-full border border-cyan-400/10 border-dashed"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-violet-500/15"
        />
      </div>

      {/* Main Hero Glass Stage */}
      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        {/* Top Glowing System Tag */}
        <motion.div
          variants={fadeUpItem}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-cyan-400/30 mb-5 shadow-[0_0_25px_rgba(34,211,238,0.18)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300 font-semibold">
            Interactive Tech Keynote • 2026
          </span>
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
        </motion.div>

        {/* Main Hero Title */}
        <motion.h1
          variants={fadeUpItem}
          className="font-display font-bold tracking-tight leading-[1.08] text-[clamp(2.25rem,4.8vw,4.35rem)] text-white mb-4"
        >
          Software Development:{' '}
          <span className="block sm:inline bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent animate-gradient-shimmer drop-shadow-[0_0_30px_rgba(34,211,238,0.28)]">
            Engineering the Future
          </span>
        </motion.h1>

        {/* Animated Typing Subtitle */}
        <motion.div
          variants={fadeUpItem}
          className="glass-panel rounded-2xl px-5 py-3 border border-white/15 mb-6 min-h-[54px] flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
        >
          <Terminal className="w-4 h-4 text-cyan-400 mr-3 shrink-0" />
          {!isTypingDone ? (
            <p className="font-mono text-sm sm:text-lg md:text-xl text-cyan-200 tracking-wide">
              {SUBTITLE_TEXT.slice(0, typedCount)}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                className="inline-block w-2 h-5 ml-1 align-middle bg-cyan-400"
              />
            </p>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-sm sm:text-lg md:text-xl">
              {PILLARS.map((verb, idx) => {
                const active = idx === activeVerbIndex;
                return (
                  <React.Fragment key={verb}>
                    <motion.span
                      animate={{
                        scale: active ? 1.08 : 1,
                        color: active ? '#67e8f9' : '#cbd5e1',
                        textShadow: active ? '0 0 16px rgba(34,211,238,0.75)' : 'none',
                      }}
                      transition={{ duration: 0.25 }}
                      className="font-semibold transition-colors"
                    >
                      {verb}
                    </motion.span>
                    {idx < PILLARS.length - 1 && (
                      <span className="text-violet-400/80 select-none">•</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Presenter Tag + Live Status Badge */}
        <motion.div
          variants={fadeUpItem}
          className="glass-panel glass-card-hover rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-center gap-4 border border-cyan-400/25 mb-7"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/30 via-violet-500/30 to-fuchsia-500/30 border border-cyan-300/40 flex items-center justify-center font-display font-bold text-cyan-200 text-sm shadow-[0_0_20px_rgba(34,211,238,0.22)]">
              PKP
            </div>
            <div className="text-left">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                Presented by
              </div>
              <div className="text-base sm:text-lg font-display font-semibold text-white tracking-wide">
                Pankaj Kumar Patwa
              </div>
            </div>
          </div>

          <div className="h-7 w-px bg-white/10 hidden sm:block" />

          {/* Glowing Live-Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 shadow-[0_0_20px_rgba(16,185,129,0.25)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-85" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              Live Session
            </span>
          </div>
        </motion.div>

        {/* Floating Mini Feature Pills & Start Action */}
        <motion.div
          variants={fadeUpItem}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Live Code & Architecture</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300">
            <Layers className="w-3.5 h-3.5 text-violet-400" />
            <span>Interactive Pipelines</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>Full-Stack & Cloud</span>
          </div>

          <motion.button
            type="button"
            onClick={onNext}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm shadow-[0_0_28px_rgba(34,211,238,0.4)] hover:shadow-[0_0_36px_rgba(168,85,247,0.55)] transition-shadow cursor-pointer"
          >
            <span>Start Deck</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};
