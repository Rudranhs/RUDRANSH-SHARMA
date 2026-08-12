import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Layers, LayoutGrid, Sun, Moon } from 'lucide-react';
import PopUpText from './PopUpText';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
];

export default function Navbar({ activeTab, onSelectTab, isSinglePageMode, onToggleMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    
    if (isSinglePageMode) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 sm:py-6 transition-all duration-300 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Logo Button */}
        <button
          onClick={() => handleNavClick('home')}
          className="group relative flex items-center space-x-2.5 px-4 py-2 rounded-full glass-panel border border-slate-300 dark:border-white/10 hover:border-cyan-500 transition-all duration-300 shadow-md bg-white/90 dark:bg-zinc-950/80"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 group-hover:scale-125 transition-transform duration-300 flex-shrink-0" />
          <span className="font-heading font-extrabold text-sm tracking-widest uppercase nav-logo-text">
            <PopUpText text="RUDRANSH SHARMA" letterClassName="nav-logo-text font-extrabold" hoverScale={1.3} hoverY={-4} />
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className={`hidden md:flex items-center space-x-1 px-4 py-1.5 rounded-full border transition-all duration-300 ${
          scrolled 
            ? 'glass-panel border-slate-300 dark:border-white/15 shadow-xl backdrop-blur-xl bg-white/90 dark:bg-zinc-950/80' 
            : 'glass-panel border-slate-200 dark:border-white/10 backdrop-blur-md bg-white/80 dark:bg-zinc-950/60'
        }`}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-colors duration-200 ${
                  isActive 
                    ? 'font-extrabold text-cyan-600 dark:text-cyan-300' 
                    : 'text-slate-800 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white font-bold'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-cyan-500/20 dark:bg-cyan-500/15 rounded-full border border-cyan-500/40 dark:border-cyan-400/30 shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mode Switcher, Theme Switcher & CTA Button */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Light / Dark Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-full glass-panel border border-slate-300 dark:border-white/10 hover:border-cyan-500 text-cyan-600 dark:text-cyan-400 transition-all cursor-pointer hover:scale-105 shadow-md bg-white/90 dark:bg-zinc-950/80"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '20s' }} /> : <Moon className="w-4 h-4 text-purple-600" />}
          </button>

          {/* Mode Switcher: Page View vs Full Scroll */}
          <button
            onClick={onToggleMode}
            title={isSinglePageMode ? "Switch to Page-by-Page View" : "Switch to Single Page Scroll View"}
            className="px-3.5 py-2 rounded-full glass-panel border border-slate-300 dark:border-white/10 text-slate-900 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white text-xs font-mono flex items-center space-x-2 transition-all cursor-pointer shadow-md bg-white/90 dark:bg-zinc-950/80"
          >
            {isSinglePageMode ? <LayoutGrid className="w-3.5 h-3.5 text-blue-500" /> : <Layers className="w-3.5 h-3.5 text-purple-500" />}
            <span className="font-bold text-slate-900 dark:text-zinc-200">{isSinglePageMode ? 'Scroll View' : 'Page View'}</span>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="group relative inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-heading font-extrabold text-xs tracking-wider uppercase overflow-hidden transition-all duration-300 shadow-lg shadow-cyan-500/25 cursor-pointer"
          >
            <span>Let's Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </button>
        </div>

        {/* Mobile Menu & Theme Toggle */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-full glass-panel border border-slate-300 dark:border-white/10 text-cyan-600 dark:text-cyan-400 focus:outline-none bg-white/90 dark:bg-zinc-950/80"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-purple-600" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="p-2.5 rounded-full glass-panel border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none bg-white/90 dark:bg-zinc-950/80"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mt-3 mx-2 p-6 rounded-3xl glass-panel border border-slate-300 dark:border-white/15 shadow-2xl backdrop-blur-2xl flex flex-col space-y-4 bg-white/95 dark:bg-zinc-950/90"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
              <span className="text-xs font-mono text-slate-800 dark:text-zinc-300 font-bold">Navigation Mode</span>
              <button
                onClick={onToggleMode}
                className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-xs font-mono border border-cyan-500/40 font-bold"
              >
                {isSinglePageMode ? 'Scroll View' : 'Page View'}
              </button>
            </div>

            {navItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-mono tracking-wider py-2 border-b border-slate-100 dark:border-white/5 flex items-center justify-between text-left ${
                  activeTab === item.id ? 'font-extrabold text-cyan-600 dark:text-cyan-400' : 'text-slate-800 dark:text-zinc-300 hover:text-slate-900 font-bold'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-slate-500 dark:text-zinc-500">0{idx + 1}</span>
              </button>
            ))}

            <button
              onClick={() => handleNavClick('contact')}
              className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-heading font-extrabold text-xs tracking-wider uppercase text-center flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Let's Connect</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
