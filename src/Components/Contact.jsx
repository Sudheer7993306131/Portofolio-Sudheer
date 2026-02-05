import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaEnvelope, FaWhatsapp, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Contact = () => {
  const primaryChannels = [
    { 
      icon: <FaEnvelope />, 
      title: "Drop an Email", 
      desc: "For formal inquiries & project proposals", 
      detail: "sudheerj847@gmail.com", 
      link: "mailto:sudheerj847@gmail.com",
      color: "hover:bg-blue-500"
    },
    { 
      icon: <FaLinkedin />, 
      title: "LinkedIn", 
      desc: "For professional networking & updates", 
      detail: "Sudheer Jollugalla", 
      link: "https://www.linkedin.com/in/sudheer-j-57759a347/",
      color: "hover:bg-cyan-600"
    },
    { 
      icon: <FaWhatsapp />, 
      title: "WhatsApp", 
      desc: "For quick chats & instant catch-ups", 
      detail: "+91 7993306131", 
      link: "https://wa.me/917993306131",
      color: "hover:bg-green-500"
    },
  ];

  const socialLinks = [
    { icon: <FaGithub />, link: "https://github.com/Sudheer7993306131/", label: "GitHub" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/sudh_er_435/", label: "Instagram" },
    { icon: <FaXTwitter />, link: "https://x.com/Sudhe_er435", label: "Twitter" },
  ];

  return (
    <section id="contact" className="relative bg-[#050505] text-white py-16 overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* UX Writing: Impactful Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono tracking-[0.3em] uppercase text-xs"
          >
            Connection Hub
          </motion.span>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-8xl font-black tracking-tighter mt-4"
          >
            SAY <span className="italic text-gray-500">HELLO.</span>
          </motion.h2>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed"
          >
            Whether you have a game-changing idea or just want to discuss the latest in UI/UX—my digital door is always open.
          </motion.p>
        </div>

        {/* The Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {primaryChannels.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 opacity-0 group-hover:opacity-10 transition-opacity rounded-full bg-white`} />
              
              <div className="text-3xl text-blue-500 mb-6 group-hover:scale-110 transition-transform origin-left">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-4">{item.desc}</p>
              <p className="text-sm font-medium text-gray-300 group-hover:text-blue-400 transition-colors">{item.detail}</p>
              
              <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-500 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                Connect Now <span>→</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Secondary Socials & Location */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="flex gap-6">
            {socialLinks.map((social, i) => (
              <a 
                key={i} 
                href={social.link} 
                className="text-gray-500 hover:text-white text-xl transition-colors"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Based in Kadapa, India
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;