import React from "react";
import { motion } from "framer-motion";
import { FaFigma, FaReact, FaPython, FaGitAlt } from "react-icons/fa";
import { 
  SiTailwindcss, SiDjango, SiJavascript, SiFramer, 
  SiFastapi, SiMongodb, SiPostgresql, SiInkscape, SiCanva 
} from "react-icons/si";

const Skills = () => {
  return (
    // Reduced padding-top and padding-bottom from 32 to 20
    <section id="skills" className="relative bg-[#050505] text-white py-20 px-6 lg:px-20 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header - Reduced margin-bottom from 20 to 12 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] mb-3 block"
            >
              Technical Arsenal
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              SKILLS <span className="text-gray-500 italic font-light">&</span> <br />
              <span className="text-gray-500 italic font-light">STACK.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-[320px] border-l border-white/10 pl-6 leading-relaxed hidden md:block">
            Bridging the gap between <span className="text-white">User-Centered Design</span> and <span className="text-white">Scalable Architecture</span>.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          
          {/* 1. Design Strategy - Spans 4 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-4 bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] flex flex-col justify-between transition-all hover:border-blue-500/40"
          >
            <div>
              <span className="text-pink-500 text-[10px] font-black uppercase tracking-widest mb-4 block">UI/UX & Visual Strategy</span>
              <h3 className="text-3xl font-black mb-6 tracking-tight">Human-Centered <br/> Design Thinking</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <SkillIcon icon={<FaFigma />} label="Figma" color="text-pink-400" />
                <SkillIcon icon={<SiFramer />} label="Framer" color="text-white" />
                <SkillIcon icon={<SiInkscape />} label="Inkscape" color="text-orange-500" />
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Core Capabilities</p>
              <div className="flex flex-wrap gap-2">
                {["Wireframing", "UX Research", "Typography", "Color Theory", "Prototyping"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-gray-400">
                    {skill} 
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 2. Frontend - Spans 2 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-2 bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] flex flex-col transition-all hover:border-blue-500/40"
          >
            <span className="text-cyan-400 text-[10px] font-black uppercase tracking-widest mb-4 block">Frontend</span>
            <h3 className="text-2xl font-black mb-8 tracking-tight">Interface <br/> Engineering</h3>
            <div className="space-y-5">
              <SkillIcon icon={<FaReact />} label="React / Redux" color="text-cyan-400" />
              <SkillIcon icon={<SiJavascript />} label="JavaScript" color="text-yellow-400" />
              <SkillIcon icon={<SiTailwindcss />} label="Tailwind CSS" color="text-sky-400" />
            </div>
          </motion.div>

          {/* 3. Backend - Spans 2 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-2 bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] flex flex-col transition-all hover:border-blue-500/40"
          >
            <span className="text-green-500 text-[10px] font-black uppercase tracking-widest mb-4 block">Backend</span>
            <h3 className="text-2xl font-black mb-8 tracking-tight">Server-Side <br/> Logic</h3>
            <div className="space-y-5">
              <SkillIcon icon={<SiDjango />} label="Django" color="text-green-600" />
              <SkillIcon icon={<SiFastapi />} label="FastAPI" color="text-emerald-400" />
              <SkillIcon icon={<FaPython />} label="Python" color="text-yellow-500" />
            </div>
          </motion.div>

          {/* 4. Infrastructure & Data - Spans 4 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-4 bg-[#0f0f0f] border border-white/10 p-8 rounded-[2.5rem] flex flex-col justify-between transition-all hover:border-blue-500/40"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <span className="text-purple-400 text-[10px] font-black uppercase tracking-widest mb-4 block">Architecture</span>
                <h3 className="text-2xl font-black mb-6 tracking-tight">Data & Systems</h3>
                <div className="space-y-5">
                  <SkillIcon icon={<SiMongodb />} label="MongoDB" color="text-green-500" />
                  
                  <SkillIcon icon={<FaGitAlt />} label="Git / GitHub" color="text-orange-500" />
                </div>
              </div>
              <div className="md:border-l md:border-white/5 md:pl-8">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-4 block">Theory</span>
                <h3 className="text-2xl font-black mb-6 tracking-tight">CS Foundations</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  Strong foundation in <span className="text-white">Data Structures and Algorithms</span>.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Teamwork", "Problem Solving", "Adaptability"].map(tag => (
                    <span key={tag} className="text-[9px] uppercase tracking-tighter font-black text-gray-600">
                      #{tag} 
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const SkillIcon = ({ icon, label, color }) => (
  <div className="flex items-center gap-4 group">
    <span className={`${color} text-2xl group-hover:scale-110 transition-transform`}>{icon}</span>
    <span className="text-xs font-bold tracking-tight text-gray-200">{label}</span>
  </div>
);

export default Skills;