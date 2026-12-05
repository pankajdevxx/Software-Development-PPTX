import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

interface FloatingSymbol {
  x: number;
  y: number;
  vy: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  text: string;
  size: number;
  color: string;
  alpha: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const CODE_SYMBOLS = ['</>', '{ }', '=>', '01', '0xF4', 'fn()', '&&', 'λ', 'async', 'git', 'API', 'SQL'];
const NODE_COLORS = ['#22d3ee', '#a855f7', '#38bdf8', '#34d399'];
const SYMBOL_COLORS = ['rgba(34, 211, 238, ', 'rgba(168, 85, 247, ', 'rgba(52, 211, 153, ', 'rgba(148, 163, 184, '];

export const LiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const ripples: ClickRipple[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const targetCount = Math.min(88, Math.max(46, Math.floor((w * h) / 21000)));
      const list: Particle[] = [];
      for (let i = 0; i < targetCount; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          radius: Math.random() * 1.6 + 1.1,
          color: NODE_COLORS[i % NODE_COLORS.length],
          alpha: Math.random() * 0.45 + 0.4,
        });
      }
      return list;
    };

    const createSymbols = (w: number, h: number): FloatingSymbol[] => {
      const count = 26;
      const list: FloatingSymbol[] = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -(Math.random() * 0.28 + 0.14),
          swayAmp: Math.random() * 18 + 8,
          swaySpeed: Math.random() * 0.001 + 0.0005,
          phase: Math.random() * Math.PI * 2,
          text: CODE_SYMBOLS[i % CODE_SYMBOLS.length],
          size: Math.floor(Math.random() * 5 + 11),
          color: SYMBOL_COLORS[i % SYMBOL_COLORS.length],
          alpha: Math.random() * 0.13 + 0.07,
        });
      }
      return list;
    };

    let particles = createParticles(width, height);
    let symbols = createSymbols(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
      symbols = createSymbols(width, height);
    };

    resize();

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 170,
        alpha: 0.45,
      });
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    const connectionDist = 148;
    const pointerDist = 190;

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Floating matrix / code symbols
      ctx.textBaseline = 'middle';
      for (let i = 0; i < symbols.length; i++) {
        const s = symbols[i];
        s.y += s.vy;
        if (s.y < -30) {
          s.y = height + 30;
          s.x = Math.random() * width;
        }
        const drawX = s.x + Math.sin(time * s.swaySpeed + s.phase) * s.swayAmp;
        ctx.font = `500 ${s.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `${s.color}${s.alpha.toFixed(3)})`;
        ctx.fillText(s.text, drawX, s.y);
      }

      // 2. Update & draw particles + network connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerDist * pointerDist && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / pointerDist) * 0.018;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Gentle speed cap
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 1.15) {
          p.vx = (p.vx / speed) * 1.15;
          p.vy = (p.vy / speed) * 1.15;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      // Network links
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < connectionDist * connectionDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / connectionDist) * 0.22;
            ctx.strokeStyle = i % 3 === 0 ? `rgba(168, 85, 247, ${alpha.toFixed(3)})` : `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Pointer tethers
        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerDist * pointerDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / pointerDist) * 0.42;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.globalAlpha = p.alpha * 0.28;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Click pulse ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 3.6;
        r.alpha *= 0.94;
        ctx.strokeStyle = `rgba(34, 211, 238, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        if (r.radius >= r.maxRadius || r.alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#05070e]">
      {/* Slowly morphing neon gradient orbs */}
      <div
        className="absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full bg-cyan-500/20 blur-[115px] animate-float-slow will-change-transform"
      />
      <div
        className="absolute -bottom-32 -right-24 w-[600px] h-[600px] rounded-full bg-violet-600/22 blur-[125px] animate-float-reverse will-change-transform"
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[460px] h-[460px] rounded-full bg-emerald-500/10 blur-[130px] animate-float-slow will-change-transform"
        style={{ animationDelay: '-6s' }}
      />

      {/* Subtle perspective cyber grid */}
      <div className="absolute inset-0 cyber-grid-overlay" />

      {/* Continuous 60fps Particle Network + Floating Matrix Code Symbols */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette to sharpen focal stage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, rgba(3, 5, 11, 0.65) 100%)',
        }}
      />
    </div>
  );
};
