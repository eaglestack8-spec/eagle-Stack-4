import { motion } from 'motion/react';
import { ArrowUp, Church, Facebook, Instagram, Youtube, Compass } from 'lucide-react';
import { CHURCH_NAME, CHURCH_TAGLINE } from '../data';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Ministries', id: 'ministries' },
    { label: 'Events', id: 'events' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Sermons', id: 'sermons' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <footer className={`border-t z-10 relative overflow-hidden ${
      darkMode ? 'border-zinc-900 bg-zinc-950 text-zinc-400' : 'border-zinc-200 bg-zinc-50 text-zinc-650'
    }`}>
      
      {/* Decorative Aurora Tail Flare */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-[10%] w-[350px] h-[350px] rounded-full bg-aurora-purple/5 blur-[120px]" />
        <div className="absolute bottom-0 left-[10%] w-[300px] h-[300px] rounded-full bg-aurora-cyan/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-12">
          
          {/* Brand/Slogan column */}
          <div className="md:col-span-5 flex flex-col">
            <button
              onClick={() => scrollToId('home')}
              className="flex items-center gap-2 text-left cursor-pointer group self-start mb-6"
              id="footer-logo-btn"
            >
              <div className="p-2 rounded-xl bg-gradient-to-tr from-aurora-cyan via-aurora-blue to-aurora-purple text-white shadow-md">
                <Church size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div>
                <span className={`font-display font-bold tracking-tight text-base block ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                  AURORA
                </span>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block -mt-1 font-semibold">
                  Grace Church
                </span>
              </div>
            </button>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              Aurora Grace is a spiritual home built upon the teachings of Jesus Christ. We seek to bring faith, hope, and unconditional healing to everyone we encounter.
            </p>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">Fellowship Circles:</span>
              <div className="flex gap-2">
                <a href="#facebook" className="p-2 rounded-xl border border-zinc-800/10 hover:border-aurora-cyan/30 hover:text-aurora-cyan transition-colors dark:border-zinc-805 bg-zinc-90 w-fit shrink-0">
                  <Facebook size={14} />
                </a>
                <a href="#instagram" className="p-2 rounded-xl border border-zinc-800/10 hover:border-aurora-cyan/30 hover:text-aurora-cyan transition-colors dark:border-zinc-805 bg-zinc-90 w-fit shrink-0">
                  <Instagram size={14} />
                </a>
                <a href="#youtube" className="p-2 rounded-xl border border-zinc-800/10 hover:border-aurora-cyan/30 hover:text-aurora-cyan transition-colors dark:border-zinc-805 bg-zinc-90 w-fit shrink-0">
                  <Youtube size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-4 flex flex-col">
            <h4 className={`text-xs font-mono font-bold tracking-widest uppercase mb-6 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              QUICK RESOURCES
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToId(link.id)}
                  className="text-sm font-medium hover:text-aurora-cyan text-left cursor-pointer transition-colors block"
                  id={`footer-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Inspirational Tagline / Back to top trigger */}
          <div className="md:col-span-3 flex flex-col justify-between h-full md:items-end">
            <div className="md:text-right mb-8 md:mb-0">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-aurora-purple block mb-1">Weekly Service</span>
              <p className={`text-sm font-semibold mb-1 ${darkMode ? 'text-zinc-300' : 'text-zinc-800'}`}>Sundays at 10:00 AM</p>
              <p className="text-xs text-zinc-500">Seattle Main Campus & Livestream</p>
            </div>

            {/* Back to top widget */}
            <button
              onClick={scrollToTop}
              className={`px-5 py-3 rounded-2xl border flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer active:scale-95 hover:text-aurora-cyan hover:border-aurora-cyan/40 md:mt-12 ${
                darkMode 
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300' 
                  : 'border-zinc-200 bg-white text-zinc-700 shadow-sm'
              }`}
              id="back-to-top"
            >
              <ArrowUp size={14} className="animate-bounce" />
              <span>Scroll to Top</span>
            </button>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono ${
          darkMode ? 'border-zinc-900' : 'border-zinc-200'
        }`}>
          <span>
            © {currentYear} {CHURCH_NAME}. All spiritual rights reserved.
          </span>
          <div className="flex items-center gap-4 text-zinc-500">
            <span className="hover:text-aurora-cyan transition-colors cursor-pointer" onClick={() => scrollToId('about')}>Privacy & Covenant</span>
            <span>•</span>
            <span className="hover:text-aurora-cyan transition-colors cursor-pointer" onClick={() => scrollToId('contact')}>Worship Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
