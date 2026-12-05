import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Compass,
  FlaskConical,
  MousePointerClick,
  Palette,
  Pause,
  Play,
  Rocket,
  Wrench,
} from 'lucide-react';
import { fadeUpItem, staggerContainer } from '../utils/motion';

interface SdlcStage {
  id: string;
  step: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  ringColor: string;
  bgTint: string;
  keyOutput: string;
  summary: string;
  artifacts: string[];
  tools: string;
}

const SDLC_STAGES: SdlcStage[] = [
  {
    id: 'planning',
    step: '01',
    title: 'Planning',
    icon: Compass,
    color: 'text-cyan-300',
    ringColor: 'border-cyan-400 shadow-[0_0_26px_rgba(34,211,238,0.5)]',
    bgTint: 'from-cyan-500/20 to-sky-500/5',
    keyOutput: 'PRD, System Architecture & Sprint Roadmap',
    summary:
      'Define problem scope, feasibility, user stories, non-functional SLAs, and technical milestones before writing code.',
    artifacts: ['Product Requirements Doc', 'Tech Stack & Risk Plan', 'Timeline & Milestones'],
    tools: 'Linear • Jira • Notion • Miro',
  },
  {
    id: 'design',
    step: '02',
    title: 'UI/UX Design',
    icon: Palette,
    color: 'text-sky-300',
    ringColor: 'border-sky-400 shadow-[0_0_26px_rgba(56,189,248,0.5)]',
    bgTint: 'from-sky-500/20 to-indigo-500/5',
    keyOutput: 'Interactive Prototypes, Design System & DB Schema',
    summary:
      'Craft wireframes, component tokens, user journeys, and ER diagrams to align engineering and experience early.',
    artifacts: ['Figma Wireframes', 'Component Design System', 'API & Schema Contracts'],
    tools: 'Figma • Tailwind Tokens • Excalidraw',
  },
  {
    id: 'development',
    step: '03',
    title: 'Development',
    icon: Code2,
    color: 'text-violet-300',
    ringColor: 'border-violet-400 shadow-[0_0_26px_rgba(168,85,247,0.55)]',
    bgTint: 'from-violet-500/20 to-purple-500/5',
    keyOutput: 'Clean Modular Source Code, APIs & Reviewed PRs',
    summary:
      'Engineers build frontend components, backend microservices, and database migrations using clean version-controlled workflows.',
    artifacts: ['Feature Branches & PRs', 'REST / GraphQL Endpoints', 'Database Migrations'],
    tools: 'React • Python / FastAPI • Git',
  },
  {
    id: 'testing',
    step: '04',
    title: 'Testing',
    icon: FlaskConical,
    color: 'text-fuchsia-300',
    ringColor: 'border-fuchsia-400 shadow-[0_0_26px_rgba(232,121,249,0.5)]',
    bgTint: 'from-fuchsia-500/20 to-pink-500/5',
    keyOutput: 'Verified Unit/E2E Test Suite & Security Audit Report',
    summary:
      'Validate logic, integration contracts, load resilience, and edge cases automatically before reaching production users.',
    artifacts: ['Unit & Integration Suites', 'E2E Browser Checks', 'Vulnerability & Perf Scan'],
    tools: 'Pytest • Vitest • Playwright',
  },
  {
    id: 'deployment',
    step: '05',
    title: 'Deployment',
    icon: Rocket,
    color: 'text-emerald-300',
    ringColor: 'border-emerald-400 shadow-[0_0_26px_rgba(52,211,153,0.55)]',
    bgTint: 'from-emerald-500/20 to-teal-500/5',
    keyOutput: 'Zero-Downtime Production Build & Live Cloud Release',
    summary:
      'CI/CD pipelines bundle artifacts, run final smoke gates, and roll out containers to global cloud edge environments.',
    artifacts: ['Docker Images & Bundles', 'CI/CD Pipeline Sign-off', 'Live Production URL'],
    tools: 'GitHub Actions • Vercel • Render',
  },
  {
    id: 'maintenance',
    step: '06',
    title: 'Maintenance',
    icon: Wrench,
    color: 'text-amber-300',
    ringColor: 'border-amber-400 shadow-[0_0_26px_rgba(251,191,36,0.5)]',
    bgTint: 'from-amber-500/20 to-orange-500/5',
    keyOutput: 'Live Telemetry, SLA Uptime & Iterative Patches',
    summary:
      'Monitor latency, error logs, and user behavior continuously—feeding insights back into the next planning cycle.',
    artifacts: ['Observability Dashboards', 'Hotfixes & Security Patches', 'Performance Tuning'],
    tools: 'Sentry • Grafana • OpenTelemetry',
  },
];

export const Slide3Sdlc: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(false);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SDLC_STAGES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const activeStage = SDLC_STAGES[activeIndex];
  const ActiveIcon = activeStage.icon;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-between py-2 px-2 sm:px-4 gap-4"
    >
      {/* Header */}
      <motion.div variants={fadeUpItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 font-mono text-[11px] uppercase tracking-widest text-violet-300 mb-2">
            Interactive Lifecycle
          </span>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.5rem)] leading-tight text-white">
            SDLC —{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              Software Development Life Cycle
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
            <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
            Click any stage node
          </span>
          <button
            type="button"
            onClick={() => setAutoCycle((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
              autoCycle
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                : 'glass-panel text-slate-300 hover:text-cyan-300 border-white/15'
            }`}
          >
            {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoCycle ? 'Auto-Cycle On' : 'Auto-Cycle'}</span>
          </button>
        </div>
      </motion.div>

      {/* Interactive Pipeline Track */}
      <motion.div
        variants={fadeUpItem}
        className="glass-panel rounded-2xl p-4 sm:p-6 relative overflow-hidden border border-white/12"
      >
        {/* Glowing Horizontal Connecting Line */}
        <div className="hidden md:block absolute left-[9%] right-[9%] top-[44%] h-[3px] bg-slate-800/90 rounded-full overflow-hidden z-0">
          {/* Active progress fill */}
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400"
            animate={{ width: `${(activeIndex / (SDLC_STAGES.length - 1)) * 100}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />
          {/* Continuous traveling energy pulse */}
          <motion.div
            animate={{ x: ['-15%', '115%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-85"
          />
        </div>

        {/* 6 Nodes */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {SDLC_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <motion.button
                key={stage.id}
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIndex(idx);
                }}
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
              >
                <div className="relative mb-2.5">
                  {/* Pulsing Aura for Active / Nodes */}
                  {isActive && (
                    <motion.span
                      animate={{ scale: [1, 1.38, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-2xl border-2 border-cyan-400/70"
                    />
                  )}
                  <span
                    className={`absolute -top-1.5 -right-1.5 z-20 px-1.5 py-0.5 rounded-md font-mono text-[9.5px] font-bold border ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950 border-cyan-200'
                        : isCompleted
                        ? 'bg-emerald-500/25 text-emerald-300 border-emerald-400/40'
                        : 'bg-slate-900 text-slate-400 border-white/15'
                    }`}
                  >
                    {stage.step}
                  </span>

                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border-2 transition-all bg-[#070b17] ${
                      isActive
                        ? stage.ringColor
                        : isCompleted
                        ? 'border-emerald-400/45 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
                        : 'border-white/12 group-hover:border-cyan-400/40'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 transition-transform group-hover:scale-110 ${
                        isActive ? stage.color : isCompleted ? 'text-emerald-300' : 'text-slate-300'
                      }`}
                    />
                  </div>
                </div>

                <span
                  className={`font-display font-semibold text-xs sm:text-sm transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 group-hover:text-cyan-200'
                  }`}
                >
                  {stage.title}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Highlighted Stage Output Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`glass-panel rounded-2xl p-4 sm:p-5 border border-cyan-400/25 bg-gradient-to-br ${activeStage.bgTint} grid grid-cols-1 lg:grid-cols-12 gap-4 items-center`}
        >
          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-xl bg-slate-900/80 border border-white/15 ${activeStage.color}`}>
                <ActiveIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-slate-400">
                  Stage {activeStage.step} • Key Output Highlight
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {activeStage.title}:{' '}
                  <span className={activeStage.color}>{activeStage.keyOutput}</span>
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeStage.summary}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2 bg-slate-950/60 rounded-xl p-3.5 border border-white/10">
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-cyan-300">
              Deliverables & Artifacts
            </div>
            <ul className="space-y-1.5">
              {activeStage.artifacts.map((art) => (
                <li key={art} className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{art}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 mt-1 border-t border-white/10 font-mono text-[11px] text-slate-400">
              Stack: <span className="text-slate-200">{activeStage.tools}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
