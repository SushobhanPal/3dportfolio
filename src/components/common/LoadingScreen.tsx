'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsComplete(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      <div className="text-center">
        {/* AI Core Animation */}
        <motion.div
          className="w-24 h-24 mx-auto mb-8"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="w-full h-full border-4 border-neon-blue rounded-full relative">
            <div className="absolute inset-2 border-2 border-neon-purple rounded-full animate-ping opacity-50" />
            <div className="absolute inset-4 border-2 border-neon-cyan rounded-full animate-pulse" />
            {/* Inner core */}
            <div className="absolute inset-6 bg-gradient-to-br from-pastel-yellow to-pastel-blue rounded-full animate-spin" />
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.h1 
          className="text-4xl font-bold mb-4 neon-text-pastel"
          animate={{
            opacity: [0.5, 1, 0.5],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Initializing AI Core
        </motion.h1>

        {/* Progress Bar */}
        <div className="w-64 mx-auto bg-white/10 rounded-full h-3 mb-4 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pastel-blue via-pastel-purple to-pastel-yellow rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
          {/* Progress glow */}
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-full"
            animate={{
              x: ['-100%', '100%', '-100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{ width: '20%' }}
          />
        </div>

        {/* Status Text */}
        <motion.p 
          className="text-pastel-blue font-mono text-sm tracking-wider"
          animate={{
            opacity: [0.7, 1, 0.7],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Loading 3D Experience... {progress}%
        </motion.p>

        {/* System Status */}
        <motion.div 
          className="mt-6 text-xs text-gray-400 font-mono space-y-1"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0.5,
          }}
        >
          <div>✓ Neural Network Core: {progress > 30 ? 'ACTIVE' : 'INITIALIZING'}</div>
          <div>✓ 3D Rendering Engine: {progress > 60 ? 'ACTIVE' : 'LOADING'}</div>
          <div>✓ AI Interface: {progress > 80 ? 'ACTIVE' : 'BOOTING'}</div>
        </motion.div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-pastel-blue rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Exit Animation */}
      <motion.div
        className="fixed inset-0 bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: isComplete ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        style={{ pointerEvents: isComplete ? 'none' : 'auto' }}
      />
    </div>
  );
};

export default LoadingScreen;
