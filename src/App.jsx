import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// 1. LAZY LOAD COMPONENTS
// This splits your code into smaller chunks for better performance
const Intro = lazy(() => import("./pages/Intro"));
const Home = lazy(() => import("./pages/Home"));
const Navbar = lazy(() => import("./Components/Navbar"));
const About = lazy(() => import("./Components/About"));
const Projects = lazy(() => import("./Components/Projects"));
const Footer = lazy(() => import("./Components/Footer"));
const Contact = lazy(() => import("./Components/Contact"));

// 2. LOADING PLACEHOLDER
// A simple, elegant loader to show while the "chunk" is being fetched
const PageLoader = () => (
  <div className="h-screen w-full bg-[#050505] flex items-center justify-center">
    <motion.div 
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="text-blue-500 font-mono text-xs uppercase tracking-[0.4em]"
    >
      Loading Experience...
    </motion.div>
  </div>
);

const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const hideNavPaths = ["/"]; 
  const shouldHide = hideNavPaths.includes(location.pathname);

  return (
    <>
      {/* Suspense is required for Lazy components */}
      <Suspense fallback={null}>
        {!shouldHide && <Navbar />}
      </Suspense>
      
      <main>{children}</main>
      
      <Suspense fallback={null}>
        {!shouldHide && <Footer />}
      </Suspense>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <LayoutWrapper>
        {/* Suspense wraps the Routes to handle the "waiting" state */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </LayoutWrapper>
    </BrowserRouter>
  );
}

export default App;