'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

interface CanvasWrapperProps {
  children: React.ReactNode;
  camera?: any;
  className?: string;
  performanceMode?: boolean;
}

export default function CanvasWrapper({ 
  children, 
  camera = { position: [0, 0, 5], fov: 75 },
  className = '',
  performanceMode = false 
}: CanvasWrapperProps) {
  return (
    <Canvas
      camera={camera}
      className={className}
      dpr={performanceMode ? 1 : window.devicePixelRatio}
      gl={{
        antialias: !performanceMode,
        powerPreference: 'high-performance',
        alpha: true,
        stencil: false,
        depth: false,
      }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        
        {/* Cyberpunk environment lighting */}
        <Environment preset="city" />
        
        {/* Custom cyberpunk lighting */}
        <group>
          <pointLight 
            position={[-5, 5, -5]} 
            color="#00f0ff" 
            intensity={0.5} 
          />
          <pointLight 
            position={[5, -5, 5]} 
            color="#a020f0" 
            intensity={0.3} 
          />
        </group>

        {children}
      </Suspense>
      
      {/* Performance-optimized orbit controls */}
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        autoRotate={true}
        autoRotateSpeed={0.5}
        enabled={!performanceMode}
      />
    </Canvas>
  );
}