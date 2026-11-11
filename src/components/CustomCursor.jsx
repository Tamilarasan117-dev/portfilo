import React, { useEffect, useState, useRef } from 'react';
import { sound } from '../utils/audioSynth';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Disable on touch screens or small devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onMouseEnter = () => setVisible(true);
    const onMouseLeave = () => setVisible(false);

    // Interactive element hover listeners
    const handleMouseOver = (e) => {
      const targetEl = e.target.closest('a, button, [role="button"], input, textarea, .project-card, [data-cursor]');
      if (targetEl) {
        setHovered(true);
        const customText = targetEl.getAttribute('data-cursor') || targetEl.getAttribute('data-cursor-text');
        if (customText) {
          setCursorText(customText);
        } else if (targetEl.classList.contains('project-card')) {
          setCursorText('VIEW');
        } else {
          setCursorText('');
        }
      } else {
        setHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    // Smooth RAF loop for ring
    let rafId;
    const render = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.2;
      pos.current.y += (target.current.y - pos.current.y) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [visible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Precision Core Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full bg-crimson pointer-events-none z-[9999] transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'
          } ${hovered ? 'scale-0' : 'scale-100'}`}
        style={{ willChange: 'transform' }}
      />

      {/* Trailing Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-5 -mt-5 rounded-full pointer-events-none z-[9998] flex items-center justify-center transition-all duration-300 ease-out ${visible ? 'opacity-100' : 'opacity-0'
          } ${hovered
            ? 'w-16 h-16 -ml-8 -mt-8 bg-crimson/20 border border-crimson/80 backdrop-blur-[2px] shadow-[0_0_25px_rgba(229,9,20,0.6)]'
            : 'w-10 h-10 border border-crimson/50'
          }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span className="text-[9px] font-mono font-bold tracking-widest text-white uppercase">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}
