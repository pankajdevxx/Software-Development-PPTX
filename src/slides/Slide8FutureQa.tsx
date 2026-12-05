import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Boxes, Globe, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { fadeUpItem, scaleInItem, staggerContainer } from '../utils/motion';

interface Slide8FutureQaProps {
  onRestart: () => void;
}

const FUTURE_TRENDS = [
  {
    title: 'AI-Assisted Coding',
    badge: 'AUGMENTED DEV',
    icon: Bot,
    color: 'text-cyan-300',
    glow: 'border-cyan-400/35 shadow-[0_0_28px_rgba(34,211,238,0.16)]',
    gradient: 'from-cyan-500/20 to-sky-500/5',
    summary:
      'Agentic copilots synthesize boilerplate, generate unit tests, detect security bugs, and accelerate engineering velocity.',
    metric: '2x–4x Faster Iteration',
  },
  {
    title: 'Cloud-Native Microservices',
    badge: 'ELASTIC SCALE',
    icon: Boxes,
    color: 'text-violet-300',
    glow: 'border-violet-400/35 shadow-[0_0_28px_rgba(168,85,247,0.18)]',
    gradient: 'from-violet-500/20 to-fuchsia-500/5',
    summary:
      'Decoupled containers, event-driven meshes, and Kubernetes orchestration deliver zero-downtime resilience at global scale.',
    metric: '99.99% Availability',
  },
  {
    title: 'Edge Computing',
    badge: 'ULTRA-LOW LATENCY',
    icon: Globe,
    color: 'text-emerald-300',
    glow: 'border-emerald-400/35 shadow-[0_0_28px_rgba(16,185,129,0.16)]',
    gradient: 'from-emerald-500/20 to-teal-500/5',
    summary:
      'Running serverless APIs, WebAssembly, and AI inference nodes milliseconds away from users across distributed edge POPs.',
    metric: '< 20ms Global Response',
  },
];

export const Slide8FutureQa: React.FC<Slide8FutureQaProps> = ({ onRestart }) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-between py-2 px-2 sm:px-4 gap-3.5"
    >
      {/* Header */}
      <motion.div variants={fadeUpItem} className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-400/30 font-mono text-[11px] uppercase tracking-widest text-fuchsia-300 mb-1.5">
            <Zap className="w-3 h-3" />
            Next Frontier
          </span>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.45rem)] leading-tight text-white">
            Future of{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              Software Development
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 font-mono">
          Autonomous • Distributed • Edge-First
        </p>
      </motion.div>

      {/* 3 Futuristic Trend Cards */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4"
      >
        {FUTURE_TRENDS.map((trend, idx) => {
          const Icon = trend.icon;
          return (
            <motion.div
              key={trend.title}
              variants={scaleInItem}
              className={`glass-panel glass-card-hover rounded-2xl p-4 sm:p-5 border ${trend.glow} relative overflow-hidden flex flex-col justify-between`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${trend.gradient} pointer-events-none`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10.5px] tracking-wider text-slate-400">
                    {trend.badge}
                  </span>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.2 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-10 h-10 rounded-xl bg-slate-900/90 border border-white/15 flex items-center justify-center ${trend.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {trend.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  {trend.summary}
                </p>
              </div>

              <div className="relative z-10 mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
                <span className="text-slate-400">Impact</span>
                <span className={trend.color}>{trend.metric}</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bold Animated Thank You & Q&A Closing Banner */}
      <motion.div
        variants={fadeUpItem}
        className="glass-panel rounded-2xl p-5 sm:p-6 border border-cyan-400/35 relative overflow-hidden shadow-[0_0_45px_rgba(34,211,238,0.16)]"
      >
        {/* Ambient animated gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/12 via-violet-500/15 to-emerald-500/12 animate-gradient-shimmer pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                Open Floor • Interactive Discussion
              </span>
            </div>

            <motion.h3
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="font-display font-bold text-[clamp(1.85rem,3.6vw,3rem)] leading-none tracking-tight bg-gradient-to-r from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent"
            >
              Thank You &amp; Q&amp;A
            </motion.h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>
                Presented by <strong className="text-white">Pankaj Kumar Patwa</strong>
              </span>
            </p>
          </div>

          <motion.button
            type="button"
            onClick={onRestart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/25 to-violet-500/25 hover:from-cyan-500/40 hover:to-violet-500/40 border border-cyan-400/45 text-cyan-100 font-mono text-xs font-semibold shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4 text-cyan-300" />
            <span>Restart Presentation</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
