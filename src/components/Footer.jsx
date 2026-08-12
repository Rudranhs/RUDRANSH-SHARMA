import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-4 sm:px-8 border-t border-white/5 bg-[#030303]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left: Branding & Tagline */}
        <div className="flex flex-col items-center md:items-start space-y-1 text-center md:text-left">
          <span className="font-heading font-extrabold text-lg text-white tracking-widest uppercase">
            {personalData.name}
          </span>
          <p className="text-xs font-mono text-zinc-500">
            "Building. Learning. Solving."
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center space-x-6 text-xs font-mono text-zinc-400">
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center space-x-1.5"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center space-x-1.5"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={personalData.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center space-x-1.5"
          >
            <LeetcodeIcon className="w-4 h-4" />
            <span>LeetCode</span>
          </a>
        </div>

        {/* Right: Copyright & Scroll to Top */}
        <div className="flex items-center space-x-4">
          <span className="text-[11px] font-mono text-zinc-600">
            © 2026 Rudransh Sharma. All rights reserved.
          </span>
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="p-2.5 rounded-full glass-panel border border-white/10 text-zinc-400 hover:text-white hover:border-white/30 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
