import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Terminal, Sparkles, Github, Linkedin, Mail, FileDown } from 'lucide-react';
import { personalInfo, marqueeTexts } from '../data/portfolioData';

export default function Footer() {
  const [localTime, setLocalTime] = useState('');

  // Live IST (Chennai) Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Background Red Ambient Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-crimson/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Marquee Banner */}
      <div className="relative w-full overflow-hidden border-y border-white/10 py-3.5 mb-16 bg-surface-muted/40">
        <div className="flex w-max animate-marquee space-x-8 text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase">
          {[...marqueeTexts, ...marqueeTexts].map((text, idx) => (
            <div key={idx} className="flex items-center space-x-6">
              <span className="text-white hover:text-crimson transition-colors">{text}</span>
              <span className="text-crimson">✦</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Massive Typographic Callout (meermohsin style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-crimson uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-crimson animate-pulse" />
              LET'S BUILD SOMETHING EXTRAORDINARY
            </span>
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-none">
              HAVE A VISION? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson via-rose-500 to-white">
                LET'S BRING IT TO LIFE.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-crimson hover:bg-crimson-bright text-white text-xs font-bold tracking-wider uppercase shadow-lg shadow-crimson/30 transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>START A CONVERSATION</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-3.5 rounded-xl bg-surface-elevated hover:bg-surface-muted border border-white/10 hover:border-crimson text-white transition-all hover:-translate-y-0.5 group"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 text-crimson group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Multi-Column Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          
          {/* Col 1: Identity & Bio */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 font-display font-extrabold text-white text-base tracking-wider">
              <div className="w-7 h-7 rounded-lg bg-surface-elevated border border-white/10 flex items-center justify-center text-crimson font-mono text-xs">
                TA
              </div>
              <span>TAMIL ARASAN</span>
            </div>
            <p className="text-neutral-400 font-light leading-relaxed">
              Full Stack Developer & AI Engineer specializing in enterprise manufacturing systems, shop-floor digitalization, and private local RAG pipelines.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Status: Available for Work</span>
            </div>
          </div>

          {/* Col 2: Navigation Quick Links */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono text-white uppercase tracking-widest font-bold">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-neutral-400 font-medium">
              <li>
                <a href="#hero" className="hover:text-crimson transition-colors">Overview</a>
              </li>
              <li>
                <a href="#about" className="hover:text-crimson transition-colors">About & Academic Foundation</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-crimson transition-colors">Featured Engineering Projects</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-crimson transition-colors">Technical Capabilities</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-crimson transition-colors">Experience Timeline</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-crimson transition-colors">Contact Information</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect & Profiles */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono text-white uppercase tracking-widest font-bold">
              CONNECT & PROFILES
            </span>
            <ul className="space-y-2 text-neutral-400 font-medium">
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-crimson" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-crimson" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-crimson" />
                  <span>{personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.resumePath}
                  download="Tamil_Arasan_Resume.pdf"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 text-crimson" />
                  <span>Download Resume (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Telemetry & Live Clock */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono text-white uppercase tracking-widest font-bold">
              LOCATION & CLOCK
            </span>
            <div className="p-3.5 rounded-xl bg-surface-muted border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                Chennai, Tamil Nadu (IST)
              </span>
              <div className="font-mono text-base font-bold text-white tracking-widest">
                {localTime || '12:00:00 PM'}
              </div>
              <span className="text-[10px] font-mono text-crimson-bright block">
                UTC +05:30 • All Systems Active
              </span>
            </div>

            <p className="text-[11px] text-neutral-400 leading-snug">
              Engineered with React 18, Vite, Three.js, GSAP ScrollTrigger, Lenis & Tailwind CSS.
            </p>
          </div>

        </div>

        {/* Bottom Rights & Colophon */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <div>
            © {new Date().getFullYear()} TAMIL ARASAN. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-neutral-300">
            <span>Built with precision for enterprise and AI.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

