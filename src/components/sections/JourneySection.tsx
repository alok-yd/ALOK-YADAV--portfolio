import React from 'react';
import { motion } from 'motion/react';
import { Rocket, GraduationCap, Briefcase, BookOpen, Sparkles } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          10 // COSMIC TIMELINE
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          JOURNEY & FUTURE VISION
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      {/* 3D Timeline Nodes */}
      <div className="relative max-w-4xl mx-auto space-y-8 font-mono">
        {PROFILE_DATA.journey.map((item, idx) => (
          <GlassCard key={idx} glowColor={idx === 2 ? 'cyan' : 'violet'} className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold">
                  {item.year}
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <div className="text-xs text-cyan-400">{item.subtitle}</div>
                </div>
              </div>
              <span className="text-xs text-slate-500 hidden sm:block">{item.period}</span>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
              {item.description}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Future Vision Highlight Card */}
      <div className="mt-16 max-w-4xl mx-auto">
        <GlassCard glowColor="cyan" className="space-y-4 text-center">
          <div className="inline-flex p-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Sparkles className="h-6 w-6" />
          </div>

          <h3 className="font-mono text-xl font-bold text-white uppercase">FUTURE VISION</h3>

          <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Aiming to pioneer intelligent software systems at the frontier of Generative AI, Data Science, and Autonomous Robotics. Dedicated to continuous learning, real-world engineering excellence, and contributing to Indian innovation.
          </p>
        </GlassCard>
      </div>
    </section>
  );
};
