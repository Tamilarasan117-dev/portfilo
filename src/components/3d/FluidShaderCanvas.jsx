import React, { useRef, useEffect } from 'react';

export default function FluidShaderCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Mouse coordinates with smooth lag
    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    const onMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      scrollVelocity = Math.min(60, Math.abs(currentScrollY - lastScrollY));
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Floating ambient orbs
    const orbs = [
      { x: width * 0.2, y: height * 0.3, r: 240, color: 'rgba(255, 40, 59, 0.055)', vx: 0.3, vy: 0.2 },
      { x: width * 0.8, y: height * 0.6, r: 320, color: 'rgba(150, 0, 30, 0.045)', vx: -0.25, vy: 0.35 },
      { x: width * 0.5, y: height * 0.8, r: 280, color: 'rgba(0, 180, 255, 0.025)', vx: 0.2, vy: -0.3 },
    ];

    const render = () => {
      // Lerp mouse
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      // Move orbs
      orbs.forEach((orb) => {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
        if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Interactive Cursor Fluid Glow
      const cursorRadius = 180 + scrollVelocity * 4;
      const cursorGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, cursorRadius);
      cursorGrad.addColorStop(0, 'rgba(255, 40, 59, 0.08)');
      cursorGrad.addColorStop(0.5, 'rgba(255, 40, 59, 0.02)');
      cursorGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = cursorGrad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, cursorRadius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle horizontal velocity streak during fast scrolling
      if (scrollVelocity > 5) {
        ctx.fillStyle = `rgba(255, 40, 59, ${Math.min(0.06, scrollVelocity * 0.002)})`;
        ctx.fillRect(0, 0, width, height);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-100"
    />
  );
}

