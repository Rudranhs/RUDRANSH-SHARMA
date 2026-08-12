import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, ShieldCheck, Award } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!certificate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl bg-[#09090b] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 flex flex-col max-h-[90vh] overflow-hidden"
        >
          {/* Top Header */}
          <div className="flex items-start justify-between border-b border-white/10 pb-5 mb-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                  VERIFIED DOCUMENT • {certificate.issuer}
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl font-heading font-extrabold text-white">
                {certificate.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <span className="text-xs font-mono text-zinc-400">
              Interactive PDF Document Viewer
            </span>

            <div className="flex items-center space-x-3">
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full glass-panel border border-white/15 text-xs font-mono text-zinc-200 hover:text-white hover:bg-white/10 flex items-center space-x-2 transition-all"
              >
                <span>Open Fullscreen</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={certificate.pdfUrl}
                download
                className="px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-bold flex items-center space-x-2 hover:bg-zinc-200 transition-all shadow-lg"
              >
                <span>Download PDF</span>
                <Download className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 w-full bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 min-h-[450px]">
            <iframe
              src={certificate.pdfUrl}
              title={certificate.title}
              className="w-full h-full min-h-[500px] border-0 rounded-2xl bg-white"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
