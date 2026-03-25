'use client';

import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  fps: number;
  memory?: number;
  renderTime: number;
  isLowPerformance: boolean;
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    memory: 0,
    renderTime: 0,
    isLowPerformance: false,
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let lastFpsCheck = performance.now();
    let renderTimes: number[] = [];

    const measurePerformance = () => {
      const now = performance.now();
      frameCount++;
      
      // Calculate FPS
      if (now - lastFpsCheck >= 1000) {
        const fps = Math.round((frameCount * 1000) / (now - lastFpsCheck));
        frameCount = 0;
        lastFpsCheck = now;

        // Calculate average render time
        const avgRenderTime = renderTimes.length > 0 
          ? renderTimes.reduce((a, b) => a + b, 0) / renderTimes.length 
          : 0;

        // Check memory usage if available
        const memory = (performance as any).memory 
          ? Math.round((performance as any).memory.usedJSHeapSize / 1048576) 
          : 0;

        // Determine if performance is low
        const isLowPerformance = fps < 30 || avgRenderTime > 16.67;

        setMetrics({
          fps,
          memory,
          renderTime: avgRenderTime,
          isLowPerformance,
        });

        // Clear render times array periodically
        if (renderTimes.length > 60) renderTimes = [];
      }

      // Measure render time
      const frameStart = performance.now();
      
      // Request next frame
      animationId = requestAnimationFrame(measurePerformance);
      
      const frameEnd = performance.now();
      renderTimes.push(frameEnd - frameStart);
    };

    // Start monitoring
    animationId = requestAnimationFrame(measurePerformance);

    // Toggle visibility with keyboard shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        setIsVisible(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!isVisible) {
    return (
      <div 
        className="fixed top-4 right-4 text-xs text-gray-400 cursor-pointer hover:text-white transition-colors"
        onClick={() => setIsVisible(true)}
        title="Ctrl+Shift+P to show performance monitor"
      >
        Performance: {metrics.fps} FPS
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 border border-white/20 rounded-lg p-3 text-xs font-mono text-white backdrop-blur-sm">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold">Performance Monitor</span>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between">
          <span>FPS:</span>
          <span className={metrics.fps >= 50 ? 'text-green-400' : metrics.fps >= 30 ? 'text-yellow-400' : 'text-red-400'}>
            {metrics.fps}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Render Time:</span>
          <span className={metrics.renderTime <= 16.67 ? 'text-green-400' : 'text-red-400'}>
            {metrics.renderTime.toFixed(2)}ms
          </span>
        </div>

        {metrics.memory && metrics.memory > 0 && (
          <div className="flex justify-between">
            <span>Memory:</span>
            <span>{metrics.memory}MB</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Status:</span>
          <span className={metrics.isLowPerformance ? 'text-red-400' : 'text-green-400'}>
            {metrics.isLowPerformance ? 'Low Performance' : 'Optimal'}
          </span>
        </div>
      </div>

      {/* Performance indicator */}
      <div className="mt-2 flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === 0 ? (metrics.fps >= 50 ? 'bg-green-400' : 'bg-gray-400') :
              i === 1 ? (metrics.fps >= 30 ? 'bg-yellow-400' : 'bg-gray-400') :
              (metrics.fps < 30 ? 'bg-red-400' : 'bg-gray-400')
            }`}
          />
        ))}
      </div>
    </div>
  );
}