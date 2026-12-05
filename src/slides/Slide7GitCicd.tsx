import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cloud, GitBranch, GitCommit, GitMerge, Rocket } from 'lucide-react';
import { MacCodeWindow } from '../components/MacCodeWindow';
import { fadeUpItem, staggerContainer } from '../utils/motion';

interface CommitInfo {
  hash: string;
  branch: 'main' | 'feature/api';
  message: string;
  tag?: string;
}

const COMMITS: CommitInfo[] = [
  { hash: 'a1f02c', branch: 'main', message: 'chore: initialize core React + FastAPI workspace' },
  { hash: 'f4d10e', branch: 'feature/api', message: 'feat(auth): add JWT middleware & MySQL pool' },
  { hash: 'f8e21b', branch: 'feature/api', message: 'test(api): add pytest async endpoint coverage' },
  { hash: 'm9e14a', branch: 'main', message: 'merge: PR #42 feature/api -> main', tag: 'CI PASSED' },
  { hash: 'v2.4.0', branch: 'main', message: 'release: auto-deploy to Vercel & Render', tag: 'LIVE' },
];

const PIPELINE_TERMINAL = `$ git push origin main
→ Running Automated Tests (pytest + vitest)...
✓ 48/48 tests passed in 3.2s (coverage: 96%)
→ Building React Vite bundle & FastAPI container...
✓ Deploy Frontend: Live on Vercel (edge.devcore.io)
✓ Deploy Backend:  Live on Render (api.devcore.io)`;

export const Slide7GitCicd: React.FC = () => {
  const [selectedCommit, setSelectedCommit] = useState<CommitInfo>(COMMITS[4]);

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-[11px] uppercase tracking-widest text-emerald-300 mb-1.5">
            <GitBranch className="w-3 h-3" />
            DevOps & Automation
          </span>
          <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.45rem)] leading-tight text-white">
            Git,{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              CI/CD & Cloud Deployment
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 font-mono">
          Every commit tested, built & shipped automatically
        </p>
      </motion.div>

      {/* Main Split: Git Branch Graph + CI/CD Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0 items-stretch">
        {/* Left: Animated Git Branch / Commit Graph */}
        <motion.div
          variants={fadeUpItem}
          className="lg:col-span-5 glass-panel rounded-2xl p-4 border border-cyan-400/25 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitMerge className="w-4 h-4 text-cyan-400" />
              <h3 className="font-display font-bold text-base text-white">
                Git Branch & Commit Graph
              </h3>
            </div>
            <div className="flex items-center gap-2 text-[10.5px] font-mono">
              <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                main
              </span>
              <span className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-400/30">
                feature/api
              </span>
            </div>
          </div>

          {/* Interactive SVG Git Graph */}
          <div className="my-2 flex-1 flex items-center justify-center">
            <svg viewBox="0 0 380 185" className="w-full max-w-[400px] h-auto overflow-visible">
              {/* Main branch line */}
              <motion.line
                x1="36"
                y1="52"
                x2="344"
                y2="52"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />

              {/* Feature branch fork & merge path */}
              <motion.path
                d="M 48 52 C 74 52, 74 130, 114 130 L 210 130 C 244 130, 244 52, 268 52"
                fill="none"
                stroke="#a855f7"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.25, ease: 'easeOut' }}
              />

              {/* Traveling merge pulse along feature -> main */}
              <motion.circle
                r="4.5"
                fill="#34d399"
                filter="drop-shadow(0 0 8px #34d399)"
              >
                <animateMotion
                  dur="3.4s"
                  repeatCount="indefinite"
                  path="M 48 52 C 74 52, 74 130, 114 130 L 210 130 C 244 130, 244 52, 268 52 L 340 52"
                />
              </motion.circle>

              {/* Commit Nodes */}
              {[
                { cx: 48, cy: 52, commit: COMMITS[0], fill: '#22d3ee', label: 'a1f02' },
                { cx: 124, cy: 130, commit: COMMITS[1], fill: '#a855f7', label: 'f4d10' },
                { cx: 202, cy: 130, commit: COMMITS[2], fill: '#a855f7', label: 'f8e21' },
                { cx: 268, cy: 52, commit: COMMITS[3], fill: '#38bdf8', label: 'PR #42' },
                { cx: 340, cy: 52, commit: COMMITS[4], fill: '#34d399', label: 'v2.4.0' },
              ].map((node) => {
                const isSelected = selectedCommit.hash === node.commit.hash;
                return (
                  <g
                    key={node.commit.hash}
                    onClick={() => setSelectedCommit(node.commit)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <motion.circle
                        cx={node.cx}
                        cy={node.cy}
                        r="16"
                        fill="none"
                        stroke={node.fill}
                        strokeWidth="1.5"
                        animate={{ r: [13, 19, 13], opacity: [0.8, 0.15, 0.8] }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                      />
                    )}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={isSelected ? 10 : 8}
                      fill="#070b17"
                      stroke={node.fill}
                      strokeWidth="3"
                    />
                    <text
                      x={node.cx}
                      y={node.cy === 52 ? 28 : 158}
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Commit Inspector */}
          <div className="rounded-xl bg-slate-950/75 border border-white/10 p-3 flex items-start gap-2.5">
            <GitCommit className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-cyan-300">
                  {selectedCommit.hash} • {selectedCommit.branch}
                </span>
                {selectedCommit.tag && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/35 font-mono text-[9.5px] text-emerald-300">
                    {selectedCommit.tag}
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-200 truncate mt-0.5">
                {selectedCommit.message}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Automated CI/CD Terminal + Cloud Deployment Targets */}
        <motion.div
          variants={fadeUpItem}
          className="lg:col-span-7 flex flex-col justify-between gap-3 min-h-0"
        >
          <MacCodeWindow
            title="ci-cd-pipeline — GitHub Actions Runner"
            language="bash"
            code={PIPELINE_TERMINAL}
            typingSpeedMs={16}
            charsPerTick={3}
            showLineNumbers={false}
            compact
            className="flex-1 min-h-0"
          />

          {/* 3-Stage Live Deployment Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="glass-panel rounded-xl p-3 border border-cyan-400/25 flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-300">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-400">STEP 1 • CI</div>
                <div className="font-display font-semibold text-xs text-white">
                  Automated Tests
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-3 border border-violet-400/25 flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-violet-500/15 text-violet-300">
                <Rocket className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-400">STEP 2 • EDGE</div>
                <div className="font-display font-semibold text-xs text-white">
                  Live on Vercel
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-3 border border-emerald-400/25 flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-300">
                <Cloud className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-400">STEP 3 • API</div>
                <div className="font-display font-semibold text-xs text-white">
                  Live on Render
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
