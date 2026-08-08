import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RoboticsCore3DProps {
  activeStep?: number;
}

export const RoboticsCore3D: React.FC<RoboticsCore3DProps> = ({ activeStep = 0 }) => {
  const robotRef = useRef<THREE.Group>(null);
  const scannerRef = useRef<THREE.Mesh>(null);
  const lidarRef = useRef<THREE.Points>(null);

  // Generate LIDAR Point Cloud Ring
  const pointCount = 300;
  const lidarPositions = React.useMemo(() => {
    const pos = new Float32Array(pointCount * 3);
    for (let i = 0; i < pointCount; i++) {
      const angle = (i / pointCount) * Math.PI * 2;
      const radius = 2.8 + Math.random() * 0.4;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, [pointCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (robotRef.current) {
      robotRef.current.rotation.y = t * 0.25;
    }

    if (scannerRef.current) {
      scannerRef.current.position.y = Math.sin(t * 2) * 1.8;
    }

    if (lidarRef.current) {
      lidarRef.current.rotation.y = -t * 0.5;
    }
  });

  const stepColors = ['#06b6d4', '#10b981', '#a855f7', '#3b82f6', '#f43f5e'];
  const currentColor = stepColors[activeStep % stepColors.length];

  return (
    <group>
      {/* Central Cybernetic Body Structure */}
      <group ref={robotRef}>
        {/* Head Unit */}
        <mesh position={[0, 1.4, 0]}>
          <boxGeometry args={[0.8, 0.7, 0.8]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Visor / Optical Sensor */}
        <mesh position={[0, 1.45, 0.42]}>
          <boxGeometry args={[0.6, 0.18, 0.05]} />
          <meshBasicMaterial color={currentColor} />
        </mesh>

        {/* Neck Axis */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.3, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.8} />
        </mesh>

        {/* Chest Frame */}
        <mesh position={[0, 0.2, 0]}>
          <octahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive={currentColor}
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>

        {/* Core Power Crystal */}
        <mesh position={[0, 0.2, 0]}>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshBasicMaterial color={currentColor} />
        </mesh>
      </group>

      {/* Vertical Scanning Laser Plane */}
      <mesh ref={scannerRef} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial
          color={currentColor}
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* LIDAR Point Cloud Ring */}
      <points ref={lidarRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[lidarPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color={currentColor}
          transparent
          opacity={0.8}
        />
      </points>
    </group>
  );
};
