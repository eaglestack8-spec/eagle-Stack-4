import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Baby, Heart, Shield, Music, Globe, ChevronRight, Clock, Plus, Minus } from 'lucide-react';
import { MINISTRIES } from '../data';
import { Ministry } from '../types';

interface MinistriesProps {
  darkMode: boolean;
}

const iconMap: Record<string, any> = {
  Sparkles,
  Baby,
  Heart,
  Shield,
  Music,
  Globe
};

export default function Ministries({ darkMode }: MinistriesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  // Extract unique categories
  const categories = ['All', 'NextGen', 'Fellowship', 'Creative', 'Outreach'];

  // Filter ministries
  const filteredMinistries = selectedCategory === 'All'
    ? MINISTRIES
    : MINISTRIES.filter(m => m.category === selectedCategory);

  // 3D Card Hover Tilt logic (Calculates tilt coordinates mathematically)
  const TiltCard = ({ ministry }: { ministry: Ministry }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)' });
    const IconComponent = iconMap[ministry.icon] || Globe;
    const isExpanded = activeCardId === ministry.id;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || isExpanded) return;
      const card = cardRef.current;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element
      
      const width = rect.width;
      const height = rect.height;

      // Map limits: rotate max -12 to 12 degrees
      const rotateX = -((y - height / 2) / height) * 24;
      const rotateY = ((x - width / 2) / width) * 24;

      setTiltStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
      });
    };

    const handleMouseLeave = () => {
      setTiltStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)' });
    };

    return (
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
        onClick={() => setActiveCardId(isExpanded ? null : ministry.id)}
        className={`rounded-3xl p-6 transition-all duration-200 cursor-pointer relative overflow-hidden select-none hover:shadow-2xl ${
          isExpanded 
            ? darkMode ? 'bg-gradient-to-br from-indigo-950 to-zinc-950 border border-aurora-cyan' : 'bg-gradient-to-br from-indigo-50 to-white border border-indigo-300'
            : darkMode ? 'glass-card' : 'glass-card-light'
        }`}
        id={`ministry-card-${ministry.id}`}
      >
        {/* Dynamic color flare inside card */}
        <div className={`absolute top-0 right-0 w-[160px] h-[160px] bg-gradient-to-br ${ministry.color} blur-3xl opacity-50 rounded-full pointer-events-none`} />

        <div className="flex items-start justify-between">
          <div className={`p-4 rounded-2xl ${
            darkMode ? 'bg-zinc-900/60 text-white' : 'bg-zinc-100 text-zinc-900'
          }`}>
            <IconComponent size={24} className={darkMode ? 'text-aurora-cyan' : 'text-indigo-600'} />
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase">
            {ministry.category}
          </span>
        </div>

        <h3 className={`font-display text-xl font-bold mt-5 mb-3 transition-colors ${
          isExpanded 
            ? 'text-aurora-cyan dark:text-aurora-cyan' 
            : darkMode ? 'text-white' : 'text-zinc-950'
        }`}>
          {ministry.title}
        </h3>

        <p className={`text-sm leading-relaxed mb-6 ${
          darkMode ? 'text-zinc-400' : 'text-zinc-600'
        }`}>
          {ministry.description}
        </p>

        {/* Expand/Collapse Action indicator */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800/20 text-xs font-mono tracking-wider text-aurora-cyan uppercase font-bold">
          <span>{isExpanded ? 'Hide Details' : 'Explore Program'}</span>
          <div className={`p-1.5 rounded-full transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-aurora-cyan text-zinc-950' : 'bg-zinc-100 dark:bg-zinc-900 text-aurora-cyan'}`}>
            {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
          </div>
        </div>

        {/* Expandable Schedule/Subgroups drawers */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mt-6"
            >
              <div className={`p-4 rounded-2xl border ${
                darkMode ? 'bg-zinc-950/80 border-zinc-900' : 'bg-white border-zinc-200 shadow-inner'
              }`}>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5 ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-850'
                }`}>
                  <Clock size={13} /> Weekly Schedules & Pillars:
                </h4>
                <ul className="space-y-2.5">
                  {ministry.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-455">
                      <ChevronRight size={13} className="text-aurora-cyan shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section id="ministries" className="relative py-24 z-10 overflow-hidden">
      {/* Decorative Aura Blurs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-100px] w-[500px] h-[500px] rounded-full bg-aurora-cyan/5 blur-[150px] animate-aurora-2" />
        <div className="absolute bottom-[10%] right-[-100px] w-[500px] h-[500px] rounded-full bg-aurora-purple/5 blur-[150px] animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center justify-center">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Creative Interaction
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Our <span className="italic font-serif text-aurora-cyan">Ministries</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* Category Filters row */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveCardId(null); // Reset detail expands on category swap
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans tracking-wide font-medium border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-aurora-cyan to-aurora-purple text-white border-transparent shadow-lg shadow-indigo-500/20 font-semibold'
                  : darkMode
                  ? 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:bg-zinc-850'
                  : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-950 hover:bg-zinc-50 shadow-sm'
              }`}
              id={`filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3D Dynamic Card Deck Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMinistries.map((ministry) => (
              <motion.div
                layout
                key={ministry.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard ministry={ministry} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic empty fallback */}
        {filteredMinistries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-500 text-sm">No programs found matching this filter selection.</p>
          </div>
        )}

      </div>
    </section>
  );
}
