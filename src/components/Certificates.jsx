import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles, FileText, ArrowUpRight } from 'lucide-react';
import { certificateData } from '../data/portfolioData';
import PopUpText from './PopUpText';
import Certificates3DModel from './3D/Certificates3DModel';
import { GenAIVisualizer, GoogleInternshipVisualizer } from './CertificateVisualizers';
import CertificateModal from './CertificateModal';

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certificates" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#050507]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-400">
            <Award className="w-3.5 h-3.5 text-blue-400" />
            <span>VERIFIED ACCOMPLISHMENTS</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight text-white uppercase">
            <PopUpText text="CERTIFICATES &" /> <PopUpText text="SIMULATIONS" letterClassName="text-gradient" />
          </h2>

          <p className="text-sm font-mono text-zinc-400 max-w-lg mx-auto">
            Certifications and job simulations demonstrating proficiency in Generative AI tools and software development principles. Click any card to view the official PDF document.
          </p>

          <div className="w-full flex items-center justify-center pt-2">
            <Certificates3DModel />
          </div>
        </div>

        {/* Certificate Cards Grid with Creative Animated Visualizers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificateData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ rotateX: 2, rotateY: -2, y: -6, scale: 1.01 }}
              onClick={() => setSelectedCertificate(cert)}
              className="group relative rounded-3xl glass-panel border border-white/10 hover:border-white/35 p-8 sm:p-10 transition-all duration-300 shadow-2xl flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              {/* Creative Animated Visualizer Header */}
              <div className="mb-6">
                {idx === 0 ? <GenAIVisualizer /> : <GoogleInternshipVisualizer />}
              </div>

              {/* Certificate Details */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-mono text-blue-400">{cert.tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3 group-hover:text-gradient transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 font-light">
                  {cert.description}
                </p>
              </div>

              {/* Footer Click Action Stamp */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                <span className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Click card to view official document PDF</span>
                </span>
                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-white group-hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* PDF View Modal Popup */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </section>
  );
}
