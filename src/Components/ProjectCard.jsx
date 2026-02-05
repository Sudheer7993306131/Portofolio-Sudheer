import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

/* -------------------------------------------------------------------------- */
/* 1. PROJECT CARD                             */
/* -------------------------------------------------------------------------- */
const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className="group relative flex flex-col bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] overflow-hidden transition-all hover:border-blue-500/50 hover:shadow-[0_20px_50px_rgba(59,130,246,0.1)]"
    >
      {/* IMAGE SECTION */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
        />
        
        {/* Hover Overlay: Instant Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-all"
            title="View Code"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
            title="Live Demo"
          >
            <FaExternalLinkAlt size={18} />
          </a>
        </div>

        {/* Category Badge */}
        <div className="absolute top-6 left-6 px-4 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
          {project.category}
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black tracking-tight mb-3 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tags / Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-bold uppercase tracking-tighter px-3 py-1 rounded-md bg-white/5 border border-white/5 text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer: Case Study Link */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          <button className="text-xs font-black uppercase tracking-[0.2em] text-white flex items-center gap-2 group/btn">
            View Case Study 
            <FaArrowRight className="group-hover/btn:translate-x-2 transition-transform text-blue-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. PROJECTS GRID                             */
/* -------------------------------------------------------------------------- */
const ProjectsGrid = () => {
  const projects = [
    {
      title: "Design Community Hub",
      category: "UI/UX • Full-Stack",
      description: "A specialized ecosystem where designers share courses, showcase work, and track industry skills in real-time.",
      tags: ["React", "Figma", "Framer Motion", "Tailwind"],
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000",
      github: "https://github.com/sudheerj847",
      live: "#",
    },
    {
      title: "FitSocial Hybrid",
      category: "Mobile-First Design",
      description: "Bridging the gap between fitness tracking and social engagement. Think Instagram, but for gym enthusiasts.",
      tags: ["Django", "React Native", "PostgreSQL", "FastAPI"],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000",
      github: "https://github.com/sudheerj847",
      live: "#",
    },
    {
      title: "Supermarket Automation",
      category: "Software Engineering",
      description: "Enterprise SAS solution for inventory management, real-time billing, and predictive stock reporting.",
      tags: ["Python", "SQLite", "System Design"],
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000",
      github: "https://github.com/sudheerj847",
      live: "#",
    }
  ];

  return (
    <section id="projects" className="relative bg-[#050505] text-white py-32 px-6 lg:px-20 overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em] mb-4 block"
            >
              Selected Portfolio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-black tracking-tighter"
            >
              CRAFTED <span className="text-gray-500 italic font-light">WORKS.</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 text-lg max-w-xs border-l border-white/10 pl-6 hidden md:block"
          >
            A collection of digital products where design meets scalable logic.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;