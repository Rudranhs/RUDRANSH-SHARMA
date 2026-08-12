import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Crown, ShieldCheck, Award, Star, Zap, CheckCircle2 } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import PopUpText from './PopUpText';
import Achievements3DModel from './3D/Achievements3DModel';
import {
  MrSpotlightVisualizer,
  MrFarewellVisualizer,
  FootballVisualizer,
  RampWalkVisualizer,
  DisciplineVisualizer
} from './AchievementVisualizers';

const iconMap = {
  Sparkles: Sparkles,
  Trophy: Trophy,
  Crown: Crown,
  ShieldCheck: ShieldCheck,
  Zap: Zap
};

const visualizerMap = [
  <MrFarewellVisualizer key="farewell" />,
  <MrSpotlightVisualizer key="spotlight" />,
  <FootballVisualizer key="football" />,
  <RampWalkVisualizer key="rampwalk" />,
  <DisciplineVisualizer key="discipline" />
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#030303] overflow-hidden">
      {/* Background Lighting Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-amber-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        {/* Section Header with 3D Model */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-amber-300">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>HONORS, TITLES & ATHLETICS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white uppercase">
            <PopUpText text="HONORS &" /> <PopUpText text="ACHIEVEMENTS" letterClassName="text-gradient" />
          </h2>

          <p className="text-sm font-mono text-zinc-400 max-w-xl mx-auto">
            Vertical timeline of personal recognition, titles, athletic accomplishments, and leadership roles.
          </p>

          <div className="w-full flex items-center justify-center pt-2">
            <Achievements3DModel />
          </div>
        </div>

        {/* Vertical Timeline Stack */}
        <div className="relative pl-6 sm:pl-12 border-l-2 border-white/15 space-y-12">
          {achievementsData.map((item, idx) => {
            const IconComp = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="relative group"
              >
                {/* Glowing Node Dot on Vertical Timeline */}
                <div className="absolute -left-[33px] sm:-left-[57px] top-4 w-6 h-6 rounded-full bg-zinc-950 border-2 border-amber-400 group-hover:bg-amber-400 transition-all duration-300 flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.5)]">
                  <div className="w-2 h-2 rounded-full bg-amber-300 group-hover:bg-black transition-colors" />
                </div>

                {/* Vertical Card Item */}
                <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 hover:border-amber-400/40 transition-all duration-300 shadow-2xl flex flex-col justify-between overflow-hidden">
                  
                  {/* Card Header Info */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-2xl bg-gradient-to-r ${item.accent} text-black font-bold shadow-lg`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block">
                            {item.tag}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white group-hover:text-amber-300 transition-colors">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 group-hover:bg-amber-400 group-hover:text-black transition-all duration-300">
                        {item.category}
                      </span>
                    </div>

                    {/* Creative Work-Related 3D Animated Visualizer */}
                    <div className="my-6">
                      {visualizerMap[idx]}
                    </div>

                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Verified Badge */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="flex items-center space-x-1.5 text-amber-300">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>Authenticated Milestone</span>
                    </span>
                    <span className="text-amber-400 font-semibold uppercase tracking-wider text-[11px] flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>VERIFIED</span>
                    </span>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
