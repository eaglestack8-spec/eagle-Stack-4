import { motion } from 'motion/react';
import { Target, Heart, Eye, Award, Users, ShieldAlert } from 'lucide-react';
import { TIMELINE, PASTOR_MESSAGE, MISSION_VISION } from '../data';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  // Animation presets
  const cardHover = {
    rest: { y: 0, scale: 1, boxShadow: "0px 4px 20px rgba(0,0,0,0.05)" },
    hover: { 
      y: -10, 
      scale: 1.02, 
      shadow: "0px 15px 30px rgba(0,0,0,0.15)",
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  const lineVariants = {
    hidden: { height: 0 },
    visible: { 
      height: "100%",
      transition: { duration: 1.5, ease: "easeInOut" }
    }
  };

  return (
    <section id="about" className="relative py-24 z-10 overflow-hidden">
      {/* Decorative Aura Spotlights */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[35%] right-0 w-[400px] h-[400px] rounded-full bg-aurora-purple/5 blur-[120px] animate-aurora-3" />
        <div className="absolute bottom-[20%] left-0 w-[400px] h-[400px] rounded-full bg-aurora-cyan/5 blur-[120px] animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col items-center justify-center animate-pulse-slow">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Our Sacred Journey
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Who We <span className="italic font-serif text-aurora-purple">Are</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* 1. Mission and Vision: 3D Floating Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          {/* Mission Card */}
          <motion.div
            variants={cardHover}
            initial="rest"
            whileHover="hover"
            className={`p-8 rounded-3xl relative overflow-hidden transition-all duration-300 ${
              darkMode ? 'glass-card text-zinc-300' : 'glass-card-light text-zinc-650'
            }`}
          >
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gradient-to-tr from-aurora-cyan/10 to-transparent blur-2xl rounded-full" />
            <div className="p-3.5 rounded-2xl bg-aurora-cyan/10 text-aurora-cyan inline-block mb-6 shadow-sm">
              <Target size={26} />
            </div>
            <h3 className={`font-display text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
              Our Sacred Mission
            </h3>
            <p className="leading-relaxed text-sm">
              {MISSION_VISION.mission}
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            variants={cardHover}
            initial="rest"
            whileHover="hover"
            className={`p-8 rounded-3xl relative overflow-hidden transition-all duration-300 ${
              darkMode ? 'glass-card text-zinc-300' : 'glass-card-light text-zinc-650'
            }`}
          >
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gradient-to-tr from-aurora-purple/10 to-transparent blur-2xl rounded-full" />
            <div className="p-3.5 rounded-2xl bg-aurora-purple/10 text-aurora-purple inline-block mb-6 shadow-sm">
              <Eye size={26} />
            </div>
            <h3 className={`font-display text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
              Our Divine Vision
            </h3>
            <p className="leading-relaxed text-sm">
              {MISSION_VISION.vision}
            </p>
          </motion.div>

        </div>

        {/* 2. Pastor's Quote Board + Message */}
        <div className={`p-8 sm:p-12 rounded-[2.5rem] border mb-28 relative overflow-hidden ${
          darkMode ? 'border-zinc-900 bg-zinc-950/40' : 'border-zinc-200 bg-zinc-50'
        }`}>
          <div className="absolute top-[-50px] left-[-50px] w-[200px] h-[200px] bg-aurora-blue/5 blur-3xl rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Pastor Portrait frame */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative group">
                {/* Neon Aurora Glow Backing */}
                <div className="absolute inset-0 bg-gradient-to-tr from-aurora-cyan via-aurora-blue to-aurora-purple rounded-[2rem] blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="relative p-1.5 rounded-[2rem] bg-zinc-950 border border-white/10">
                  <img 
                    src={PASTOR_MESSAGE.avatar} 
                    alt={PASTOR_MESSAGE.name}
                    className="w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] object-cover rounded-[1.7rem]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <h4 className={`font-display font-bold text-center text-lg mt-6 mb-1 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                {PASTOR_MESSAGE.name}
              </h4>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-aurora-purple">
                {PASTOR_MESSAGE.title}
              </p>
            </div>

            {/* Pastor Message Details */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="relative mb-6">
                <span className="absolute top-[-30px] left-[-15px] font-display text-7xl text-aurora-purple/25 select-none leading-none">“</span>
                <p className={`relative italic text-base sm:text-lg leading-relaxed z-10 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {PASTOR_MESSAGE.quote}
                </p>
              </div>
              <div className="h-px bg-zinc-800/10 dark:bg-zinc-800/60 my-6" />
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>
                {PASTOR_MESSAGE.message}
              </p>
            </div>

          </div>
        </div>

        {/* 3. Church History Timeline */}
        <div className="flex flex-col items-center" id="history-timeline">
          
          <h3 className={`font-serif text-2xl sm:text-3xl font-light mb-16 text-center ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Milestones of Our <span className="italic text-aurora-cyan">Fellowship</span>
          </h3>

          <div className="relative w-full max-w-4xl">
            {/* Timeline Central Vertical Line */}
            <div className="absolute left-[30px] md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px]">
              <div className="absolute inset-0 bg-zinc-800/20 dark:bg-zinc-800/50" />
              <motion.div 
                className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-aurora-cyan via-aurora-blue to-aurora-purple"
                variants={lineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              />
            </div>

            {/* Timeline Nodes */}
            <div className="space-y-12">
              {TIMELINE.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div 
                    key={item.year}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`flex flex-col md:flex-row relative items-start md:items-center ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Glowing Bullet Circle Anchor on central line */}
                    <div className="absolute left-[20px] md:left-1/2 transform -translate-x-[2px] md:-translate-x-1/2 w-[22px] h-[22px] rounded-full border-4 border-zinc-950 bg-gradient-to-r from-aurora-cyan to-aurora-purple shadow-lg z-20" />

                    {/* Left/Right Text Content Card */}
                    <div className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                      isEven ? 'md:pl-10' : 'md:pr-10 text-left md:text-right'
                    }`}>
                      <div className={`p-6 rounded-2xl inline-block w-full max-w-md ${
                        darkMode ? 'glass-card border-white/5' : 'glass-card-light border-black/5'
                      }`}>
                        {/* Year Display Badge */}
                        <span className="inline-block px-3 py-1 text-xs font-mono font-bold tracking-widest text-white rounded-full bg-gradient-to-r from-aurora-cyan to-aurora-blue shadow-sm mb-3">
                          {item.year}
                        </span>
                        <h4 className={`font-display text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                          {item.title}
                        </h4>
                        <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty block to pad out space on opposite side */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
