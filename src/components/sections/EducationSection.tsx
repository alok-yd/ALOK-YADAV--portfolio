import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          05 // ACADEMIC TRAJECTORY
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          EDUCATION
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {PROFILE_DATA.education.map((edu, idx) => (
          <GlassCard
            key={idx}
            glowColor={idx === 0 ? 'cyan' : 'violet'}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-mono text-lg font-bold text-white">{edu.institution}</h3>
                <div className="font-mono text-xs font-semibold text-cyan-400">{edu.degree}</div>
              </div>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-slate-500">FIELD OF STUDY</span>
                <span className="text-cyan-300 font-semibold">{edu.field}</span>
              </div>

              <div className="flex items-center justify-between text-slate-400">
                <span className="text-slate-500">TIMELINE</span>
                <div className="flex items-center space-x-1 text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{edu.period}</span>
                </div>
              </div>
            </div>

            {edu.details && (
              <p className="pt-2 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 font-sans">
                {edu.details}
              </p>
            )}
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
