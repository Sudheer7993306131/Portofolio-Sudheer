import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { FaReact, FaFigma, FaPython, FaGithub, FaLinkedin, FaCode, FaArrowRight, FaTerminal } from "react-icons/fa";
import { SiDjango, SiLeetcode } from "react-icons/si";
import myimage from "../assets/myimage.jpg"; 

const Hero = () => {
  const [index, setIndex] = useState(0);
  // Refined Roles: "Engineer" and "Designer" sounds more authoritative than "Developer"
  const roles = ["Full Stack Engineer", "Product Designer"];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const socials = [
    { icon: <FaGithub />, link: "https://github.com/Sudheer7993306131", color: "hover:text-white" },
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/sudheer-j-57759a347/", color: "hover:text-blue-500" },
    { icon: <SiLeetcode />, link: "https://leetcode.com/u/sudheer435/", color: "hover:text-yellow-500" },
  ];

  return (
    <section 
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - (rect.left + rect.width / 2));
        y.set(e.clientY - (rect.top + rect.height / 2));
      }}
      className="relative min-h-screen bg-[#020202] text-white overflow-hidden flex flex-col"
    >
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-20 w-full flex-grow flex items-center pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
          
          <div className="lg:col-span-8 text-left">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-blue-500/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-blue-400">The Blueprint of Innovation</span>
            </motion.div>

            <h1 className="text-6xl md:text-[100px] lg:text-[115px] font-black tracking-tighter leading-[0.85] mb-12">
              SUDHEER <br />
              <span className="relative inline-block text-gray-800 outline-text">
                JOLLUGALLA
                <div className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-transparent opacity-50" />
              </span>
            </h1>

            {/* UX WRITING: Methodology focus */}
            <div className="flex flex-col md:flex-row md:items-center gap-10 mb-16">
              <div className="relative h-[60px] md:h-[130px] flex items-center overflow-hidden border-l-4 border-blue-600 pl-4 md:pl-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roles[index]}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col"
                  >
                    <span className="text-sm font-mono text-blue-500 uppercase tracking-widest mb-1">Dual Discipline</span>
                    <h2 className="text-3xl md:text-5xl font-black italic tracking-tight text-white uppercase">
                        {roles[index]}
                    </h2>
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="max-w-[300px] text-gray-500 text-sm md:text-base leading-relaxed opacity-80 italic">
                “Converting <span className="text-white">Complex Logic</span> into <br/> 
                <span className="text-white">Seamless Human Experiences</span>.”
              </p>
            </div>

            {/* CTA & SOCIALS: Action-oriented buttons */}
            <div className="flex flex-wrap gap-8 items-center">
              <motion.a 
                href="https://drive.google.com/file/d/1PTgHdYhmkrEY9gwE-ACJTfihv-6inhq3/view?usp=sharing"
                target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-12 py-6 bg-white text-black font-black text-[10px] uppercase tracking-widest rounded-2xl flex items-center gap-4 transition-all"
              >
                My Resume <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.a>
              
              <div className="flex gap-4 p-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                  {socials.map((soc, i) => (
                      <a key={i} href={soc.link} target="_blank" rel="noreferrer" className={`p-4 text-xl text-gray-400 transition-all hover:bg-white/5 rounded-xl ${soc.color}`}>
                          {soc.icon}
                      </a>
                  ))}
              </div>
            </div>
          </div>

          <motion.div style={{ rotateX, rotateY, perspective: 1000 }} className="lg:col-span-4 hidden lg:block">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3.5rem] blur opacity-10 group-hover:opacity-25 transition duration-1000" />
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/10 bg-[#0a0a0a]">
                <img src={myimage} alt="Sudheer" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 text-left">
                   <p className="text-[10px] uppercase tracking-widest text-blue-400 font-black mb-1">Stationed In</p>
                   <p className="text-xl font-bold italic text-white/90">Andhra Pradesh, IN</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* QUICK-STATS: Showing data-driven value */}
      <div className="relative z-20 border-t border-white/5 bg-black/40 backdrop-blur-2xl py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { label: "Current Focus", value: "Full Stack & UI/UX" },
                { label: "Timeline", value: "2027 B-Tech Grad" },
                { label: "Algorithms", value: "Competitive Problem Solver" },
                { label: "UX Standards", value: "Google Professional Certified" }
            ].map((stat, i) => (
                <div key={i} className="text-left group cursor-default">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-black mb-2 group-hover:translate-x-1 transition-transform">{stat.label}</p>
                    <p className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">{stat.value}</p>
                </div>
            ))}
        </div>
      </div>

      <style jsx>{`
        .outline-text {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.1);
          color: transparent;
        }
      `}</style>
    </section>
  );
};

export default Hero;