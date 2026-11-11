import React, { useState } from 'react';
import { Sparkles, Play, Pause, RotateCw, Box, Orbit, Activity } from 'lucide-react';
import InteractiveCore from './3d/InteractiveCore';
import { sound } from '../utils/audioSynth';

export default function InteractiveLab({ isAudioPlaying, setIsAudioPlaying }) {
  const [mode, setMode] = useState('core');

  const modes = [
    { id: 'core', name: 'CYBER CRYSTAL', icon: Box, desc: 'Faceted icosahedron with neon crimson wireframe shell.' },
    { id: 'torus', name: 'NEURAL TORUS', icon: Orbit, desc: 'Complex mathematical knot with continuous topological flow.' },
    { id: 'nebula', name: 'OCTA MATRIX', icon: Activity, desc: 'Geometric octahedron core surrounded by particle ring.' }
  ];

  const handleModeChange = (newMode) => {
    sound.playClick();
    sound.playTransition();
    setMode(newMode);
  };

  const toggleSound = () => {
    const playing = sound.toggleSound();
    setIsAudioPlaying(playing);
    sound.playClick();
  };

  return (
    <section id="lab" className="relative py-28 border-t border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,40,59,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-crimson tracking-widest uppercase font-semibold">
            [ 05 // 3D WEBGL CREATIVE LAB ]
          </span>
          <div className="h-px w-12 bg-crimson/40" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight uppercase leading-[1.05]">
              INTERACTIVE 3D{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson via-crimson-glow to-white">
                EXPERIMENTATION.
              </span>
            </h2>
            <p className="font-sans text-neutral-400 text-sm sm:text-base mt-2 font-light max-w-xl">
              Real-time WebGL canvas with physical lighting, additive particle systems, and audio-reactive kinetics. Move your cursor to manipulate the spatial coordinates.
            </p>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex flex-wrap gap-2 glass-panel p-1.5 rounded-full border border-white/10">
            {modes.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => handleModeChange(m.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                    mode === m.id
                      ? 'bg-crimson text-white shadow-[0_0_15px_rgba(255,40,59,0.5)] font-bold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Canvas Viewport Box */}
        <div className="relative w-full h-[540px] rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-crimson/40 transition-all bg-void/90 shadow-2xl">
          {/* Three.js Canvas */}
          <InteractiveCore mode={mode} isAudioPlaying={isAudioPlaying} />

          {/* Top-Left Telemetry HUD */}
          <div className="absolute top-6 left-6 font-mono text-[11px] text-neutral-400 space-y-1.5 pointer-events-none bg-void/60 backdrop-blur-md p-3.5 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 text-white font-semibold">
              <span className="w-2 h-2 rounded-full bg-crimson animate-pulse" />
              <span>WEBGL 2.0 // R3F ENGINE</span>
            </div>
            <div>MODE: <span className="text-crimson uppercase">{mode}</span></div>
            <div>STATUS: <span className="text-emerald-400">60 FPS ACTIVE</span></div>
            <div>AUDIO REACTIVE: <span className={isAudioPlaying ? 'text-crimson' : 'text-neutral-500'}>{isAudioPlaying ? 'SYNCED' : 'MUTED'}</span></div>
          </div>

          {/* Top-Right Audio Toggle Action */}
          <div className="absolute top-6 right-6">
            <button
              onClick={toggleSound}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 hover:border-crimson text-white font-mono text-xs uppercase tracking-wider transition-all"
            >
              {isAudioPlaying ? <Pause className="w-3.5 h-3.5 text-crimson" /> : <Play className="w-3.5 h-3.5 text-crimson" />}
              <span>{isAudioPlaying ? 'MUTE AUDIO' : 'ACTIVATE AUDIO'}</span>
            </button>
          </div>

          {/* Bottom Interaction Guide */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center justify-between text-neutral-500 font-mono text-xs border-t border-white/5 pt-4 bg-void/40 backdrop-blur-sm px-4 rounded-xl">
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-crimson" />
              <span>MOVE CURSOR TO ROTATE & WARP COORDINATES</span>
            </span>
            <span className="text-[11px] text-neutral-400 hidden sm:inline">
              MATHEMATICAL VOLUMETRIC SCATTERING • THREE.JS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

