import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import PopUpText from './PopUpText';
import Education3DModel from './3D/Education3DModel';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#030303]">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Title & 3D Model */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-400">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>ACADEMIC BACKGROUND</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-white uppercase">
            <PopUpText text="EDUCATION &" /> <PopUpText text="TIMELINE" letterClassName="text-gradient" />
          </h2>

          <div className="w-full flex items-center justify-center pt-2">
            <Education3DModel />
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-12">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              {/* Glowing Node Dot on Timeline */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-zinc-950 border-2 border-white/40 group-hover:border-white group-hover:bg-white transition-all duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white group-hover:bg-black transition-colors" />
              </div>

              {/* Education Card */}
              <div className="p-8 rounded-3xl glass-panel border border-white/10 hover:border-white/25 transition-all duration-300 shadow-2xl relative">
                
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-emerald-400 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Expected Completion: 2027</span>
                  </span>

                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Ghaziabad, India</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2">
                  {edu.degree}
                </h3>

                <p className="text-base sm:text-lg text-zinc-300 font-medium mb-4">
                  {edu.institution}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-blue-400" />
                    <span>Focus: Computer Science Engineering & Core CS Fundamentals</span>
                  </span>
                  <span className="text-emerald-400 font-semibold">{edu.status}</span>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
