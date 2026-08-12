import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Zap, Crown, ShieldCheck, Star, Activity, CheckCircle2 } from 'lucide-react';

export function MrSpotlightVisualizer() {
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-amber-500/30 p-4 overflow-hidden flex flex-col justify-between group/achviz">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-amber-500/15 rounded-full blur-2xl group-hover/achviz:bg-amber-500/30 transition-all pointer-events-none" />

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-mono">
          <Sparkles className="w-3 h-3 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Stage Presence & Charisma</span>
        </div>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
          College Winner
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        <div className="flex items-center space-x-2">
          <Star className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
          <span className="text-xs font-mono font-bold text-white">MR. SPOTLIGHT</span>
        </div>
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map(star => (
            <Star key={star} className="w-3 h-3 text-amber-400 fill-amber-400" />
          ))}
        </div>
      </div>

      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Awarded for Stage Excellence</span>
        <span className="text-amber-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Verified Title</span>
        </span>
      </div>
    </div>
  );
}

export function MrFarewellVisualizer() {
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-blue-500/30 p-4 overflow-hidden flex flex-col justify-between group/achviz">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-blue-500/15 rounded-full blur-2xl group-hover/achviz:bg-blue-500/30 transition-all pointer-events-none" />

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[10px] font-mono">
          <Trophy className="w-3 h-3 text-blue-400" />
          <span>Valedictorian Representation</span>
        </div>
        <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">
          School Winner
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        <div className="flex items-center space-x-2">
          <Crown className="w-5 h-5 text-blue-400" />
          <span className="text-xs font-mono font-bold text-white">MR. FAREWELL</span>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-[10px] font-mono text-blue-300 bg-blue-500/20 px-2.5 py-1 rounded-full border border-blue-400/40"
        >
          Honor Student
        </motion.div>
      </div>

      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Academic & Leadership Honor</span>
        <span className="text-blue-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Verified Title</span>
        </span>
      </div>
    </div>
  );
}

export function FootballVisualizer() {
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-emerald-500/30 p-4 overflow-hidden flex flex-col justify-between group/achviz">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-emerald-500/15 rounded-full blur-2xl group-hover/achviz:bg-emerald-500/30 transition-all pointer-events-none" />

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono">
          <Zap className="w-3 h-3 text-emerald-400" />
          <span>Athletic Speed & Strategy</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
          Tournament Athlete
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-white">FOOTBALL ATHLETE</span>
        </div>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4].map(idx => (
            <motion.div
              key={idx}
              className="w-1.5 h-6 rounded-full bg-gradient-to-t from-emerald-600 to-teal-400"
              animate={{ height: ['30%', '90%', '30%'] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: idx * 0.2 }}
            />
          ))}
        </div>
      </div>

      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Team Synergy & Endurance</span>
        <span className="text-emerald-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Competitive Player</span>
        </span>
      </div>
    </div>
  );
}

export function RampWalkVisualizer() {
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-purple-500/30 p-4 overflow-hidden flex flex-col justify-between group/achviz">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-purple-500/15 rounded-full blur-2xl group-hover/achviz:bg-purple-500/30 transition-all pointer-events-none" />

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono">
          <Crown className="w-3 h-3 text-purple-400" />
          <span>Stage Event Production</span>
        </div>
        <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
          Lead Coordinator
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        <span className="text-xs font-mono font-bold text-white">RAMP WALK COORDINATOR</span>
        <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
      </div>

      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Event Execution & Team Lead</span>
        <span className="text-purple-300 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>College Leadership</span>
        </span>
      </div>
    </div>
  );
}

export function DisciplineVisualizer() {
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-red-500/30 p-4 overflow-hidden flex flex-col justify-between group/achviz">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-red-500/15 rounded-full blur-2xl group-hover/achviz:bg-red-500/30 transition-all pointer-events-none" />

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-2 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-300 text-[10px] font-mono">
          <ShieldCheck className="w-3 h-3 text-red-400" />
          <span>Campus Administration</span>
        </div>
        <span className="text-[10px] font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded-md border border-red-500/20">
          Discipline Council
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between px-4 my-1">
        <span className="text-xs font-mono font-bold text-white">DISCIPLINE COORDINATOR</span>
        <ShieldCheck className="w-6 h-6 text-red-400" />
      </div>

      <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
        <span className="text-zinc-400">Campus Order & Event Security</span>
        <span className="text-red-400 font-semibold flex items-center space-x-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>Official Appointment</span>
        </span>
      </div>
    </div>
  );
}
