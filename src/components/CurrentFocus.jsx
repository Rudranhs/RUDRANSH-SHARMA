import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Code, Brain, Cpu, ArrowUpRight } from 'lucide-react';
import { currentFocusData } from '../data/portfolioData';
import Focus3DModel from './3D/Focus3DModel';

export default function CurrentFocus() {
  return (
    <section className="relative py-20 px-4 sm:px-8 border-t border-white/5 bg-[#030303]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl glass-panel border border-white/15 p-8 sm:p-12 relative overflow-hidden text-center shadow-2xl"
        >
          {/* Subtle Aura Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 mb-6">
            <Compass className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '20s' }} />
            <span>LEARNING DIRECTION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white uppercase mb-4 tracking-tight">
            {currentFocusData.title}
          </h2>

          <div className="w-full flex items-center justify-center my-4">
            <Focus3DModel />
          </div>

          <p className="text-xl sm:text-2xl font-sans text-gradient font-light mb-6">
            "{currentFocusData.subtitle}"
          </p>

          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light mb-8">
            {currentFocusData.description}
          </p>

          {/* Core Areas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 mb-1">
                <Brain className="w-3.5 h-3.5" />
                <span>AI & Machine Learning</span>
              </div>
              <p className="text-xs text-zinc-300">TensorFlow, NumPy, and computer vision gesture applications.</p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-purple-400 mb-1">
                <Code className="w-3.5 h-3.5" />
                <span>Full-Stack Development</span>
              </div>
              <p className="text-xs text-zinc-300">Python, Django, React.js, and API backend architectures.</p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10">
              <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 mb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>Software Engineering</span>
              </div>
              <p className="text-xs text-zinc-300">Data structures, clean OOP concepts in Java/Python, and databases.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
