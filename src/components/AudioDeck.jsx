import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, ChevronUp, ChevronDown, Sliders, Radio } from 'lucide-react';
import { sound } from '../utils/audioSynth';

export default function AudioDeck({ isAudioPlaying, setIsAudioPlaying }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(sound.currentTrack);
  const [volume, setVolume] = useState(sound.volume);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  const tracks = sound.tracks;

  // Real-time audio spectrum canvas visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const renderSpectrum = () => {
      const data = sound.getFrequencyData();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / 16) - 1.5;
      for (let i = 0; i < 16; i++) {
        const val = isAudioPlaying ? data[i] || Math.sin(Date.now() * 0.005 + i) * 30 + 35 : 4;
        const barHeight = Math.max(3, (val / 255) * canvas.height * 0.85);

        // Crimson gradient
        const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
        grad.addColorStop(0, '#7f1d1d');
        grad.addColorStop(1, '#ff283b');

        ctx.fillStyle = isAudioPlaying ? grad : 'rgba(255,255,255,0.15)';
        ctx.fillRect(i * (barWidth + 1.5), canvas.height - barHeight, barWidth, barHeight);
      }

      animRef.current = requestAnimationFrame(renderSpectrum);
    };

    renderSpectrum();
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAudioPlaying]);

  const handleTrackChange = (trackId) => {
    sound.playClick();
    setCurrentTrack(trackId);
    sound.switchTrack(trackId);
  };

  const handleTogglePlay = () => {
    sound.playClick();
    const playing = sound.toggleSound();
    setIsAudioPlaying(playing);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    sound.setVolume(val);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      <div className="glass-panel rounded-2xl border border-white/10 hover:border-crimson/50 transition-all shadow-2xl overflow-hidden bg-void/85 backdrop-blur-xl">
        {/* Main Minimal Bar */}
        <div className="flex items-center gap-3 p-3 px-4">
          {/* Animated Equalizer Canvas */}
          <canvas
            ref={canvasRef}
            width={70}
            height={20}
            className="cursor-pointer"
            onClick={handleTogglePlay}
            title={isAudioPlaying ? 'Pause Audio' : 'Play Audio'}
          />

          {/* Track Info */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-start text-left group"
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 flex items-center gap-1">
              <Radio className="w-2.5 h-2.5 text-crimson animate-pulse" />
              <span>SOUNDSCAPE</span>
            </span>
            <span className="font-mono text-xs text-white font-semibold flex items-center gap-1 group-hover:text-crimson transition-colors">
              {tracks.find((t) => t.id === currentTrack)?.name || 'CYBER NOIR'}
              {isOpen ? <ChevronDown className="w-3 h-3 text-neutral-400" /> : <ChevronUp className="w-3 h-3 text-neutral-400" />}
            </span>
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={handleTogglePlay}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isAudioPlaying
                ? 'bg-crimson text-white shadow-[0_0_15px_rgba(255,40,59,0.5)]'
                : 'bg-surface-elevated text-neutral-400 hover:text-white'
            }`}
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        {/* Expanded Drawer */}
        {isOpen && (
          <div className="p-4 border-t border-white/5 space-y-4 bg-surface-muted/90 animate-fadeIn">
            {/* Track Selector Buttons */}
            <div>
              <span className="font-mono text-[10px] uppercase text-neutral-400 tracking-wider block mb-2">
                SELECT AMBIENT TRACK
              </span>
              <div className="space-y-1.5">
                {tracks.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleTrackChange(t.id)}
                    className={`w-full p-2.5 rounded-xl font-mono text-xs text-left transition-all flex flex-col ${
                      currentTrack === t.id
                        ? 'bg-crimson/15 border border-crimson/50 text-white'
                        : 'bg-void/40 hover:bg-void/70 text-neutral-400 hover:text-neutral-200 border border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{t.name}</span>
                      {currentTrack === t.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-ping" />
                      )}
                    </div>
                    <span className="text-[10px] text-neutral-500 font-sans mt-0.5">
                      {t.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Master Volume Slider */}
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400 mb-1">
                <span>MASTER GAIN</span>
                <span className="metric-num text-crimson font-bold">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full accent-crimson cursor-pointer h-1.5 bg-white/10 rounded-lg appearance-none"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

