import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import enginixImg from "../assets/enginix.jpeg"; // Add this line
import CampusConnect from "../assets/Bright.jpeg";
import { FaGithub, FaExternalLinkAlt, FaArrowRight, FaCode, FaFigma, FaPalette, FaLayerGroup } from "react-icons/fa";
const projectsData = {
  "Full Stack": [
    {
      id: 1,
      title: "E-Commerce Ecosystem",
      category: "Full-Stack Architecture",
      desc: "A scalable retail engine focused on high-performance cart logic and secure payment integration.",
      tags: ["Django", "React", "REST API"],
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1200",
      github: "https://github.com/Sudheer7993306131/e-commerce",
      live: "#",
      size: "large"
    },
    {
      id: 2,
      title: "Doubt Solver",
      category: "Ed-Tech Platform",
      desc: "Real-time Q&A system optimized for technical knowledge sharing and image-based troubleshooting.",
      tags: ["FastAPI", "MongoDB", "React"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",
      github: "https://github.com/Sudheer7993306131/ProblemSolving-Platform",
      live: "#",
      size: "small"
    },
    {
      id: 3,
      title: "Retail Automation",
      category: "Inventory Systems",
      desc: "Supermarket management software streamlining stock tracking and secure user transactions.",
      tags: ["Django", "PostgreSQL", "React"],
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000",
      github: "https://github.com/Sudheer7993306131/Super-Market",
      live: "#",
      size: "small"
    },
    {
      id: 4,
      title: "Town Portal",
      category: "Civic Tech",
      desc: "A community-driven platform for reporting infrastructure issues with real-time status tracking.",
      tags: ["Python", "Django", "Bootstrap"],
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1200",
      github: "https://github.com/Sudheer7993306131/towndevelopment-website",
      live: "#",
      size: "large"
    }
  ],
  "UI/UX Design": [
    {
      id: 5,
      title: "Campus Connect",
      category: "Social Networking",
      desc: "User research-driven networking app designed to bridge communication gaps in university ecosystems.",
      tags: ["Figma", "UX Research", "Prototyping"],
      image: CampusConnect,
      github: "#",
      explore:"https://www.figma.com/design/USNWawKgLONLHgGFTzbJhx/Campuscollap?node-id=0-1&p=f&t=6kLwMPNzf1aFfGHK-0",
      live: "https://www.figma.com/proto/USNWawKgLONLHgGFTzbJhx/Campuscollap?node-id=50-1958&t=3hwrWAWvLOuO9PNg-9&scaling=scale-down&content-scaling=fixed&page-id=11%3A19&starting-point-node-id=11%3A85&show-proto-sidebar=1", 
      size: "large",
      isCaseStudy: true
    }
  ],
  "Visual Design": [
    {
      id: 6,
      title: "Enginix Identity",
      category: "Event Branding",
      desc: "High-impact visual communication for a technical symposium, blending modern aesthetics with clarity.",
      tags: ["Typography", "Layout", "Canva"],
      image: enginixImg,
      github: "#",
      live: "https://www.canva.com/design/DAGywU249GI/MiAXDFVyjtR3EEAQ4yK4yg/edit",
      size: "large"
    },
    {
      id: 7,
      title: "Tribute Series",
      category: "Digital Illustration",
      desc: "A minimalist design series for Teachers' Day focused on symbolic storytelling and color psychology.",
      tags: ["Minimalism", "Canva"],
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200",
      github: "#",
      live: "https://www.canva.com/design/DAGx6M7JFcc/AA6F80jtw-naj_86FW-mrg/edit",
      size: "small"
    }
  ]
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState("Full Stack");

  return (
    <section id="projects" className="relative bg-[#050505] text-white py-24 px-6 lg:px-20 overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
          <div className="text-left">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-blue-500" />
              <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em] font-bold">Work Gallery</span>
            </motion.div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">
              CRAFTED<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-800 italic font-light">SOLUTIONS.</span>
            </h2>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-white/[0.03] p-1.5 rounded-2xl border border-white/10 backdrop-blur-3xl">
            {Object.keys(projectsData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab ? "text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute inset-0 bg-white rounded-xl -z-10 shadow-lg" />
                )}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          <AnimatePresence mode="popLayout">
            {projectsData[activeTab].map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className={`${project.size === "large" ? "lg:col-span-4" : "lg:col-span-2"} flex`}
              >
                <div className="group relative w-full flex flex-col bg-white/[0.02] border border-white/5 rounded-[3rem] overflow-hidden hover:border-blue-500/30 transition-all duration-500">
                  
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 backdrop-blur-sm">
                      {project.github !== "#" && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="p-4 bg-white/10 rounded-full text-white hover:bg-white hover:text-black transition-all transform hover:-translate-y-1"><FaGithub size={22}/></a>
                      )}
                      {project.live !== "#" && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="p-4 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-all transform hover:-translate-y-1"><FaExternalLinkAlt size={20}/></a>
                      )}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-10 flex flex-col flex-grow text-left">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-blue-500 font-bold block mb-2">{project.category}</span>
                        <h3 className="text-3xl font-bold tracking-tight">{project.title}</h3>
                      </div>
                      <div className="text-2xl text-white/20 group-hover:text-blue-500 transition-colors">
                        {activeTab === "Full Stack" ? <FaCode /> : activeTab === "UI/UX Design" ? <FaFigma /> : <FaLayerGroup />}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">{project.desc}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-gray-400 px-4 py-1.5 bg-white/5 border border-white/5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.isCaseStudy && (
                      <div className="mt-8 pt-8 border-t border-white/5">
                        <a 
                          href={project.explore} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-500 hover:text-white transition-colors group/btn"
                        >
                          Exploration 
                          <FaArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;