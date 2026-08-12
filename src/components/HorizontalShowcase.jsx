import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { Layers, Terminal, ArrowRight } from 'lucide-react';

export default function HorizontalShowcase() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  return (
    <section ref={containerRef} className="relative py-20 bg-[#030303] overflow-hidden border-t border-b border-white/5">
      {/* Background Subtle Line Pattern */}
      <div className="absolute inset-0 bg-dots-pattern opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Terminal className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">CINEMATIC WORK REEL</span>
        </div>
        <span className="text-xs font-mono text-zinc-500 hidden sm:inline">SWIPE / SCROLL HORIZONTALLY</span>
      </div>

      {/* Horizontal Moving Reel */}
      <motion.div style={{ x }} className="flex space-x-8 px-4 sm:px-8 w-max">
        {projectsData.map((project, idx) => (
          <div
            key={project.id}
            className="w-[320px] sm:w-[480px] lg:w-[560px] flex-shrink-0 rounded-3xl glass-panel border border-white/10 p-8 sm:p-10 flex flex-col justify-between hover:border-white/30 transition-all duration-300 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 font-mono text-7xl font-extrabold text-white pointer-events-none">
              0{idx + 1}
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-blue-400 mb-4 inline-block">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                {project.shortDescription}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {project.technologies.map(tech => (
                  <span key={tech} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Closing Highlight Card */}
        <div className="w-[280px] sm:w-[360px] flex-shrink-0 rounded-3xl glass-panel border border-white/10 p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white">
            <Layers className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-heading font-bold text-white">Continuous Innovation</h4>
          <p className="text-xs text-zinc-400 max-w-xs">
            Designing algorithms and building scalable software solutions.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 text-xs font-mono text-white underline underline-offset-4 hover:text-blue-400"
          >
            <span>Let's Discuss Opportunities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
