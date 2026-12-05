export interface SlideMeta {
  id: number;
  title: string;
  shortTitle: string;
  tag: string;
}

export const SLIDES_META: SlideMeta[] = [
  { id: 1, title: 'Software Development: Engineering the Future', shortTitle: 'Hero', tag: '01 / INTRO' },
  { id: 2, title: 'What is Software Development?', shortTitle: 'Core Pillars', tag: '02 / FOUNDATIONS' },
  { id: 3, title: 'SDLC - Software Development Life Cycle', shortTitle: 'SDLC Pipeline', tag: '03 / LIFECYCLE' },
  { id: 4, title: 'Agile vs. Waterfall Methodologies', shortTitle: 'Methodologies', tag: '04 / PROCESS' },
  { id: 5, title: 'Modern Full-Stack Architecture & Live Code', shortTitle: 'Full-Stack', tag: '05 / STACK' },
  { id: 6, title: 'APIs & Data Flow Animation', shortTitle: 'API Data Flow', tag: '06 / NETWORK' },
  { id: 7, title: 'Git, CI/CD & Cloud Deployment', shortTitle: 'Git & CI/CD', tag: '07 / DEVOPS' },
  { id: 8, title: 'Future of Software Development & Q&A', shortTitle: 'Future & Q&A', tag: '08 / HORIZON' },
];
