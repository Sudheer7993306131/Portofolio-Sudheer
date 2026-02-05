import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Updated IDs to match your section names
    const sections = ["methodology", "stack", "works", "contact"];
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  // 1. Updated Navigation Links with your custom naming
  const navLinks = [
    { name: "Methodology", id: "methodology" }, // Your About/Process section
    { name: "Core Stack", id: "stack" },        // Your Skills section
    { name: "Crafted Works", id: "works" },     // Your Projects section
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 px-6 lg:px-20 ${
        scrolled 
          ? "bg-black/60 backdrop-blur-2xl border-b border-white/5 py-4" 
          : "bg-transparent py-10"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl text-white group-hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all">
            S
          </div>
          <span className="text-lg font-black tracking-tighter text-white uppercase italic">
            Sudheer<span className="text-blue-600">.</span>
          </span>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-12">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className={`text-[10px] uppercase tracking-[0.3em] font-black transition-all relative ${
                    activeSection === link.id ? "text-blue-500" : "text-gray-500 hover:text-white"
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <motion.span 
                      layoutId="navUnderline"
                      className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-600"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={(e) => scrollToSection(e, "contact")}
            className="px-8 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-lg"
          >
            Connect
          </button>
        </div>

        {/* MOBILE TOGGLE */}
        <button 
          className="md:hidden text-3xl text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-3xl z-[-1] flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`text-3xl font-black uppercase tracking-tighter transition-colors ${
                  activeSection === link.id ? "text-blue-500" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={(e) => scrollToSection(e, "contact")}
              className="mt-4 px-12 py-5 bg-blue-600 text-white rounded-full font-black uppercase text-xs tracking-widest"
            >
              Connect
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;