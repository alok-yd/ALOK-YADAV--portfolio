import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Cpu, ShieldCheck } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const navLinks = [
  { id: 'hero', label: '01 HOME' },
  { id: 'about', label: '02 ABOUT' },
  { id: 'skills', label: '03 SKILLS' },
  { id: 'experience', label: '04 EXPERIENCE' },
  { id: 'education', label: '05 EDUCATION' },
  { id: 'certifications', label: '06 CERTS' },
  { id: 'projects', label: '07 PROJECTS' },
  { id: 'ailab', label: '08 AI LAB' },
  { id: 'robotics', label: '09 ROBOTICS' },
  { id: 'journey', label: '10 JOURNEY' },
  { id: 'contact', label: '11 CONTACT' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted());

  const toggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleLinkClick = (id: string) => {
    soundEngine.playClick();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between rounded-full border border-slate-800/80 bg-slate-950/80 px-4 sm:px-6 py-2.5 backdrop-blur-xl shadow-[0_0_25px_rgba(2,132,199,0.15)]">
          {/* Brand Logo / Identity */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="interactive flex items-center space-x-3 text-left group"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 transition-all group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_#06b6d4]">
              <Cpu className="h-4 w-4 animate-pulse" />
            </div>
            <div>
              <div className="font-mono text-sm font-bold tracking-wider text-slate-100 group-hover:text-cyan-400 transition-colors">
                ALOK YADAV
              </div>
              <div className="font-mono text-[9px] text-cyan-400/80 tracking-widest hidden sm:block">
                AI • DATA • ROBOTICS
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 font-mono text-[11px] font-medium tracking-wider">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`interactive px-2.5 py-1 rounded-md transition-all ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Audio Toggle & Mobile Menu Switch */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleSound}
              className="interactive flex items-center space-x-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-mono text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              title="Toggle Audio Engine"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-slate-500" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
              )}
              <span className="hidden sm:inline text-[10px]">
                {isMuted ? 'MUTE' : 'AUDIO'}
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="interactive xl:hidden p-2 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Holographic Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col bg-slate-950/95 backdrop-blur-2xl p-6 xl:hidden pt-24 font-mono">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800 text-xs text-cyan-400">
            <span>COMMAND NAVIGATION MENU</span>
            <ShieldCheck className="h-4 w-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto max-h-[75vh]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`interactive flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'border-slate-800/80 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span className="text-xs font-semibold">{link.label}</span>
                  <span className="text-[10px] text-slate-500">→</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
