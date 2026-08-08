import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line } from '@react-three/drei';
import * as THREE from 'three';

export interface TechNode {
  id: string;
  label: string;
  position: [number, number, number];
  color: string;
  connections: string[];
  description: string;
}

export const techNodesData: TechNode[] = [
  {
    id: 'ai',
    label: 'AI CORE',
    position: [0, 0, 0],
    color: '#06b6d4', // Cyan
    connections: ['ml', 'genai', 'ds', 'software', 'robotics'],
    description: 'Artificial Intelligence systems & neural computation.',
  },
  {
    id: 'genai',
    label: 'GENERATIVE AI',
    position: [2.5, 1.8, 0],
    color: '#38bdf8',
    connections: ['llm', 'ai'],
    description: 'LLMs, multi-modal generation, prompt synthesis & Web Services API.',
  },
  {
    id: 'llm',
    label: 'LLM & PROMPTS',
    position: [4.2, 0.5, -0.5],
    color: '#818cf8',
    connections: ['genai'],
    description: 'Context embeddings, zero-shot workflows & model tuning.',
  },
  {
    id: 'ml',
    label: 'MACHINE LEARNING',
    position: [-2.5, 1.8, 0],
    color: '#a855f7', // Violet
    connections: ['ai', 'ds'],
    description: 'Supervised/unsupervised models, regression, feature extraction.',
  },
  {
    id: 'ds',
    label: 'DATA SCIENCE',
    position: [-3.2, -0.8, 0],
    color: '#10b981', // Emerald
    connections: ['ml', 'ai'],
    description: 'Python (Pandas, NumPy), SQL relational mining, anomaly detection.',
  },
  {
    id: 'software',
    label: 'SOFTWARE / FULL-STACK',
    position: [0, -2.5, 0],
    color: '#3b82f6', // Blue
    connections: ['ai', 'robotics'],
    description: 'TypeScript, Web Development, Web Audio API, Web Services.',
  },
  {
    id: 'robotics',
    label: 'ROBOTICS',
    position: [2.8, -2.0, 0],
    color: '#f43f5e', // Rose
    connections: ['software', 'ai'],
    description: 'Sensor perception, LIDAR, decision pipelines & physical AI.',
  },
];

interface TechNodes3DProps {
  onSelectNode?: (node: TechNode | null) => void;
}

export const TechNodes3D: React.FC<TechNodes3DProps> = ({ onSelectNode }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Draw Synapse Connection Lines */}
      {techNodesData.map((node) => {
        return node.connections.map((targetId) => {
          const target = techNodesData.find((n) => n.id === targetId);
          if (!target) return null;

          const isHighlight =
            hoveredNode === node.id || hoveredNode === target.id;

          return (
            <Line
              key={`${node.id}-${targetId}`}
              points={[node.position, target.position]}
              color={isHighlight ? '#38bdf8' : '#334155'}
              lineWidth={isHighlight ? 2 : 1}
              transparent
              opacity={isHighlight ? 0.9 : 0.4}
            />
          );
        });
      })}

      {/* Render 3D Nodes */}
      {techNodesData.map((node) => {
        const isHovered = hoveredNode === node.id;
        const scale = isHovered ? 1.3 : node.id === 'ai' ? 1.2 : 0.8;

        return (
          <group
            key={node.id}
            position={node.position}
            onPointerOver={() => {
              setHoveredNode(node.id);
              if (onSelectNode) onSelectNode(node);
            }}
            onPointerOut={() => {
              setHoveredNode(null);
              if (onSelectNode) onSelectNode(null);
            }}
          >
            {/* Sphere Mesh */}
            <mesh scale={[scale, scale, scale]}>
              <sphereGeometry args={[0.35, 32, 32]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isHovered ? 2.5 : 0.8}
                roughness={0.2}
              />
            </mesh>

            {/* Wireframe Outer Halo */}
            {isHovered && (
              <mesh scale={[scale * 1.5, scale * 1.5, scale * 1.5]}>
                <icosahedronGeometry args={[0.4, 1]} />
                <meshBasicMaterial color="#ffffff" wireframe />
              </mesh>
            )}

            {/* Node Label Text */}
            <Text
              position={[0, node.id === 'ai' ? 0.75 : -0.65, 0]}
              fontSize={node.id === 'ai' ? 0.35 : 0.22}
              color={isHovered ? '#38bdf8' : '#f8fafc'}
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFiD-vYSZwg4oUJI89qCI6744m72I8a44I0.woff"
            >
              {node.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
};
