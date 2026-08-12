import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import OrbitSkills3D, { categoryColors } from './3D/OrbitSkills3D';
import PopUpText from './PopUpText';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#030303] overflow-hidden">
      {/* Background Lighting Gradients */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-cyan-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center space-y-4 mb-12">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-400">
          <Icons.Cpu className="w-3.5 h-3.5 text-purple-400" />
          <span>TECHNICAL CAPABILITIES</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-white uppercase">
          <PopUpText text="SKILLS &" /> <PopUpText text="TECHNOLOGIES" letterClassName="text-gradient" />
        </h2>

        <p className="text-sm font-mono text-zinc-400 max-w-xl mx-auto">
          Explore the interactive 3D radial galaxy or view categorized technologies with rich color accents.
        </p>
      </div>

      {/* 3D Radial Orbit View */}
      <OrbitSkills3D />

      {/* Categorized Cards Grid View with Attractive Accent Colors */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        {skillsData.map((group, groupIdx) => {
          const colors = categoryColors[group.category] || categoryColors.Languages;
          return (
            <motion.div
              key={group.category}
              className={`p-6 rounded-3xl glass-panel border ${colors.border} hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <h3 className={`text-lg font-heading font-bold tracking-wider ${colors.text}`}>
                    {group.category}
                  </h3>
                  <span className={`text-xs font-mono px-3 py-1 rounded-full bg-gradient-to-r ${colors.badge} font-semibold`}>
                    0{groupIdx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((sk) => {
                    const IconComponent = Icons[sk.icon] || Icons.Code;
                    return (
                      <div
                        key={sk.name}
                        className={`group/item flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-zinc-950/80 border ${colors.border} hover:bg-white hover:text-black transition-all duration-300 cursor-default shadow-sm`}
                      >
                        <IconComponent className={`w-4 h-4 ${colors.text} group-hover/item:text-black transition-colors`} />
                        <span className="text-xs font-mono text-zinc-200 group-hover/item:text-black font-semibold">
                          {sk.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
