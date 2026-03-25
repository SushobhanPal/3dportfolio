'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

interface SkillSphereProps {
  skills: Array<{ name: string; color?: string }>;
  radius?: number;
  speed?: number;
}

export default function SkillSphere({ 
  skills, 
  radius = 3, 
  speed = 0.5 
}: SkillSphereProps) {
  // Generate positions on a sphere surface
  const skillPositions = useMemo(() => {
    return skills.map((skill, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length);
      const theta = Math.sqrt(skills.length * Math.PI) * phi;
      
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      
      return {
        ...skill,
        position: [x, y, z] as [number, number, number],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ] as [number, number, number]
      };
    });
  }, [skills, radius]);

  useFrame((state, delta) => {
    // Rotate the sphere
    state.scene.rotation.y += delta * speed * 0.1;
    state.scene.rotation.x += delta * speed * 0.05;
  });

  return (
    <group>
      {/* Sphere wireframe */}
      <mesh>
        <wireframeGeometry args={[new THREE.SphereGeometry(radius, 16, 16)]} />
        <lineBasicMaterial color="#00f0ff" transparent opacity={0.1} />
      </mesh>

      {/* Skill labels */}
      {skillPositions.map((skill, index) => (
        <Text
          key={index}
          position={skill.position}
          rotation={skill.rotation}
          fontSize={0.3}
          color={skill.color || '#ffffff'}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {skill.name}
        </Text>
      ))}

      {/* Central AI core */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00f0ff"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
        />
      </mesh>
    </group>
  );
}