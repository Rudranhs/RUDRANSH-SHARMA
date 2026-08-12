import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, Cpu, Code2, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  const { details } = project;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-40"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative z-50 w-full max-w-3xl glass-panel border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden bg-zinc-950/95 max-h-[90vh] overflow-y-auto"
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-white/10 text-white font-mono text-xs border border-white/15">
                  PROJECT {project.number}
                </span>
                <span className="text-xs font-mono text-zinc-400 uppercase">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-1">
                {project.tagline}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tech Stack Badges */}
          <div className="py-6 border-b border-white/10 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-xl bg-zinc-900 border border-white/15 text-white font-mono text-xs font-medium flex items-center space-x-1.5"
              >
                <Code2 className="w-3.5 h-3.5 text-blue-400" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          {/* Project Details Sections */}
          <div className="py-6 space-y-8">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Overview</span>
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                {details.overview}
              </p>
            </div>

            {/* Problem & Solution Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10">
                <h5 className="text-xs font-mono uppercase text-red-400 tracking-wider mb-2">Problem Statement</h5>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{details.problem}</p>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10">
                <h5 className="text-xs font-mono uppercase text-emerald-400 tracking-wider mb-2">Engineered Solution</h5>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{details.solution}</p>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-3 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-blue-400" />
                <span>Key Features & Functional Specifications</span>
              </h4>
              <ul className="space-y-2.5">
                {details.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Development Approach */}
            {details.approach && (
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-2 flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-zinc-300" />
                  <span>Development & Execution Approach</span>
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{details.approach}</p>
              </div>
            )}
          </div>

          {/* Footer Action */}
          <div className="pt-6 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-white text-black font-heading font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
