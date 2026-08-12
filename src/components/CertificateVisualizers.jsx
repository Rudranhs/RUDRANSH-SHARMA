import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award, ShieldCheck, Cpu, Database, CheckCircle2, BarChart2 } from 'lucide-react';

/**
 * Creative Animated Visualizer for Certificate 01:
 * GenAI Powered Data Analytics Job Simulation Certificate
 */
export function GenAIVisualizer() {
  return (
    <div className="relative w-full h-44 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-blue-500/30 p-5 overflow-hidden flex flex-col justify-between group/certviz">
      {/* Background Grid & Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl group-hover/certviz:bg-blue-500/30 transition-all pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-mono">
          <Sparkles className="w-3 h-3 text-blue-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span>GenAI Analytics LLM Engine</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
          Simulation Verified
        </span>
      </div>

      {/* Center Animated Data Analytics Graph & GenAI Prompt Stream */}
      <div className="relative z-10 flex items-end justify-between px-4 my-1">
        {/* GenAI Prompt Node */}
        <div className="flex flex-col space-y-1">
          <span className="text-[9px] font-mono text-zinc-400 uppercase">Input Data Stream</span>
          <div className="flex items-center space-x-1">
            <Cpu className="w-4 h-4 text-purple-400" />
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20"
            >
              GenAI Insights
            </motion.div>
          </div>
        </div>

        {/* Animated Bar Chart Visualization */}
        <div className="flex items-end space-x-1.5 h-12">
          {[40, 75, 55, 95, 80].map((height, idx) => (
            <motion.div
              key={idx}
              className="w-2.5 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400"
              initial={{ height: '10%' }}
              animate={{ height: `${height}%` }}
              transition={{
                repeat: Infinity,
                repeatType: 'reverse',
                duration: 1.8,
                delay: idx * 0.2
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Footer Status */}
      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400 flex items-center space-x-1">
          <Database className="w-3 h-3 text-cyan-400" />
          <span>Data Pipeline Processed</span>
        </span>
        <span className="text-emerald-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Job Simulation Certified</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Creative Animated Visualizer for Certificate 02:
 * Google Internship Certificate
 */
export function GoogleInternshipVisualizer() {
  return (
    <div className="relative w-full h-44 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-emerald-500/30 p-5 overflow-hidden flex flex-col justify-between group/certviz">
      {/* Background Grid & Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl group-hover/certviz:bg-emerald-500/30 transition-all pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono">
          <Award className="w-3 h-3 text-emerald-400" />
          <span>Google Engineering Program</span>
        </div>
        <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">
          Official Google
        </span>
      </div>

      {/* Center Animated Google Color Spectrum & Verified Badge */}
      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        {/* Google Signature Brand Pulse Dots */}
        <div className="flex items-center space-x-2">
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.3 }} className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.6 }} className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.9 }} className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
        </div>

        {/* Verified Shield Emblem */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="p-3 rounded-xl bg-white/10 border border-white/20 text-white flex items-center space-x-2 shadow-xl backdrop-blur-md"
        >
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div className="text-left">
            <span className="text-[9px] font-mono text-zinc-400 block uppercase">STATUS</span>
            <span className="text-xs font-mono font-bold text-white">COMPLETED</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer Status */}
      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Software Engineering Track</span>
        <span className="text-emerald-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Certificate Authenticated</span>
        </span>
      </div>
    </div>
  );
}
