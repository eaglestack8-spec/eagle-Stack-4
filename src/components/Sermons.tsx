import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Play, Pause, User, Calendar, Tag, Hourglass, ArrowUpRight, Youtube, Volume2, VolumeX, SkipBack, SkipForward, Headphones, Music, Sparkles } from 'lucide-react';
import { SERMONS } from '../data';
import { Sermon } from '../types';

interface SermonsProps {
  darkMode: boolean;
}

export default function Sermons({ darkMode }: SermonsProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [activeSermonId, setActiveSermonId] = useState<string | null>(SERMONS[0].id); // Default to first sermon playing
  
  // Custom audio playback simulators for Immersive UI theme
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(35); // percentage
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [audioVolume, setAudioVolume] = useState<number>(80);

  // Extract unique sermon categories (Topics)
  const topics = ['All', 'Spiritual Growth', 'Restoration', 'Grace', 'Community'];

  // Filter logic
  const filteredSermons = SERMONS.filter(sermon => {
    const matchesSearch = 
      sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTopic = selectedTopic === 'All' || sermon.category === selectedTopic;

    return matchesSearch && matchesTopic;
  });

  const activeSermon = SERMONS.find(s => s.id === activeSermonId) || SERMONS[0];

  // Simulated elapsed time calculation
  const durationNum = parseInt(activeSermon.duration, 10) || 30;
  const progressTime = Math.floor((durationNum * 60) * (audioProgress / 100));
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="sermons" className="relative py-24 z-10 overflow-hidden">
      {/* Visual Ambiance */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-50px] w-[450px] h-[450px] bg-gradient-to-tr from-aurora-purple/5 to-transparent blur-[120px] rounded-full animate-aurora-2" />
        <div className="absolute bottom-[2%] left-[-50px] w-[400px] h-[400px] bg-gradient-to-tr from-aurora-cyan/5 to-transparent blur-[120px] rounded-full animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center justify-center">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Digital Ministrations
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Sermon <span className="italic font-serif text-aurora-purple">Archive</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* Search & Topic Filters combo bar */}
        <div className={`p-5 rounded-3xl border mb-16 flex flex-col md:flex-row items-center justify-between gap-6 ${
          darkMode ? 'border-zinc-900 bg-zinc-950/40' : 'border-zinc-200 bg-zinc-50'
        }`}>
          {/* Search bar input overlay */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-[14px] text-zinc-500 shrink-0" size={18} />
            <input 
              type="text" 
              placeholder="Search sermons by topic, speaker, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-11 pr-5 py-3 rounded-2xl text-sm border font-sans tracking-wide transition-all ${
                darkMode 
                  ? 'border-zinc-800 bg-zinc-900/60 text-white focus:border-aurora-cyan focus:ring-1 focus:ring-aurora-cyan/50 placeholder-zinc-500' 
                  : 'border-zinc-200 bg-white text-zinc-900 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/50 shadow-sm placeholder-zinc-400'
              }`}
            />
          </div>

          {/* Quick inline badges */}
          <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto">
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTopic(t)}
                className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                  selectedTopic === t
                    ? 'bg-gradient-to-r from-aurora-blue to-aurora-purple text-white shadow-md'
                    : darkMode
                    ? 'border border-zinc-805 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white'
                    : 'border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 shadow-sm'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Left Column: Active Custom Audio Player Container, Right Column: Staggered list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Active Sermon player: Interactive Audio Hub */}
          <div className="lg:col-span-7 flex flex-col w-full" id="active-sermon-audio-player">
            <div className={`relative w-full rounded-t-[2.5rem] overflow-hidden border ${
              darkMode 
                ? 'border-white/10 bg-gradient-to-b from-[#110d2c] to-[#080517]' 
                : 'border-zinc-250 bg-gradient-to-b from-zinc-50 to-zinc-100 shadow-sm'
            }`}>
              
              {/* Dynamic Theme Category Glow behind display */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className={`absolute top-[15%] left-[25%] w-[50%] h-[50%] rounded-full blur-[70px] opacity-25 transition-all duration-700 ${
                  activeSermon.category === 'Spiritual Growth' ? 'bg-emerald-500' :
                  activeSermon.category === 'Restoration' ? 'bg-rose-500' :
                  activeSermon.category === 'Grace' ? 'bg-amber-400' :
                  activeSermon.category === 'Community' ? 'bg-blue-500' : 'bg-purple-600'
                }`} />
              </div>

              {/* Player Header Info */}
              <div className="relative z-10 p-6 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    {isPlaying && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    )}
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? 'bg-cyan-400' : 'bg-zinc-400'}`}></span>
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-[0.2em] font-bold ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {isPlaying ? 'Streaming Sermon Audio' : 'HiFi Audio System'}
                  </span>
                </div>
                <div className={`p-2 rounded-xl backdrop-blur-md ${darkMode ? 'bg-white/5 border border-white/10 text-zinc-300' : 'bg-black/5 text-zinc-600'}`}>
                  <Headphones size={15} />
                </div>
              </div>

              {/* Central Audio Disk and Animated Visualizer Waveform */}
              <div className="relative z-10 px-8 py-6 flex flex-col items-center justify-center">
                {/* Radial Artwork */}
                <div className="relative w-40 h-40 rounded-full flex items-center justify-center p-3">
                  {/* Rotating dashed ring */}
                  <div className={`absolute inset-0 rounded-full border border-dashed transition-all duration-1000 ${
                    isPlaying ? 'opacity-80 scale-105 animate-spin-slow' : 'opacity-20 rotate-45'
                  } ${
                    activeSermon.category === 'Spiritual Growth' ? 'border-emerald-500/50' :
                    activeSermon.category === 'Restoration' ? 'border-rose-500/50' :
                    activeSermon.category === 'Grace' ? 'border-amber-400/50' :
                    activeSermon.category === 'Community' ? 'border-blue-500/50' : 'border-purple-500/50'
                  }`} style={{ animationDuration: '24s' }} />

                  {/* Colored circular background */}
                  <div className={`absolute inset-2 rounded-full bg-gradient-to-tr shadow-lg transition-all duration-700 ${
                    isPlaying ? 'scale-105 shadow-cyan-500/10' : 'scale-100'
                  } ${
                    activeSermon.category === 'Spiritual Growth' ? 'from-emerald-500 to-cyan-400' :
                    activeSermon.category === 'Restoration' ? 'from-purple-500 to-rose-450' :
                    activeSermon.category === 'Grace' ? 'from-amber-400 to-orange-400' :
                    activeSermon.category === 'Community' ? 'from-blue-500 to-indigo-500' : 'from-aurora-cyan to-aurora-purple'
                  }`} />

                  {/* Center dark core disc */}
                  <div className="w-28 h-28 rounded-full relative z-10 flex flex-col items-center justify-center bg-[#0a051a] p-3 text-center">
                    <Music size={20} className={`mb-1 transition-transform duration-500 ${isPlaying ? 'scale-110 text-cyan-300 rotate-12' : 'text-zinc-550'}`} />
                    <span className="text-[10px] text-zinc-300 font-medium leading-none">AURORA</span>
                    <span className="text-[7.5px] text-cyan-400 font-mono tracking-[0.2em] mt-1 font-bold">SACRED SOUND</span>
                  </div>
                </div>

                {/* Animated Soundwave Frequency Visualizer */}
                <div className="w-full flex items-end justify-between gap-[3px] h-14 mt-6">
                  {[25, 45, 65, 30, 80, 45, 95, 55, 75, 40, 85, 60, 70, 45, 90, 50, 75, 35, 95, 55, 65, 40, 80, 25, 55, 85, 45, 65, 35].map((height, idx) => {
                    const animationDelay = `${(idx % 6) * 0.15}s`;
                    return (
                      <div
                        key={idx}
                        style={{ 
                          height: isPlaying ? `${height}%` : '6px',
                          animationDelay: isPlaying ? animationDelay : '0s'
                        }}
                        className={`w-[6px] rounded-full transition-all duration-300 ${
                          isPlaying 
                            ? activeSermon.category === 'Spiritual Growth' ? 'bg-emerald-400 animate-pulse-slow' :
                              activeSermon.category === 'Restoration' ? 'bg-rose-400 animate-pulse-slow' :
                              activeSermon.category === 'Grace' ? 'bg-amber-400 animate-pulse-slow' :
                              activeSermon.category === 'Community' ? 'bg-blue-400 animate-pulse-slow' : 'bg-cyan-400 animate-pulse-slow'
                            : 'bg-zinc-400/30'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Playback Controls & Scrubber Slider Deck */}
              <div className={`p-6 border-t ${darkMode ? 'border-white/5 bg-black/40' : 'border-zinc-200 bg-zinc-50/50'}`}>
                {/* Timer details */}
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-2 font-bold">
                  <span>{formatTime(progressTime)}</span>
                  <span>{activeSermon.duration}:00</span>
                </div>
                {/* Wave track scrubber */}
                <div 
                  className="h-1.5 w-full rounded-full cursor-pointer relative mb-6 bg-zinc-200 dark:bg-zinc-800"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    setAudioProgress(percent);
                  }}
                >
                  <div 
                    style={{ width: `${audioProgress}%` }}
                    className={`h-full rounded-full relative transition-all duration-150 ${
                      activeSermon.category === 'Spiritual Growth' ? 'bg-emerald-500' :
                      activeSermon.category === 'Restoration' ? 'bg-rose-500' :
                      activeSermon.category === 'Grace' ? 'bg-amber-400' :
                      activeSermon.category === 'Community' ? 'bg-blue-500' : 'bg-gradient-to-r from-aurora-cyan to-aurora-purple'
                    }`}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border border-cyan-400 shadow-md scale-100 hover:scale-110 transition-all cursor-pointer" />
                  </div>
                </div>

                {/* Primary Button controls */}
                <div className="flex items-center justify-between gap-4">
                  {/* Left Metadata display */}
                  <div className="hidden sm:flex flex-col max-w-[150px]">
                    <span className={`text-[9px] font-mono uppercase tracking-widest font-extrabold ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>SPEAKER</span>
                    <span className={`text-xs font-bold font-serif truncate ${darkMode ? 'text-zinc-300' : 'text-zinc-800'}`}>{activeSermon.speaker}</span>
                  </div>

                  {/* Play Pause buttons */}
                  <div className="flex items-center gap-3 mx-auto sm:mx-0">
                    <button 
                      onClick={() => setAudioProgress(Math.max(0, audioProgress - 5))}
                      className={`p-3 rounded-2xl border transition-all hover:scale-105 active:scale-95 ${
                        darkMode ? 'border-white/5 bg-white/5 text-zinc-400 hover:text-white' : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-950 shadow-sm'
                      }`}
                      title="Rewind 5%"
                    >
                      <SkipBack size={15} />
                    </button>

                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-4 rounded-full bg-gradient-to-r from-aurora-cyan to-aurora-purple text-white shadow-lg shadow-aurora-cyan/25 hover:scale-105 active:scale-95 transition-all text-center flex items-center justify-center w-14 h-14"
                      id="sermon-audio-play-toggle"
                      title={isPlaying ? 'Pause Sermon' : 'Listen Sermon'}
                    >
                      {isPlaying ? <Pause size={20} className="fill-white text-white" /> : <Play size={20} className="fill-white text-white ml-0.5" />}
                    </button>

                    <button 
                      onClick={() => setAudioProgress(Math.min(100, audioProgress + 5))}
                      className={`p-3 rounded-2xl border transition-all hover:scale-105 active:scale-95 ${
                        darkMode ? 'border-white/5 bg-white/5 text-zinc-400 hover:text-white' : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-950 shadow-sm'
                      }`}
                      title="Fast Forward 5%"
                    >
                      <SkipForward size={15} />
                    </button>
                  </div>

                  {/* Right Volume sliders */}
                  <div className="flex items-center gap-2 max-w-[120px]">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className={`p-2 rounded-xl border transition-all ${
                        darkMode ? 'border-white/5 bg-white/5 text-zinc-400 hover:text-white' : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900'
                      }`}
                    >
                      {isMuted || audioVolume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : audioVolume}
                      onChange={(e) => {
                        setAudioVolume(Number(e.target.value));
                        if(isMuted) setIsMuted(false);
                      }}
                      className="w-16 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-aurora-cyan"
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* Active sermon info panel */}
            <div className={`p-6 sm:p-8 rounded-b-3xl relative overflow-hidden z-10 border ${
              darkMode ? 'border-zinc-900 bg-zinc-950/60' : 'border-zinc-250 bg-white shadow-md'
            }`}>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-wider font-extrabold text-aurora-cyan bg-aurora-cyan/10 px-2.5 py-1 rounded-full uppercase">
                  <Tag size={10} />
                  {activeSermon.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                  <Calendar size={12} />
                  {activeSermon.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                  <Hourglass size={12} />
                  {activeSermon.duration} mins
                </span>
              </div>

              <h3 className={`font-display text-xl sm:text-2xl font-bold mb-3 ${
                darkMode ? 'text-white' : 'text-zinc-950'
              }`}>
                {activeSermon.title}
              </h3>

              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-aurora-purple/15 text-aurora-purple rounded-lg">
                  <User size={14} />
                </div>
                <span className={`text-xs font-mono font-bold tracking-wider ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {activeSermon.speaker}
                </span>
              </div>

              <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>
                {activeSermon.description}
              </p>
            </div>
          </div>

          {/* Staggered sermons listing deck */}
          <div className="lg:col-span-5 w-full flex flex-col gap-4 max-h-[85vh] overflow-y-auto no-scrollbar pr-1.5">
            <h4 className={`text-xs font-mono font-bold tracking-widest uppercase mb-2 ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Available Sermons ({filteredSermons.length})
            </h4>

            <AnimatePresence mode="popLayout">
              {filteredSermons.map((sermon: Sermon) => {
                const isSelected = activeSermonId === sermon.id;

                return (
                  <motion.div
                    layout
                    key={sermon.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => setActiveSermonId(sermon.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer relative group flex justify-between items-start ${
                      isSelected
                        ? darkMode
                          ? 'bg-gradient-to-r from-aurora-blue/20 to-aurora-purple/10 border-aurora-cyan'
                          : 'bg-indigo-50 border-indigo-400 shadow-sm'
                        : darkMode
                        ? 'border-zinc-900 bg-zinc-950/20 hover:bg-zinc-900/40 hover:border-zinc-800'
                        : 'border-zinc-150 bg-white hover:bg-zinc-50'
                    }`}
                    id={`sermon-card-${sermon.id}`}
                  >
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase flex items-center gap-1.5 mb-1.5 font-bold">
                        <Tag size={10} className="text-aurora-purple" />
                        {sermon.category}
                      </span>
                      <h4 className={`font-display text-sm font-bold group-hover:text-aurora-cyan transition-colors line-clamp-1 ${
                        isSelected 
                          ? 'text-aurora-cyan dark:text-aurora-cyan font-extrabold' 
                          : darkMode ? 'text-white' : 'text-zinc-950'
                      }`}>
                        {sermon.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-2 text-xs font-mono text-zinc-500">
                        <span className="flex items-center gap-1"><User size={12} /> {sermon.speaker}</span>
                        <span>•</span>
                        <span>{sermon.date}</span>
                      </div>
                    </div>

                    {/* Small Play/Playing icons on list */}
                    <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                      isSelected 
                        ? 'bg-aurora-cyan text-zinc-950' 
                        : 'bg-zinc-100 dark:bg-zinc-900/60 text-zinc-400 group-hover:text-aurora-cyan'
                    }`}>
                      {isSelected ? <Volume2 size={15} className="animate-bounce" /> : <Play size={15} />}
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Empty sermons state */}
            {filteredSermons.length === 0 && (
              <div className="text-center py-10 glass-panel p-6 rounded-2xl">
                <Youtube size={28} className="text-zinc-600 mx-auto mb-3" />
                <p className="text-zinc-505 text-xs tracking-wider">No matches for current lookups.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
