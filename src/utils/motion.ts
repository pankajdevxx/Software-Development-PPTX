import type { Variants } from 'framer-motion';

export const slideTransitionVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    scale: 0.9,
    rotateY: direction >= 0 ? 16 : -16,
    x: direction >= 0 ? 90 : -90,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    scale: 0.92,
    rotateY: direction >= 0 ? -16 : 16,
    x: direction >= 0 ? -90 : 90,
    filter: 'blur(10px)',
    transition: {
      duration: 0.38,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

export const fastStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const scaleInItem: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
