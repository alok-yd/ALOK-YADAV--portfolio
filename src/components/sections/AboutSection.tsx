import React from 'react';
import { motion } from 'motion/react';
import { User, MapPin, GraduationCap, Briefcase, Globe, Code, Shield } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          02 // IDENTITY DATABASE
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          WHO IS ALOK?
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Summary Holographic Panel */}
        <GlassCard className="lg:col-span-2 space-y-6" glowColor="cyan">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-mono text-lg font-bold text-white">SYSTEM SUMMARY</h3>
              <p className="font-mono text-xs text-cyan-400">STATUS: ACTIVE B.TECH IT STUDENT</p>
            </div>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {PROFILE_DATA.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80 font-mono text-xs">
            <div className="flex items-center space-x-3 text-slate-300">
              <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>{PROFILE_DATA.location}</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-300">
              <Globe className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>Fluent in English (Second Language)</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-300">
              <GraduationCap className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>CCS University (B.Tech IT)</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-300">
              <Shield className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>Indian Tech Innovation</span>
            </div>
          </div>
        </GlassCard>

        {/* Quick Identity Data Points */}
        <div className="space-y-6">
          <GlassCard glowColor="violet" className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/30">
                <Briefcase className="h-5 w-5" />
              </div>
              <h4 className="font-mono text-sm font-bold text-white">RECENT EXPERIENCE</h4>
            </div>
            <div className="space-y-1 font-mono text-xs">
              <div className="text-violet-300 font-semibold">Cognifyz Technologies</div>
              <div className="text-slate-400">Data Analyst Intern</div>
              <div className="text-slate-500 text-[10px]">Jan 2026 – Feb 2026 • Meerut</div>
            </div>
          </GlassCard>

          <GlassCard glowColor="emerald" className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Code className="h-5 w-5" />
              </div>
              <h4 className="font-mono text-sm font-bold text-white">CORE FIELDS</h4>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              {['Data Science', 'Generative AI', 'Full-Stack', 'Machine Learning', 'DSA', 'Robotics'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
