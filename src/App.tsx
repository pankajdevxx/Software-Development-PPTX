import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LiveBackground } from './components/LiveBackground';
import { NavigationControls } from './components/NavigationControls';
import { TopProgressHud } from './components/TopProgressHud';
import { Slide1Hero } from './slides/Slide1Hero';
import { Slide2WhatIs } from './slides/Slide2WhatIs';
import { Slide3Sdlc } from './slides/Slide3Sdlc';
import { Slide4AgileWaterfall } from './slides/Slide4AgileWaterfall';
import { Slide5FullStack } from './slides/Slide5FullStack';
import { Slide6ApiDataFlow } from './slides/Slide6ApiDataFlow';
import { Slide7GitCicd } from './slides/Slide7GitCicd';
import { Slide8FutureQa } from './slides/Slide8FutureQa';
import { SLIDES_META } from './types/presentation';
import { slideTransitionVariants } from './utils/motion';

const TOTAL_SLIDES = SLIDES_META.length;

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const lastWheelTimeRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TOTAL_SLIDES || nextIndex === currentSlide) return;
      setDirection(nextIndex > currentSlide ? 1 : -1);
      setCurrentSlide(nextIndex);
    },
    [currentSlide]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (rootRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded/restricted frames
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard navigation: Arrows, Spacebar, PageUp/Down, Home/End, 1-8, F
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        goToSlide(Number(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, goToSlide, toggleFullscreen]);

  // Debounced mouse wheel navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 18 && Math.abs(e.deltaX) < 18) return;
      const now = Date.now();
      if (now - lastWheelTimeRef.current < 560) return;
      lastWheelTimeRef.current = now;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta > 0) {
        handleNext();
      } else if (delta < 0) {
        handlePrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartRef.current = null;
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Hero onNext={handleNext} />;
      case 1:
        return <Slide2WhatIs />;
      case 2:
        return <Slide3Sdlc />;
      case 3:
        return <Slide4AgileWaterfall />;
      case 4:
        return <Slide5FullStack />;
      case 5:
        return <Slide6ApiDataFlow />;
      case 6:
        return <Slide7GitCicd />;
      case 7:
        return <Slide8FutureQa onRestart={() => goToSlide(0)} />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={rootRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-screen h-screen overflow-hidden flex flex-col justify-between bg-[#05070e] select-none"
    >
      {/* Continuous 60fps Interactive Canvas + Morphing Orbs */}
      <LiveBackground />

      {/* Animated Top Progress Bar & HUD */}
      <TopProgressHud
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* 3D Perspective Widescreen 16:9 Stage (Zero Vertical Scroll) */}
      <main
        className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center px-3 sm:px-6 py-1"
        style={{ perspective: '1400px' }}
      >
        <div className="w-full max-w-[1400px] h-full max-h-[820px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={currentSlide}
              custom={direction}
              variants={slideTransitionVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformStyle: 'preserve-3d' }}
              className="w-full h-full overflow-hidden flex flex-col justify-center"
            >
              {renderSlide()}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Glassmorphic Navigation Dock */}
      <NavigationControls
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectSlide={goToSlide}
      />
    </div>
  );
}

export default App;
