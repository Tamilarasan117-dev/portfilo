import React, { useRef, useEffect, useState } from 'react';

export default function EagleWingsBackground() {
  const containerRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);
  const canvasRef = useRef(null);

  // Color mode state: 'golden' (authentic to image) or 'crimson-gold'
  const [glowIntensity, setGlowIntensity] = useState(1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mouse tracking with smooth lerp
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scroll = { y: 0, lastY: 0, velocity: 0 };

    const handleMouseMove = (e) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      mouse.targetX = (e.clientX - halfW) / halfW; // -1 to 1
      mouse.targetY = (e.clientY - halfH) / halfH; // -1 to 1
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      scroll.velocity = Math.min(45, Math.abs(currentY - scroll.lastY));
      scroll.lastY = currentY;
      scroll.y = currentY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Embers Particle Canvas
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    let animId;

    let width = canvas ? (canvas.width = window.innerWidth) : 0;
    let height = canvas ? (canvas.height = window.innerHeight) : 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Glowing ember particles drifting from the wingtips
    const particles = [];
    const maxParticles = prefersReducedMotion ? 15 : 60;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -0.6 - Math.random() * 1.8,
        size: 1 + Math.random() * 2.5,
        alpha: Math.random() * 0.8,
        color: Math.random() > 0.35 ? '#ffd700' : '#ff4444',
      });
    }

    let flapTime = 0;

    const loop = () => {
      // Lerp mouse
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Decay scroll velocity
      scroll.velocity *= 0.92;

      // Flap oscillation: frequency and amplitude scale with scroll velocity
      const flapSpeed = 0.035 + scroll.velocity * 0.004;
      flapTime += flapSpeed;

      const baseFlap = Math.sin(flapTime) * 3.5;
      const velocityFlap = Math.sin(flapTime * 2) * (scroll.velocity * 0.4);
      const totalFlap = baseFlap + velocityFlap;

      // 3D rotation values
      const tiltX = -mouse.y * 14;
      const tiltY = mouse.x * 16;
      const scaleBoost = 1 + scroll.velocity * 0.003;

      if (containerRef.current && !prefersReducedMotion) {
        containerRef.current.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scaleBoost})`;
      }

      // Individual wing articulate flap
      if (leftWingRef.current && !prefersReducedMotion) {
        const leftRotate = -totalFlap - mouse.x * 6;
        leftWingRef.current.style.transform = `rotate(${leftRotate}deg) scaleY(${1 + Math.sin(flapTime) * 0.04})`;
      }

      if (rightWingRef.current && !prefersReducedMotion) {
        const rightRotate = totalFlap - mouse.x * 6;
        rightWingRef.current.style.transform = `rotate(${rightRotate}deg) scaleY(${1 + Math.sin(flapTime) * 0.04})`;
      }

      // Render Floating Embers Canvas
      if (ctx && canvas) {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p) => {
          p.x += p.vx + mouse.x * 0.8;
          p.y += p.vy - scroll.velocity * 0.15;
          p.alpha -= 0.004;

          if (p.y < 0 || p.alpha <= 0) {
            // Respawn near bottom/center where wings originate
            p.x = width / 2 + (Math.random() - 0.5) * (width * 0.6);
            p.y = height * 0.65 + Math.random() * (height * 0.25);
            p.alpha = 0.4 + Math.random() * 0.5;
            p.vy = -0.8 - Math.random() * 2.0;
          }

          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
      {/* Background Embers Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-70 z-0"
      />

      {/* Atmospheric Golden & Crimson Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] bg-gradient-to-r from-amber-500/15 via-yellow-400/20 to-crimson/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Central 3D Interactive Wings Rig */}
      <div
        ref={containerRef}
        className="relative w-full max-w-5xl h-[500px] sm:h-[600px] flex items-center justify-center pointer-events-none select-none transition-transform duration-100 ease-out will-change-transform z-0"
      >
        {/* Full Wings Graphic with Multiplied Screen Blending for pure luminescence */}
        <div className="relative w-full h-full flex items-center justify-center">
          
          {/* Symmetrical Left Wing Half */}
          <div
            ref={leftWingRef}
            className="relative w-1/2 h-full flex items-center justify-end overflow-hidden origin-right transition-transform duration-75 will-change-transform"
          >
            <div className="relative w-[650px] h-[450px] sm:h-[550px] mr-[-50px] sm:mr-[-80px]">
              <img
                src="/assets/images/eagle_wings.jpg"
                alt="Golden Eagle Wings"
                className="w-full h-full object-contain object-right mix-blend-screen filter brightness-125 contrast-125 saturate-125 drop-shadow-[0_0_35px_rgba(255,215,0,0.6)]"
              />
            </div>
          </div>

          {/* Symmetrical Right Wing Half */}
          <div
            ref={rightWingRef}
            className="relative w-1/2 h-full flex items-center justify-start overflow-hidden origin-left transition-transform duration-75 will-change-transform"
          >
            <div className="relative w-[650px] h-[450px] sm:h-[550px] ml-[-50px] sm:ml-[-80px]">
              <img
                src="/assets/images/eagle_wings.jpg"
                alt="Golden Eagle Wings"
                className="w-full h-full object-contain object-left mix-blend-screen filter brightness-125 contrast-125 saturate-125 drop-shadow-[0_0_35px_rgba(255,215,0,0.6)]"
              />
            </div>
          </div>

        </div>

        {/* Dynamic Center Radiance Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-yellow-400/25 blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}

