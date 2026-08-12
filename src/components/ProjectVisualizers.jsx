import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, ShieldCheck, Cpu, CreditCard, Sparkles, CheckCircle2, UserCheck, RefreshCw } from 'lucide-react';

/**
 * Work-Relevant Interactive Live Demo for Project 01:
 * Hand Sign Detection Learning App (TensorFlow + Kivy)
 */
export function HandSignVisualizer() {
  const [activeGestureIndex, setActiveGestureIndex] = useState(0);

  const gestures = [
    { name: "Thumbs Up", emoji: "👍", accuracy: "98.8%", status: "Correct Gesture Detected", nodes: [20, 45, 70, 85, 30] },
    { name: "Victory Sign", emoji: "✌️", accuracy: "99.1%", status: "2 Finger Spacing Evaluated", nodes: [30, 80, 85, 25, 20] },
    { name: "Open Palm", emoji: "🖐️", accuracy: "97.5%", status: "All 5 Landmarks Tracked", nodes: [70, 75, 80, 85, 90] },
    { name: "Love Sign", emoji: "🤟", accuracy: "98.4%", status: "Complex Gesture Verified", nodes: [85, 30, 25, 30, 85] }
  ];

  const current = gestures[activeGestureIndex];

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-cyan-500/30 p-5 overflow-hidden flex flex-col justify-between group/viz space-y-4 shadow-xl">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-mono">
          <Scan className="w-3.5 h-3.5 animate-spin text-cyan-400" style={{ animationDuration: '6s' }} />
          <span>TensorFlow Gesture Simulator</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 font-bold">
          {current.accuracy} Accuracy
        </span>
      </div>

      {/* Center Interactive Landmark Box & Gesture Selector */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Left Interactive Gesture Buttons */}
        <div className="sm:col-span-6 flex flex-col space-y-1.5">
          <span className="text-[10px] font-mono text-zinc-400 uppercase">Test Sign Gesture:</span>
          <div className="grid grid-cols-2 gap-1.5">
            {gestures.map((g, idx) => (
              <button
                key={g.name}
                onClick={() => setActiveGestureIndex(idx)}
                className={`py-1.5 px-2 rounded-xl text-xs font-mono flex items-center justify-between border transition-all ${
                  activeGestureIndex === idx
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/20'
                    : 'bg-zinc-900/80 border-white/10 text-zinc-400 hover:border-white/20'
                }`}
              >
                <span>{g.emoji} {g.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Animated Skeleton Landmark Viewport */}
        <div className="sm:col-span-6 p-3 rounded-xl bg-black/60 border border-cyan-500/20 flex flex-col items-center justify-center relative min-h-[100px]">
          <div className="text-3xl mb-1">{current.emoji}</div>
          
          {/* Animated Hand Landmark Nodes Bar */}
          <div className="flex items-end space-x-2 h-8 my-1">
            {current.nodes.map((h, i) => (
              <motion.div
                key={i}
                className="w-2 rounded-t bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              />
            ))}
          </div>
          <span className="text-[9px] font-mono text-cyan-300 mt-1">{current.status}</span>
        </div>
      </div>

      {/* Bottom Live Feedback Bar */}
      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Model: <span className="text-white font-semibold font-mono">Python Kivy + TensorFlow</span></span>
        <span className="text-cyan-400 flex items-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Real-time Evaluated</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Work-Relevant Interactive Live Demo for Project 02:
 * Hope Foundation Website (JavaScript + APIs + Payment Gateway + Auto ID Generator)
 */
export function HopeFoundationVisualizer() {
  const [userName, setUserName] = useState("Rudransh Sharma");

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-purple-500/30 p-5 overflow-hidden flex flex-col justify-between group/viz space-y-4 shadow-xl">
      {/* Background Grid & Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Status Bar */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono">
          <CreditCard className="w-3.5 h-3.5 text-purple-400" />
          <span>Payment API & ID Badge Engine</span>
        </div>
        <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20 font-bold">
          SSL Webhook 200 OK
        </span>
      </div>

      {/* Interactive Name Input & Live Digital ID Card Preview */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Left Live Input Box */}
        <div className="sm:col-span-6 flex flex-col space-y-1.5">
          <label className="text-[10px] font-mono text-zinc-400 uppercase">Type Volunteer Name:</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value || "Volunteer")}
            placeholder="Type name here..."
            className="w-full px-3 py-1.5 rounded-xl bg-zinc-900 border border-purple-500/30 text-xs font-mono text-white focus:outline-none focus:border-purple-400 transition-all"
          />
          <div className="flex items-center space-x-1 text-[9px] font-mono text-emerald-400 pt-0.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Donation Processed • ID Generated</span>
          </div>
        </div>

        {/* Right Live Rendered ID Badge Card */}
        <div className="sm:col-span-6 p-3 rounded-xl bg-zinc-900 border border-purple-400/40 shadow-xl flex flex-col justify-between space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center text-[9px] font-bold text-white">
                H
              </div>
              <span className="text-[9px] font-mono text-purple-300 font-bold tracking-wider">HOPE FOUNDATION</span>
            </div>
            <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              VERIFIED
            </span>
          </div>

          <div className="flex items-center space-x-2 my-1">
            <div className="w-7 h-7 rounded-full bg-purple-400/20 border border-purple-400/50 flex items-center justify-center text-purple-300">
              <UserCheck className="w-4 h-4 text-purple-300" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-heading font-bold text-white truncate max-w-[110px]">
                {userName}
              </div>
              <div className="text-[8px] font-mono text-zinc-400">ID: #HF-2026-9812</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Feedback */}
      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Backend: <span className="text-emerald-400 font-semibold">JavaScript + API Integration</span></span>
        <span className="text-purple-300 flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Auto Card Rendered</span>
        </span>
      </div>
    </div>
  );
}
