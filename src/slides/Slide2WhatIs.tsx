import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Lightbulb, Sparkles, Workflow } from 'lucide-react';
import { MacCodeWindow } from '../components/MacCodeWindow';
import { fadeUpItem, scaleInItem, staggerContainer } from '../utils/motion';

const PILLARS = [
  {
    id: 'problem',
    title: 'Problem Solving',
    badge: '01 / DECOMPOSITION',
    icon: Lightbulb,
    accent: 'cyan',
    gradient: 'from-cyan-500/20 to-sky-500/10',
    borderGlow: 'border-cyan-400/35 shadow-[0_0_30px_rgba(34,211,238,0.16)]',
    iconColor: 'text-cyan-300',
    description:
      'Breaking ambiguous real-world challenges into clear algorithms, efficient data structures, and deterministic edge-case handling.',
    tags: ['Algorithms', 'Abstraction', 'Complexity'],
  },
  {
    id: 'logic',
    title: 'System Logic',
    badge: '02 / ARCHITECTURE',
    icon: Cpu,
    accent: 'violet',
    gradient: 'from-violet-500/20 to-fuchsia-500/10',
    borderGlow: 'border-violet-400/35 shadow-[0_0_30px_rgba(168,85,247,0.18)]',
    iconColor: 'text-violet-300',
    description:
      'Designing resilient state transitions, modular APIs, security boundaries, and scalable data models that hold up under real traffic.',
    tags: ['APIs', 'Data Flow', 'Fault Tolerance'],
  },
  {
    id: 'ux',
    title: 'User Experience',
    badge: '03 / HUMAN IMPACT',
    icon: Sparkles,
    accent: 'emerald',
    gradient: 'from-emerald-500/20 to-teal-500/10',
    borderGlow: 'border-emerald-400/35 shadow-[0_0_30px_rgba(16,185,129,0.16)]',
    iconColor: 'text-emerald-300',
    description:
      'Transforming complex computation into intuitive, accessible, sub-100ms interfaces that empower people effortlessly.',
    tags: ['Accessibility', 'Speed', 'Clarity'],
  },
];

const PSEUDO_CODE = `// The Core Software Engineering Loop
while(problem) { buildSolution(); }

async function buildSolution() {
  const spec = analyzeConstraints(userNeed);
  const system = designLogic(spec);
  return shipWithGreatUX(system);
}`;

export const Slide2WhatIs: React.FC = () => {
  const [activeCard, setActiveCard] = useState<string>('problem');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-between py-2 px-2 sm:px-4 gap-3"
    >
      {/* Slide Header */}
      <motion.div variants={fadeUpItem} className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-widest text-cyan-300 mb-2">
            <Workflow className="w-3 h-3" />
            Core Foundations
          </span>
          <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.55rem)] leading-tight text-white">
            What is{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Software Development?
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md sm:text-right">
          The disciplined craft of turning human problems into reliable, maintainable, and delightful digital systems.
        </p>
      </motion.div>

      {/* 3-Card Pillar Layout */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4"
      >
        {PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          const isSelected = activeCard === pillar.id;
          return (
            <motion.div
              key={pillar.id}
              variants={scaleInItem}
              onMouseEnter={() => setActiveCard(pillar.id)}
              onClick={() => setActiveCard(pillar.id)}
              className={`glass-panel glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                isSelected ? pillar.borderGlow : 'border-white/10'
              }`}
            >
              {/* Subtle top gradient aura */}
              <div
                className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${pillar.gradient} pointer-events-none opacity-80`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10.5px] tracking-wider text-slate-400">
                    {pillar.badge}
                  </span>
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3 + index * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-9 h-9 rounded-xl bg-slate-900/80 border border-white/15 flex items-center justify-center ${pillar.iconColor}`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-white/10">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[10.5px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom Row: Animated Pseudo-Code Block + Engineering Equation */}
      <motion.div
        variants={fadeUpItem}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
      >
        <div className="lg:col-span-7">
          <MacCodeWindow
            title="engineering_loop.ts"
            language="typescript"
            code={PSEUDO_CODE}
            typingSpeedMs={16}
            charsPerTick={2}
            compact
            className="h-full"
          />
        </div>

        <div className="lg:col-span-5 glass-panel rounded-2xl p-4 flex flex-col justify-center gap-3 border border-white/10">
          <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
            Execution Equation
          </div>
          <div className="flex items-center justify-between gap-2 text-center">
            <div className="flex-1 rounded-xl bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-2.5">
              <div className="text-[10px] font-mono text-cyan-300">INPUT</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">Real Problem</div>
            </div>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-cyan-400 font-mono font-bold"
            >
              →
            </motion.span>
            <div className="flex-1 rounded-xl bg-violet-500/10 border border-violet-400/25 px-2.5 py-2.5">
              <div className="text-[10px] font-mono text-violet-300">ENGINE</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">Logic + Code</div>
            </div>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              className="text-emerald-400 font-mono font-bold"
            >
              →
            </motion.span>
            <div className="flex-1 rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-2.5">
              <div className="text-[10px] font-mono text-emerald-300">OUTCOME</div>
              <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">User Value</div>
            </div>
          </div>
          <p className="text-[11.5px] text-slate-400 leading-snug">
            Great engineering balances <span className="text-cyan-300 font-medium">clean architecture</span>,{' '}
            <span className="text-violet-300 font-medium">automated quality</span>, and{' '}
            <span className="text-emerald-300 font-medium">continuous iteration</span>.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
