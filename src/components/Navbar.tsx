import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Church } from 'lucide-react';
import { CHURCH_NAME } from '../data';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Ministries', id: 'ministries' },
    { label: 'Events', id: 'events' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Sermons', id: 'sermons' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section highlighters based on scroll bounds
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120; // Offset for navbar

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for navbar height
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

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? 'bg-[#0a051a]/70 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/20'
              : 'bg-white/85 backdrop-blur-md border-b border-zinc-200/50 py-3 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 text-left cursor-pointer group"
            id="nav-logo-btn"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-aurora-cyan to-aurora-purple rounded-lg flex items-center justify-center shadow-lg shadow-aurora-cyan/20">
              <Church size={20} className="text-white group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <span className={`font-serif font-bold tracking-tight text-base block ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                AURORA
              </span>
              <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block -mt-1 font-bold">
                Grace Church
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-sans uppercase tracking-[0.16em] transition-all font-semibold cursor-pointer ${
                  activeSection === item.id
                    ? 'text-aurora-cyan'
                    : darkMode
                    ? 'text-white/70 hover:text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-aurora-cyan to-aurora-purple"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Theme & Mobile Menu Actions */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900/40 text-yellow-400 hover:bg-zinc-850'
                  : 'border-zinc-200 bg-zinc-50 text-indigo-700 hover:bg-zinc-100'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="theme-toggle"
            >
              <AnimatePresence mode="wait" initial={false}>
                {darkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ y: -10, opacity: 0, rotate: -40 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 10, opacity: 0, rotate: 40 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={18} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ y: -10, opacity: 0, rotate: 40 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 10, opacity: 0, rotate: -40 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2.5 rounded-xl border transition-colors cursor-pointer ${
                darkMode ? 'border-zinc-800 bg-zinc-900/40 text-zinc-300' : 'border-zinc-200 bg-zinc-50 text-zinc-700'
              }`}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden overflow-hidden bg-black/60 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`absolute top-0 right-0 w-[280px] h-full shadow-2xl flex flex-col p-6 z-50 ${
                darkMode ? 'bg-zinc-950 border-l border-zinc-900 text-white' : 'bg-white border-l border-zinc-100 text-zinc-950'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-6 border-b border-zinc-800/20">
                <span className="font-display font-bold text-lg tracking-wider">
                  NAVIGATION
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-zinc-800/10 text-zinc-500"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex flex-col gap-2 mt-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base tracking-wide font-medium transition-all ${
                      activeSection === item.id
                        ? darkMode
                          ? 'bg-zinc-900 text-aurora-cyan'
                          : 'bg-indigo-50 text-indigo-700'
                        : darkMode
                        ? 'hover:bg-zinc-900/50 text-zinc-300 hover:text-white'
                        : 'hover:bg-zinc-100 text-zinc-650 hover:text-zinc-950'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Mobile Decorative Quote */}
              <div className="mt-auto border-t border-zinc-800/20 pt-6 text-center">
                <p className="text-xs italic text-zinc-500">
                  "A Place of Faith, Hope, and Love"
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
