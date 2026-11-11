import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileDown, Terminal, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { sound } from '../utils/audioSynth';

export default function Navbar({ isAudioPlaying, setIsAudioPlaying, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    sound.playClick();
    const playing = sound.toggleSound();
    setIsAudioPlaying(playing);
  };

  const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Works', href: '#projects' },
    { label: '3D Lab', href: '#lab' },
    { label: 'Skills', href: '#skills' },
    { label: 'Timeline', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
          ? 'bg-void/90 backdrop-blur-md border-b border-white/[0.08] py-3 shadow-2xl shadow-black/80'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={() => sound.playClick()}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Tamil Arasan Home"
        >
          <div className="relative w-9 h-9 rounded-lg bg-surface-elevated border border-white/10 flex items-center justify-center font-display font-black text-sm tracking-wider text-white group-hover:border-crimson/80 group-hover:shadow-[0_0_18px_rgba(229,9,20,0.45)] transition-all duration-300">
            <span className="text-crimson font-mono">T</span>A
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-crimson animate-ping" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-crimson" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-extrabold text-sm sm:text-base tracking-wider text-white group-hover:text-crimson transition-colors">
              TAMIL ARASAN
            </span>
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 -mt-0.5">
              FULL STACK DEVELOPER
            </span>
          </div>
        </a>

        {/* Desktop Editorial Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-muted/70 border border-white/[0.08] backdrop-blur-md shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Audio Toggle, Terminal & Resume */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-lg border transition-all ${isAudioPlaying
                ? 'bg-crimson/20 border-crimson/50 text-crimson shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                : 'bg-surface-elevated border-white/10 text-neutral-400 hover:text-white'
              }`}
            title={isAudioPlaying ? 'Mute Ambient Soundscape' : 'Enable Ambient Soundscape'}
            aria-label="Toggle Audio"
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Terminal Launcher */}
          {onOpenTerminal && (
            <button
              onClick={() => {
                sound.playClick();
                onOpenTerminal();
              }}
              className="p-2 rounded-lg bg-surface-elevated hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white transition-all font-mono text-xs flex items-center gap-1.5"
              title="Launch Developer Terminal (`)"
              aria-label="Developer Terminal"
            >
              <Terminal className="w-4 h-4 text-crimson" />
            </button>
          )}

          {/* Status Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-crimson/10 border border-crimson/30 text-[11px] font-mono text-neutral-200">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-[0_0_8px_#e50914] animate-pulse" />
            <span>Open to work</span>
          </div>

          {/* Resume Download */}
          <a
            href={personalInfo.resumePath}
            download="Tamil_Arasan_Resume.pdf"
            onClick={() => sound.playClick()}
            onMouseEnter={() => sound.playHover()}
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-elevated hover:bg-crimson border border-white/10 hover:border-crimson text-xs font-semibold text-white tracking-wide transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(229,9,20,0.4)]"
          >
            <FileDown className="w-3.5 h-3.5 text-crimson group-hover:text-white transition-colors" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-2 rounded-lg bg-surface-elevated border border-white/10 text-white"
            aria-label="Toggle Audio"
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 text-crimson" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-surface-elevated border border-white/10 text-neutral-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-crimson" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-void/95 backdrop-blur-xl px-4 pt-4 pb-6 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center gap-2 px-3 py-1.5 mb-2 rounded-lg bg-crimson/10 border border-crimson/30 text-xs font-mono text-neutral-200">
            <span className="w-2 h-2 rounded-full bg-crimson animate-pulse" />
            <span>Open to work — Full Stack & AI</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-lg bg-surface-muted border border-white/5 text-sm font-medium text-neutral-200 hover:text-white hover:border-crimson/40 transition-colors text-left"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <a
              href={personalInfo.resumePath}
              download="Tamil_Arasan_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white"
            >
              <FileDown className="w-3.5 h-3.5 text-crimson" />
              <span>Download CV</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-bold text-crimson hover:underline"
            >
              Get in Touch <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
