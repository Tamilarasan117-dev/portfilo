import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles, Terminal, FileDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { sound } from '../utils/audioSynth';
import HeroScene from './3d/HeroScene';
import EagleWingsBackground from './EagleWingsBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ isAudioPlaying }) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  // 3D Card tilt state based on mouse coordinates
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Staggered Entrance Reveal — ensures opacity is firmly 1
      tl.fromTo(
        cardRef.current,
        { scale: 0.94, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.0, delay: 0.1 }
      )
        .fromTo(
          '.editorial-reveal',
          { y: 80, opacity: 0, skewY: 4 },
          { y: 0, opacity: 1, skewY: 0, duration: 0.9, stagger: 0.12 },
          '-=0.6'
        )
        .fromTo(
          '.meta-reveal',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          '-=0.5'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Smooth mouse tilt calculation
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateY: x * 10,
      rotateX: -y * 10,
      glowX: ((e.clientX - rect.left) / rect.width) * 100,
      glowY: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-void select-none"
    >
      {/* 3D WebGL Kinetic Particle Scene (Subtle and non-obstructive) */}
      <HeroScene />

      {/* Luminous Eagle Wings Background Animation (Mouse & Scroll Reactive) */}
      <EagleWingsBackground />

      {/* Radiant Crimson Atmosphere & Backlight (High-Brightness Red Glow as in Image 6) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-hidden">
        {/* Large Vibrant Red Radiant Aura */}
        <div className="w-[1000px] h-[750px] bg-crimson/35 rounded-full blur-[140px] animate-pulse-slow" />
        <div className="absolute w-[800px] h-[600px] bg-red-600/25 rounded-full blur-[120px]" />
        
        {/* Ambient Dark Silhouetted Human Figure in Red Light */}
        <div className="absolute bottom-0 w-[500px] sm:w-[650px] h-[650px] bg-gradient-to-t from-void via-black/80 to-transparent rounded-t-[50%] blur-sm opacity-85" />
      </div>

      {/* THE CENTRAL EDITORIAL CANVAS (Exact Image 6 Layout & Composition) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto my-auto">
        <div
          ref={cardRef}
          className="relative w-full rounded-2xl bg-[#0c0c12]/95 border border-white/20 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.95),0_0_80px_rgba(229,9,20,0.35)] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 overflow-hidden transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          }}
        >
          {/* Dynamic Cursor Spotlight on the Card Surface */}
          <div
            className="absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 400px at ${tilt.glowX}% ${tilt.glowY}%, rgba(229, 9, 20, 0.18), transparent 70%)`,
            }}
          />

          {/* TOP METADATA BAR (Image 6 exact placement) */}
          <div className="relative z-20 flex items-start justify-between mb-8 sm:mb-12">
            {/* Top Left: Developer intro tagline */}
            <div className="meta-reveal text-left font-sans text-xs sm:text-sm text-neutral-200 leading-snug space-y-0.5">
              <span className="font-bold text-white text-sm sm:text-base block">Tamil Arasan</span>
              <span className="text-neutral-300 font-light block">is a software developer</span>
              <span className="text-[11px] font-mono text-crimson-bright font-bold tracking-wider block pt-0.5">
                FULL STACK & AI ENGINEERING
              </span>
            </div>

            {/* Top Right: "Open to work ■" badge (Image 6 signature) */}
            <div className="meta-reveal flex items-center gap-2 text-xs sm:text-sm font-mono text-white font-medium bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
              <span>Open to work</span>
              <span className="w-2.5 h-2.5 bg-crimson rounded-sm shadow-[0_0_10px_#e50914] animate-pulse" />
            </div>
          </div>

          {/* MAIN HERO COMPOSITION (Clearly Illuminated Portrait + Bright Ivory Typography) */}
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* LEFT / CENTER-LEFT: Square Portrait Frame (Bright, Crisp & Well-Lit) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div
                className="relative group w-full max-w-[280px] sm:max-w-[340px] aspect-square rounded-2xl overflow-hidden bg-black border-2 border-white/20 shadow-[0_0_40px_rgba(229,9,20,0.45)] transition-all duration-500 hover:scale-[1.03] hover:border-crimson"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                data-cursor="PORTRAIT"
              >
                {/* Tamil Arasan Photo (Bright, Crisp, and Clear) */}
                <img
                  src="/assets/images/tamil_portrait.jpg"
                  alt="Tamil Arasan — Full Stack Developer"
                  className="w-full h-full object-cover object-top brightness-105 contrast-110 filter group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle Cinematic Red Projector Lighting Accent */}
                <div className="absolute inset-0 bg-gradient-to-tr from-crimson-dark/40 via-transparent to-crimson/20 mix-blend-screen pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                
                {/* Subtle projector grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-25 pointer-events-none" />

                {/* Top Corner Indicator */}
                <div className="absolute top-2.5 left-2.5 text-[10px] font-mono text-white font-bold bg-black/75 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                  [ TA // FULL STACK ]
                </div>

                {/* Bottom Photo Caption */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-mono text-white bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center justify-between">
                  <span className="font-semibold">INDOTECH TRANSFORMER</span>
                  <span className="text-crimson-bright font-bold">8.5 CGPA</span>
                </div>
              </div>
            </div>

            {/* RIGHT: COLOSSAL BRIGHT LUXURY TYPOGRAPHY (High-Contrast Ivory #F5F4EE) */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-1 lg:-ml-4 z-30">
              
              {/* Row 1: "BUILDING" in Bright Ivory */}
              <div className="overflow-hidden leading-none">
                <h1 className="editorial-reveal font-editorial font-black text-5xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl tracking-tight text-[#F5F4EE] drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)] uppercase">
                  BUILDING
                </h1>
              </div>

              {/* Row 2: "DIGITAL" with "Full Stack &" */}
              <div className="overflow-hidden leading-none flex items-baseline gap-3 sm:gap-6 flex-wrap">
                <h2 className="editorial-reveal font-editorial font-black text-5xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl tracking-tight text-[#F5F4EE] drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)] uppercase">
                  DIGITAL
                </h2>
                <div className="meta-reveal font-sans text-xs sm:text-sm font-semibold text-neutral-200 tracking-normal -mb-2 bg-black/40 px-2.5 py-1 rounded-md border border-white/10">
                  <span>Full Stack &</span>
                  <span className="block text-[11px] font-mono text-crimson-bright font-bold">AI Systems</span>
                </div>
              </div>

              {/* Row 3: "EXPERIENCES" spanning wide across */}
              <div className="overflow-hidden leading-none pt-1">
                <h2 className="editorial-reveal font-editorial font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl tracking-wider text-[#F5F4EE] drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)] uppercase">
                  EXPERIENCES
                </h2>
              </div>

              {/* Name & Role Subline (Bright & Clear) */}
              <div className="meta-reveal pt-4 flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-crimson text-white font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                  TAMIL ARASAN
                </span>
                <span className="text-neutral-400 font-bold">•</span>
                <span className="font-mono text-xs text-neutral-200 font-semibold uppercase tracking-widest">
                  FULL STACK DEVELOPER
                </span>
              </div>
            </div>

          </div>

          {/* BOTTOM NAVIGATION & ACTIONS (Image 6 exact bottom-right navigation bar) */}
          <div className="relative z-20 pt-10 sm:pt-14 mt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            
            {/* Left Action Buttons */}
            <div className="meta-reveal flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={() => sound.playClick()}
                onMouseEnter={() => sound.playHover()}
                className="px-6 py-2.5 rounded-full bg-crimson hover:bg-crimson-bright text-white font-mono text-xs tracking-wider uppercase font-bold flex items-center gap-2 shadow-[0_0_25px_rgba(229,9,20,0.55)] transition-all hover:scale-105 active:scale-95"
              >
                <span>EXPLORE WORKS</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Tamil_Arasan_Resume.pdf"
                onClick={() => sound.playClick()}
                onMouseEnter={() => sound.playHover()}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-crimson text-white font-mono text-xs tracking-wider uppercase font-semibold transition-all"
              >
                <FileDown className="w-3.5 h-3.5 text-crimson inline mr-1.5 -mt-0.5" />
                <span>RESUME</span>
              </a>
            </div>

            {/* Bottom Right Minimal Nav Links (Image 6 signature: ~ | Home Works About Contact) */}
            <div className="meta-reveal flex items-center gap-4 text-xs font-medium text-neutral-200">
              <span className="text-neutral-400 font-mono">~ |</span>
              <a href="#hero" onClick={() => sound.playClick()} className="hover:text-white hover:underline transition-colors">Home</a>
              <a href="#projects" onClick={() => sound.playClick()} className="hover:text-white hover:underline transition-colors">Works</a>
              <a href="#about" onClick={() => sound.playClick()} className="hover:text-white hover:underline transition-colors">About</a>
              <a href="#contact" onClick={() => sound.playClick()} className="hover:text-white hover:underline transition-colors">Contact</a>
            </div>

          </div>

        </div>

        {/* Smooth Scroll Indicator */}
        <div className="pt-8 flex flex-col items-center justify-center">
          <a
            href="#about"
            onClick={() => sound.playClick()}
            className="group flex flex-col items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase font-semibold">SCROLL</span>
            <div className="w-4 h-7 rounded-full border border-white/30 group-hover:border-crimson flex items-start justify-center p-1 transition-colors">
              <div className="w-1 h-1.5 rounded-full bg-crimson animate-bounce" />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
