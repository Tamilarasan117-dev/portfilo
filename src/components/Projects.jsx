import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowUpRight, 
  Github, 
  ExternalLink, 
  CheckCircle, 
  Layers, 
  Cpu, 
  Server, 
  X, 
  Sparkles,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  Code
} from 'lucide-react';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('.project-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  const filteredProjects = filter === 'all' 
    ? projects 
    : filter === 'enterprise'
    ? projects.filter(p => ['dms', 'epms', 'capex'].includes(p.id))
    : filter === 'ai'
    ? projects.filter(p => ['ai-agent', 'n8n-automation'].includes(p.id))
    : projects.filter(p => p.id === 'kiosk');

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Crimson Radial Ambient */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-crimson/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-crimson-dark/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="space-y-4 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-crimson tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>CHAPTER 02 • CORE ARCHITECTURES & SYSTEMS</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
              FEATURED ENGINEERING PROJECTS
            </h2>
            <p className="mt-2 text-xl text-neutral-300 font-light">
              High-impact solutions engineered for industrial enterprise scale and private AI.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-surface-muted border border-white/10 self-start lg:self-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                filter === 'all'
                  ? 'bg-crimson text-white shadow-lg shadow-crimson/30'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              All Projects (6)
            </button>
            <button
              onClick={() => setFilter('enterprise')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                filter === 'enterprise'
                  ? 'bg-crimson text-white shadow-lg shadow-crimson/30'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Enterprise Systems
            </button>
            <button
              onClick={() => setFilter('ai')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                filter === 'ai'
                  ? 'bg-crimson text-white shadow-lg shadow-crimson/30'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              AI & Automations
            </button>
            <button
              onClick={() => setFilter('iot')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                filter === 'iot'
                  ? 'bg-crimson text-white shadow-lg shadow-crimson/30'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Shop-Floor Kiosk
            </button>
          </div>
        </div>
      </div>

      {/* Large Project Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="project-card group relative rounded-3xl bg-surface-muted/80 border border-white/10 hover:border-crimson/60 hover:bg-surface-elevated overflow-hidden transition-all duration-500 shadow-2xl cursor-pointer flex flex-col"
            data-cursor="pointer"
            data-cursor-text="EXPLORE"
          >
            {/* Top Project Visual Frame with Zoom & Hover Lighting */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian border-b border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover filter grayscale contrast-110 brightness-90 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700 ease-out"
              />
              
              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-muted via-transparent to-black/40 group-hover:from-surface-elevated transition-colors duration-500" />
              <div className="absolute inset-0 bg-crimson/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Index Number & Status Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="font-mono font-black text-2xl text-white/40 group-hover:text-crimson transition-colors">
                  /{project.index}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono font-semibold text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse" />
                  {project.status}
                </span>
              </div>

              {/* Hover Cue Banner */}
              <div className="absolute bottom-3 right-4 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-neutral-300 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1">
                <span>View Full Case Study</span>
                <ChevronRight className="w-3.5 h-3.5 text-crimson" />
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-[11px] font-mono text-crimson-bright uppercase tracking-wider font-semibold">
                  {project.client} • {project.year}
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-crimson-bright transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-neutral-300 font-light leading-relaxed line-clamp-3">
                  {project.overview}
                </p>
              </div>

              {/* Problem / Solution Teaser Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-neutral-400 font-semibold flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-amber-500" />
                    Problem
                  </span>
                  <p className="text-xs text-neutral-300 line-clamp-2">
                    {project.problem}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-crimson-bright font-semibold flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-crimson" />
                    Solution
                  </span>
                  <p className="text-xs text-neutral-300 line-clamp-2">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Technologies Used Chips */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                  Key Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-neutral-300 group-hover:border-crimson/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono text-neutral-400">
                      +{project.technologies.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-crimson transition-colors"
                >
                  <span>Detailed Specifications</span>
                  <ArrowUpRight className="w-4 h-4 text-crimson" />
                </button>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface-elevated hover:bg-crimson border border-white/10 text-neutral-300 hover:text-white transition-all"
                      aria-label="View Project on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface-elevated hover:bg-crimson border border-white/10 text-neutral-300 hover:text-white transition-all"
                      aria-label="View Live Project"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Individual Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-3xl bg-surface-elevated border border-white/15 p-6 sm:p-10 shadow-2xl space-y-8 my-auto custom-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-crimson text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 pr-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-crimson font-bold text-sm">
                  PROJECT /{selectedProject.index}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-crimson/20 border border-crimson/40 text-xs font-mono text-white">
                  {selectedProject.status}
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  {selectedProject.client} • {selectedProject.year}
                </span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
                {selectedProject.title}
              </h2>
              <p className="text-base text-neutral-300 font-light">
                {selectedProject.subtitle}
              </p>
            </div>

            {/* Project Screenshot / Visual */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-obsidian border border-white/10">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/10">
                  {selectedProject.technologies.slice(0, 3).join(' • ')}
                </span>
                <span className="text-neutral-400">
                  Engineering Architecture Blueprint
                </span>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-crimson font-bold">
                Project Overview
              </h3>
              <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-light">
                {selectedProject.overview}
              </p>
            </div>

            {/* Problem & Solution Detailed Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                <h4 className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  The Problem Statement
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                  {selectedProject.problem}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/50 border border-white/10 space-y-2">
                <h4 className="text-xs font-mono uppercase text-crimson-bright font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-crimson" />
                  The Engineered Solution
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Main Features */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-crimson font-bold">
                Key Architectural Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedProject.mainFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-muted border border-white/5 text-xs text-neutral-200"
                  >
                    <CheckCircle className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Used */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-crimson font-bold">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-mono text-neutral-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Architecture Flow */}
            {selectedProject.architecture && (
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-crimson font-bold">
                  System Architecture & Pipeline
                </h3>
                <ul className="space-y-2 text-xs text-neutral-300 font-light">
                  {selectedProject.architecture.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-crimson font-mono font-bold">[{idx + 1}]</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Modal Bottom Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-muted hover:bg-crimson border border-white/10 hover:border-crimson text-xs font-semibold text-white transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                  </a>
                )}
                {selectedProject.liveDemo && (
                  <a
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-crimson hover:bg-crimson-bright text-xs font-semibold text-white shadow-lg transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live System</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/10 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
              >
                Close Specification
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

