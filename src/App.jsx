import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import IntroCurtain from './components/IntroCurtain';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import InteractiveLab from './components/InteractiveLab';
import Experience from './components/Experience';
import TestimonialsMarquee from './components/TestimonialsMarquee';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AudioDeck from './components/AudioDeck';
import DeveloperTerminal from './components/DeveloperTerminal';
import FluidShaderCanvas from './components/3d/FluidShaderCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Initialize Lenis official momentum scroll synchronized with GSAP Ticker
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress((e.scroll / total) * 100);
      }
    });

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const handleEnterCurtain = (withAudio) => {
    setIsAudioPlaying(withAudio);
  };

  return (
    <div className="relative min-h-screen bg-void text-neutral-100 font-sans selection:bg-crimson selection:text-white overflow-x-hidden">
      {/* Top Reading Neon Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-crimson via-crimson-bright to-white z-50 transition-all duration-75 shadow-[0_0_12px_#e50914]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Full-Viewport Fluid Ambient Chromatic Canvas */}
      <FluidShaderCanvas />

      {/* Cinematic Entrance Overlay */}
      <IntroCurtain onEnter={handleEnterCurtain} />

      {/* High-End Magnetic Cursor */}
      <CustomCursor />

      {/* Minimalist Cyber Navbar */}
      <Navbar
        isAudioPlaying={isAudioPlaying}
        setIsAudioPlaying={setIsAudioPlaying}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content Sections with Velocity Parallax */}
      <main className="relative z-10">
        <Hero isAudioPlaying={isAudioPlaying} />
        <About />
        <Projects />
        <InteractiveLab
          isAudioPlaying={isAudioPlaying}
          setIsAudioPlaying={setIsAudioPlaying}
        />
        <Experience />
        <TestimonialsMarquee />
        <Contact />
      </main>

      {/* Animated Editorial Footer */}
      <Footer />

      {/* Floating Audio Deck & Visualizer */}
      <AudioDeck
        isAudioPlaying={isAudioPlaying}
        setIsAudioPlaying={setIsAudioPlaying}
      />

      {/* Interactive Developer Terminal (Toggleable via ` key or Navbar) */}
      <DeveloperTerminal
        isAudioPlaying={isAudioPlaying}
        setIsAudioPlaying={setIsAudioPlaying}
        externalOpen={isTerminalOpen}
        setExternalOpen={setIsTerminalOpen}
      />
    </div>
  );
}
