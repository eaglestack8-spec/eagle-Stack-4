import { motion } from 'motion/react';
import { Compass, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import ThreeCanvas from './ThreeCanvas';
import { CHURCH_NAME, CHURCH_TAGLINE } from '../data';

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Immersive Moving Aurora Background Blurs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-aurora-cyan/15 blur-[120px] animate-aurora-1" />
        <div className="absolute bottom-[10%] right-[5%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-aurora-purple/15 blur-[150px] animate-aurora-2" />
        <div className="absolute top-[40%] left-[35%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-aurora-blue/10 blur-[100px] animate-aurora-3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading, Slogans, CTAs */}
        <motion.div 
          className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome Floating Pill */}
          <motion.div 
            variants={itemVariants}
            className={`inline-flex items-center gap-2 self-center lg:self-start px-4 py-1.5 rounded-full border text-xs font-mono tracking-wider uppercase font-semibold mb-6 ${
              darkMode 
                ? 'border-zinc-800/80 bg-zinc-900/40 text-aurora-cyan shadow-inner' 
                : 'border-zinc-200 bg-white text-indigo-700 shadow-sm'
            }`}
          >
            <Compass size={13} className="animate-spin-slow" />
            Empowered Fellowship
          </motion.div>

          {/* Majestic Title */}
          <motion.h1 
            variants={itemVariants}
            className={`font-serif text-[2.6rem] sm:text-5xl lg:text-7xl font-light leading-[1.08] sm:leading-[0.95] tracking-tight mb-8 ${
              darkMode ? 'text-white' : 'text-zinc-950'
            }`}
          >
            A Place of <span className="italic font-serif text-aurora-cyan">Faith</span>, <br />
            Hope, & <span className="text-aurora-purple font-semibold">Love</span>
          </motion.h1>

          {/* Inspirational Tagline */}
          <motion.p 
            variants={itemVariants}
            className={`text-base sm:text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans ${
              darkMode ? 'text-zinc-400' : 'text-zinc-650'
            }`}
          >
            Welcome to <strong className={darkMode ? 'text-white' : 'text-zinc-950'}>{CHURCH_NAME}</strong>, {CHURCH_TAGLINE}. We seek to build an authentic, beautiful space of faith, where every soul encounters hope, healing, and absolute spiritual restoration.
          </motion.p>

          {/* Staggered Call to Actions */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={() => scrollToId('events')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-aurora-cyan via-aurora-blue to-aurora-purple text-white rounded-2xl font-semibold hover:shadow-lg hover:shadow-aurora-blue/20 transition-all cursor-pointer flex items-center justify-center gap-2.5 active:scale-95 group font-display"
              id="cta-join-worship"
            >
              <Calendar size={18} />
              Join Worship
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            
            <button
              onClick={() => scrollToId('contact')}
              className={`w-full sm:w-auto px-8 py-4 border rounded-2xl font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 text-sm ${
                darkMode 
                  ? 'border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:text-white hover:bg-zinc-850' 
                  : 'border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 shadow-sm'
              }`}
              id="cta-contact-us"
            >
              Contact Us
            </button>
          </motion.div>

          {/* Social Proof Benchmarks / Badges */}
          <motion.div 
            variants={itemVariants}
            className={`grid grid-cols-3 gap-4 border-t pt-8 mt-10 text-center lg:text-left ${
              darkMode ? 'border-zinc-900/80' : 'border-zinc-155'
            }`}
          >
            <div>
              <span className={`block font-display font-bold text-2xl ${darkMode ? 'text-white' : 'text-zinc-950'}`}>10:00 AM</span>
              <span className="block text-xs text-zinc-500 font-mono tracking-wider uppercase font-medium mt-1">First Worship</span>
            </div>
            <div>
              <span className={`block font-display font-bold text-2xl ${darkMode ? 'text-white' : 'text-zinc-950'}`}>12:00 PM</span>
              <span className="block text-xs text-zinc-500 font-mono tracking-wider uppercase font-medium mt-1">Second Worship</span>
            </div>
            <div className="flex flex-col justify-center items-center lg:items-start">
              <span className="flex items-center gap-1 font-display font-bold text-aurora-emerald text-emerald-500 text-lg">
                <ShieldCheck size={16} /> Fully
              </span>
              <span className="block text-xs text-zinc-500 font-mono tracking-wider uppercase font-medium mt-1">Welcoming</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Dynamic Interactive 3D Canvas Box */}
        <motion.div 
          className="lg:col-span-7 w-full order-1 lg:order-2 flex justify-center flex-col items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Subtle Outer Neon Box Container for Glassmorphism Frame */}
          <div className="relative w-full p-2.5 rounded-[2.2rem] bg-gradient-to-tr from-aurora-cyan/20 via-transparent to-aurora-purple/20 border border-white/5 shadow-2xl overflow-hidden shadow-black/40">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            <div className={`w-full rounded-3xl overflow-hidden relative ${darkMode ? 'bg-zinc-950/60' : 'bg-white/40'}`}>
              <ThreeCanvas darkMode={darkMode} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
