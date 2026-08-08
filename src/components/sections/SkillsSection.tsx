import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Code2, Database, Terminal, Layers, Sparkles, AudioWaveform } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';
import { soundEngine } from '../../utils/audio';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'ALL SKILLS' },
    { id: 'web', label: 'WEB & APIS' },
    { id: 'data', label: 'DATA & PYTHON' },
    { id: 'ai', label: 'AI & ML' },
  ];

  const skillsList = [
    {
      name: 'Web Development',
      category: 'web',
      icon: Code2,
      glow: 'cyan',
      description: 'Building modern responsive web interfaces and full-stack architectures.',
      topSkill: true,
    },
    {
      name: 'Web Services API',
      category: 'web',
      icon: Layers,
      glow: 'blue',
      description: 'RESTful endpoints, external API integrations, JSON datastreams.',
      topSkill: true,
    },
    {
      name: 'Web Audio API',
      category: 'web',
      icon: AudioWaveform,
      glow: 'violet',
      description: 'Procedural audio synthesis, oscillators, spatial frequency nodes.',
      topSkill: true,
    },
    {
      name: 'Python',
      category: 'data',
      icon: Terminal,
      glow: 'emerald',
      description: 'Data wrangling, script automation, algorithmic computations.',
      topSkill: false,
    },
    {
      name: 'Pandas & NumPy',
      category: 'data',
      icon: Database,
      glow: 'emerald',
      description: 'Dataset cleaning, matrix transformations, trend analysis.',
      topSkill: false,
    },
    {
      name: 'SQL & Relational DBs',
      category: 'data',
      icon: Database,
      glow: 'amber',
      description: 'Complex joins, extraction queries, data normalization.',
      topSkill: false,
    },
    {
      name: 'Generative AI',
      category: 'ai',
      icon: Sparkles,
      glow: 'cyan',
      description: 'LLM workflows, prompt structures, multi-modal synthesis.',
      topSkill: false,
    },
    {
      name: 'Machine Learning',
      category: 'ai',
      icon: Cpu,
      glow: 'violet',
      description: 'Data preprocessing, anomaly detection, predictive logic.',
      topSkill: false,
    },
    {
      name: 'Data Structures & Algorithms (DSA)',
      category: 'all',
      icon: Terminal,
      glow: 'blue',
      description: 'Problem-solving efficiency, memory-bound algorithms.',
      topSkill: false,
    },
  ];

  const filteredSkills =
    selectedCategory === 'all'
      ? skillsList
      : skillsList.filter((s) => s.category === selectedCategory || s.category === 'all');

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          03 // TECHNICAL STACK
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          TECH STACK & SKILLS
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans">
          Technical competencies verified by academic projects, internships, and certification achievements.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12 font-mono text-xs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              soundEngine.playClick();
              setSelectedCategory(cat.id);
            }}
            className={`interactive px-4 py-2 rounded-xl border transition-all ${
              selectedCategory === cat.id
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => {
          const IconComponent = skill.icon;
          return (
            <GlassCard
              key={skill.name}
              glowColor={skill.glow as 'cyan' | 'violet' | 'emerald' | 'amber' | 'blue'}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-mono text-base font-bold text-white">{skill.name}</h3>
                </div>

                {skill.topSkill && (
                  <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full border border-cyan-400/50 bg-cyan-500/20 text-cyan-300">
                    TOP SKILL
                  </span>
                )}
              </div>

              <p className="text-slate-300 text-xs leading-relaxed">{skill.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
};
