import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const SpaceScene: React.FC = () => {
  const starsRef = useRef<THREE.Points>(null);
  const nebulaRef = useRef<THREE.Points>(null);

  // Deep space starfield positions
  const starCount = 2000;
  const starPositions = React.useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    return pos;
  }, [starCount]);

  // Cosmic Nebula Cloud particles
  const nebulaCount = 500;
  const { nebulaPositions, nebulaColors } = React.useMemo(() => {
    const pos = new Float32Array(nebulaCount * 3);
    const col = new Float32Array(nebulaCount * 3);

    const color1 = new THREE.Color('#0284c7'); // Cyan
    const color2 = new THREE.Color('#7e22ce'); // Violet
    const color3 = new THREE.Color('#1e1b4b'); // Deep indigo

    for (let i = 0; i < nebulaCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;

      const mixedColor = color1.clone().lerp(color2, Math.random());
      if (Math.random() > 0.6) mixedColor.lerp(color3, 0.5);

      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }

    return { nebulaPositions: pos, nebulaColors: col };
  }, [nebulaCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.02;
      starsRef.current.rotation.x = Math.sin(t * 0.01) * 0.05;
    }

    if (nebulaRef.current) {
      nebulaRef.current.rotation.y = -t * 0.015;
    }
  });

  return (
    <group>
      {/* Background Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#f8fafc"
          transparent
          opacity={0.7}
        />
      </points>

      {/* Cosmic Nebula Cloud */}
      <points ref={nebulaRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nebulaPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[nebulaColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.8}
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
