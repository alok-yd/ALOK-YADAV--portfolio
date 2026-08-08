import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AICoreProps {
  hovered?: boolean;
  onHoverChange?: (hovered: boolean) => void;
  scale?: number;
}

export const AICoreMesh: React.FC<AICoreProps> = ({ hovered, onHoverChange, scale = 1 }) => {
  const coreRef = useRef<THREE.Group>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const [localHover, setLocalHover] = useState(false);
  const isHovered = hovered ?? localHover;

  // Generate particle positions for the AI core aura
  const particleCount = 180;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      // Gentle floating animation
      coreRef.current.position.y = Math.sin(t * 1.2) * 0.15;
      coreRef.current.rotation.y = t * 0.2;
    }

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x = t * 0.5;
      innerMeshRef.current.rotation.y = t * 0.8;
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.x = -t * 0.3;
      outerWireRef.current.rotation.z = t * 0.4;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.8) * 0.2;
      ring1Ref.current.rotation.y = t * 0.6;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.8) * 0.2;
      ring2Ref.current.rotation.z = -t * 0.5;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.15;
    }
  });

  const handlePointerOver = () => {
    setLocalHover(true);
    if (onHoverChange) onHoverChange(true);
  };

  const handlePointerOut = () => {
    setLocalHover(false);
    if (onHoverChange) onHoverChange(false);
  };

  const currentScale = (isHovered ? 1.2 : 1.0) * scale;

  return (
    <group
      ref={coreRef}
      scale={[currentScale, currentScale, currentScale]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Inner Glowing Crystal Core */}
      <mesh ref={innerMeshRef}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color={isHovered ? '#38bdf8' : '#0284c7'}
          emissive={isHovered ? '#0284c7' : '#0369a1'}
          emissiveIntensity={isHovered ? 2.2 : 1.2}
          roughness={0.1}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Outer Holographic Geometric Cage */}
      <mesh ref={outerWireRef}>
        <octahedronGeometry args={[1.8, 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#06b6d4"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>

      {/* Orbital Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.4, 0.02, 16, 100]} />
        <meshBasicMaterial color={isHovered ? '#f43f5e' : '#38bdf8'} />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.9, 0.015, 16, 100]} />
        <meshBasicMaterial color="#a855f7" />
      </mesh>

      {/* Floating Particles Aura */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color={isHovered ? '#38bdf8' : '#e0f2fe'}
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Central Point Light */}
      <pointLight
        color={isHovered ? '#38bdf8' : '#0284c7'}
        intensity={isHovered ? 6 : 3}
        distance={10}
      />
    </group>
  );
};
