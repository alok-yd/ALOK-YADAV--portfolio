import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Cpu, Sparkles, Terminal, ChevronRight } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { soundEngine } from '../../utils/audio';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onHoverCore?: (hovered: boolean) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-20 pb-12 text-center text-white"
    >
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="z-10 max-w-4xl space-y-6"
      >
        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
          </span>
          <span className="tracking-wider uppercase">B.TECH IT STUDENT @ CCSU • EX-DATA ANALYST INTERN</span>
        </div>

        {/* Main Name Heading */}
        <div className="space-y-2">
          <h1 className="font-mono text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400">
            {PROFILE_DATA.name.toUpperCase()}
          </h1>

          <div className="font-mono text-xs sm:text-sm md:text-base font-semibold tracking-widest text-cyan-400 uppercase">
            DATA • AI • SOFTWARE • ROBOTICS
          </div>
        </div>

        {/* Headline & Concise Positioning Statement */}
        <p className="mx-auto max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
          Building intelligent digital systems at the intersection of Machine Learning, Data Analytics, Generative AI, and Autonomous Robotics.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigate('projects');
            }}
            className="interactive group flex items-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-mono text-xs font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>EXPLORE PROJECTS</span>
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigate('about');
            }}
            className="interactive flex items-center space-x-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 font-mono text-xs font-semibold text-slate-200 transition-all hover:border-cyan-500/50 hover:bg-slate-800 hover:text-white"
          >
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>IDENTITY LOGS</span>
          </button>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => {
          soundEngine.playClick();
          onNavigate('about');
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="interactive absolute bottom-8 z-10 flex flex-col items-center font-mono text-[10px] tracking-widest text-slate-400 hover:text-cyan-400"
      >
        <span>SCROLL TO ENTER</span>
        <ArrowDown className="mt-1 h-4 w-4 text-cyan-400" />
      </motion.button>
    </section>
  );
};
