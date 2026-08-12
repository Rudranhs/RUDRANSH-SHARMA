import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalData } from '../data/portfolioData';
import HeroCore from './3D/HeroCore';
import PopUpText from './PopUpText';

export default function Hero({ onNavigate }) {
  const handleWorkClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('projects');
    } else {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConnectClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollDown = (e) => {
    e.preventDefault();
    window.scrollBy({ top: window.innerHeight * 0.7, behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 sm:pt-36 pb-16 flex flex-col justify-between items-center overflow-hidden"
    >
      {/* Background Lighting Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Main Grid Content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
        
        {/* Left Column: Text & Intro */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start space-y-6 text-left z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-zinc-400">STATUS:</span>
            <span className="text-white font-medium">B.Tech CS Student & Developer</span>
          </div>

          {/* Intro greeting with PopUpText */}
          <h2 className="text-base sm:text-lg font-mono text-zinc-400 tracking-wide">
            <PopUpText text="Hi, I'm" /> <PopUpText text={personalData.name} letterClassName="text-white font-semibold" />.
          </h2>

          {/* Main Headline with PopUpText */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-white leading-[1.08]">
            <PopUpText text="I build" /> <PopUpText text="intelligent digital experiences." letterClassName="text-gradient" />
          </h1>

          {/* Subheading */}
          <p className="text-xs sm:text-sm font-mono text-zinc-400 uppercase tracking-widest border-l-2 border-white/30 pl-3">
            <PopUpText text={personalData.supportingLine} hoverScale={1.2} hoverY={-3} />
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-light">
            "{personalData.bio}"
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
            <button
              onClick={handleWorkClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-heading font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2 hover:bg-zinc-200 transition-all duration-300 shadow-xl shadow-white/10 cursor-pointer"
            >
              <span>View My Work</span>
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              onClick={handleConnectClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel border border-white/15 text-white font-heading font-semibold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2 hover:border-white/40 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              <span>Let's Connect</span>
              <ExternalLink className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* Secondary Social Links */}
          <div className="flex items-center space-x-6 pt-4 border-t border-white/10 w-full">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Profiles:</span>
            
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>GitHub</span>
            </a>

            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <LinkedinIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalData.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: 3D Core Canvas */}
        <motion.div 
          className="lg:col-span-5 relative w-full h-full flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroCore />
        </motion.div>

      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.button
        onClick={handleScrollDown}
        className="mt-12 flex flex-col items-center space-y-2 text-zinc-500 hover:text-white transition-colors duration-300 cursor-pointer bg-transparent border-0"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll Down</span>
        <ArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
