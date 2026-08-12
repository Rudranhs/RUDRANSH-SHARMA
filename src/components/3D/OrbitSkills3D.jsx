import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { skillsData } from '../../data/portfolioData';

// Color themes mapped to each skill category
export const categoryColors = {
  Languages: {
    text: "text-cyan-400",
    border: "border-cyan-500/40 hover:border-cyan-400",
    bg: "bg-cyan-500/10",
    glow: "shadow-[0_0_25px_rgba(6,182,212,0.4)]",
    activeBg: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/30",
    badge: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300"
  },
  Libraries: {
    text: "text-emerald-400",
    border: "border-emerald-500/40 hover:border-emerald-400",
    bg: "bg-emerald-500/10",
    glow: "shadow-[0_0_25px_rgba(16,185,129,0.4)]",
    activeBg: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/30",
    badge: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-300"
  },
  Framework: {
    text: "text-green-400",
    border: "border-green-500/40 hover:border-green-400",
    bg: "bg-green-500/10",
    glow: "shadow-[0_0_25px_rgba(34,197,94,0.4)]",
    activeBg: "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-green-500/30",
    badge: "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-300"
  },
  Databases: {
    text: "text-purple-400",
    border: "border-purple-500/40 hover:border-purple-400",
    bg: "bg-purple-500/10",
    glow: "shadow-[0_0_25px_rgba(168,85,247,0.4)]",
    activeBg: "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-purple-500/30",
    badge: "from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-300"
  },
  Tools: {
    text: "text-amber-400",
    border: "border-amber-500/40 hover:border-amber-400",
    bg: "bg-amber-500/10",
    glow: "shadow-[0_0_25px_rgba(245,158,11,0.4)]",
    activeBg: "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-amber-500/30",
    badge: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-300"
  }
};

export default function OrbitSkills3D() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const allSkills = useMemo(() => {
    const list = [];
    skillsData.forEach((catGroup) => {
      catGroup.skills.forEach((sk) => {
        list.push({
          ...sk,
          category: catGroup.category
        });
      });
    });
    return list;
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return allSkills;
    return allSkills.filter(sk => sk.category === activeCategory);
  }, [activeCategory, allSkills]);

  return (
    <div className="w-full max-w-5xl mx-auto py-4">
      {/* Vibrant Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 shadow-md ${
            activeCategory === "All"
              ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold shadow-purple-500/25 scale-105"
              : "glass-panel text-zinc-400 hover:text-white hover:border-white/30"
          }`}
        >
          All Tech ({allSkills.length})
        </button>

        {skillsData.map((catGroup) => {
          const colors = categoryColors[catGroup.category] || categoryColors.Languages;
          const isActive = activeCategory === catGroup.category;
          return (
            <button
              key={catGroup.category}
              onClick={() => setActiveCategory(catGroup.category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 ${
                isActive
                  ? `${colors.activeBg} font-bold scale-105 shadow-lg`
                  : `glass-panel ${colors.text} hover:border-white/30`
              }`}
            >
              {catGroup.category}
            </button>
          );
        })}
      </div>

      {/* Orbit Visual Container */}
      <div className="relative w-full min-h-[440px] sm:min-h-[520px] flex items-center justify-center overflow-hidden rounded-3xl glass-panel p-6 sm:p-12 border border-white/10 shadow-2xl">
        {/* Multicolor Radial Glow Backgrounds */}
        <div className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] rounded-full bg-purple-500/10 blur-[90px] pointer-events-none" />

        {/* Rotating Color Accent Rings */}
        <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full border border-cyan-500/20 border-t-cyan-400/60 animate-spin" style={{ animationDuration: '30s' }} />
        <div className="absolute w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full border border-purple-500/20 border-b-purple-400/60 animate-spin" style={{ animationDuration: '45s', animationDirection: 'reverse' }} />
        
        {/* Central Hub */}
        <div className="z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/20 flex flex-col items-center justify-center p-2 text-center shadow-2xl backdrop-blur-xl">
          <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 animate-ping mb-1.5" />
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-gradient">TECH CORE</span>
          <span className="text-[9px] font-mono text-cyan-400 mt-0.5">3D SPECTRUM</span>
        </div>

        {/* Orbiting Skill Nodes with Color Themes */}
        <div className="absolute inset-0 flex items-center justify-center">
          {filteredSkills.map((sk, index) => {
            const total = filteredSkills.length;
            const angle = (index / total) * 2 * Math.PI;
            const radius = window.innerWidth < 640 ? 120 + (index % 2) * 35 : 175 + (index % 2) * 45;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            const colors = categoryColors[sk.category] || categoryColors.Languages;
            const IconComponent = Icons[sk.icon] || Icons.Code;
            const isHovered = hoveredSkill?.name === sk.name;

            return (
              <motion.div
                key={sk.name}
                className="absolute z-20"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: x,
                  y: y
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: index * 0.04
                }}
                onMouseEnter={() => setHoveredSkill(sk)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div
                  className={`group relative flex items-center justify-center w-12 h-12 sm:w-15 sm:h-15 rounded-2xl cursor-pointer transition-all duration-300 ${
                    isHovered
                      ? `bg-white text-black scale-125 ${colors.glow} z-30`
                      : `bg-zinc-950/90 ${colors.text} border ${colors.border} ${colors.bg}`
                  }`}
                >
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:scale-110" />

                  {/* Pulsing ring on hover */}
                  {isHovered && (
                    <motion.div
                      layoutId="hover-ring-color"
                      className="absolute -inset-1.5 rounded-2xl border-2 border-white pointer-events-none"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hover Information Card Overlay */}
        <AnimatePresence>
          {hoveredSkill && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 px-6 py-3.5 rounded-2xl glass-panel border border-white/20 flex items-center space-x-4 shadow-2xl backdrop-blur-2xl"
            >
              <div className={`w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center ${categoryColors[hoveredSkill.category]?.text || 'text-white'}`}>
                {React.createElement(Icons[hoveredSkill.icon] || Icons.Code, { className: "w-5 h-5" })}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white tracking-wide">{hoveredSkill.name}</h4>
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 ${categoryColors[hoveredSkill.category]?.text || 'text-zinc-400'}`}>
                  {hoveredSkill.category}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
