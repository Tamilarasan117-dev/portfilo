import React from 'react';
import { marqueeQuotes } from '../data/portfolioData';

export default function TestimonialsMarquee() {
  const items = [...marqueeQuotes, ...marqueeQuotes];

  return (
    <section className="relative py-12 border-y border-white/5 bg-void/50 overflow-hidden select-none">
      {/* Subtle edge fades */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-void to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-void to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee">
        {items.map((quote, idx) => (
          <div key={idx} className="flex items-center gap-8 mx-6">
            <span className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-neutral-400 uppercase tracking-tight hover:text-white transition-colors">
              {quote}
            </span>
            <span className="text-crimson font-black text-2xl">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}

