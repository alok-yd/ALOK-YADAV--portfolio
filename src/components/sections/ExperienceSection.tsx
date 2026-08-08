import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Terminal } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          04 // PROFESSIONAL LOGS
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          EXPERIENCE
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      {/* Holographic Timeline */}
      <div className="relative max-w-4xl mx-auto space-y-8">
        {/* Timeline Axis Line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent -translate-x-1/2 hidden sm:block" />

        {PROFILE_DATA.experience.map((exp, idx) => (
          <div key={idx} className="relative">
            {/* Timeline Center Node */}
            <div className="absolute left-1/2 top-6 -translate-x-1/2 hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400 bg-slate-950 text-cyan-400 shadow-[0_0_15px_#06b6d4]">
              <Briefcase className="h-4 w-4" />
            </div>

            <GlassCard glowColor="cyan" className="space-y-6 sm:w-[calc(100%-3rem)] sm:ml-auto">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-mono text-xl font-bold text-white">{exp.company}</h3>
                  <div className="font-mono text-sm font-semibold text-cyan-400">{exp.role}</div>
                </div>

                <div className="space-y-1 font-mono text-xs text-slate-400 text-right">
                  <div className="flex items-center space-x-1.5 justify-end">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 justify-end text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Verified Highlights from PDF */}
              <div className="space-y-3">
                <div className="font-mono text-xs font-semibold text-cyan-300 uppercase tracking-wider flex items-center space-x-2">
                  <Terminal className="h-4 w-4" />
                  <span>KEY RESPONSIBILITIES & WORKFLOWS</span>
                </div>

                <ul className="space-y-2.5 font-sans text-sm text-slate-300">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Tag Array */}
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-2 font-mono text-xs">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
};
