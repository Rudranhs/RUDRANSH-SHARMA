import React from 'react';

export default function CanvasFallback({ label = "Digital Core" }) {
  return (
    <div className="relative w-full h-full min-h-[350px] flex items-center justify-center overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute w-[280px] h-[280px] rounded-full bg-blue-500/10 blur-[80px] animate-pulse" />
      <div className="absolute w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-[60px]" />

      {/* Rotating Outer Rings */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
        {/* Ring 1 */}
        <div 
          className="absolute inset-0 rounded-full border border-white/10 border-t-white/40 border-b-blue-400/40 animate-spin"
          style={{ animationDuration: '18s' }}
        />
        {/* Ring 2 */}
        <div 
          className="absolute inset-4 rounded-full border border-white/10 border-r-white/50 border-l-purple-400/40 animate-spin"
          style={{ animationDuration: '12s', animationDirection: 'reverse' }}
        />
        {/* Ring 3 */}
        <div 
          className="absolute inset-10 rounded-full border border-dashed border-white/20 animate-spin"
          style={{ animationDuration: '24s' }}
        />

        {/* Floating Core Mesh */}
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-950 border border-white/20 flex flex-col items-center justify-center p-4 shadow-2xl animate-float">
          <div className="absolute inset-0 rounded-full bg-grid-pattern opacity-40" />
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/20 flex items-center justify-center mb-2 shadow-inner">
            <div className="w-4 h-4 rounded-full bg-white animate-ping opacity-75" />
          </div>
          <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase text-center z-10">
            {label}
          </span>
          <span className="text-[9px] font-mono text-zinc-500 mt-1">ONLINE</span>
        </div>

        {/* Orbit Nodes */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#fff]" />
        <div className="absolute bottom-6 right-8 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]" />
        <div className="absolute top-1/2 left-2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
      </div>
    </div>
  );
}
