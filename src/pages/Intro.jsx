import { useNavigate } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

const Intro = () => {
  const navigate = useNavigate();
  const controls = useAnimation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const handleEnter = async () => {
    await controls.start({
      scale: [1, 0.98, 10],
      filter: ["blur(0px)", "blur(5px)", "blur(100px)"],
      opacity: [1, 1, 0],
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
    });
    navigate("/home");
  };

  const firstName = "SUDHEER".split("");
  const lastName = "JOLLUGALLA".split("");

  return (
    <motion.section
      onClick={handleEnter}
      className="min-h-screen flex flex-col items-center justify-center relative bg-[#020202] text-white overflow-hidden cursor-none"
    >
      {/* 1. Kinetic Background: Focus on Professional Pillars */}
      <div className="absolute inset-0 flex flex-col justify-center items-center opacity-[0.02] pointer-events-none select-none">
        <motion.h2 
          animate={{ x: [-50, 50] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", repeatType: "mirror" }}
          className="text-[15vw] font-black whitespace-nowrap"
        >
          SCALABLE SYSTEMS • INTUITIVE INTERFACES • CLEAN ARCHITECTURE
        </motion.h2>
        <motion.h2 
          animate={{ x: [50, -50] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", repeatType: "mirror" }}
          className="text-[15vw] font-black whitespace-nowrap"
        >
          RESEARCH DRIVEN • PIXEL PERFECT • FUTURE PROOF
        </motion.h2>
      </div>

      {/* 2. Intelligent Focal Glow */}
      <motion.div 
        animate={{ 
          x: mousePos.x - 200, 
          y: mousePos.y - 200,
        }}
        transition={{ type: "spring", damping: 40, stiffness: 150, mass: 0.5 }}
        className="fixed w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0"
      />

      {/* 3. Main Content Container */}
      <motion.div animate={controls} className="relative z-10 flex flex-col items-center">
        
        {/* UX WRITING: Sophisticated Eyebrow */}
        <div className="overflow-hidden mb-8">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[9px] md:text-[11px] uppercase tracking-[0.6em] text-blue-500 font-bold block"
            >
              The Intersection of Logic & Empathy
            </motion.span>
        </div>

        {/* The Two-Step Name Reveal */}
        <div className="flex flex-col items-center gap-0 md:gap-2">
            <h1 className="text-6xl md:text-[140px] font-black tracking-tighter leading-[0.8] flex">
                {firstName.map((l, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: 0.8 + (i * 0.05), duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block hover:text-blue-500 transition-colors"
                    >
                        {l}
                    </motion.span>
                ))}
            </h1>
            <h1 className="text-6xl md:text-[140px] font-black tracking-tighter leading-[0.8] flex">
                {lastName.map((l, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: 1.1 + (i * 0.05), duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block text-gray-800 outline-text hover:text-white transition-colors"
                    >
                        {l}
                    </motion.span>
                ))}
            </h1>
        </div>

        {/* UX WRITING: Positioning Statement */}
        <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100%", opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-14 flex flex-col items-center"
        >
            <p className="text-[10px] md:text-sm text-gray-500 font-medium tracking-[0.3em] uppercase mb-4">
                Full-Stack <span className="text-white">Architect</span> // UX <span className="text-white">Strategist</span>
            </p>
            <div className="w-full h-[1px] bg-white/5 relative overflow-hidden">
                <motion.div 
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_#3b82f6]"
                />
            </div>
        </motion.div>
      </motion.div>

      {/* 4. UX WRITING: Actionable CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-6"
      >
        <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-medium">
                Click to Enter Workspace
            </span>
            <div className="flex gap-2">
                 <div className="w-1.5 h-[2px] bg-blue-500/30" />
                 <div className="w-1.5 h-[2px] bg-blue-500/60" />
                 <div className="w-1.5 h-[2px] bg-blue-500" />
            </div>
        </div>
      </motion.div>

      <style jsx>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.12);
          color: transparent;
        }
      `}</style>
    </motion.section>
  );
};

export default Intro;