import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

interface GalleryProps {
  darkMode: boolean;
}

export default function Gallery({ darkMode }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Worship', 'Community', 'Youth', 'Events'];

  // Filter gallery items
  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    // Locate the matching index in current filtered list to handle previous/next properly!
    const index = filteredItems.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section id="gallery" className="relative py-24 z-10 overflow-hidden">
      {/* Aurora Ambient Blur background */}
      <div className="absolute inset-x-0 bottom-0 top-[20%] pointer-events-none z-0">
        <div className="absolute bottom-[10%] left-[-150px] w-[600px] h-[600px] rounded-full bg-aurora-cyan/5 blur-[160px] animate-aurora-3" />
        <div className="absolute top-[10%] right-[-150px] w-[500px] h-[500px] rounded-full bg-aurora-purple/5 blur-[160px] animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center justify-center">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Sacred Visual Captures
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Fellowship <span className="italic font-serif text-aurora-purple">Gallery</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* Gallery Filters bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans tracking-wide font-medium border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-aurora-cyan to-aurora-purple text-white border-transparent shadow-lg shadow-indigo-500/20 font-semibold'
                  : darkMode
                  ? 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:bg-zinc-850'
                  : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-950 hover:bg-zinc-50 shadow-sm'
              }`}
              id={`gallery-filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid of beautiful photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: GalleryItem, idx: number) => {
              // Create dynamic asynchronous heights using index rules (simulated masonry rhythm)
              const heightClass = idx % 3 === 0 
                ? 'h-[280px] lg:h-[380px]' 
                : idx % 3 === 1 
                ? 'h-[240px] lg:h-[320px]' 
                : 'h-[300px] lg:h-[400px]';

              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  onClick={() => openLightbox(item.id)}
                  className={`relative rounded-3xl overflow-hidden group cursor-pointer shadow-md shadow-black/10 hover:shadow-2xl border ${
                    darkMode ? 'border-zinc-900' : 'border-zinc-200'
                  } ${heightClass}`}
                >
                  <img 
                    src={item.url} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* High contrast visual overlays on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                  {/* Icon zoom reveal overlay info */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-10">
                    <span className="text-[10px] font-mono tracking-widest text-aurora-cyan uppercase font-bold mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-white mb-4 leading-tight">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 font-semibold uppercase">
                      <Maximize2 size={13} className="text-aurora-cyan" />
                      <span>View Lightbox</span>
                    </div>
                  </div>

                  {/* Tiny inline watermark category tag when idle */}
                  <span className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-[9px] font-mono uppercase tracking-widest font-extrabold text-zinc-300 px-2.5 py-1 rounded-full group-hover:opacity-0 transition-opacity">
                    {item.category}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty Fallback */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-zinc-500 text-sm">No captures captured under this program.</p>
          </div>
        )}

      </div>

      {/* 4. Complete Lightbox Viewer Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 md:p-10 backdrop-blur-lg"
            onClick={closeLightbox}
          >
            {/* Close floating button */}
            <button 
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white transition-colors cursor-pointer"
              title="Close Viewer"
            >
              <X size={20} />
            </button>

            {/* Lightbox Slider container */}
            <div className="relative w-full max-w-5xl h-[65vh] md:h-[75vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              
              {/* Prev Navigation trigger */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:left-6 p-4 rounded-full bg-zinc-900/60 border border-zinc-800/20 hover:bg-zinc-800 hover:text-aurora-cyan text-white transition-all z-25 cursor-pointer shadow-lg"
                title="Previous capture"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Lightbox Image display */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-full max-h-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 flex justify-center items-center"
              >
                <img 
                  src={filteredItems[lightboxIndex].url} 
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[60vh] md:max-h-[70vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Next Navigation trigger */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:right-6 p-4 rounded-full bg-zinc-900/60 border border-zinc-800/20 hover:bg-zinc-800 hover:text-aurora-cyan text-white transition-all z-25 cursor-pointer shadow-lg"
                title="Next capture"
              >
                <ChevronRight size={24} />
              </button>

            </div>

            {/* Metadata Bottom panel */}
            <motion.div 
              key={`meta-${lightboxIndex}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-center mt-6 max-w-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="inline-block px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest text-aurora-cyan bg-aurora-cyan/10 border border-aurora-cyan/20 rounded-full mb-3">
                {filteredItems[lightboxIndex].category}
              </span>
              <h4 className="font-display font-medium text-lg text-white mb-2 leading-tight">
                {filteredItems[lightboxIndex].title}
              </h4>
              <p className="text-xs text-zinc-500 font-mono">
                Index: {lightboxIndex + 1} of {filteredItems.length} in this filter
              </p>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
