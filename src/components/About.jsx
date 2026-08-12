import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Brain, ShieldCheck, Terminal, Cpu, UserCheck, Play, Sparkles, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import PopUpText from './PopUpText';
import About3DModel from './3D/About3DModel';

export default function About() {
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    "$ python gesture_detection.py --accuracy=98.8%",
    "-> TensorFlow HandPose Weights Loaded... [OK]",
    "$ django-admin runserver --port=8000",
    "-> Donation Payment API Webhook Ready... [200 OK]",
    "$ leetcode --stats",
    "-> Rudransh Sharma: Graph & DSA Problems Solved",
    "-> Status: B.Tech CS Student (RKGITM Ghaziabad)"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % logs.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [logs.length]);

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#050507]">
      {/* Background Lighting Aura */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300 w-fit">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>PHILOSOPHY & CRAFTSMANSHIP</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white uppercase">
            <PopUpText text="ABOUT" /> <PopUpText text="ME" letterClassName="text-gradient" />
          </h2>
        </div>

        {/* Ultra-Modern Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Bento Card 1: Profile & Identity Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 rounded-3xl glass-panel border border-white/15 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group bg-zinc-950/80"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>CS Engineer & Developer</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">RKGITM (2027)</span>
              </div>

              {/* Photo & Name */}
              <div className="flex items-center space-x-4">
                <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl group-hover:border-cyan-400/60 transition-all duration-500 flex-shrink-0">
                  <img
                    src="/rudransh_photo.png"
                    alt="Rudransh Sharma"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-heading font-extrabold text-white">Rudransh Sharma</h3>
                  <div className="text-xs font-mono text-cyan-300">B.Tech Computer Science</div>
                  <div className="text-[11px] font-mono text-zinc-400 flex items-center space-x-1 pt-1">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    <span>Ghaziabad, India</span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed font-light">
                Dedicated to software craftsmanship, algorithmic clarity, and modern AI technologies.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>Institution:</span>
              <span className="text-white font-semibold">RKGITM Ghaziabad</span>
            </div>
          </motion.div>

          {/* Bento Card 2: High-End 3D Cybernetic Neural Sphere */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 rounded-3xl glass-panel border border-cyan-500/30 p-6 sm:p-8 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden bg-zinc-950/90"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="w-full flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-cyan-300 flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>3D CYBERNETIC NEURAL CORE</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                Interactive Canvas
              </span>
            </div>

            {/* Embedded 3D Canvas */}
            <div className="w-full my-auto flex items-center justify-center">
              <About3DModel />
            </div>

            <div className="w-full pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Interactive Mouse Tilt Enabled</span>
              <span className="text-cyan-400">WebGL 3D Core</span>
            </div>
          </motion.div>

          {/* Bento Card 3: Core Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-6 rounded-3xl glass-panel border border-white/15 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden bg-zinc-950/80"
          >
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Engineering Mindset</span>
              </h3>

              <p className="text-sm sm:text-base font-sans text-zinc-200 leading-relaxed font-light">
                "{personalData.about}"
              </p>
            </div>
          </motion.div>

          {/* Bento Card 4: CS Live Terminal & Code Console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-6 rounded-3xl bg-zinc-950 border border-cyan-500/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">CS WORKSTATION CONSOLE</span>
              </div>
              <div className="flex items-center space-x-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Console Live Stream Box */}
            <div className="p-3.5 rounded-xl bg-black/80 border border-white/10 font-mono text-xs text-zinc-300 space-y-1">
              <div className="text-[10px] text-zinc-500 uppercase flex items-center justify-between">
                <span>Live Stream</span>
                <span className="text-cyan-400">RKGITM Ghaziabad</span>
              </div>
              <div className="text-cyan-300 font-semibold flex items-center space-x-2">
                <Play className="w-3 h-3 text-emerald-400 fill-emerald-400 flex-shrink-0" />
                <span className="truncate">{logs[logIndex]}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pt-2 border-t border-white/10">
              <span>Stack: <span className="text-white">Python • Java • Django • React</span></span>
              <span className="text-emerald-400 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Active</span>
              </span>
            </div>
          </motion.div>

          {/* Bento Card 5: Engineering Pillars Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2"
          >
            <div className="p-5 rounded-2xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all bg-zinc-950/80">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-3 text-cyan-400">
                <Brain className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-heading font-bold text-white mb-1">Deep Logic</h4>
              <p className="text-xs text-zinc-400 leading-snug font-light">Understanding underlying mechanics deeply over superficial shortcuts.</p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-white/10 hover:border-purple-400/50 transition-all bg-zinc-950/80">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-3 text-purple-400">
                <Cpu className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-heading font-bold text-white mb-1">Structured Code</h4>
              <p className="text-xs text-zinc-400 leading-snug font-light">Building reliable, maintainable software architectures.</p>
            </div>

            <div className="p-5 rounded-2xl glass-panel border border-white/10 hover:border-emerald-400/50 transition-all bg-zinc-950/80">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3 text-emerald-400">
                <Terminal className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-heading font-bold text-white mb-1">Practical Focus</h4>
              <p className="text-xs text-zinc-400 leading-snug font-light">Transforming real problems into executable technical solutions.</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
