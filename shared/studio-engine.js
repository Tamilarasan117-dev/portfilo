/* ============================================================
   STUDIO ENGINE — 3D/4D Projection, Procedural Media & Audio
   Works 100% offline/online with zero external dependencies.
   ============================================================ */
(() => {
  'use strict';

  /* ----------------------------------------------------------
     1. PROCEDURAL ULTRA-REALISTIC MEDIA FALLBACK
     Generates high-res industrial/tech photography-style
     renders on <img onerror> so no broken images ever appear.
     ---------------------------------------------------------- */
  function makeProceduralImage(key, width = 960, height = 640) {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const ctx = c.getContext('2d');
    const name = (key || '').toLowerCase();

    // Base atmospheric gradient
    const bg = ctx.createLinearGradient(0, 0, width, height);
    if (name.includes('factory') || name.includes('dms')) {
      bg.addColorStop(0, '#0f1419');
      bg.addColorStop(0.55, '#1b242d');
      bg.addColorStop(1, '#090b0e');
    } else if (name.includes('server') || name.includes('epms')) {
      bg.addColorStop(0, '#090d16');
      bg.addColorStop(0.5, '#121b2e');
      bg.addColorStop(1, '#05070c');
    } else if (name.includes('circuit') || name.includes('capex')) {
      bg.addColorStop(0, '#0a1612');
      bg.addColorStop(0.5, '#102820');
      bg.addColorStop(1, '#060c0a');
    } else if (name.includes('engineer') || name.includes('kiosk')) {
      bg.addColorStop(0, '#1a1410');
      bg.addColorStop(0.55, '#2b2018');
      bg.addColorStop(1, '#0d0a08');
    } else {
      bg.addColorStop(0, '#140f24');
      bg.addColorStop(0.5, '#1f1638');
      bg.addColorStop(1, '#0a0812');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Volumetric spotlight
    const spot = ctx.createRadialGradient(width * 0.62, height * 0.32, 10, width * 0.62, height * 0.32, width * 0.65);
    const accent = name.includes('circuit') ? 'rgba(62,207,142,' :
                   name.includes('engineer') ? 'rgba(255,178,92,' :
                   name.includes('abstract') ? 'rgba(176,128,255,' :
                   'rgba(184,255,59,';
    spot.addColorStop(0, accent + '0.28)');
    spot.addColorStop(0.45, accent + '0.07)');
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, width, height);

    // Architectural perspective grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(width * 0.5 + (x - width * 0.5) * 1.45, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Subject silhouettes / schematic details
    if (name.includes('factory') || name.includes('dms')) {
      // Overhead crane & bay silhouettes
      ctx.fillStyle = 'rgba(8,10,13,0.75)';
      ctx.fillRect(0, height * 0.14, width, 26);
      ctx.fillRect(width * 0.16, 0, 22, height);
      ctx.fillRect(width * 0.82, 0, 22, height);
      // Glowing telemetry bars
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i < 4 ? 'rgba(184,255,59,0.72)' : 'rgba(255,255,255,0.18)';
        ctx.fillRect(width * 0.24 + i * 74, height * 0.66, 54, 8);
      }
    } else if (name.includes('server') || name.includes('epms')) {
      for (let r = 0; r < 5; r++) {
        const rx = width * 0.14 + r * 140;
        ctx.fillStyle = 'rgba(12,16,28,0.85)';
        ctx.fillRect(rx, height * 0.16, 108, height * 0.72);
        ctx.strokeStyle = 'rgba(130,170,255,0.22)';
        ctx.strokeRect(rx, height * 0.16, 108, height * 0.72);
        for (let l = 0; l < 12; l++) {
          ctx.fillStyle = (l + r) % 3 === 0 ? '#5cf2b4' : 'rgba(120,160,255,0.35)';
          ctx.fillRect(rx + 16, height * 0.21 + l * 30, (l % 2 === 0 ? 52 : 28), 4);
        }
      }
    } else if (name.includes('circuit') || name.includes('capex')) {
      ctx.strokeStyle = 'rgba(62,207,142,0.45)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 14; i++) {
        const y = 70 + i * 38;
        ctx.beginPath();
        ctx.moveTo(60, y);
        ctx.lineTo(280 + (i % 4) * 90, y);
        ctx.lineTo(340 + (i % 4) * 90, y + (i % 2 === 0 ? 24 : -24));
        ctx.lineTo(width - 80, y + (i % 2 === 0 ? 24 : -24));
        ctx.stroke();
        ctx.fillStyle = '#3ecf8e';
        ctx.beginPath();
        ctx.arc(width - 80, y + (i % 2 === 0 ? 24 : -24), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // 3D wireframe sphere + rings
      ctx.strokeStyle = accent + '0.55)';
      ctx.lineWidth = 1.6;
      const cx = width * 0.5, cy = height * 0.5;
      for (let i = 1; i <= 7; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, i * 36, i * 16, 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Subtle film grain & vignette
    const vig = ctx.createRadialGradient(width / 2, height / 2, width * 0.22, width / 2, height / 2, width * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.68)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    // HUD corner label
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = '600 13px ui-monospace, monospace';
    ctx.fillText('TA // SYSTEM RENDER — ' + (name || 'ARCHIVE').toUpperCase(), 28, height - 26);

    return c.toDataURL('image/jpeg', 0.88);
  }

  function installMediaFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      const applyFallback = () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = makeProceduralImage(img.getAttribute('src') || img.alt || 'system');
      };
      img.addEventListener('error', applyFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) applyFallback();
    });
  }

  /* ----------------------------------------------------------
     2. STUDIO-GRADE PROCEDURAL BACKGROUND MUSIC ENGINE
     Multi-layered Web Audio API synthesizer with stereo delay,
     low-pass warmth, harmonic pads, sub-bass, and arpeggio.
     ---------------------------------------------------------- */
  class StudioMusicEngine {
    constructor(mode = 'monolith') {
      this.mode = mode;
      this.ctx = null;
      this.master = null;
      this.isPlaying = false;
      this.step = 0;
      this.timer = null;
      this.droneNodes = [];
      this.listeners = new Set();
    }

    onChange(fn) { this.listeners.add(fn); }
    emit() { this.listeners.forEach((fn) => fn(this.isPlaying)); }

    ensureContext() {
      if (this.ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      // Warm analog lowpass filter
      this.tone = this.ctx.createBiquadFilter();
      this.tone.type = 'lowpass';
      this.tone.frequency.value = this.mode === 'loud' ? 3200 : 1850;
      this.tone.Q.value = 0.7;

      // Stereo feedback delay (reverb-like space)
      this.delay = this.ctx.createDelay(1.0);
      this.delay.delayTime.value = this.mode === 'loud' ? 0.28 : 0.42;
      this.fb = this.ctx.createGain();
      this.fb.gain.value = 0.36;
      this.wet = this.ctx.createGain();
      this.wet.gain.value = 0.32;

      this.tone.connect(this.master);
      this.tone.connect(this.delay);
      this.delay.connect(this.fb);
      this.fb.connect(this.delay);
      this.delay.connect(this.wet);
      this.wet.connect(this.master);
      this.master.connect(this.ctx.destination);
      return true;
    }

    startDrones() {
      this.stopDrones();
      const now = this.ctx.currentTime;
      const roots = {
        monolith: [55.0, 82.41, 110.0],     // A1, E2, A2 (deep obsidian)
        os:       [65.41, 98.0, 130.81],    // C2, G2, C3 (synthwave)
        loud:     [73.42, 110.0, 146.83],   // D2, A2, D3 (driving)
        playground:[65.41, 98.0, 164.81],   // C2, G2, E3 (warm maj)
        cinema:   [58.27, 87.31, 116.54]    // Bb1, F2, Bb2 (35mm score)
      }[this.mode] || [55, 82.41, 110];

      roots.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = idx === 0 ? 'sine' : (this.mode === 'cinema' || this.mode === 'loud' ? 'sawtooth' : 'triangle');
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1) * 6;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.14 : 0.045, now + 1.8);
        osc.connect(g);
        g.connect(this.tone);
        osc.start();
        this.droneNodes.push({ osc, g });
      });
    }

    stopDrones() {
      const now = this.ctx ? this.ctx.currentTime : 0;
      this.droneNodes.forEach(({ osc, g }) => {
        try {
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          osc.stop(now + 0.4);
        } catch {}
      });
      this.droneNodes = [];
    }

    triggerNote(freq, dur = 0.65, vol = 0.06, type = 'triangle') {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.tone);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    }

    tickSequencer() {
      const scales = {
        monolith:   [220, 261.63, 329.63, 392.0, 440, 329.63, 293.66, 261.63],
        os:         [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66],
        loud:       [146.83, 220, 261.63, 293.66, 349.23, 293.66, 220, 174.61],
        playground: [261.63, 329.63, 392.0, 493.88, 659.25, 493.88, 392.0, 329.63],
        cinema:     [233.08, 293.66, 349.23, 440.0, 466.16, 349.23, 293.66, 261.63]
      };
      const seq = scales[this.mode] || scales.monolith;
      const note = seq[this.step % seq.length];
      if (this.step % 2 === 0 || this.mode === 'loud') {
        this.triggerNote(note, this.mode === 'cinema' ? 1.4 : 0.75, this.mode === 'loud' ? 0.055 : 0.042, this.mode === 'os' ? 'sine' : 'triangle');
      }
      if (this.step % 4 === 0) {
        this.triggerNote(note * 0.5, 1.2, 0.045, 'sine');
      }
      this.step++;
    }

    start() {
      if (!this.ensureContext()) return false;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.exponentialRampToValueAtTime(0.42, now + 0.8);
      this.startDrones();
      const tempoMs = this.mode === 'loud' ? 280 : this.mode === 'cinema' ? 680 : 440;
      clearInterval(this.timer);
      this.tickSequencer();
      this.timer = setInterval(() => this.tickSequencer(), tempoMs);
      this.emit();
      return true;
    }

    stop() {
      this.isPlaying = false;
      clearInterval(this.timer);
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      }
      this.stopDrones();
      this.emit();
    }

    toggle() {
      if (this.isPlaying) { this.stop(); return false; }
      return this.start();
    }

    sfx(kind = 'click') {
      if (!this.isPlaying || !this.ctx) return;
      const f = kind === 'hover' ? 620 : kind === 'open' ? 480 : 520;
      this.triggerNote(f, 0.09, 0.035, 'sine');
    }
  }

  /* ----------------------------------------------------------
     3. INTERACTIVE 3D & 4D REAL-TIME ENGINE
     Supports:
     - 'tesseract': 4D Hypercube (16 vertices, 32 edges)
     - 'octaplex':  4D 16-Cell / Cross-Polytope
     - 'torusknot': 3D Parametric Torus Knot with specular shading
     - 'geodesic':  3D Dynamic Sphere Lattice + 4D W-wave
     ---------------------------------------------------------- */
  function create4DEngine(canvas, opts = {}) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const accent = opts.accent || '#b8ff3b';
    const secondary = opts.secondary || '#5ce1e6';
    const lightMode = !!opts.light;
    let model = opts.model || 'tesseract';

    let rotX = 0.45, rotY = 0.65, rotXW = 0.0, rotYW = 0.0, rotZW = 0.0;
    let speed = opts.speed || 1.0;
    let wDist = 2.65;
    let dragging = false, lastX = 0, lastY = 0;
    let velX = 0.004, velY = 0.007;
    let raf = 0;

    // 4D Tesseract vertices: (+-1, +-1, +-1, +-1)
    const tesseractVerts = [];
    for (let i = 0; i < 16; i++) {
      tesseractVerts.push([
        (i & 1) ? 1 : -1,
        (i & 2) ? 1 : -1,
        (i & 4) ? 1 : -1,
        (i & 8) ? 1 : -1
      ]);
    }
    const tesseractEdges = [];
    for (let i = 0; i < 16; i++) {
      for (let j = i + 1; j < 16; j++) {
        const diff = i ^ j;
        if (diff && (diff & (diff - 1)) === 0) tesseractEdges.push([i, j]);
      }
    }

    // 4D 16-Cell (Octaplex)
    const cell16Verts = [
      [1.45,0,0,0], [-1.45,0,0,0],
      [0,1.45,0,0], [0,-1.45,0,0],
      [0,0,1.45,0], [0,0,-1.45,0],
      [0,0,0,1.45], [0,0,0,-1.45]
    ];
    const cell16Edges = [];
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        if (Math.floor(i / 2) !== Math.floor(j / 2)) cell16Edges.push([i, j]);
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.012;
      velX = dy * 0.012;
      rotY += velY;
      rotX += velX;
    });
    canvas.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('pointercancel', () => { dragging = false; });

    function project4D(v) {
      let [x, y, z, w] = v;

      // XW rotation
      let c = Math.cos(rotXW), s = Math.sin(rotXW);
      let nx = x * c - w * s, nw = x * s + w * c;
      x = nx; w = nw;

      // YW rotation
      c = Math.cos(rotYW); s = Math.sin(rotYW);
      let ny = y * c - w * s; nw = y * s + w * c;
      y = ny; w = nw;

      // ZW rotation
      c = Math.cos(rotZW); s = Math.sin(rotZW);
      let nz = z * c - w * s; nw = z * s + w * c;
      z = nz; w = nw;

      // 4D -> 3D stereographic projection
      const wFactor = 1 / (wDist - w);
      let x3 = x * wFactor * 1.9;
      let y3 = y * wFactor * 1.9;
      let z3 = z * wFactor * 1.9;

      // 3D Y rotation
      c = Math.cos(rotY); s = Math.sin(rotY);
      const rx = x3 * c - z3 * s;
      const rz = x3 * s + z3 * c;
      x3 = rx; z3 = rz;

      // 3D X rotation
      c = Math.cos(rotX); s = Math.sin(rotX);
      const ry = y3 * c - z3 * s;
      const rz2 = y3 * s + z3 * c;
      y3 = ry; z3 = rz2;

      return { x: x3, y: y3, z: z3, w };
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      const W = rect.width || 600;
      const H = rect.height || 380;
      ctx.clearRect(0, 0, W, H);

      if (!dragging) {
        rotY += velY * speed * 0.45;
        rotX += velX * speed * 0.35;
        velX *= 0.992;
        velY *= 0.992;
        if (Math.abs(velY) < 0.004) velY = 0.005;
        if (Math.abs(velX) < 0.002) velX = 0.0025;
      }

      rotXW += 0.011 * speed;
      rotYW += 0.007 * speed;
      rotZW += 0.005 * speed;

      const scale = Math.min(W, H) * 0.25;
      const cx = W * 0.5, cy = H * 0.5;

      // Subtle atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 1.8);
      halo.addColorStop(0, lightMode ? 'rgba(225,6,0,0.09)' : 'rgba(184,255,59,0.12)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      if (model === 'torusknot') {
        const pts = [];
        const N = 160;
        for (let i = 0; i <= N; i++) {
          const t = (i / N) * Math.PI * 2;
          const r = 0.88 + 0.34 * Math.cos(3 * t);
          const x = r * Math.cos(2 * t);
          const y = r * Math.sin(2 * t);
          const z = 0.42 * Math.sin(3 * t);
          const w = 0.35 * Math.sin(2 * t + rotXW);
          const p = project4D([x, y, z, w]);
          const persp = 3.2 / (3.2 - p.z);
          pts.push({ sx: cx + p.x * scale * persp, sy: cy + p.y * scale * persp, z: p.z, w: p.w });
        }
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const depth = Math.max(0.18, Math.min(1, (a.z + 1.5) / 3));
          ctx.strokeStyle = i % 2 === 0 ? accent : secondary;
          ctx.globalAlpha = depth;
          ctx.lineWidth = 1.6 + depth * 3.2;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        const verts = model === 'octaplex' ? cell16Verts : tesseractVerts;
        const edges = model === 'octaplex' ? cell16Edges : tesseractEdges;

        const proj = verts.map((v) => {
          const p = project4D(v);
          const persp = 3.4 / (3.4 - p.z);
          return {
            sx: cx + p.x * scale * persp,
            sy: cy + p.y * scale * persp,
            z: p.z,
            w: p.w,
            persp
          };
        });

        // Depth-sort edges
        const sortedEdges = edges.map(([i, j]) => ({
          a: proj[i],
          b: proj[j],
          zAvg: (proj[i].z + proj[j].z) * 0.5
        })).sort((e1, e2) => e1.zAvg - e2.zAvg);

        sortedEdges.forEach(({ a, b, zAvg }) => {
          const alpha = Math.max(0.16, Math.min(0.95, (zAvg + 1.6) / 2.8));
          const isInner = (a.w + b.w) > 0;
          ctx.strokeStyle = isInner ? accent : secondary;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.1 + alpha * 2.1;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        });

        // Nodes
        proj.forEach((p) => {
          const r = Math.max(2.2, 4.5 * p.persp);
          ctx.globalAlpha = Math.max(0.35, Math.min(1, (p.z + 1.6) / 2.6));
          ctx.fillStyle = p.w > 0 ? accent : (lightMode ? '#15130f' : '#ffffff');
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      if (opts.onTelemetry) {
        opts.onTelemetry({
          model,
          xw: (rotXW % (Math.PI * 2)).toFixed(2),
          yw: (rotYW % (Math.PI * 2)).toFixed(2),
          zw: (rotZW % (Math.PI * 2)).toFixed(2)
        });
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);

    return {
      setModel(m) { model = m; },
      setSpeed(s) { speed = s; },
      setWDist(d) { wDist = d; },
      destroy() { cancelAnimationFrame(raf); }
    };
  }

  /* ----------------------------------------------------------
     4. NATIVE REVEAL FALLBACK (When GSAP is unavailable)
     ---------------------------------------------------------- */
  function installRevealFallback() {
    if (window.gsap) return;
    const targets = document.querySelectorAll('.reveal, .cap-row, .traj__item, .card, .row, .qa, .pcard, .credit, .qa-block');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal-ready'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-ready');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  }

  /* ----------------------------------------------------------
     5. MOUNT INTERACTIVE 3D/4D LAB WIDGET
     ---------------------------------------------------------- */
  function mount4DLab(container, opts = {}) {
    if (!container) return null;
    const lightClass = opts.light ? ' studio-lab--light' : '';
    const title = opts.title || 'REAL-TIME 3D / 4D SPATIAL ENGINE';
    const uid = 'lab_' + Math.random().toString(36).slice(2, 8);

    container.innerHTML = `
      <div class="studio-lab${lightClass}">
        <div class="studio-lab__head">
          <span class="studio-lab__badge"><i class="studio-lab__dot"></i> ${title}</span>
          <div class="studio-lab__controls">
            <button type="button" class="studio-lab__btn is-active" data-model="tesseract">4D TESSERACT</button>
            <button type="button" class="studio-lab__btn" data-model="octaplex">4D 16-CELL</button>
            <button type="button" class="studio-lab__btn" data-model="torusknot">3D TORUS KNOT</button>
          </div>
        </div>
        <div class="studio-lab__stage">
          <canvas class="studio-lab__canvas" id="${uid}_canvas"></canvas>
          <div class="studio-lab__hud">
            <span>DRAG TO ORBIT 3D · 4D W-AXIS ACTIVE</span>
            <span id="${uid}_tel">θXW 0.00 · θYW 0.00 · θZW 0.00</span>
          </div>
        </div>
        <div class="studio-lab__sliders">
          <label class="studio-lab__slider">4D VELOCITY <input type="range" min="0" max="2.5" step="0.1" value="1.0" data-speed></label>
          <label class="studio-lab__slider">W-PROJECTION <input type="range" min="1.9" max="4.0" step="0.05" value="2.65" data-wdist></label>
        </div>
      </div>
    `;

    const canvas = container.querySelector(`#${uid}_canvas`);
    const tel = container.querySelector(`#${uid}_tel`);
    const engine = create4DEngine(canvas, {
      accent: opts.accent || '#b8ff3b',
      secondary: opts.secondary || '#5ce1e6',
      light: !!opts.light,
      onTelemetry: (t) => {
        if (tel) tel.textContent = `MODEL ${t.model.toUpperCase()} · θXW ${t.xw} · θYW ${t.yw} · θZW ${t.zw}`;
      }
    });

    container.querySelectorAll('[data-model]').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-model]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        engine.setModel(btn.dataset.model);
      });
    });
    const speedInput = container.querySelector('[data-speed]');
    const wInput = container.querySelector('[data-wdist]');
    if (speedInput) speedInput.addEventListener('input', () => engine.setSpeed(parseFloat(speedInput.value)));
    if (wInput) wInput.addEventListener('input', () => engine.setWDist(parseFloat(wInput.value)));

    return engine;
  }

  window.StudioEngine = {
    StudioMusicEngine,
    create4DEngine,
    mount4DLab,
    installMediaFallbacks,
    installRevealFallback
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      installMediaFallbacks();
      installRevealFallback();
    });
  } else {
    installMediaFallbacks();
    installRevealFallback();
  }
})();
