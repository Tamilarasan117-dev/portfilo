/* ============================================================
   MONOLITH — app.js
   Liquid-chrome raymarcher + editorial scroll system.
   ============================================================ */
(() => {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- loader ---------------- */
  const loader = $('#loader');
  const countEl = $('#loadCount');
  const barEl = $('#loadBar');
  let loadValue = 0;
  const loadTimer = setInterval(() => {
    loadValue = Math.min(100, loadValue + Math.ceil((100 - loadValue) * 0.14) + 1);
    countEl.textContent = String(loadValue).padStart(2, '0');
    barEl.style.width = loadValue + '%';
    if (loadValue >= 100) {
      clearInterval(loadTimer);
      setTimeout(finishLoad, 220);
    }
  }, 42);

  let finished = false;
  function finishLoad() {
    if (finished) return;
    finished = true;
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    loader.classList.add('is-done');
    setTimeout(() => { loader.style.display = 'none'; }, 1200);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  setTimeout(finishLoad, 3600); // never trap the user behind the loader

  /* ---------------- WebGL chrome ---------------- */
  const canvas = $('#chrome');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });

  if (gl) {
    const vert = `
      attribute vec2 aPos;
      void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }
    `;
    const frag = `
      precision highp float;
      uniform vec2  uRes;
      uniform float uTime;
      uniform vec2  uMouse;

      float wobble(vec3 p){
        float t = uTime;
        return 0.085 * sin(3.1*p.x + t*0.62) * sin(2.7*p.y - t*0.47) * sin(3.3*p.z + t*0.53)
             + 0.040 * sin(5.7*p.y + t*0.90) * sin(4.9*p.z - t*0.70)
             + 0.018 * sin(9.1*p.x - t*1.30) * sin(8.3*p.z + t*0.40);
      }
      float map(vec3 p){
        return length(p) - (1.0 + wobble(p));
      }
      vec3 calcNormal(vec3 p){
        vec2 e = vec2(0.0018, 0.0);
        return normalize(vec3(
          map(p + e.xyy) - map(p - e.xyy),
          map(p + e.yxy) - map(p - e.yxy),
          map(p + e.yyx) - map(p - e.yyx)
        ));
      }
      vec3 env(vec3 r){
        float y = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 base = mix(vec3(0.006,0.007,0.008), vec3(0.80,0.81,0.82), pow(smoothstep(0.10, 0.92, y), 1.6));
        base *= mix(0.55, 1.0, smoothstep(-0.15, 0.55, r.y));
        float band = smoothstep(0.62, 1.0, sin(r.x*2.4 + r.y*4.2 + r.z*1.7)*0.5+0.5);
        base += band * 0.42;
        float horizon = smoothstep(0.022, 0.0, abs(r.y - 0.04));
        base += horizon * vec3(0.95, 0.96, 0.92) * 0.55;
        base *= mix(0.45, 1.0, smoothstep(-0.28, 0.02, r.y));
        float softbox = pow(max(0.0, sin(r.x*5.0 + 1.1)), 10.0) * smoothstep(-0.1, 0.7, r.y);
        base += softbox * 0.30;
        float key = pow(max(dot(normalize(r), normalize(vec3(-0.45, 0.75, 0.52))), 0.0), 14.0);
        base += key * vec3(1.0, 0.99, 0.94) * 1.15;
        float lime = pow(max(dot(normalize(r), normalize(vec3(0.85, 0.25, 0.42))), 0.0), 6.0);
        base += lime * vec3(0.78, 0.95, 0.20) * 0.55;
        float cool = pow(max(dot(normalize(r), normalize(vec3(-0.8, 0.1, -0.6))), 0.0), 8.0);
        base += cool * vec3(0.30, 0.48, 0.62) * 0.35;
        return base;
      }
      void main(){
        vec2 uv = (gl_FragCoord.xy * 2.0 - uRes.xy) / uRes.y;
        uv.x += 0.20;
        vec2 m = uMouse * 0.08;

        vec3 ro = vec3(m.x, m.y, 3.52);
        vec3 rd = normalize(vec3(uv, -1.65));

        float t = 0.0;
        float hit = 0.0;
        for (int i = 0; i < 96; i++){
          vec3 p = ro + rd * t;
          float d = map(p);
          if (d < 0.0015){ hit = 1.0; break; }
          t += d * 0.82;
          if (t > 7.0) break;
        }

        vec3 col = vec3(0.0);
        float alpha = 0.0;

        if (hit > 0.5){
          vec3 p = ro + rd * t;
          vec3 n = calcNormal(p);
          vec3 refl = reflect(rd, n);
          col = env(refl);
          float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 3.0);
          col += fres * vec3(0.70, 0.78, 0.66) * 0.36;
          float spec = pow(max(dot(refl, normalize(vec3(-0.45, 0.8, 0.55))), 0.0), 72.0);
          col += spec * 1.8;
          float rim = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 1.6);
          col += rim * vec3(0.79, 0.95, 0.29) * 0.18;
          alpha = 1.0;
        } else {
          // faint atmospheric halo so the object sits in the page
          float d = length(uv - vec2(0.16, 0.0));
          float halo = smoothstep(0.95, 0.15, d);
          alpha = halo * 0.06;
          col = vec3(0.68, 0.82, 0.35) * halo * 0.20;
        }

        gl_FragColor = vec4(col, alpha);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(sh));
      return sh;
    };

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');

    let dpr = 1, W = 1, H = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      W = Math.round(canvas.clientWidth * dpr * 0.85);
      H = Math.round(canvas.clientHeight * dpr * 0.85);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W; canvas.height = H;
        gl.viewport(0, 0, W, H);
      }
    }
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener('pointermove', (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });

    const start = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);

    function frame(now) {
      if (!visible) { requestAnimationFrame(frame); return; }
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      resize();
      gl.uniform2f(uRes, W, H);
      gl.uniform1f(uTime, reduced ? 0.0 : (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- smooth scroll + motion ---------------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6
    });
    lenis.on('scroll', () => {
      if (window.ScrollTrigger) ScrollTrigger.update();
      updateScrollPct();
    });
    window.__lenis = lenis;
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener('scroll', updateScrollPct, { passive: true });
  }

  const pctEl = $('#scrollPct');
  function updateScrollPct() {
    if (!pctEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
    pctEl.textContent = String(p).padStart(2, '0');
  }
  updateScrollPct();

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    if (!reduced) {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 26, opacity: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%' }
        });
      });

      // word-by-word manifesto
      const manifesto = $('[data-split]');
      if (manifesto) {
        splitWords(manifesto);
        gsap.fromTo(manifesto.querySelectorAll('.w'),
          { opacity: 0.12 },
          {
            opacity: 1, stagger: 0.035, ease: 'none',
            scrollTrigger: { trigger: manifesto, start: 'top 78%', end: 'bottom 62%', scrub: true }
          }
        );
      }

      // image parallax
      gsap.utils.toArray('.plate img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, {
          yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: img.closest('.plate'), start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });

      // horizontal work rail
      ScrollTrigger.matchMedia({
        '(min-width: 861px)': () => {
          const track = $('#workTrack');
          const work = $('.work');
          if (!track || !work) return;
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 32);
          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: work,
              start: 'top top',
              end: () => '+=' + (distance() + window.innerHeight * 0.4),
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1
            }
          });
        }
      });

      // timeline fill
      const fill = $('#trajFill');
      if (fill) {
        gsap.to(fill, {
          height: '100%', ease: 'none',
          scrollTrigger: { trigger: '.traj', start: 'top 70%', end: 'bottom 75%', scrub: true }
        });
      }
    }

    // anchor navigation
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -10, duration: 1.4 });
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function splitWords(root) {
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((chunk) => {
            if (!chunk.trim()) { frag.appendChild(document.createTextNode(chunk)); return; }
            const span = document.createElement('span');
            span.className = 'w';
            span.textContent = chunk;
            frag.appendChild(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(root);
  }

  /* ---------------- custom cursor ---------------- */
  const cursor = $('#cursor');
  const cursorLabel = $('#cursorLabel');
  if (cursor && matchMedia('(hover:hover)').matches) {
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();

    const setCursor = (mode, label) => {
      cursor.classList.toggle('is-view', mode === 'view');
      cursor.classList.toggle('is-mail', mode === 'mail');
      if (cursorLabel) cursorLabel.textContent = label || '';
      cursor.style.opacity = '1';
    };
    let cursorRaf = 0;
    document.addEventListener('pointermove', (e) => {
      if (cursorRaf) return;
      cursorRaf = requestAnimationFrame(() => {
        cursorRaf = 0;
        const el = e.target.closest('[data-cursor], a, button, .card');
        if (!el) { setCursor(null); return; }
        const mode = el.dataset.cursor || (el.tagName === 'A' ? 'hover' : null);
        if (mode === 'view') setCursor('view', 'VIEW CASE');
        else if (mode === 'mail') setCursor('mail', 'SAY HI');
        else setCursor(null);
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => { cursor.style.opacity = '0'; });
  }

  /* ---------------- case study ---------------- */
  const modal = $('#case');
  const fields = {
    kicker: $('#caseKicker'), title: $('#caseTitle'), copy: $('#caseCopy'),
    points: $('#casePoints'), stack: $('#caseStack')
  };
  let lastFocus = null;

  function openCase(card) {
    if (!modal) return;
    lastFocus = card;
    fields.kicker.textContent = card.dataset.kicker || '';
    fields.title.textContent = card.dataset.title || '';
    fields.copy.textContent = card.dataset.copy || '';
    fields.stack.textContent = card.dataset.stack || '';
    fields.points.innerHTML = '';
    (card.dataset.points || '').split('|').forEach((p) => {
      if (!p.trim()) return;
      const li = document.createElement('li');
      li.textContent = p;
      fields.points.appendChild(li);
    });
    modal.hidden = false;
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
    modal.querySelector('.case__close').focus();
  }

  function closeCase() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lenis) lenis.start();
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  $$('.card[data-title]').forEach((card) => {
    card.addEventListener('click', () => openCase(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(card); }
    });
  });
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target.hasAttribute('data-close')) closeCase(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase(); });
  }

  /* ---------------- clock ---------------- */
  const clock = $('#clock');
  const tickClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date()) + ' IST';
  };
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------------- generative audio ---------------- */
  const soundBtn = $('#soundBtn');
  let audio = null;

  class MonolithAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this.impulse(3.2, 2.4);
      this.reverb.connect(this.master);

      this.drone();
      this.air();
      this.bellTimer = setInterval(() => this.bell(), 7600);
    }
    impulse(seconds, decay) {
      const rate = this.ctx.sampleRate;
      const len = Math.floor(rate * seconds);
      const buf = this.ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
        }
      }
      return buf;
    }
    drone() {
      const ctx = this.ctx;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;
      filter.Q.value = 0.9;
      filter.connect(this.master);

      [55, 82.41, 110.1].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 2 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        osc.detune.value = i === 1 ? 7 : -5;
        const g = ctx.createGain();
        g.gain.value = i === 0 ? 0.20 : i === 1 ? 0.09 : 0.035;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.05 + i * 0.017;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = g.gain.value * 0.55;
        lfo.connect(lfoGain).connect(g.gain);
        osc.connect(g).connect(filter);
        osc.start();
        lfo.start();
      });

      const send = ctx.createGain();
      send.gain.value = 0.5;
      filter.connect(send).connect(this.reverb);
    }
    air() {
      const ctx = this.ctx;
      const len = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 0.6;
      const g = ctx.createGain(); g.gain.value = 0.018;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
      const lg = ctx.createGain(); lg.gain.value = 650;
      lfo.connect(lg).connect(bp.frequency);
      src.connect(bp).connect(g).connect(this.master);
      src.start(); lfo.start();
    }
    bell() {
      if (this.ctx.state !== 'running') return;
      const ctx = this.ctx;
      const notes = [659.25, 880, 987.77, 1174.66, 1318.5];
      const f = notes[Math.floor(Math.random() * notes.length)];
      const osc = ctx.createOscillator();
      osc.type = 'sine'; osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.4);
      osc.connect(g);
      g.connect(this.reverb);
      g.connect(this.master);
      osc.start(); osc.stop(ctx.currentTime + 3.5);
    }
    async on() {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0.6, this.ctx.currentTime, 1.4);
    }
    off() {
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
    }
    tick() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const ctx = this.ctx;
      const osc = ctx.createOscillator(); osc.type = 'triangle';
      osc.frequency.setValueAtTime(1800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.05);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.03, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.07);
      osc.connect(g).connect(this.master);
      osc.start(); osc.stop(ctx.currentTime + 0.08);
    }
  }

  if (soundBtn) {
    const music = window.StudioEngine ? new window.StudioEngine.StudioMusicEngine('monolith') : null;
    soundBtn.addEventListener('click', async () => {
      const on = soundBtn.getAttribute('aria-pressed') === 'true';
      if (music) {
        if (on) {
          music.stop();
          soundBtn.setAttribute('aria-pressed', 'false');
          soundBtn.querySelector('.sound__label').textContent = 'SOUND OFF';
        } else {
          music.start();
          soundBtn.setAttribute('aria-pressed', 'true');
          soundBtn.querySelector('.sound__label').textContent = 'SOUND ON';
        }
        return;
      }
      if (!audio) audio = new MonolithAudio();
      if (on) {
        audio.off();
        soundBtn.setAttribute('aria-pressed', 'false');
        soundBtn.querySelector('.sound__label').textContent = 'SOUND OFF';
      } else {
        await audio.on();
        soundBtn.setAttribute('aria-pressed', 'true');
        soundBtn.querySelector('.sound__label').textContent = 'SOUND ON';
      }
    });
    document.addEventListener('pointerover', (e) => {
      if (music && music.isPlaying && e.target.closest('a, button, .card')) music.sfx('hover');
      else if (audio && e.target.closest('a, button, .card')) audio.tick();
    });
  }

  /* Mount interactive 3D/4D Lab */
  if (window.StudioEngine) {
    window.StudioEngine.mount4DLab(document.getElementById('monolith4DLab'), {
      title: 'MONOLITH // 3D & 4D TESSERACT ENGINE',
      accent: '#c8f532',
      secondary: '#7aa2f7',
      light: false
    });
  }
})();
