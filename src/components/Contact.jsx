import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Code2, Copy, Check, Send, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './Icons';
import { personalData } from '../data/portfolioData';
import PopUpText from './PopUpText';
import Contact3DModel from './3D/Contact3DModel';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 px-4 sm:px-8 border-t border-white/10 bg-[#020203] overflow-hidden">
      {/* Background Lighting Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-white/15 text-xs font-mono text-zinc-300">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-white uppercase leading-[1.08]">
            <PopUpText text="LET'S BUILD" /> <PopUpText text="SOMETHING MEANINGFUL." letterClassName="text-gradient" />
          </h2>

          <p className="text-base sm:text-xl font-sans text-zinc-400 font-light leading-relaxed">
            Have an idea, project, or opportunity? Let's connect.
          </p>

          <div className="w-full flex items-center justify-center pt-2">
            <Contact3DModel />
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Main Direct Email Action Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl glass-panel border border-white/15 p-8 sm:p-12 flex flex-col justify-between shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-12 opacity-5 font-mono text-8xl font-extrabold text-white pointer-events-none">
              @
            </div>

            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                PRIMARY EMAIL
              </span>
              <div className="flex flex-wrap items-center justify-between gap-4 my-4">
                <a
                  href={`mailto:${personalData.email}`}
                  className="text-xl sm:text-3xl font-heading font-bold text-white hover:text-blue-400 transition-colors break-all"
                >
                  {personalData.email}
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 text-xs font-mono text-zinc-300 hover:text-white flex items-center space-x-2 transition-all"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-zinc-400" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${personalData.email}`}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-heading font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2 hover:bg-zinc-200 transition-all shadow-xl"
              >
                <span>Send Email Directly</span>
                <Send className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Details & Social Cards Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col space-y-4 justify-between"
          >
            {/* Phone & Location */}
            <div className="p-6 rounded-3xl glass-panel border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">PHONE</span>
                  <a href={`tel:${personalData.phone}`} className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                    {personalData.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-panel border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">LOCATION</span>
                  <span className="text-sm font-semibold text-white">{personalData.location}</span>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass-panel border border-white/10 hover:border-white/30 flex flex-col items-center justify-center space-y-2 text-zinc-400 hover:text-white transition-all group"
              >
                <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform text-blue-400" />
                <span className="text-[10px] font-mono tracking-wider">LinkedIn</span>
              </a>

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass-panel border border-white/10 hover:border-white/30 flex flex-col items-center justify-center space-y-2 text-zinc-400 hover:text-white transition-all group"
              >
                <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform text-white" />
                <span className="text-[10px] font-mono tracking-wider">GitHub</span>
              </a>

              <a
                href={personalData.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass-panel border border-white/10 hover:border-white/30 flex flex-col items-center justify-center space-y-2 text-zinc-400 hover:text-white transition-all group"
              >
                <LeetcodeIcon className="w-5 h-5 group-hover:scale-110 transition-transform text-amber-400" />
                <span className="text-[10px] font-mono tracking-wider">LeetCode</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
