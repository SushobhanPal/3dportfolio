'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NeuralNetworkProps {
  count?: number;
  radius?: number;
  speed?: number;
  color?: string;
}

export default function NeuralNetwork({ 
  count = 50, 
  radius = 3, 
  speed = 0.5,
  color = '#00f0ff'
}: NeuralNetworkProps) {
  // Generate random neuron positions
  const positions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(Math.random());
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      positions.push(x, y, z);
    }
    return new Float32Array(positions);
  }, [count, radius]);

  // Generate connections between neurons
  const connections = useMemo(() => {
    const connections = [];
    const positionsArray = [];
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(Math.random());
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      positionsArray.push(x, y, z);
    }

    // Create connections between nearby neurons
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const x1 = positionsArray[i * 3];
        const y1 = positionsArray[i * 3 + 1];
        const z1 = positionsArray[i * 3 + 2];
        
        const x2 = positionsArray[j * 3];
        const y2 = positionsArray[j * 3 + 1];
        const z2 = positionsArray[j * 3 + 2];
        
        const distance = Math.sqrt(
          Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2) + Math.pow(z2 - z1, 2)
        );
        
        // Only connect neurons that are close to each other
        if (distance < radius * 0.8) {
          connections.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }
    
    return new Float32Array(connections);
  }, [count, radius]);

  useFrame((state, delta) => {
    // Rotate the entire network
    state.scene.rotation.y += delta * speed * 0.1;
    state.scene.rotation.x += delta * speed * 0.05;
    
    // Pulse effect for neurons
    const time = state.clock.getElapsedTime();
    const pulse = Math.sin(time * 2) * 0.1 + 0.9;
    
    // Update neuron positions slightly for organic movement
    const positionsArray = positions;
    for (let i = 0; i < positionsArray.length; i += 3) {
      const noise = Math.sin(time + i) * 0.05;
      positionsArray[i] += noise * 0.1;
      positionsArray[i + 1] += noise * 0.1;
      positionsArray[i + 2] += noise * 0.1;
    }
  });

  return (
    <group>
      {/* Neurons */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color={color}
          sizeAttenuation
          transparent
          opacity={0.8}
        />
      </points>

      {/* Connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          linewidth={1}
        />
      </lineSegments>

      {/* Central core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00f0ff"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}