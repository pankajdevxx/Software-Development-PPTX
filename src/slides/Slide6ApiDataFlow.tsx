import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeftRight,
  Database,
  Globe,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { fadeUpItem, staggerContainer } from '../utils/motion';

type FlowScenario = 'authorized' | 'post' | 'unauthorized';

interface ArchNode {
  id: string;
  title: string;
  subtitle: string;
  tech: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  border: string;
  glow: string;
}

const NODES: ArchNode[] = [
  {
    id: 'client',
    title: 'Client (React)',
    subtitle: 'UI & Fetch Layer',
    tech: 'HTTPS + JWT',
    icon: Globe,
    color: 'text-cyan-300',
    border: 'border-cyan-400/40',
    glow: 'shadow-[0_0_24px_rgba(34,211,238,0.22)]',
  },
  {
    id: 'api',
    title: 'REST API',
    subtitle: 'Router & Schema',
    tech: 'FastAPI / JSON',
    icon: Server,
    color: 'text-sky-300',
    border: 'border-sky-400/40',
    glow: 'shadow-[0_0_24px_rgba(56,189,248,0.22)]',
  },
  {
    id: 'auth',
    title: 'Auth Middleware',
    subtitle: 'Token & RBAC Guard',
    tech: 'JWT Verify + Limit',
    icon: ShieldCheck,
    color: 'text-violet-300',
    border: 'border-violet-400/40',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.22)]',
  },
  {
    id: 'db',
    title: 'MySQL Database',
    subtitle: 'Persistent Storage',
    tech: 'ACID + SQL Pool',
    icon: Database,
    color: 'text-emerald-300',
    border: 'border-emerald-400/40',
    glow: 'shadow-[0_0_24px_rgba(16,185,129,0.22)]',
  },
];

const SCENARIO_INFO: Record<
  FlowScenario,
  {
    label: string;
    reqBadge: string;
    resBadge: string;
    resColor: string;
    reachDb: boolean;
    steps: string[];
  }
> = {
  authorized: {
    label: 'GET /api/projects (200 OK)',
    reqBadge: 'GET + Bearer JWT',
    resBadge: '200 OK JSON',
    resColor: 'bg-emerald-500/25 border-emerald-400/70 text-emerald-200',
    reachDb: true,
    steps: [
      '1. React Client dispatches GET request with Bearer JWT header',
      '2. REST API validates path & passes context to Auth Middleware',
      '3. Auth Middleware verifies JWT signature & user permissions',
      '4. MySQL executes indexed query & streams JSON response back',
    ],
  },
  post: {
    label: 'POST /api/deploy (201 Created)',
    reqBadge: 'POST Payload',
    resBadge: '201 Created',
    resColor: 'bg-cyan-500/25 border-cyan-400/70 text-cyan-200',
    reachDb: true,
    steps: [
      '1. React Client submits validated JSON payload over TLS',
      '2. REST API enforces Pydantic schema types before processing',
      '3. Auth Middleware confirms write scope & rate-limit quota',
      '4. MySQL commits transactional INSERT & returns created ID',
    ],
  },
  unauthorized: {
    label: 'Invalid Token (401 Blocked)',
    reqBadge: 'Expired Token',
    resBadge: '401 Unauthorized',
    resColor: 'bg-rose-500/25 border-rose-400/70 text-rose-200',
    reachDb: false,
    steps: [
      '1. React Client sends request with missing or expired token',
      '2. REST API forwards headers into Auth Middleware guard',
      '3. Auth Middleware rejects signature — database stays protected!',
      '4. Client receives 401 status and prompts re-authentication',
    ],
  },
};

export const Slide6ApiDataFlow: React.FC = () => {
  const [scenario, setScenario] = useState<FlowScenario>('authorized');
  const info = SCENARIO_INFO[scenario];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="h-full w-full flex flex-col justify-between py-2 px-2 sm:px-4 gap-3.5"
    >
      {/* Header & Interactive Flow Mode Switcher */}
      <motion.div variants={fadeUpItem} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-widest text-cyan-300 mb-1.5">
            <ArrowLeftRight className="w-3 h-3" />
            Real-Time Network Architecture
          </span>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.45rem)] leading-tight text-white">
            APIs &{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              Live Data Flow
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl glass-panel border border-white/10">
          {(['authorized', 'post', 'unauthorized'] as FlowScenario[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setScenario(mode)}
              className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                scenario === mode
                  ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/25 text-white border border-cyan-400/45 shadow-[0_0_14px_rgba(34,211,238,0.22)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {mode === 'authorized'
                ? '200 GET'
                : mode === 'post'
                ? '201 POST'
                : '401 Blocked'}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Main Animated Data Flow Conduit Diagram */}
      <motion.div
        variants={fadeUpItem}
        className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/12 relative overflow-hidden flex-1 flex flex-col justify-center"
      >
        {/* Status Banner inside diagram */}
        <div className="flex items-center justify-between mb-5 text-xs font-mono">
          <div className="flex items-center gap-2 text-cyan-300">
            <Activity className="w-4 h-4 animate-pulse" />
            <span>Active Flow: {info.label}</span>
          </div>
          <span className="hidden sm:inline text-slate-400">
            Bi-directional Encrypted JSON Stream
          </span>
        </div>

        {/* 4 Nodes + Animated Bidirectional Packet Tracks */}
        <div className="relative">
          {/* Desktop Animated Conduit Tracks behind Nodes */}
          <div className="hidden md:block absolute left-[12%] right-[12%] top-[36%] -translate-y-1/2 h-16 pointer-events-none z-0">
            {/* Upper Track: Request Left -> Right */}
            <div className="absolute top-3 left-0 right-0 h-[2px] bg-slate-800 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-cyan-500/40 via-violet-500/40 to-emerald-500/40" />
            </div>

            {/* Lower Track: Response Right -> Left */}
            <div className="absolute bottom-3 left-0 right-0 h-[2px] bg-slate-800 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-l from-emerald-500/40 via-violet-500/40 to-cyan-500/40" />
            </div>

            {/* Animated Request Packet (Cyan) */}
            <motion.div
              key={`req-${scenario}`}
              animate={{
                left: info.reachDb ? ['0%', '92%'] : ['0%', '62%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: info.reachDb ? 2.8 : 2.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-0.5 px-2 py-0.5 rounded-full bg-cyan-500/30 border border-cyan-300 text-[9.5px] font-mono text-cyan-100 whitespace-nowrap shadow-[0_0_16px_rgba(34,211,238,0.8)]"
            >
              {info.reqBadge} →
            </motion.div>

            {/* Animated Response Packet (Emerald / Rose) */}
            <motion.div
              key={`res-${scenario}`}
              animate={{
                left: info.reachDb ? ['92%', '0%'] : ['62%', '0%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: info.reachDb ? 2.8 : 2.1,
                delay: info.reachDb ? 1.4 : 1.05,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute -bottom-0.5 px-2 py-0.5 rounded-full border text-[9.5px] font-mono whitespace-nowrap shadow-[0_0_16px_rgba(16,185,129,0.55)] ${info.resColor}`}
            >
              ← {info.resBadge}
            </motion.div>
          </div>

          {/* 4 Architecture Nodes */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {NODES.map((node, index) => {
              const Icon = node.icon;
              const isDbBlocked = node.id === 'db' && !info.reachDb;
              return (
                <motion.div
                  key={node.id}
                  animate={{
                    opacity: isDbBlocked ? 0.42 : 1,
                    scale: isDbBlocked ? 0.96 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-2xl bg-[#070b17]/95 border p-4 flex flex-col items-center text-center relative ${node.border} ${
                    isDbBlocked ? 'border-slate-700/60' : node.glow
                  }`}
                >
                  {/* Node Hop Pulse Ring */}
                  {!isDbBlocked && (
                    <motion.span
                      animate={{ opacity: [0.2, 0.7, 0.2] }}
                      transition={{ duration: 2.2, delay: index * 0.45, repeat: Infinity }}
                      className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                    />
                  )}

                  <motion.div
                    animate={!isDbBlocked ? { y: [0, -4, 0] } : undefined}
                    transition={{ duration: 3, delay: index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-12 h-12 rounded-2xl bg-slate-900 border border-white/15 flex items-center justify-center mb-3 ${node.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>

                  <h3 className="font-display font-bold text-sm sm:text-base text-white">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">{node.subtitle}</p>

                  <span className="mt-2.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[10px] text-slate-300">
                    {isDbBlocked ? 'Protected (Skipped)' : node.tech}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Step-by-Step Packet Trace */}
      <motion.div
        variants={fadeUpItem}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
      >
        {info.steps.map((stepText, idx) => (
          <div
            key={stepText}
            className="glass-panel rounded-xl px-3 py-2.5 border border-white/10 text-[11.5px] text-slate-300 flex items-start gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
            <span className={idx === 2 && !info.reachDb ? 'text-rose-300 font-medium' : ''}>
              {stepText}
            </span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};
