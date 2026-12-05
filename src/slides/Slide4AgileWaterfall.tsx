import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2, RefreshCw, Layers } from 'lucide-react';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const SPRINT_NODES = [
  { label: 'Plan', angle: 0, color: 'text-cyan-300 border-cyan-400/40 bg-cyan-500/15' },
  { label: 'Build', angle: 90, color: 'text-sky-300 border-sky-400/40 bg-sky-500/15' },
  { label: 'Test', angle: 180, color: 'text-violet-300 border-violet-400/40 bg-violet-500/15' },
  { label: 'Ship', angle: 270, color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/15' },
];

const WATERFALL_BLOCKS = [
  { step: '01', name: 'Requirements', desc: 'Fixed upfront specification', indent: 'ml-0', color: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200' },
  { step: '02', name: 'System Design', desc: 'Complete architecture locked', indent: 'ml-4 sm:ml-7', color: 'border-sky-400/35 bg-sky-500/10 text-sky-200' },
  { step: '03', name: 'Implementation', desc: 'Sequential code build', indent: 'ml-8 sm:ml-14', color: 'border-violet-400/35 bg-violet-500/10 text-violet-200' },
  { step: '04', name: 'Verification', desc: 'Full QA phase after build', indent: 'ml-12 sm:ml-21', color: 'border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200' },
  { step: '05', name: 'Deployment', desc: 'Single final release gate', indent: 'ml-16 sm:ml-28', color: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200' },
];

export const Slide4AgileWaterfall: React.FC = () => {
  const [agileMode, setAgileMode] = useState<'scrum' | 'kanban'>('scrum');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-between py-2 px-2 sm:px-4 gap-3"
    >
      {/* Header */}
      <motion.div variants={fadeUpItem} className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-widest text-cyan-300 mb-1.5">
            Delivery Methodologies
          </span>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.45rem)] leading-tight text-white">
            <span className="text-cyan-300">Agile</span> vs.{' '}
            <span className="text-violet-400">Waterfall</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md sm:text-right">
          Continuous iterative feedback loops contrasted against structured sequential phase gates.
        </p>
      </motion.div>

      {/* Split-Screen Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        {/* LEFT: AGILE (Scrum / Kanban) */}
        <motion.div
          variants={fadeUpItem}
          className="glass-panel rounded-2xl p-4 sm:p-5 border border-cyan-400/25 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-cyan-400" />
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  Agile Methodology
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Iterative cycles • Fast user feedback
              </p>
            </div>

            {/* Scrum / Kanban Interactive Switch */}
            <div className="flex items-center p-0.5 rounded-xl bg-slate-900/90 border border-white/10 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setAgileMode('scrum')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  agileMode === 'scrum'
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Scrum
              </button>
              <button
                type="button"
                onClick={() => setAgileMode('kanban')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  agileMode === 'kanban'
                    ? 'bg-violet-500/25 text-violet-200 border border-violet-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Kanban
              </button>
            </div>
          </div>

          {/* Moving Sprint Cycle Rings */}
          <div className="relative flex items-center justify-center my-2 h-[185px] sm:h-[200px]">
            {/* Outer rotating dashed ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: agileMode === 'scrum' ? 14 : 9, repeat: Infinity, ease: 'linear' }}
              className="w-[172px] h-[172px] sm:w-[186px] sm:h-[186px] rounded-full border-2 border-dashed border-cyan-400/45 flex items-center justify-center relative"
            >
              {/* Orbiting glow marker */}
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
            </motion.div>

            {/* Inner counter-rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[118px] h-[118px] sm:w-[128px] sm:h-[128px] rounded-full border-2 border-violet-400/40 border-t-emerald-400 border-r-cyan-400"
            />

            {/* Center Core */}
            <div className="absolute w-[84px] h-[84px] rounded-full bg-slate-900/90 border border-cyan-400/35 flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(34,211,238,0.2)]">
              <span className="font-mono text-[10px] text-cyan-300 uppercase">
                {agileMode === 'scrum' ? '2-Wk' : 'WIP'}
              </span>
              <span className="font-display font-bold text-xs text-white">
                {agileMode === 'scrum' ? 'SPRINT' : 'FLOW'}
              </span>
            </div>

            {/* 4 Phase Pills positioned cleanly at N/E/S/W */}
            {SPRINT_NODES.map((node, i) => {
              const positions = [
                '-top-1 left-1/2 -translate-x-1/2',
                'right-4 sm:right-10 top-1/2 -translate-y-1/2',
                '-bottom-1 left-1/2 -translate-x-1/2',
                'left-4 sm:left-10 top-1/2 -translate-y-1/2',
              ];
              return (
                <motion.div
                  key={node.label}
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.2, delay: i * 0.5, repeat: Infinity }}
                  className={`absolute ${positions[i]} px-2.5 py-1 rounded-full border font-mono text-[11px] font-semibold backdrop-blur-md ${node.color}`}
                >
                  {node.label}
                </motion.div>
              );
            })}
          </div>

          {/* Agile Points */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Continuous Releases</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Embraces Scope Change</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{agileMode === 'scrum' ? 'Daily Standups & Retro' : 'WIP Limits & Flow'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Early User Validation</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: WATERFALL (Sequential Cascading Blocks) */}
        <motion.div
          variants={fadeUpItem}
          className="glass-panel rounded-2xl p-4 sm:p-5 border border-violet-400/25 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-violet-400" />
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  Waterfall Methodology
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Linear phase gates • Predictable milestones
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-400/30 font-mono text-[11px] text-violet-300">
              Sequential
            </span>
          </div>

          {/* Sequential Cascading Blocks */}
          <div className="my-2 flex flex-col justify-center gap-1.5">
            {WATERFALL_BLOCKS.map((block, idx) => (
              <motion.div
                key={block.step}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + idx * 0.14, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className={`${block.indent} flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border ${block.color} backdrop-blur-md`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[10.5px] font-bold opacity-80">
                    {block.step}
                  </span>
                  <span className="font-display font-semibold text-xs sm:text-[13px] truncate">
                    {block.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline text-[11px] text-slate-300/85">
                    {block.desc}
                  </span>
                  {idx < WATERFALL_BLOCKS.length - 1 && (
                    <motion.span
                      animate={{ y: [0, 3, 0], opacity: [0.45, 1, 0.45] }}
                      transition={{ duration: 1.5, delay: idx * 0.25, repeat: Infinity }}
                    >
                      <ArrowDown className="w-3.5 h-3.5 opacity-80" />
                    </motion.span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Waterfall Points */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Fixed Budget & Timeline</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Deep Upfront Docs</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Strict Phase Sign-offs</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>Ideal for Regulated Specs</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Summary Strip */}
      <motion.div
        variants={fadeUpItem}
        className="glass-panel rounded-xl px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono border border-white/10"
      >
        <span className="text-cyan-300">
          Agile Fit: <span className="text-slate-300 font-sans">SaaS, AI apps & evolving startups</span>
        </span>
        <span className="text-slate-600 hidden sm:inline">|</span>
        <span className="text-violet-300">
          Waterfall Fit: <span className="text-slate-300 font-sans">Medical, aerospace & fixed compliance contracts</span>
        </span>
      </motion.div>
    </motion.div>
  );
};
