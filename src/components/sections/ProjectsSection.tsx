import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Sparkles, Filter, X, Cpu, Layers } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { PROFILE_DATA, ProjectItem } from '../../data/profile';
import { soundEngine } from '../../utils/audio';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Data Science & Python', 'Generative AI & Web Services', 'Web Audio API & Interactive 3D', 'Robotics & AI Vision'];

  const filteredProjects =
    selectedFilter === 'All'
      ? PROFILE_DATA.projects
      : PROFILE_DATA.projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12 space-y-3">
        <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
          07 // PROJECT VAULT
        </div>
        <h2 className="font-mono text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          PROJECTS & BLUEPRINTS
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans">
          Functional software builds and technical architecture blueprints across AI, Data Science, Web, and Robotics.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12 font-mono text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              soundEngine.playClick();
              setSelectedFilter(cat);
            }}
            className={`interactive px-3.5 py-1.5 rounded-xl border transition-all ${
              selectedFilter === cat
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <GlassCard
            key={project.id}
            glowColor={project.featured ? 'cyan' : 'violet'}
            className="flex flex-col justify-between space-y-6 group"
            onClick={() => setActiveModalProject(project)}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                  {project.category}
                </span>

                <span
                  className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-md ${
                    project.status === 'Completed'
                      ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="font-mono text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                {project.description}
              </p>
            </div>

            {/* Metrics */}
            {project.metrics && (
              <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-800/80 font-mono text-xs">
                {project.metrics.map((m, mIdx) => (
                  <div key={mIdx}>
                    <div className="text-[10px] text-slate-500 uppercase">{m.label}</div>
                    <div className="font-semibold text-cyan-400">{m.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Badges & View Details */}
            <div className="flex items-center justify-between pt-2 font-mono text-xs">
              <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded border border-slate-800 bg-slate-900 text-slate-400 text-[10px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span className="text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                <span>INSPECT</span>
                <span>→</span>
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl rounded-2xl border border-cyan-500/40 bg-slate-900 p-6 sm:p-8 text-white shadow-[0_0_50px_rgba(6,182,212,0.3)] space-y-6 font-mono"
            >
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setActiveModalProject(null);
                }}
                className="interactive absolute right-4 top-4 p-2 rounded-lg border border-slate-800 bg-slate-950 text-slate-400 hover:text-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs text-cyan-400">{activeModalProject.category}</span>
                <h3 className="text-2xl font-bold">{activeModalProject.title}</h3>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                {activeModalProject.longDescription}
              </p>

              {activeModalProject.metrics && (
                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-slate-800 bg-slate-950">
                  {activeModalProject.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-[10px] text-slate-500">{m.label}</div>
                      <div className="text-base font-bold text-cyan-400">{m.value}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {activeModalProject.technologies.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-800">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="interactive flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-950 text-xs text-slate-200 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    <Github className="h-4 w-4" />
                    <span>GITHUB REPO</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
