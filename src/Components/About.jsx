import { motion } from "framer-motion";
import { FaGraduationCap, FaAward, FaSearch, FaDraftingCompass, FaLayerGroup, FaCheckCircle, FaMapMarkerAlt, FaPython, FaCode, FaArrowRight } from "react-icons/fa";

const About = () => {
  const process = [
    { id: "01", icon: <FaSearch />, title: "Empathize", tag: "Research", desc: "Understanding the human 'why' through behavioral data and empathy mapping." },
    { id: "02", icon: <FaDraftingCompass />, title: "Ideate", tag: "Strategy", desc: "Architecting seamless flows that bridge user needs and technical scalability." },
    { id: "03", icon: <FaLayerGroup />, title: "Prototype", tag: "Build", desc: "Developing interactive models that validate logic and design system integrity." },
    { id: "04", icon: <FaCheckCircle />, title: "Test", tag: "Refine", desc: "Constant iteration based on real-world feedback to eliminate friction." },
  ];

  return (
    <section id="about" className="relative bg-[#050505] text-white py-24 lg:py-32 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
        
        {/* SECTION HEADER - Matching Project Style */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="max-w-xl text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] mb-4 block font-bold"
            >
              The Design-Engineer Hybrid
            </motion.span>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              BEYOND THE<br />
              <span className="text-gray-500 italic font-light">PIXELS.</span>
            </h2>
          </div>
        </div>

        {/* BENTO GRID SYSTEM */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          
          {/* Main Identity Card (Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-4 bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-mono uppercase text-blue-400 font-bold">2026 Talent Pool</span>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Sudheer Jollugalla</h3>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                A <span className="text-white font-medium">Full Stack Architect</span> specialized in building applications that feel as intuitive as they are powerful. Treating code as a design decision since day one.
              </p>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-500" /> RGUKT RK Valley
                </div>
                <div className="flex items-center gap-2">
                    <FaGraduationCap className="text-pink-500" /> B.Tech Final Year
                </div>
            </div>
            
            <span className="absolute -right-4 -bottom-4 text-[150px] font-black text-white/[0.02] select-none group-hover:text-blue-500/[0.05] transition-colors">SJ</span>
          </motion.div>

          {/* Certification Card (Small) */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="lg:col-span-2 bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center group hover:border-pink-500/40 transition-all"
          >
            <div className="w-20 h-20 rounded-3xl bg-pink-500/10 flex items-center justify-center text-4xl text-pink-500 mb-6 group-hover:scale-110 transition-transform">
                <FaAward />
            </div>
            <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-2">Verified Professional</p>
            <h4 className="text-2xl font-bold leading-tight">Google UX<br/>Design Pro</h4>
          </motion.div>

          {/* Philosophy Card (Wide) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-6 bg-gradient-to-br from-blue-600/10 to-transparent border border-white/5 rounded-[2.5rem] p-10 md:p-16 flex items-center group relative overflow-hidden"
          >
            <p className="text-2xl md:text-4xl font-light italic text-gray-300 leading-tight relative z-10">
               “Engineering is the skeleton, but <span className="text-white font-medium underline decoration-blue-500 decoration-2 underline-offset-8">UX is the soul</span>. I bridge the gap between complex logic and human emotion.”
            </p>
            <FaCode className="absolute right-10 bottom-10 text-8xl text-white/[0.02] group-hover:rotate-12 transition-transform" />
          </motion.div>

          {/* Process Framework Sub-header */}
          <div className="lg:col-span-6 mt-12 mb-2">
            <h3 className="text-xs font-black uppercase tracking-[0.5em] text-gray-600">My Framework</h3>
          </div>

          {/* Process Cards - 4 Column Layout */}
          {process.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-3 bg-[#0f0f0f] border border-white/5 rounded-[2.5rem] p-8 hover:border-blue-500/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xl">
                    {step.icon}
                </div>
                <span className="font-mono text-gray-800 text-sm font-bold">{step.id}</span>
              </div>
              <p className="text-[9px] uppercase font-black tracking-[0.2em] text-blue-400 mb-2">{step.tag}</p>
              <h5 className="text-xl font-bold mb-4">{step.title}</h5>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              
              <div className="mt-8 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[9px] uppercase font-bold tracking-widest text-gray-600 flex items-center gap-2">
                    Methodology Applied <FaArrowRight />
                </span>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default About;