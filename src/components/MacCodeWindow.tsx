import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export type CodeLanguage = 'python' | 'typescript' | 'json' | 'bash';

interface MacCodeWindowProps {
  title: string;
  language: CodeLanguage;
  code: string;
  typingSpeedMs?: number;
  charsPerTick?: number;
  autoStartDelayMs?: number;
  showLineNumbers?: boolean;
  onTypingComplete?: () => void;
  className?: string;
  compact?: boolean;
}

interface Token {
  text: string;
  className: string;
}

const KEYWORD_SET = new Set([
  'from',
  'import',
  'async',
  'def',
  'return',
  'while',
  'if',
  'else',
  'for',
  'in',
  'const',
  'let',
  'await',
  'function',
  'export',
  'true',
  'false',
  'null',
  'None',
  'True',
  'False',
  'git',
  'pytest',
  'npm',
  'docker',
]);

const TYPE_SET = new Set(['FastAPI', 'JSONResponse', 'React', 'Promise', 'Record', 'str', 'int', 'bool', 'list', 'dict']);

function tokenizeLine(line: string, language: CodeLanguage): Token[] {
  if (!line) return [{ text: '', className: 'text-slate-200' }];

  // Comment line handling
  const trimmed = line.trimStart();
  if (
    (language === 'python' || language === 'bash') &&
    trimmed.startsWith('#')
  ) {
    return [{ text: line, className: 'text-slate-500 italic' }];
  }
  if (language === 'typescript' && trimmed.startsWith('//')) {
    return [{ text: line, className: 'text-slate-500 italic' }];
  }

  // Bash prompt highlight
  if (language === 'bash' && (trimmed.startsWith('$ ') || trimmed.startsWith('✓') || trimmed.startsWith('→'))) {
    if (trimmed.startsWith('✓')) {
      return [{ text: line, className: 'text-emerald-400 font-medium' }];
    }
    if (trimmed.startsWith('→')) {
      return [{ text: line, className: 'text-cyan-300' }];
    }
  }

  const tokens: Token[] = [];
  const regex =
    /(@[A-Za-z0-9_.]+)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#.*$|\/\/.*$)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\())|(\b[A-Za-z_][A-Za-z0-9_]*\b)|([{}()[\].,:;=>+\-*/$!]+)|(\s+)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), className: 'text-slate-200' });
    }
    const [full, decorator, str, comment, num, fnCall, word, punct, ws] = match;
    if (decorator) {
      tokens.push({ text: decorator, className: 'text-amber-300 font-medium' });
    } else if (str) {
      // Distinguish JSON property keys vs string values
      const after = line.slice(match.index + full.length).trimStart();
      if (language === 'json' && after.startsWith(':')) {
        tokens.push({ text: str, className: 'text-cyan-300' });
      } else {
        tokens.push({ text: str, className: 'text-emerald-300' });
      }
    } else if (comment) {
      tokens.push({ text: comment, className: 'text-slate-500 italic' });
    } else if (num) {
      tokens.push({ text: num, className: 'text-orange-300' });
    } else if (fnCall) {
      if (KEYWORD_SET.has(fnCall)) {
        tokens.push({ text: fnCall, className: 'text-fuchsia-400 font-medium' });
      } else {
        tokens.push({ text: fnCall, className: 'text-sky-300' });
      }
    } else if (word) {
      if (KEYWORD_SET.has(word)) {
        tokens.push({ text: word, className: 'text-fuchsia-400 font-medium' });
      } else if (TYPE_SET.has(word)) {
        tokens.push({ text: word, className: 'text-cyan-300' });
      } else {
        tokens.push({ text: word, className: 'text-slate-100' });
      }
    } else if (punct) {
      tokens.push({ text: punct, className: 'text-slate-400' });
    } else if (ws) {
      tokens.push({ text: ws, className: 'text-slate-200' });
    } else {
      tokens.push({ text: full, className: 'text-slate-200' });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), className: 'text-slate-200' });
  }

  return tokens;
}

export const MacCodeWindow: React.FC<MacCodeWindowProps> = ({
  title,
  language,
  code,
  typingSpeedMs = 18,
  charsPerTick = 2,
  autoStartDelayMs = 260,
  showLineNumbers = true,
  onTypingComplete,
  className = '',
  compact = false,
}) => {
  const [typedLength, setTypedLength] = useState(0);
  const [copied, setCopied] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setTypedLength(0);
    setIsDone(false);

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedLength((prev) => {
          const next = prev + charsPerTick;
          if (next >= code.length) {
            if (intervalId) clearInterval(intervalId);
            setIsDone(true);
            onTypingComplete?.();
            return code.length;
          }
          return next;
        });
      }, typingSpeedMs);
    }, autoStartDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [code, typingSpeedMs, charsPerTick, autoStartDelayMs, replayCount]);

  const visibleCode = code.slice(0, typedLength);
  const lines = useMemo(() => visibleCode.split('\n'), [visibleCode]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplayCount((c) => c + 1);
  };

  return (
    <div
      className={`glass-panel rounded-2xl overflow-hidden border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col ${className}`}
    >
      {/* macOS Title Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-950/75 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] shadow-[0_0_8px_rgba(255,95,86,0.5)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.5)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] shadow-[0_0_8px_rgba(39,201,63,0.5)]" />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 truncate">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{title}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isDone ? 'bg-emerald-400' : 'bg-cyan-400 animate-ping'
              }`}
            />
            {isDone ? language : 'typing'}
          </span>

          <button
            type="button"
            onClick={handleReplay}
            title="Replay typing animation"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy code"
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div
        className={`relative bg-[#060913]/90 font-mono select-text overflow-auto code-scroll flex-1 ${
          compact ? 'px-3.5 py-2.5 text-[11.5px] leading-[1.55]' : 'px-4 py-3 text-[12.5px] leading-[1.6]'
        }`}
      >
        <pre className="m-0 whitespace-pre">
          {lines.map((lineText, idx) => {
            const tokens = tokenizeLine(lineText, language);
            const isLastLine = idx === lines.length - 1;
            return (
              <div key={idx} className="flex items-start min-h-[1.45em]">
                {showLineNumbers && (
                  <span className="w-7 shrink-0 text-right pr-3 text-slate-600 select-none text-[11px]">
                    {idx + 1}
                  </span>
                )}
                <code className="flex-1">
                  {tokens.map((tok, tIdx) => (
                    <span key={tIdx} className={tok.className}>
                      {tok.text}
                    </span>
                  ))}
                  {isLastLine && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
                      className="inline-block w-[7px] h-[14px] ml-0.5 align-middle bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                    />
                  )}
                </code>
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
};
