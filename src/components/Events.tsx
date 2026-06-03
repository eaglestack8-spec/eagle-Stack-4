import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Clock, ArrowRight, Sparkles, Check, BellRing } from 'lucide-react';
import { EVENTS } from '../data';
import { ChurchEvent } from '../types';

interface EventsProps {
  darkMode: boolean;
}

export default function Events({ darkMode }: EventsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [notifiedEventIds, setNotifiedEventIds] = useState<Record<string, boolean>>({});

  // Map user categories to actual stored categories
  const eventCategories = ['All', 'Worship', 'Study', 'Prayer', 'Special'];

  const filteredEvents = activeCategory === 'All'
    ? EVENTS
    : EVENTS.filter(e => e.category === activeCategory);

  const toggleNotification = (id: string) => {
    setNotifiedEventIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="events" className="relative py-24 z-10 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] rounded-full bg-aurora-cyan/5 blur-[100px] animate-aurora-3" />
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-aurora-purple/5 blur-[120px] animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center justify-center">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Divine Fellowship Calendar
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Upcoming Sacred <span className="italic font-serif text-aurora-purple">Events</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {eventCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans tracking-wide font-medium border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-aurora-cyan to-aurora-purple text-white border-transparent shadow-lg shadow-indigo-500/20 font-semibold'
                  : darkMode
                  ? 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:bg-zinc-850'
                  : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-950 hover:bg-zinc-50 shadow-sm'
              }`}
              id={`event-filter-${cat}`}
            >
              {cat === 'Study' ? 'Bible Studies' : cat === 'Special' ? 'Special Celebrations' : `${cat}s`}
            </button>
          ))}
        </div>

        {/* Events Layout Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event: ChurchEvent, index: number) => {
              const isNotified = notifiedEventIds[event.id];

              return (
                <motion.div
                  layout
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`rounded-3xl border overflow-hidden flex flex-col sm:flex-row relative group transition-all duration-300 hover:border-aurora-cyan/30 ${
                    darkMode 
                      ? 'border-zinc-900 bg-zinc-950/40 hover:bg-zinc-950/60' 
                      : 'border-zinc-200 bg-zinc-50/70 hover:bg-white shadow-sm hover:shadow-xl'
                  }`}
                  id={`event-card-${event.id}`}
                >
                  {/* Event Artwork Section */}
                  <div className="relative w-full sm:w-[220px] h-[200px] sm:h-auto overflow-hidden shrink-0">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Category Overlay tag */}
                    <span className="absolute top-4 left-4 inline-block px-3 py-1 text-[10px] font-mono tracking-widest uppercase font-bold text-white bg-aurora-purple rounded-full">
                      {event.category}
                    </span>
                  </div>

                  {/* Event Information Section */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className={`font-display text-lg font-bold group-hover:text-aurora-cyan transition-colors mb-3 pr-8 ${
                        darkMode ? 'text-white' : 'text-zinc-950'
                      }`}>
                        {event.title}
                      </h3>

                      {/* Schedule parameters */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          <Calendar size={13} className="text-aurora-blue" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          <Clock size={13} className="text-aurora-purple" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          <MapPin size={13} className="text-aurora-cyan font-bold" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <p className={`text-xs leading-relaxed line-clamp-2 md:line-clamp-3 ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}>
                        {event.description}
                      </p>
                    </div>

                    {/* Interactive Register / Notification action row */}
                    <div className="flex items-center justify-between border-t border-zinc-805/30 mt-6 pt-4">
                      <button
                        onClick={() => toggleNotification(event.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs rounded-xl font-semibold transition-all cursor-pointer ${
                          isNotified
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
                            : darkMode
                            ? 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-850'
                            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 shadow-sm'
                        }`}
                        id={`notify-btn-${event.id}`}
                      >
                        {isNotified ? (
                          <>
                            <Check size={13} />
                            Reminder Active!
                          </>
                        ) : (
                          <>
                            <BellRing size={13} className="animate-pulse" />
                            Get Reminder
                          </>
                        )}
                      </button>

                      {/* Display alert/floating info banner check if active */}
                      <AnimatePresence>
                        {isNotified && (
                          <motion.span 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="text-[10px] text-emerald-500 font-mono font-medium animate-pulse"
                          >
                            Sent to local calendar!
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty Fallback */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-16">
            <p className="text-zinc-500 text-sm">No gatherings scheduled under this category.</p>
          </div>
        )}

      </div>
    </section>
  );
}
