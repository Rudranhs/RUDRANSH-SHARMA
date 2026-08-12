import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import PopUpText from './PopUpText';
import Projects3DModel from './3D/Projects3DModel';
import { HandSignVisualizer, HopeFoundationVisualizer } from './ProjectVisualizers';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-8 border-t border-white/5 bg-[#050507]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header with 3D Model */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-400 mb-4">
              <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
              <span>FEATURED ENGINEERING WORK</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-white uppercase">
              <PopUpText text="SELECTED" /> <PopUpText text="WORK" letterClassName="text-gradient" />
            </h2>
            <p className="text-sm font-mono text-zinc-400 max-w-md mt-4">
              Interactive software projects built with a focus on problem-solving, structured logic, and modern technology.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <Projects3DModel />
          </div>
        </div>

        {/* Projects Cards Grid with Creative Interactive Visualizers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{ y: -8, scale: 1.01 }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-3xl glass-panel border border-white/10 hover:border-white/35 p-8 sm:p-10 cursor-pointer overflow-hidden transition-all duration-300 shadow-2xl flex flex-col justify-between"
            >
              {/* Background Subtle Gradient Aura on Hover */}
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-500/0 group-hover:bg-blue-500/10 blur-[80px] transition-all duration-500 pointer-events-none" />
              
              {/* Card Top: Project Number & Category */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-zinc-600 group-hover:text-white transition-colors duration-300">
                    {project.number}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3 group-hover:text-gradient transition-all">
                  {project.title}
                </h3>

                {/* Creative Custom Animated Project Visualizer */}
                <div className="my-6">
                  {idx === 0 ? <HandSignVisualizer /> : <HopeFoundationVisualizer />}
                </div>

                {/* Short Description */}
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6 font-light">
                  {project.shortDescription}
                </p>
              </div>

              {/* Card Bottom: Tech Badges & Interactive Trigger */}
              <div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 text-xs font-mono group-hover:border-white/30 group-hover:bg-zinc-800 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                  <span className="flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Click to view detailed specs</span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-white group-hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal Popup */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
