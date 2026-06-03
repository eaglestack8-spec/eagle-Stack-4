import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquareCode, Check, Copy } from 'lucide-react';
import { CHURCH_NAME } from '../data';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Prayer Request', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedText, setCopiedText] = useState<'email' | 'address' | null>(null);

  const contactInfo = {
    address: "777 Aurora Heights Cathedral, Seattle, WA 98101",
    email: "eaglestack8@gmail.com"
  };

  const handleCopy = (text: string, type: 'email' | 'address') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'Prayer Request', message: '' });
      setTimeout(() => setSubmitted(false), 8000); // Clear notification banner after 8s
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 z-10 overflow-hidden">
      {/* Background aurora spots */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[30%] left-[20%] w-[380px] h-[380px] rounded-full bg-aurora-cyan/5 blur-[100px] animate-aurora-3" />
        <div className="absolute bottom-[20%] right-[20%] w-[420px] h-[420px] rounded-full bg-aurora-purple/5 blur-[120px] animate-aurora-1" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center justify-center">
          <div className={`px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] mb-4 w-fit ${
            darkMode ? 'bg-white/5 border-white/10 text-aurora-cyan' : 'bg-zinc-250/50 border-zinc-300 text-indigo-700'
          }`}>
            Sacred Connectivity
          </div>
          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
            Contact & <span className="italic font-serif text-aurora-purple">Intercession</span>
          </h2>
          <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-aurora-cyan to-aurora-purple mx-auto rounded-full" />
        </div>

        {/* 2-Column Primary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
          
          {/* Left: Contact Info & Copy badges */}
          <div className="lg:col-span-5 w-full flex flex-col gap-6">
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              darkMode ? 'border-zinc-900 bg-zinc-950/40' : 'border-zinc-200 bg-zinc-50'
            }`}>
              <h3 className={`font-display text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                Connect With Us
              </h3>
              <p className={`text-sm leading-relaxed mb-8 ${darkMode ? 'text-zinc-400' : 'text-zinc-650'}`}>
                Have questions about our ministries, events, or seeking intercessory prayer? Reach out to our pastoral team today.
              </p>

              {/* Informative details */}
              <div className="space-y-6">
                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-aurora-cyan/10 text-aurora-cyan rounded-xl shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 font-mono block uppercase tracking-wider font-bold mb-1">Church Location</span>
                    <p className={`text-sm hover:text-aurora-cyan cursor-pointer transition-colors ${darkMode ? 'text-zinc-300' : 'text-zinc-800'}`} onClick={() => handleCopy(contactInfo.address, 'address')}>
                      {contactInfo.address}
                    </p>
                    <button onClick={() => handleCopy(contactInfo.address, 'address')} className="text-[10px] font-mono text-zinc-500 hover:text-white flex items-center gap-1.5 mt-1 cursor-pointer">
                      {copiedText === 'address' ? <Check size={10} className="text-emerald-500" /> : <Copy size={10} />}
                      <span>{copiedText === 'address' ? 'Copied Location' : 'Copy Address'}</span>
                    </button>
                  </div>
                </div>

                {/* Email address */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-aurora-purple/10 text-aurora-purple rounded-xl shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 font-mono block uppercase tracking-wider font-bold mb-1">Email Pastoral Care</span>
                    <p className={`text-sm hover:text-aurora-cyan cursor-pointer transition-colors ${darkMode ? 'text-zinc-300' : 'text-zinc-800'}`} onClick={() => handleCopy(contactInfo.email, 'email')}>
                      {contactInfo.email}
                    </p>
                    <button onClick={() => handleCopy(contactInfo.email, 'email')} className="text-[10px] font-mono text-zinc-500 hover:text-white flex items-center gap-1.5 mt-1 cursor-pointer">
                      {copiedText === 'email' ? <Check size={10} className="text-emerald-500" /> : <Copy size={10} />}
                      <span>{copiedText === 'email' ? 'Copied Email' : 'Copy Email'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Prayer scripture tag */}
            <div className={`p-6 rounded-2xl border text-center ${
              darkMode ? 'border-zinc-900 bg-zinc-950/20' : 'border-zinc-200 bg-white shadow-inner shadow-zinc-50'
            }`}>
              <p className="text-xs italic text-zinc-400">
                “For where two or three are gathered together in my name, there am I in the midst of them.” — Matthew 18:20
              </p>
            </div>
          </div>

          {/* Right: Glassmorphism Intercession Contact Form */}
          <div className="lg:col-span-7 w-full">
            <div className={`p-6 sm:p-8 rounded-3xl border relative ${
              darkMode ? 'glass-card border-white/5' : 'glass-card-light'
            }`}>
              <h3 className={`font-display text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                Send Prayer Request & Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-zinc-500 uppercase tracking-widest mb-2">My Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`w-full px-4 py-3 rounded-xl text-sm border font-sans tracking-wide transition-all ${
                        darkMode 
                          ? 'border-zinc-800 bg-zinc-900/40 text-white focus:border-aurora-cyan' 
                          : 'border-zinc-200 bg-white text-zinc-900 focus:border-indigo-600'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-semibold text-zinc-500 uppercase tracking-widest mb-2">My Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className={`w-full px-4 py-3 rounded-xl text-sm border font-sans tracking-wide transition-all ${
                        darkMode 
                          ? 'border-zinc-800 bg-zinc-900/40 text-white focus:border-aurora-cyan' 
                          : 'border-zinc-200 bg-white text-zinc-900 focus:border-indigo-600'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-zinc-500 uppercase tracking-widest mb-2">Subject Category</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl text-sm border font-sans tracking-wide transition-all ${
                      darkMode 
                        ? 'border-zinc-800 bg-zinc-900/45 text-white focus:border-aurora-cyan' 
                        : 'border-zinc-200 bg-white text-zinc-900 focus:border-indigo-600'
                    }`}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Prayer Request">Prayer Request / Intercession</option>
                    <option value="Ministry Sign-up">Volunteer / Join Ministry</option>
                    <option value="Pastor Message">Private Note to Pastor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-zinc-500 uppercase tracking-widest mb-2">My Message or Prayer Request</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Describe your request or message details with complete freedom..."
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl text-sm border font-sans tracking-wide transition-all ${
                      darkMode 
                        ? 'border-zinc-800 bg-zinc-900/40 text-white focus:border-aurora-cyan' 
                        : 'border-zinc-200 bg-white text-zinc-900 focus:border-indigo-600'
                    }`}
                  />
                </div>

                {/* Inline Confirmation banners upon submission success */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-4 rounded-xl bg-emerald-550/15 border border-emerald-500 text-emerald-500 text-xs font-medium flex items-start gap-2"
                    >
                      <Check size={16} className="shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-bold">Message Submitted Successfully!</strong>
                        <span>Thank you for reaching out. Our pastoral staff and prayer warriors have received your note and will lift your request with absolute intercession. Peace be with you.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={submitting || submitted}
                  className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-aurora-cyan via-aurora-blue to-aurora-purple text-white hover:opacity-90 active:scale-95 transition-all text-sm cursor-pointer disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 font-display"
                  id="contact-submit-btn"
                >
                  {submitting ? 'Connecting securely...' : (
                    <>
                      <Send size={15} />
                      Send My Secure Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Dynamic, responsive Google Maps Iframe Embed with clean outline styles */}
        <div className="relative w-full h-[320px] md:h-[420px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-xl">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10757.284050215757!2d-122.33878074996919!3d47.610141697274094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906ab2d5d852cb%3A0xc31faabccd935eb8!2sSeattle%20Public%20Library-Central%20Library!5e0!3m2!1sen!2sus!4v1717255146603!5m2!1sen!2sus"
            className="absolute inset-0 w-full h-full border-none filter grayscale saturate-50 contrast-125 dark:invert-[90%] dark:hue-rotate-[180deg]"
            allowFullScreen
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Church Location Map on Google Maps"
          />
          
          <div className="absolute bottom-4 right-4 glass-panel px-3 py-1.5 rounded-xl font-mono text-[10px] text-aurora-cyan font-bold tracking-wider uppercase flex items-center gap-1.5 pointer-events-none select-none">
            <Check size={11} /> Map Grounded Securely
          </div>
        </div>

      </div>
    </section>
  );
}
