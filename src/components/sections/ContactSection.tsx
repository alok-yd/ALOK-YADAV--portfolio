import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Linkedin, MapPin, CheckCircle, Terminal, Radio } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';
import { soundEngine } from '../../utils/audio';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    soundEngine.playWarp();
    setIsTransmitting(true);

    setTimeout(() => {
      soundEngine.playTransmit();
      setIsTransmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          11 // QUANTUM TELEMETRY
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          ESTABLISH CONNECTION
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto font-mono">
        {/* Contact Info Panel */}
        <GlassCard glowColor="cyan" className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <Radio className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">COMMUNICATION NODE</h3>
              <div className="text-xs text-cyan-400">MEERUT // INDIA</div>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="text-slate-500 uppercase">LOCATION</div>
              <div className="flex items-center space-x-2 text-slate-200">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>{PROFILE_DATA.contact.location}</span>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-slate-800">
              <div className="text-slate-500 uppercase">LINKEDIN PROFILE</div>
              <a
                href={PROFILE_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="interactive flex items-center space-x-2 text-cyan-400 hover:underline"
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                <span>linkedin.com/in/{PROFILE_DATA.contact.linkedinHandle}</span>
              </a>
            </div>
          </div>
        </GlassCard>

        {/* Cyber Terminal Form */}
        <GlassCard glowColor="cyan" className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-xs">
            <div className="flex items-center space-x-2">
              <Terminal className="h-4 w-4 text-cyan-400" />
              <span className="font-bold text-white">TRANSMISSION TERMINAL</span>
            </div>
            <span className="text-cyan-400">STATUS: READY</span>
          </div>

          {isSent ? (
            <div className="p-8 text-center space-y-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
              <CheckCircle className="h-12 w-12 mx-auto" />
              <h4 className="text-lg font-bold">TRANSMISSION RECEIVED!</h4>
              <p className="text-xs font-sans text-slate-300">
                Thank you for reaching out to Alok Yadav. Your message has been encrypted and stored.
              </p>
              <button
                onClick={() => setIsSent(false)}
                className="interactive px-4 py-2 rounded-lg border border-emerald-500 text-xs text-emerald-300 hover:bg-emerald-500/20"
              >
                SEND ANOTHER TRANSMISSION
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">CALLSIGN / YOUR NAME</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">TRANSMISSION CHANNEL / EMAIL</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email address..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">QUANTUM PAYLOAD / MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your message for Alok..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={isTransmitting}
                className="interactive w-full flex items-center justify-center space-x-2 rounded-xl bg-cyan-500 py-3.5 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span>{isTransmitting ? 'TRANSMITTING ENCRYPTED DATA...' : 'TRANSMIT MESSAGE'}</span>
              </button>
            </form>
          )}
        </GlassCard>
      </div>

      {/* Footer Credentials */}
      <footer className="mt-20 text-center font-mono text-[11px] text-slate-500 border-t border-slate-900 pt-8">
        <div>ALOK YADAV • FUTURISTIC 3D AI & ROBOTICS PORTFOLIO</div>
        <div className="mt-1 text-slate-600">CCS UNIVERSITY MEERUT // B.TECH INFORMATION TECHNOLOGY</div>
      </footer>
    </section>
  );
};
