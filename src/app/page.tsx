'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/common/LoadingScreen';
import CursorTrail from '@/components/common/CursorTrail';
import PerformanceMonitor from '@/components/common/PerformanceMonitor';

// Lazy load 3D components for better performance
const Hero = dynamic(() => import('@/components/sections/Hero'), {
  ssr: false,
  loading: () => <div className="h-screen bg-background flex items-center justify-center">
    <div className="text-white">Loading 3D Experience...</div>
  </div>
});

const About = dynamic(() => import('@/components/sections/About'), {
  ssr: false,
});

const Skills = dynamic(() => import('@/components/sections/Skills'), {
  ssr: false,
});

const Projects = dynamic(() => import('@/components/sections/Projects'), {
  ssr: false,
});

const Achievements = dynamic(() => import('@/components/sections/Achievements'), {
  ssr: false,
});

const Contact = dynamic(() => import('@/components/sections/Contact'), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="relative">
      <CursorTrail enabled={true} />
      <PerformanceMonitor />
      <Suspense fallback={<LoadingScreen />}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </Suspense>
    </div>
  );
}
