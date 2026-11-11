import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Building2, Calendar, MapPin, CheckCircle2, Terminal } from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Vertical timeline line draws downward as you scroll
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: 1,
          },
        }
      );

      // Timeline cards stagger in from left
      const cards = sectionRef.current.querySelectorAll('.timeline-card');
      gsap.fromTo(
        cards,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.3,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-crimson/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-crimson tracking-wider shadow-lg">
          <Briefcase className="w-3.5 h-3.5" />
          <span>CHAPTER 03 • PROFESSIONAL JOURNEY</span>
        </div>
        <h2 className="font-display font-black text-4xl sm:text-6xl text-white tracking-tight uppercase">
          Experience & Academic Foundation
        </h2>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
          Demonstrated engineering rigor across heavy manufacturing enterprise operations and high-distinction university computing.
        </p>
      </div>

      {/* Timeline Column */}
      <div className="relative max-w-4xl mx-auto">
        {/* Animated Vertical Crimson Track Line */}
        <div
          ref={lineRef}
          className="absolute top-4 bottom-4 left-4 sm:left-8 w-[2px] bg-gradient-to-b from-crimson via-crimson-dark to-white/20 origin-top will-change-transform shadow-[0_0_12px_rgba(229,9,20,0.6)]"
        />

        <div className="space-y-12">
          {experienceTimeline.map((item, idx) => (
            <div key={idx} className="timeline-card relative pl-12 sm:pl-20 will-change-transform">
              {/* Node Icon on Timeline */}
              <div className="absolute left-1 sm:left-5 top-2 w-7 h-7 rounded-full bg-void border-2 border-crimson flex items-center justify-center text-crimson shadow-[0_0_15px_rgba(229,9,20,0.5)] z-10">
                {idx === 0 ? (
                  <Building2 className="w-3.5 h-3.5 text-crimson" />
                ) : (
                  <GraduationCap className="w-3.5 h-3.5 text-crimson" />
                )}
              </div>

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl bg-surface-muted/80 border border-white/10 hover:border-crimson/50 hover:bg-surface-elevated shadow-2xl transition-all duration-300 text-left">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-white/10">
                  <div>
                    <span className="px-3 py-0.5 rounded-full text-[11px] font-mono bg-crimson/15 text-crimson-bright border border-crimson/30">
                      {item.type}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mt-2.5">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-neutral-300 mt-1">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-neutral-400 shrink-0">
                    <span className="flex items-center gap-1.5 text-neutral-200 font-semibold px-2.5 py-1 rounded bg-white/[0.04]">
                      <Calendar className="w-3.5 h-3.5 text-crimson" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1.5 mt-1.5 text-neutral-400">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Narrative Overview */}
                <p className="text-sm sm:text-base text-neutral-300 font-light mt-5 leading-relaxed">
                  {item.description}
                </p>

                {/* Bulleted Achievements */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3.5 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-crimson" />
                    Key Deliverables & Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {item.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 font-light">
                        <CheckCircle2 className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Chips */}
                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase mr-1">
                    Environment:
                  </span>
                  {item.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] border border-white/10 text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
