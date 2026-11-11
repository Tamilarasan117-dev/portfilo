import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  GraduationCap, 
  Award, 
  Code, 
  Layers, 
  Cpu, 
  Database, 
  Factory, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  Eye, 
  X,
  Compass,
  Rocket
} from 'lucide-react';
import { 
  personalInfo, 
  verifiedStats, 
  skillCategories, 
  developmentInterests, 
  educationData 
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // GSAP ScrollTrigger for Stats and Section Reveal
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Reveal header elements
      gsap.from('.about-reveal', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });

      // Stats counters stagger
      gsap.from('.stat-card', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentCategoryData = skillCategories.find((cat) => cat.id === activeCategory) || skillCategories[0];

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Layout': return <Layers className="w-4 h-4 text-crimson" />;
      case 'Database': return <Database className="w-4 h-4 text-crimson" />;
      case 'Cpu': return <Cpu className="w-4 h-4 text-crimson" />;
      case 'Factory': return <Factory className="w-4 h-4 text-crimson" />;
      default: return <Code className="w-4 h-4 text-crimson" />;
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Editorial Decorative Background Accent */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-crimson/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Section Header with Large Editorial Typography */}
      <div className="space-y-4 mb-16">
        <div className="about-reveal inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-crimson tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CHAPTER 01 • THE ENGINEER & ARCHITECT</span>
        </div>

        <div className="about-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
              ENGINEERING DIGITAL IMPACT
            </h2>
            <p className="mt-2 text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-crimson via-rose-400 to-white font-serifDisplay italic">
              From Heavy Industrial Shop-Floors to Autonomous Local AI.
            </p>
          </div>

          <div className="max-w-md text-sm text-neutral-300 font-light leading-relaxed">
            I craft digital systems that eliminate operational bottlenecks, ensure data integrity, and bridge human operators with computational intelligence.
          </div>
        </div>
      </div>

      {/* Verified Animated Statistics Banner */}
      <div
        ref={statsRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
      >
        {verifiedStats.map((stat) => (
          <div
            key={stat.id}
            className="stat-card group relative p-6 rounded-2xl bg-surface-muted/60 border border-white/10 hover:border-crimson/50 hover:bg-surface-elevated transition-all duration-300 shadow-xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-crimson/5 rounded-full blur-2xl group-hover:bg-crimson/15 transition-all" />
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase">
                VERIFIED METRIC
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-crimson" />
            </div>
            <div className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight group-hover:text-crimson transition-colors">
              {stat.value}
            </div>
            <div className="mt-2 font-semibold text-xs sm:text-sm text-neutral-200">
              {stat.label}
            </div>
            <p className="mt-1 text-[11px] text-neutral-400 leading-snug">
              {stat.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Main Narrative & Education Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-24">
        
        {/* Left Column: Narrative Introduction & Career Focus */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-8 rounded-3xl bg-surface-muted/70 border border-white/10 backdrop-blur-md space-y-5">
            <h3 className="font-display font-bold text-2xl text-white tracking-wide flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-crimson" />
              Professional Background
            </h3>

            <p className="text-neutral-300 font-light text-base leading-relaxed">
              At <strong className="text-white font-medium">Indotech Transformer Limited</strong>, I spearhead 
              software development for digital transformation and internal IT systems. My day-to-day work centers on 
              transforming manual, paper-reliant factory operations into seamless, real-time web applications.
            </p>

            <p className="text-neutral-300 font-light text-base leading-relaxed">
              Whether building a full-stack <strong className="text-white font-medium">Dispatch Management System</strong> with 
              granular PostgreSQL Row Level Security (RLS), engineering Gantt scheduling matrices for multi-month transformer manufacturing orders, 
              or configuring tactile touchscreen kiosks for shop-floor machine operators, I focus on systems that are 
              <span className="text-crimson font-medium"> robust, fault-tolerant, and effortless to adopt</span>.
            </p>

            <div className="pt-2 border-t border-white/10">
              <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-3">
                Core Philosophy & Development Focus
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2 text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                  <span>Row-Level Security (RLS) & Multi-Role Isolation</span>
                </div>
                <div className="flex items-start gap-2 text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                  <span>Private Offline AI Agents with Ollama</span>
                </div>
                <div className="flex items-start gap-2 text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                  <span>Real-Time Manufacturing Telemetry</span>
                </div>
                <div className="flex items-start gap-2 text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                  <span>High-Fidelity Interactive WebGL Experiences</span>
                </div>
              </div>
            </div>
          </div>

          {/* Development Interests Bento Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              Specialized Development Interests
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {developmentInterests.map((interest, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-elevated/80 border border-white/5 hover:border-crimson/40 transition-colors"
                >
                  <div className="text-xs font-bold text-white mb-1 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                    {interest.title}
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    {interest.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Academic Foundation & Verified Campus Delegation Photos */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-8 rounded-3xl bg-surface-muted/70 border border-white/10 backdrop-blur-md space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson/10 border border-crimson/30 text-[11px] font-mono text-crimson mb-2">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>ACADEMIC FOUNDATION</span>
                </div>
                <h3 className="font-display font-black text-2xl text-white">
                  {educationData.degree}
                </h3>
                <p className="text-sm text-neutral-300 mt-1">
                  {educationData.institution} • {educationData.affiliation}
                </p>
              </div>

              <div className="text-right">
                <span className="inline-block px-3 py-1 rounded-lg bg-crimson text-white font-mono font-bold text-xs tracking-wider">
                  {educationData.grade}
                </span>
                <div className="text-[10px] font-mono text-neutral-400 mt-1">
                  {educationData.duration}
                </div>
              </div>
            </div>

            <ul className="space-y-2.5 text-xs text-neutral-300 font-light">
              {educationData.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-crimson shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Campus & ISRO Photo Gallery Mosaic */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-neutral-300 flex items-center gap-2">
                  <Rocket className="w-3.5 h-3.5 text-crimson" />
                  ACADEMIC & FIELD DELEGATIONS
                </span>
                <span className="text-[10px] font-mono text-neutral-400">Click photo to inspect</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {educationData.gallery.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPhoto(photo)}
                    className="group relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10 hover:border-crimson text-left focus:outline-none transition-all duration-300"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-crimson/90 text-white block w-fit mb-1">
                        {photo.tag}
                      </span>
                      <p className="text-[10px] font-medium text-white truncate">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Interactive Skill Categories Section */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-crimson tracking-wider mb-2">
              <Code className="w-3.5 h-3.5" />
              <span>TECHNICAL CAPABILITIES</span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              Interactive Skill Arsenal
            </h3>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-surface-muted border border-white/10">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 focus:outline-none ${
                  activeCategory === cat.id
                    ? 'bg-crimson text-white shadow-lg shadow-crimson/30'
                    : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.title.split('&')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Skill Matrix */}
        <div className="p-8 rounded-3xl bg-surface-muted/60 border border-white/10 backdrop-blur-md">
          <div className="mb-6">
            <h4 className="text-xl font-display font-bold text-white">
              {currentCategoryData.title}
            </h4>
            <p className="text-sm text-neutral-300 font-light mt-1">
              {currentCategoryData.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCategoryData.skills.map((skill, idx) => (
              <div
                key={idx}
                className="group p-4 rounded-xl bg-surface-elevated/70 border border-white/5 hover:border-crimson/50 hover:bg-surface-elevated transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm text-white group-hover:text-crimson-bright transition-colors">
                    {skill.name}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] text-neutral-300 group-hover:border group-hover:border-crimson/40">
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 font-light">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campus Photo Modal View */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-surface-elevated border border-white/15 p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-black/70 hover:bg-crimson text-white transition-colors"
              aria-label="Close image modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="rounded-xl overflow-hidden aspect-video bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-bold text-crimson uppercase">
                  {selectedPhoto.tag}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {selectedPhoto.title}
                </h4>
                <p className="text-xs text-neutral-300">
                  {selectedPhoto.subtitle}
                </p>
              </div>
              <span className="text-[11px] font-mono text-neutral-400">
                Verified Academic & Professional Experience
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

