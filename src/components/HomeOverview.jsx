import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, User, Cpu, FolderGit2, Trophy, Sparkles, CheckCircle2, Star, Zap, ShieldCheck, Award, Code, Scan, CreditCard, ChevronRight } from 'lucide-react';
import PopUpText from './PopUpText';
import { projectsData, skillsData, personalData, achievementsData } from '../data/portfolioData';

export default function HomeOverview({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(0);

  const showcaseNodes = [
    {
      id: "ai-vision",
      title: "AI Hand Sign Detection App",
      badge: "TensorFlow + Kivy",
      targetTab: "projects",
      icon: Scan,
      accentColor: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
      glowColor: "bg-cyan-500/20",
      description: "Interactive real-time gesture evaluation app engineered with TensorFlow and Python Kivy framework.",
      metrics: [
        { label: "Accuracy", val: "98.8%" },
        { label: "Landmarks", val: "21 Points" },
        { label: "Tech", val: "Python + Kivy" }
      ],
      previewText: "Real-time hand sign recognition & evaluation tasks."
    },
    {
      id: "hope-foundation",
      title: "Hope Foundation Platform",
      badge: "JavaScript + Payment API",
      targetTab: "projects",
      icon: CreditCard,
      accentColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
      glowColor: "bg-purple-500/20",
      description: "Backend services, payment gateway webhooks, donation logs, and automated volunteer ID card generator.",
      metrics: [
        { label: "Webhook", val: "200 OK" },
        { label: "Security", val: "SSL API" },
        { label: "ID Generator", val: "Automated" }
      ],
      previewText: "Donation API processing and instant volunteer ID card rendering."
    },
    {
      id: "credentials",
      title: "Verified Industry Credentials",
      badge: "Google & GenAI",
      targetTab: "certificates",
      icon: Award,
      accentColor: "border-blue-500/40 text-blue-400 bg-blue-500/10",
      glowColor: "bg-blue-500/20",
      description: "Software engineering program with Google & GenAI Powered Data Analytics job simulation certificate.",
      metrics: [
        { label: "Issuer 1", val: "Google" },
        { label: "Issuer 2", val: "Job Simulation" },
        { label: "Verification", val: "Authenticated" }
      ],
      previewText: "Google Internship & GenAI Analytics verified certificates."
    },
    {
      id: "honors",
      title: "Leadership & College Honors",
      badge: "5 Verified Titles",
      targetTab: "achievements",
      icon: Trophy,
      accentColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
      glowColor: "bg-amber-500/20",
      description: "Awarded Mr. Spotlight (College Honor), Mr. Farewell (Valedictorian), Ramp Coordinator, Discipline Lead & Football Athlete.",
      metrics: [
        { label: "College Title", val: "Mr. Spotlight" },
        { label: "School Title", val: "Mr. Farewell" },
        { label: "Athletics", val: "Football Player" }
      ],
      previewText: "Charisma, valedictorian honors, sports & event leadership."
    }
  ];

  const current = showcaseNodes[activeTab];
  const NodeIcon = current.icon;

  return (
    <section className="relative py-20 px-4 sm:px-8 bg-[#030303] overflow-hidden border-t border-white/5">
      {/* Background Lighting Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-dots-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-xl">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>COMMAND CENTER & HIGHLIGHTS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-heading font-extrabold text-white uppercase tracking-tight leading-tight">
            <PopUpText text="ENGINEERING" /> <PopUpText text="HIGHLIGHTS" letterClassName="text-gradient" />
          </h2>

          <p className="text-sm sm:text-base font-mono text-zinc-400 max-w-xl mx-auto font-light">
            Interactive command center showcasing key metrics, project engines, verified credentials, and honors.
          </p>
        </div>

        {/* Live Metric Counter Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl bg-zinc-950/90 border border-cyan-500/30 shadow-xl text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-extrabold text-cyan-400">2+</span>
            <span className="text-xs font-mono text-zinc-400">Major AI & Web Apps</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-950/90 border border-purple-500/30 shadow-xl text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-extrabold text-purple-400">100+</span>
            <span className="text-xs font-mono text-zinc-400">LeetCode DSA Problems</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-950/90 border border-blue-500/30 shadow-xl text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-extrabold text-blue-400">2</span>
            <span className="text-xs font-mono text-zinc-400">Google & GenAI Certificates</span>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-950/90 border border-amber-500/30 shadow-xl text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-extrabold text-amber-400">5</span>
            <span className="text-xs font-mono text-zinc-400">Leadership Honors & Titles</span>
          </div>
        </div>

        {/* Interactive Command Center Showcase Console */}
        <div className="rounded-3xl bg-zinc-950 border border-white/15 p-6 sm:p-10 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Selector Node Tabs */}
          <div className="lg:col-span-5 flex flex-col space-y-3 z-10">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-1">
              Select Showcase Node:
            </span>

            {showcaseNodes.map((node, idx) => {
              const Icon = node.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveTab(idx)}
                  className={`p-4 rounded-2xl text-left font-mono transition-all border flex items-center justify-between ${
                    isActive
                      ? 'bg-white/10 border-white/40 text-white shadow-xl shadow-white/5'
                      : 'bg-zinc-900/60 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-xl border ${node.accentColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold">{node.title}</div>
                      <div className="text-[10px] text-zinc-500">{node.badge}</div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1 text-white' : 'text-zinc-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Node Interactive Inspection Console */}
          <div className="lg:col-span-7 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-3xl bg-zinc-900/90 border border-white/15 shadow-2xl relative overflow-hidden space-y-6"
              >
                <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none ${current.glowColor}`} />

                {/* Node Top Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-2xl border ${current.accentColor}`}>
                      <NodeIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-white">
                        {current.title}
                      </h3>
                      <span className="text-xs font-mono text-zinc-400">{current.previewText}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm font-sans text-zinc-300 leading-relaxed font-light">
                  {current.description}
                </p>

                {/* Key Metric Indicators */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {current.metrics.map((m, i) => (
                    <div key={i} className="p-3 rounded-xl bg-black/60 border border-white/10 text-center font-mono">
                      <span className="text-[9px] text-zinc-500 uppercase block mb-0.5">{m.label}</span>
                      <span className="text-xs font-bold text-white">{m.val}</span>
                    </div>
                  ))}
                </div>

                {/* Direct Action Trigger to Jump to Full Section */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">Want full details & live visualizers?</span>
                  <button
                    onClick={() => onNavigate(current.targetTab)}
                    className="px-5 py-2.5 rounded-full bg-white text-black font-mono font-bold text-xs uppercase flex items-center space-x-2 hover:bg-zinc-200 transition-all cursor-pointer shadow-lg shadow-white/10"
                  >
                    <span>Open Section</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
