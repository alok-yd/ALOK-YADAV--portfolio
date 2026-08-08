import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Sparkles, CheckCircle } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA } from '../../data/profile';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          06 // VERIFIED CREDENTIALS
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          CERTIFICATIONS
        </h2>
        <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full shadow-[0_0_12px_#06b6d4]" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {PROFILE_DATA.certifications.map((cert, idx) => (
          <GlassCard
            key={idx}
            glowColor={idx === 0 ? 'cyan' : 'emerald'}
            className="space-y-4 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                VERIFIED CREDENTIAL
              </span>
            </div>

            <div>
              <h3 className="font-mono text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                {cert.title}
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-1">{cert.issuer}</p>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center space-x-1 text-cyan-400">
                <CheckCircle className="h-3.5 w-3.5" />
                <span>AUTHENTICATED</span>
              </span>
              <span className="text-[10px] text-slate-500">SYSTEM ID: CERT_00{idx + 1}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
