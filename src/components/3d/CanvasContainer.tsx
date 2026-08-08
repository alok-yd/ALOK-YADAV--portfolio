import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SpaceScene } from './SpaceScene';
import { AICoreMesh } from './AICore';
import { TechNodes3D, TechNode } from './TechNodes3D';
import { RoboticsCore3D } from './RoboticsCore3D';

interface CanvasContainerProps {
  mode: 'hero' | 'technodes' | 'robotics' | 'space-only';
  onHoverCore?: (hovered: boolean) => void;
  onSelectNode?: (node: TechNode | null) => void;
  robotStep?: number;
}

export const CanvasContainer: React.FC<CanvasContainerProps> = ({
  mode,
  onHoverCore,
  onSelectNode,
  robotStep = 0,
}) => {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGL(!!gl);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-950 font-mono text-xs text-slate-400">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-center">
          <span className="text-cyan-400 font-bold block mb-1">SYSTEM WARNING</span>
          <span>WebGL Acceleration Disabled. Displaying Holographic Canvas Mode.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#38bdf8" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#a855f7" />

        <Suspense fallback={null}>
          <SpaceScene />

          {mode === 'hero' && (
            <AICoreMesh onHoverChange={onHoverCore} scale={1.1} />
          )}

          {mode === 'technodes' && (
            <TechNodes3D onSelectNode={onSelectNode} />
          )}

          {mode === 'robotics' && (
            <RoboticsCore3D activeStep={robotStep} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
