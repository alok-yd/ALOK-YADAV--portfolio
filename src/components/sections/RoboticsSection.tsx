import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Eye, Cpu, Compass, Zap, Shield, ArrowRight } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { soundEngine } from '../../utils/audio';

interface RoboticsSectionProps {
  onStepChange?: (step: number) => void;
}

export const RoboticsSection: React.FC<RoboticsSectionProps> = ({ onStepChange }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const pipelineSteps = [
    {
      title: 'VISION',
      subtitle: 'Spatial Optical Capture',
      icon: Eye,
      color: 'cyan',
      description: 'LIDAR point clouds, RGB-D camera feeds, and real-time environment depth mapping.',
    },
    {
      title: 'PERCEPTION',
      subtitle: 'Neural Feature Extraction',
      icon: Cpu,
      color: 'emerald',
      description: 'Object identification, spatial bounding boxes, and velocity tracking vectors.',
    },
    {
      title: 'REASONING',
      subtitle: 'Contextual AI Processing',
      icon: Compass,
      color: 'violet',
      description: 'Evaluating spatial obstacles, trajectory physics, and goal-state reward modeling.',
    },
    {
      title: 'DECISION',
      subtitle: 'Algorithmic Action Planning',
      icon: Shield,
      color: 'blue',
      description: 'Generating smooth motion paths, collision avoidance routines, and motor kinematics.',
    },
    {
      title: 'ACTION',
      subtitle: 'Cybernetic Actuation',
      icon: Zap,
      color: 'rose',
      description: 'Executing physical movement across robotic manipulators and autonomous mobility frames.',
    },
  ];

  const handleSelectStep = (idx: number) => {
    soundEngine.playClick();
    setActiveStep(idx);
    if (onStepChange) onStepChange(idx);
  };

  return (
    <section id="robotics" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          09 // CYBERNETIC INTELLIGENCE
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          AI & ROBOTICS PIPELINE
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans">
          Exploring the future intersection of Artificial Intelligence, Computer Vision, and Autonomous Physical Systems.
        </p>
      </div>

      {/* Intelligence Pipeline Stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
        {pipelineSteps.map((step, idx) => {
          const IconComp = step.icon;
          const isActive = activeStep === idx;
          return (
            <GlassCard
              key={step.title}
              glowColor={step.color as 'cyan' | 'violet' | 'emerald' | 'amber' | 'blue'}
              onClick={() => handleSelectStep(idx)}
              className={`transition-all text-center space-y-3 ${
                isActive ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.3)]' : ''
              }`}
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <IconComp className="h-5 w-5" />
              </div>

              <div>
                <div className="font-mono text-xs text-cyan-400 font-bold">STEP 0{idx + 1}</div>
                <h3 className="font-mono text-sm font-extrabold text-white">{step.title}</h3>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Active Pipeline Detail Inspection */}
      <GlassCard className="max-w-3xl mx-auto space-y-4 font-mono" glowColor="cyan">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-3">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <h4 className="text-lg font-bold text-white">
                {pipelineSteps[activeStep].title} — {pipelineSteps[activeStep].subtitle}
              </h4>
              <div className="text-xs text-cyan-400">INTELLIGENCE PIPELINE // STEP 0{activeStep + 1} OF 05</div>
            </div>
          </div>
        </div>

        <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
          {pipelineSteps[activeStep].description}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
          <span>LATENCY TARGET: &lt; 15ms</span>
          <span className="text-cyan-400">STATUS: ACTIVE CONCEPTUAL MODEL</span>
        </div>
      </GlassCard>
    </section>
  );
};
