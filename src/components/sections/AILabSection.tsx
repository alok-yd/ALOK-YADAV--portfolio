import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, Database, Bot, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';
import { soundEngine } from '../../utils/audio';

export const AILabSection: React.FC = () => {
  const [activeModule, setActiveModule] = useState<string>('gen-ai');
  const [prepProgress, setPrepProgress] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([
    'SYSTEM READY: Select AI Laboratory Module to initiate simulation.',
  ]);

  const runDataPrepSimulation = () => {
    soundEngine.playWarp();
    setIsProcessing(true);
    setPrepProgress(0);
    setLogs(['INITIATING PYTHON DATA PREPROCESSING PIPELINE...', 'LOAD: Pandas DataFrame shape=(50000, 18)']);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setPrepProgress(progress);

      if (progress === 40) {
        setLogs((prev) => [...prev, 'EXECUTING NUMPY VECTORIZED ANOMALY FILTER...']);
      } else if (progress === 80) {
        setLogs((prev) => [...prev, 'SQL RELATIONAL EXTRACT: Joining database tables...']);
      } else if (progress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        soundEngine.playTransmit();
        setLogs((prev) => [...prev, 'SUCCESS: Data preprocessed. Accuracy improved to 99.4%.']);
      }
    }, 400);
  };

  return (
    <section id="ailab" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          08 // CONCEPTUAL RESEARCH LAB
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          AI LABORATORY
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans">
          Interactive laboratory modules modeling Alok's core technical focus areas in AI, Data Science, and Machine Learning.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Module Selection Navigation */}
        <div className="space-y-4">
          <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest px-2">
            SELECT MODULE
          </div>

          {PROFILE_DATA.aiLabModules.map((mod) => {
            const isActive = activeModule === mod.id;
            return (
              <GlassCard
                key={mod.id}
                glowColor={isActive ? 'cyan' : 'blue'}
                interactive={true}
                onClick={() => setActiveModule(mod.id)}
                className={`transition-all ${isActive ? 'border-cyan-400 bg-cyan-500/20' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-bold text-white">{mod.title}</h3>
                    <div className="font-mono text-[10px] text-cyan-300">{mod.subtitle}</div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Active Module Simulation Workbench */}
        <GlassCard className="lg:col-span-2 space-y-6 font-mono" glowColor="cyan">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <div className="text-xs text-cyan-400">SIMULATION WORKBENCH</div>
              <h3 className="text-xl font-bold text-white uppercase">
                {PROFILE_DATA.aiLabModules.find((m) => m.id === activeModule)?.title} MODULE
              </h3>
            </div>

            <button
              onClick={runDataPrepSimulation}
              disabled={isProcessing}
              className="interactive flex items-center space-x-2 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>RUN PIPELINE TEST</span>
            </button>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
            {PROFILE_DATA.aiLabModules.find((m) => m.id === activeModule)?.description}
          </p>

          {/* Progress Indicator */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>PIPELINE EXECUTION STATE</span>
              <span className="text-cyan-400">{prepProgress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950 p-[1px] border border-slate-800">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-300 shadow-[0_0_12px_#06b6d4]"
                style={{ width: `${prepProgress}%` }}
              />
            </div>
          </div>

          {/* Telemetry Output Terminal */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-slate-900 pb-2 text-[10px] text-slate-500">
              <span>TELEMETRY LOGS</span>
              <span className="text-cyan-400">PYTHON 3.12 // PANDAS // SQL</span>
            </div>

            <div className="space-y-1.5 font-mono text-[11px] max-h-36 overflow-y-auto">
              {logs.map((log, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-cyan-300">
                  <span className="text-slate-600">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
