import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Church, Compass } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Ministries from './components/Ministries';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Sermons from './components/Sermons';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to gorgeous dark mode as requested
  const [loading, setLoading] = useState<boolean>(true);

  // Synchronize darkMode class on documentElement for tailwind selectors
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Simulate loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Loading Screen Animation */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeOut" } }}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-6 transition-colors duration-300 ${
              darkMode ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-950'
            }`}
          >
            {/* Ambient Background Aura specifically for Loader */}
            <div className="absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-aurora-cyan/15 blur-[80px] sm:blur-[120px] animate-pulse" />
            
            <div className="relative text-center flex flex-col items-center">
              {/* Spinning / Pulsing Sacred Icon */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="p-5 rounded-3xl bg-gradient-to-tr from-aurora-cyan via-aurora-blue to-aurora-purple text-white shadow-xl shadow-indigo-500/10 mb-6"
              >
                <Church size={36} className="animate-pulse" />
              </motion.div>

              {/* Lit Label */}
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="font-display font-bold text-2xl tracking-widest uppercase mb-2"
              >
                AURORA
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xs font-mono tracking-widest text-zinc-500 uppercase font-semibold"
              >
                Grace Church Fellowship
              </motion.p>

              {/* Progress Indicator line */}
              <div className="w-32 h-[3px] bg-zinc-800/15 dark:bg-zinc-800/60 rounded-full overflow-hidden mt-8">
                <motion.div 
                  className="h-full bg-gradient-to-r from-aurora-cyan to-aurora-purple"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main UI Canvas container */}
      <div className={`min-h-screen transition-colors duration-500 select-none relative overflow-hidden ${
        darkMode ? 'immersive-bg text-zinc-100' : 'immersive-bg-light text-zinc-800'
      }`}>
        {/* Immersive Theme Glowing Spotlights */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className={`absolute top-[-5%] left-[15%] w-[65%] h-[35%] rounded-full blur-[140px] transition-all duration-700 ${
            darkMode ? 'bg-cyan-500/15' : 'bg-cyan-200/10'
          }`} />
          <div className={`absolute bottom-[10%] right-[5%] w-[55%] h-[45%] rounded-full blur-[160px] transition-all duration-700 ${
            darkMode ? 'bg-purple-600/15' : 'bg-purple-200/10'
          }`} />
          <div className={`absolute top-[40%] left-[-10%] w-[45%] h-[45%] rounded-full blur-[150px] transition-all duration-700 ${
            darkMode ? 'bg-indigo-600/10' : 'bg-indigo-200/5'
          }`} />
        </div>
        
        {/* Navbar component */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Home & Abstract 3D Canvas space */}
        <Hero darkMode={darkMode} />

        {/* Structural Content Blocks with subtle spacing margins */}
        <div className="space-y-12 pb-16 relative z-10">
          <About darkMode={darkMode} />
          
          <div className={`h-px max-w-5xl mx-auto opacity-10 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-305'}`} />
          
          <Ministries darkMode={darkMode} />
          
          <div className={`h-px max-w-5xl mx-auto opacity-10 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-305'}`} />
          
          <Events darkMode={darkMode} />
          
          <div className={`h-px max-w-5xl mx-auto opacity-10 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-305'}`} />
          
          <Gallery darkMode={darkMode} />
          
          <div className={`h-px max-w-5xl mx-auto opacity-10 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-305'}`} />
          
          <Sermons darkMode={darkMode} />
          
          <div className={`h-px max-w-5xl mx-auto opacity-10 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-305'}`} />
          
          <Contact darkMode={darkMode} />
        </div>

        {/* Footer info */}
        <Footer darkMode={darkMode} />

      </div>
    </>
  );
}
