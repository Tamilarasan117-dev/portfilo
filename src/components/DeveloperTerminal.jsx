import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Minimize2, Maximize2, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audioSynth';
import { personalInfo, projects, skillsData } from '../data/portfolioData';

export default function DeveloperTerminal({ isAudioPlaying, setIsAudioPlaying, externalOpen, setExternalOpen }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setIsOpen = (val) => {
    if (setExternalOpen) setExternalOpen(val);
    setInternalOpen(val);
  };
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: '⚡ TAMIL ARASAN KERNEL v2.4.0-release (x86_64)' },
    { type: 'system', text: 'Type "help" to list available system commands.' }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        sound.playClick();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (isOpen && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [history, isOpen]);

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    sound.playClick();
    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    const newHistory = [...history, { type: 'input', text: `tamilarasan@portfolio:~$ ${trimmed}` }];

    switch (mainCmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `AVAILABLE COMMANDS:
  help        - Display this reference table
  bio         - Print professional summary & ethos
  skills      - List core engineering skillsets
  projects    - Enumerate enterprise & AI projects
  music       - Music control: "music cyber", "music ethereal", "music focus", "music mute"
  sudo hire   - Initialize priority candidate hiring sequence
  clear       - Clear terminal buffer`
        });
        break;

      case 'bio':
        newHistory.push({
          type: 'output',
          text: `TAMIL ARASAN // Software Developer & Digital Transformation
Location: Chennai, Tamil Nadu, India
Industrial Experience: Indotech Transformer Limited
Specialization: Full-Stack React/Vite, Supabase/PostgreSQL, Local AI Agents (Ollama).
Education: B.Tech IT, Kings Engineering College (Anna University) — 8.5 CGPA.`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `CORE ARSENAL:
  [Frontend]    React 18, Vite, Three.js, GSAP, Tailwind CSS, TypeScript
  [Backend]     Supabase, PostgreSQL (RLS), Node.js, REST APIs, SQL
  [AI / R&D]    Python, Ollama, Llama 3.2, nomic-embed-text, Local RAG
  [Industrial]  Shop-Floor Touch Kiosks, Industrial LAN, RS-485 Concepts`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: projects.map((p) => `[${p.index}] ${p.title} (${p.category})`).join('\n')
        });
        break;

      case 'music':
        if (arg === 'mute' || arg === 'stop') {
          sound.stopAmbient();
          setIsAudioPlaying(false);
          newHistory.push({ type: 'output', text: 'Ambient audio muted.' });
        } else if (arg === 'cyber') {
          sound.startAmbient('cyber-noir');
          setIsAudioPlaying(true);
          newHistory.push({ type: 'output', text: 'Now playing: CYBER NOIR (C-minor synth drone).' });
        } else if (arg === 'ethereal') {
          sound.startAmbient('ethereal-calm');
          setIsAudioPlaying(true);
          newHistory.push({ type: 'output', text: 'Now playing: ETHEREAL CALM (F-major meditation).' });
        } else if (arg === 'focus') {
          sound.startAmbient('deep-focus');
          setIsAudioPlaying(true);
          newHistory.push({ type: 'output', text: 'Now playing: DEEP FOCUS (Tape Rhodes chords).' });
        } else {
          newHistory.push({ type: 'output', text: 'Usage: music [cyber | ethereal | focus | mute]' });
        }
        break;

      case 'sudo':
        if (arg.includes('hire')) {
          sound.playSuccess();
          try {
            confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
          } catch (_) { }
          newHistory.push({
            type: 'output-success',
            text: `👑 ACCESS GRANTED: HIRE SEQUENCE INITIALIZED!
Thank you for recognizing engineering excellence!
Direct Email: tamil636919@gmail.com
Phone: +91 6369199759
Resume: /assets/docs/Tamil_Arasan_Improved_Resume.pdf`
          });
        } else {
          newHistory.push({ type: 'output', text: 'sudo: command requires root authority.' });
        }
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `command not found: "${trimmed}". Type "help" for a list of available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40 select-none">
        <button
          onClick={() => {
            sound.playClick();
            setIsOpen(!isOpen);
          }}
          data-cursor="CLI"
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel border border-white/10 hover:border-crimson/50 text-neutral-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all shadow-2xl bg-void/85 backdrop-blur-xl group"
        >
          <Terminal className="w-4 h-4 text-crimson group-hover:rotate-12 transition-transform" />
          <span>TERMINAL [ ` ]</span>
        </button>
      </div>

      {/* Terminal Modal Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-50 w-full max-w-xl glass-panel rounded-3xl border border-white/15 overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.95)] bg-void/95 backdrop-blur-2xl animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-surface-elevated/70 select-none">
            <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <span className="w-2.5 h-2.5 rounded-full bg-crimson" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 text-white font-medium">tamilarasan@cli-terminal:~</span>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                setIsOpen(false);
              }}
              className="text-neutral-400 hover:text-white transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Console Body */}
          <div className="p-5 font-mono text-xs space-y-2 max-h-72 overflow-y-auto scanlines text-neutral-300">
            {history.map((h, idx) => (
              <div
                key={idx}
                className={
                  h.type === 'system'
                    ? 'text-neutral-500'
                    : h.type === 'input'
                      ? 'text-crimson font-semibold'
                      : h.type === 'output-success'
                        ? 'text-emerald-400 font-bold whitespace-pre-wrap'
                        : h.type === 'error'
                          ? 'text-red-400'
                          : 'text-neutral-300 whitespace-pre-wrap'
                }
              >
                {h.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Line */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(inputVal);
            }}
            className="flex items-center gap-2 px-5 py-3 border-t border-white/10 bg-surface-muted/60"
          >
            <span className="font-mono text-xs text-crimson font-bold select-none">
              tamilarasan:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => {
                sound.playKeypress();
                setInputVal(e.target.value);
              }}
              placeholder="type 'help' or 'sudo hire'..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder-neutral-600"
            />
            <button type="submit" className="text-neutral-400 hover:text-crimson transition-colors">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

