import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Globe, Send, Server, Layers } from 'lucide-react';
import { MacCodeWindow } from '../components/MacCodeWindow';
import { fadeUpItem, staggerContainer } from '../utils/motion';

const STACK_LAYERS = [
  {
    id: 'frontend',
    layer: 'Frontend',
    tech: 'React & Tailwind',
    icon: Globe,
    color: 'text-cyan-300',
    border: 'border-cyan-400/45 shadow-[0_0_25px_rgba(34,211,238,0.2)]',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    summary: 'Reactive component UI, Tailwind glass styling, client routing & 60fps Framer Motion.',
    highlights: ['Virtual DOM + Hooks', 'Utility-First Design', 'Vite Instant HMR'],
  },
  {
    id: 'backend',
    layer: 'Backend',
    tech: 'Python, Django & FastAPI',
    icon: Server,
    color: 'text-violet-300',
    border: 'border-violet-400/45 shadow-[0_0_25px_rgba(168,85,247,0.22)]',
    badgeBg: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    summary: 'High-throughput async REST APIs with FastAPI, Django admin/ORM & Pydantic validation.',
    highlights: ['Async I/O & OpenAPI', 'JWT Security & RBAC', 'ORM + Validation'],
  },
  {
    id: 'database',
    layer: 'Database',
    tech: 'MySQL',
    icon: Database,
    color: 'text-emerald-300',
    border: 'border-emerald-400/45 shadow-[0_0_25px_rgba(16,185,129,0.2)]',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    summary: 'Battle-tested relational engine with ACID transactions, B-tree indexes & foreign keys.',
    highlights: ['ACID Transactions', 'Indexed Queries', 'Connection Pooling'],
  },
];

const FASTAPI_CODE = `from fastapi import FastAPI

app = FastAPI(title="DevCore API")

@app.get("/api/projects")
async def get_projects():
    return {
        "status": "200 OK",
        "stack": ["React", "FastAPI", "MySQL"],
        "projects": [
            {"id": 1, "name": "NeuralFlow", "uptime": "99.98%"}
        ]
    }`;

export const Slide5FullStack: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<string>('backend');
  const [latencyMs, setLatencyMs] = useState<number>(14);
  const [requestPulse, setRequestPulse] = useState<number>(0);

  const handleTestEndpoint = () => {
    setLatencyMs(Math.floor(Math.random() * 11) + 9);
    setRequestPulse((p) => p + 1);
  };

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 font-mono text-[11px] uppercase tracking-widest text-violet-300 mb-1.5">
            <Layers className="w-3 h-3" />
            Modern Architecture
          </span>
          <h2 className="font-display font-bold text-[clamp(1.55rem,2.9vw,2.35rem)] leading-tight text-white">
            Modern{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              Full-Stack Architecture
            </span>{' '}
            & Live Code
          </h2>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Click stack layers • Live REST API preview
        </p>
      </motion.div>

      {/* Main Grid: Left Stack Cards | Right FastAPI Code + JSON Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0 items-stretch">
        {/* Left: Interactive Tech Stack Cards */}
        <motion.div
          variants={staggerContainer}
          className="lg:col-span-5 flex flex-col justify-between gap-2.5"
        >
          {STACK_LAYERS.map((item) => {
            const Icon = item.icon;
            const active = selectedLayer === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUpItem}
                onClick={() => setSelectedLayer(item.id)}
                whileHover={{ x: 4 }}
                className={`w-full text-left glass-panel rounded-2xl p-3.5 sm:p-4 transition-all cursor-pointer border ${
                  active ? item.border : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl bg-slate-900/90 border border-white/15 ${item.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {item.layer}
                      </div>
                      <div className="font-display font-bold text-sm sm:text-base text-white">
                        {item.tech}
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full border font-mono text-[10px] ${item.badgeBg}`}>
                    {active ? 'ACTIVE' : 'LAYER'}
                  </span>
                </div>

                <p className="text-[11.5px] sm:text-xs text-slate-300 leading-snug mb-2">
                  {item.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-300"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Right: Animated FastAPI Code + JSON Preview */}
        <motion.div
          variants={fadeUpItem}
          className="lg:col-span-7 flex flex-col justify-between gap-3 min-h-0"
        >
          <MacCodeWindow
            title="main.py — FastAPI REST Service"
            language="python"
            code={FASTAPI_CODE}
            typingSpeedMs={15}
            charsPerTick={3}
            compact
            className="flex-1 min-h-0"
          />

          {/* Live JSON Response Preview */}
          <div className="glass-panel rounded-2xl p-3.5 border border-emerald-400/25 bg-slate-950/75">
            <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 font-semibold">
                  GET /api/projects → 200 OK
                </span>
                <motion.span
                  key={requestPulse}
                  initial={{ scale: 1.2, color: '#67e8f9' }}
                  animate={{ scale: 1, color: '#94a3b8' }}
                  className="text-slate-400"
                >
                  {latencyMs}ms • JSON
                </motion.span>
              </div>

              <button
                type="button"
                onClick={handleTestEndpoint}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-200 font-mono text-[11px] transition-all cursor-pointer active:scale-95"
              >
                <Send className="w-3 h-3" />
                <span>Test API</span>
              </button>
            </div>

            <motion.pre
              key={requestPulse}
              initial={{ opacity: 0.55 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-[11px] sm:text-[11.5px] leading-relaxed text-slate-200 overflow-x-auto m-0 select-text"
            >
              <span className="text-slate-400">{'{'}</span>
              {'\n  '}
              <span className="text-cyan-300">"status"</span>: <span className="text-emerald-300">"200 OK"</span>,{' '}
              <span className="text-cyan-300">"latency_ms"</span>: <span className="text-orange-300">{latencyMs}</span>,
              {'\n  '}
              <span className="text-cyan-300">"stack"</span>: [<span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"FastAPI"</span>, <span className="text-emerald-300">"MySQL"</span>],
              {'\n  '}
              <span className="text-cyan-300">"projects"</span>: [{'{'} <span className="text-cyan-300">"id"</span>: <span className="text-orange-300">1</span>, <span className="text-cyan-300">"name"</span>: <span className="text-emerald-300">"NeuralFlow"</span>, <span className="text-cyan-300">"uptime"</span>: <span className="text-emerald-300">"99.98%"</span> {'}'}]
              {'\n'}
              <span className="text-slate-400">{'}'}</span>
            </motion.pre>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
