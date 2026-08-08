import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(soundEngine.isMuted());

  useEffect(() => {
    // 11 second total sequence split across 5 phases
    // Phase 1 (0-2s): Darkness & faint cosmic noise
    // Phase 2 (2-4.5s): Space / Star field acceleration
    // Phase 3 (4.5-7s): Galaxy & Nebula convergence
    // Phase 4 (7-9.5s): Gravitational Wormhole warp
    // Phase 5 (9.5-11s): AI Core System Online

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete();
          return 100;
        }
        const next = prev + 1;
        
        // Update phase based on percentage
        if (next < 20) setPhase(1);
        else if (next < 45) setPhase(2);
        else if (next < 70) setPhase(3);
        else if (next < 90) {
          if (phase !== 4) soundEngine.playWarp();
          setPhase(4);
        } else setPhase(5);

        return next;
      });
    }, 110); // 100 steps * 110ms = 11s

    return () => clearInterval(interval);
  }, [onComplete, phase]);

  const handleSkip = () => {
    soundEngine.playWarp();
    onComplete();
  };

  const toggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsAudioMuted(muted);
  };

  const phaseCaptions = [
    'INITIALIZING DIGITAL QUANTUM ENVIRONMENT...',
    'INITIALIZING STARFIELD & DEEP SPACE TENSORS...',
    'CONVERGING NEURAL GALAXY DATASTREAMS...',
    'GRAVITATIONAL WORMHOLE WARP ENGAGED...',
    'AI CORE ONLINE. ENTERING ALOK\'S DIGITAL UNIVERSE.'
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1.2 } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black p-8 text-white select-none overflow-hidden"
      >
        {/* Top bar with audio toggle and skip button */}
        <div className="z-20 flex w-full max-w-6xl items-center justify-between text-xs tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-cyan-400 uppercase">SYS_INITIALIZE // ALOK_YADAV_PORTFOLIO</span>
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={toggleSound}
              className="interactive flex items-center space-x-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
            >
              {isAudioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-cyan-400" />}
              <span className="font-mono text-[11px] uppercase">{isAudioMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
            </button>

            <button
              onClick={handleSkip}
              className="interactive flex items-center space-x-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1.5 font-mono text-cyan-300 transition-all hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              <span>SKIP INTRO</span>
              <FastForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Phase Visual Centerpiece */}
        <div className="relative flex flex-1 flex-col items-center justify-center text-center">
          {/* Warp / Wormhole Effect CSS Canvas Overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {phase >= 2 && (
              <div
                className={`h-96 w-96 rounded-full border border-cyan-500/20 transition-all duration-1000 ${
                  phase === 4
                    ? 'scale-[3] border-cyan-400/80 shadow-[0_0_80px_#06b6d4] animate-spin'
                    : 'scale-100'
                }`}
              />
            )}
            {phase >= 3 && (
              <div
                className={`absolute h-[500px] w-[500px] rounded-full border border-violet-500/20 transition-all duration-1000 ${
                  phase === 4 ? 'scale-[2.5] border-violet-400/80' : 'scale-100'
                }`}
              />
            )}
          </div>

          {/* Central Holographic Typography */}
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="z-10 max-w-xl px-4"
          >
            <div className="mb-2 font-mono text-xs text-cyan-400 uppercase tracking-widest">
              PHASE 0{phase} / 05 — {progress}%
            </div>
            <h1 className="mb-4 font-mono text-xl sm:text-2xl font-bold tracking-wider text-slate-100">
              {phaseCaptions[phase - 1]}
            </h1>
            <p className="font-mono text-xs text-slate-400">
              ALOK YADAV • CCSU B.TECH IT • AI & DATA SCIENCE
            </p>
          </motion.div>
        </div>

        {/* Bottom Loading Bar */}
        <div className="z-20 w-full max-w-xl space-y-3 font-mono">
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>NEURAL LINK AGENT</span>
            <span className="text-cyan-400">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900 p-[1px] border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 transition-all duration-150 shadow-[0_0_12px_#06b6d4]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>STATUS: {phase === 5 ? 'SYSTEM READY' : 'PRE-FETCHING ENGINE'}</span>
            <span>MEERUT // INDIA</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
