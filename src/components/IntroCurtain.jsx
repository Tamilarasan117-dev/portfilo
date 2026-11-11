import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Headphones } from 'lucide-react';
import { sound } from '../utils/audioSynth';

export default function IntroCurtain({ onEnter }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  // Auto-dismiss or enter with sound
  const handleEnter = (withAudio = true) => {
    sound.playClick();
    if (withAudio) {
      sound.startAmbient();
      sound.playTransition();
    }
    setIsFading(true);
    setTimeout(() => {
      setIsVisible(false);
      onEnter(withAudio);
    }, 700);
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={() => handleEnter(true)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-void cursor-pointer transition-all duration-700 select-none ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,40,59,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        {/* Monogram Seal */}
        <div className="relative mb-8 group">
          <div className="w-24 h-24 rounded-full border border-crimson/30 flex items-center justify-center bg-surface-muted/80 backdrop-blur-md relative overflow-hidden shadow-[0_0_50px_-10px_rgba(255,40,59,0.4)] animate-pulse-slow">
            <span className="font-display font-black text-3xl tracking-tighter text-white">
              TA<span className="text-crimson">.</span>
            </span>
            <div className="absolute inset-0 border border-crimson/50 rounded-full animate-ping opacity-25" />
          </div>
        </div>

        {/* Identity & Subtitle */}
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400 mb-2">
          IMMERSIVE PORTFOLIO EXPERIENCE
        </p>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-white mb-4">
          TAMIL ARASAN
        </h1>
        <p className="font-sans text-sm text-neutral-400 mb-8 max-w-sm leading-relaxed">
          Full-Stack Software Developer & Industrial Digital Transformation. 
          Step into a curated, interactive digital showcase.
        </p>

        {/* Main CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEnter(true);
            }}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-crimson hover:bg-crimson-glow text-white font-mono text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(255,40,59,0.5)] transition-all transform hover:scale-105"
          >
            <Volume2 className="w-4 h-4 animate-bounce" />
            <span>Enter with Sound</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEnter(false);
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface-elevated/70 hover:bg-surface-elevated border border-white/10 hover:border-white/20 text-neutral-300 font-mono text-xs tracking-wider uppercase transition-all"
          >
            Enter Silently
          </button>
        </div>

        {/* Audio hint */}
        <div className="mt-8 flex items-center gap-2 text-neutral-500 font-mono text-[11px]">
          <Headphones className="w-3.5 h-3.5 text-crimson" />
          <span>Synthesized ambient soundscape • Headphones recommended</span>
        </div>
      </div>

      {/* Tap hint footer */}
      <div className="absolute bottom-8 text-neutral-600 font-mono text-xs tracking-widest animate-pulse">
        [ CLICK ANYWHERE TO INITIALIZE ]
      </div>
    </div>
  );
}

