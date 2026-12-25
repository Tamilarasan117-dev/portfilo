/* ============================================================
   CINEMA — leader, scroll-scrub reel, screenplay
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover)').matches;

  /* ---------------- leader ---------------- */
  const leader = $('#leader');
  const leaderNum = $('#leaderNum');
  let started = false;

  function startFilm() {
    if (started) return;
    started = true;
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    leader.classList.add('is-done');
    setTimeout(() => { leader.style.display = 'none'; }, 700);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  if (reduced) {
    setTimeout(startFilm, 300);
  } else {
    let n = 3;
    const tick = setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(tick);
        leaderNum.textContent = '1';
        setTimeout(startFilm, 520);
      } else {
        leaderNum.textContent = String(n);
      }
    }, 620);
    leader.addEventListener('click', startFilm);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') startFilm(); });
  }

  /* ---------------- timecode ---------------- */
  const tcEl = $('#hudTc');
  const t0 = Date.now();
  function pad(n, l = 2) { return String(n).padStart(l, '0'); }
  function timecode() {
    if (!tcEl) return;
    const ms = Date.now() - t0;
    const total = Math.floor(ms / 1000);
    const ff = Math.floor((ms % 1000) / (1000 / 24));
    tcEl.textContent = `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}:${pad(ff)}`;
  }
  setInterval(timecode, 41);
  timecode();

  /* footer clock */
  const endClock = $('#endClock');
  function tickClock() {
    if (!endClock) return;
    endClock.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()) + ' IST';
  }
  tickClock(); setInterval(tickClock, 1000);

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', () => window.ScrollTrigger && ScrollTrigger.update());
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------------- reel scrub ---------------- */
  const reel = $('.reel');
  const frames = $$('.frame');
  const reelBar = $('#reelBar');
  const reelCount = $('#reelCount');
  let activeFrame = -1;

  function updateReel() {
    if (!reel || !frames.length) return;
    const rect = reel.getBoundingClientRect();
    const total = reel.offsetHeight - innerHeight;
    const p = Math.max(0, Math.min(1, -rect.top / total));
    const idx = Math.min(frames.length - 1, Math.floor(p * frames.length));
    if (idx !== activeFrame) {
      activeFrame = idx;
      frames.forEach((f, i) => f.classList.toggle('is-active', i === idx));
      if (reelCount) reelCount.textContent = `${pad(idx + 1)} / ${pad(frames.length)}`;
    }
    if (reelBar) reelBar.style.transform = `scaleX(${p})`;
  }

  let rafReel = 0;
  window.addEventListener('scroll', () => {
    if (rafReel) return;
    rafReel = requestAnimationFrame(() => { rafReel = 0; updateReel(); });
  }, { passive: true });
  updateReel();

  /* ---------------- project data ---------------- */
  const projects = {
    dms: {
      kicker: 'INT. DISPATCH DESK — DAY',
      title: 'Dispatch Management System',
      copy: 'A dispatch desk rebuilt as one continuous flow — work order, packing, loading, vehicle allocation, gate processing and documentation. The register is gone. The visibility stayed.',
      beats: ['Six connected workflow stages', 'Role-based access, enforced in the database', 'Packed / loaded visibility in real time', 'Gate-pass and dispatch documentation'],
      stack: 'REACT · VITE · SUPABASE · POSTGRESQL'
    },
    epms: {
      kicker: 'INT. PROJECT OFFICE — CONTINUOUS',
      title: 'Enterprise Project Management',
      copy: 'Projects, milestones, assignments, dates and progress in one room. Built around the way a project actually slips, not the way a Gantt chart pretends it does not.',
      beats: ['Milestones and task ownership', 'Gantt-style schedule visibility', 'Role and permission management', 'Backend validation for access control'],
      stack: 'REACT · NODE.JS · SUPABASE · POSTGRESQL'
    },
    capex: {
      kicker: 'INT. FINANCE — MONDAY',
      title: 'CAPEX Tracker',
      copy: 'Capital expenditure, consolidated. Budgets, purchase requisitions, purchase orders and invoice records stop living in four spreadsheets with four different truths.',
      beats: ['Budget vs. commitment visibility', 'Purchase requisition and PO tracking', 'Invoice-linked records', 'Review-ready reporting structure'],
      stack: 'REACT · DATABASE-BACKED WORKFLOW'
    },
    kiosk: {
      kicker: 'INT. SHOP FLOOR — NIGHT SHIFT',
      title: 'Shop-floor Kiosk',
      copy: 'A workstation kiosk that puts machine status where the operator stands — including pause and resume — designed for glare, gloves, and a shift that cannot wait for a spinner.',
      beats: ['Machine operation monitoring', 'Kiosk deployment and configuration', 'Operator training and rollout', 'Issue tracking across machine workflows'],
      stack: 'KIOSK UI · INDUSTRIAL INTEGRATION · ON-SITE ROLLOUT'
    },
    ai: {
      kicker: 'INT. SERVER ROOM — 02:14',
      title: 'Local AI Agent',
      copy: 'A private assistant running on the machine, not somebody else’s cloud. Tool calling for calculations, dates and documents, embeddings for retrieval, and a memory that persists.',
      beats: ['Ollama + Llama 3.2, fully local', 'Tool calling for utilities', 'nomic-embed-text retrieval', 'Persistent conversation context'],
      stack: 'PYTHON · OLLAMA · LLAMA 3.2 · RAG'
    }
  };

  const script = $('#script');
  const s = {
    kicker: $('#scriptKicker'), title: $('#scriptTitle'), copy: $('#scriptCopy'),
    beats: $('#scriptBeats'), stack: $('#scriptStack')
  };
  let lastFocus = null;

  function openScript(key) {
    const p = projects[key];
    if (!p || !script) return;
    lastFocus = document.activeElement;
    s.kicker.textContent = p.kicker;
    s.title.textContent = p.title;
    s.copy.textContent = p.copy;
    s.stack.textContent = p.stack;
    s.beats.innerHTML = '';
    p.beats.forEach((b) => {
      const li = document.createElement('li');
      li.textContent = b;
      s.beats.appendChild(li);
    });
    script.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    script.querySelector('.script__close').focus();
    if (audio) audio.cut();
  }
  function closeScript() {
    if (!script || script.hidden) return;
    script.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  if (script) {
    script.addEventListener('click', (e) => { if (e.target.hasAttribute('data-close')) closeScript(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeScript(); });
  }
  $$('.credit').forEach((c) => c.addEventListener('click', () => openScript(c.dataset.key)));

  /* ---------------- credits hover still ---------------- */
  const strip = $('#creditStrip');
  const creditsSection = $('.credits');
  $$('.credit').forEach((c) => {
    c.addEventListener('mouseenter', () => {
      if (!strip) return;
      strip.style.backgroundImage = `url("${c.dataset.img}")`;
      strip.classList.add('is-on');
    });
    c.addEventListener('mouseleave', () => {
      if (strip) strip.classList.remove('is-on');
    });
  });
  if (creditsSection) {
    creditsSection.addEventListener('mouseleave', () => strip && strip.classList.remove('is-on'));
  }

  /* ---------------- cursor ---------------- */
  const cursor = $('#cursor');
  const cursorLabel = $('#cursorLabel');
  if (cursor && fine) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    document.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      const view = e.target.closest('.credit, .end__title');
      cursor.classList.toggle('is-view', !!view);
      if (cursorLabel) cursorLabel.textContent = view ? 'OPEN' : '';
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- reveal ---------------- */
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.credits__head h2, .credits__note, .interview__still, .qa-block, .interview__facts, .end__credits').forEach((el) => {
      gsap.from(el, {
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%' }
      });
    });
    gsap.utils.toArray('.credit').forEach((el, i) => {
      gsap.from(el, {
        y: 24, opacity: 0, duration: .8, delay: i * .05, ease: 'power2.out',
        scrollTrigger: { trigger: '.credit-list', start: 'top 88%' }
      });
    });
    gsap.from('.end__title', {
      yPercent: 25, opacity: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.end__title', start: 'top 90%' }
    });
    gsap.from('.end__foot', {
      y: 20, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.end__credits', start: 'top 95%' }
    });
  }

  /* ---------------- audio ---------------- */
  let audio = null;
  const soundBtn = $('#soundBtn');

  class FilmAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      this.drone();
      this.projector();
      this.clickTimer = setInterval(() => this.click(), 680);
    }
    drone() {
      const ctx = this.ctx;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 200; lp.Q.value = .8;
      lp.connect(this.master);
      [55, 82.41, 110].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine'; o.frequency.value = f; o.detune.value = i * 4 - 4;
        const g = ctx.createGain(); g.gain.value = i === 0 ? .07 : .025;
        const lfo = ctx.createOscillator(); lfo.frequency.value = .06 + i * .02;
        const lg = ctx.createGain(); lg.gain.value = g.gain.value * .5;
        lfo.connect(lg).connect(g.gain);
        o.connect(g).connect(lp);
        o.start(); lfo.start();
      });
    }
    projector() {
      const ctx = this.ctx;
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340; bp.Q.value = .8;
      const g = ctx.createGain(); g.gain.value = .022;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 24;
      const lg = ctx.createGain(); lg.gain.value = .012;
      lfo.connect(lg).connect(g.gain);
      src.connect(bp).connect(g).connect(this.master);
      src.start(); lfo.start();
    }
    click() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      const len = Math.floor(ctx.sampleRate * .03);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      src.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.value = .05;
      src.connect(bp).connect(g).connect(this.master);
      src.start(t);
    }
    cut() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const o = this.ctx.createOscillator();
      o.type = 'square';
      o.frequency.setValueAtTime(120, this.ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + .08);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(.03, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, this.ctx.currentTime + .1);
      o.connect(g).connect(this.master);
      o.start(); o.stop(this.ctx.currentTime + .12);
    }
    async on() {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.master.gain.setTargetAtTime(.6, this.ctx.currentTime, 1);
    }
    off() { this.master.gain.setTargetAtTime(0, this.ctx.currentTime, .4); }
  }

  const music = window.StudioEngine ? new window.StudioEngine.StudioMusicEngine('cinema') : null;

  soundBtn.addEventListener('click', async () => {
    if (music) {
      const playing = music.toggle();
      soundBtn.setAttribute('aria-pressed', String(playing));
      soundBtn.textContent = playing ? 'SOUND ON' : 'SOUND OFF';
      return;
    }
    if (!audio) audio = new FilmAudio();
    const on = soundBtn.getAttribute('aria-pressed') === 'true';
    if (on) {
      audio.off();
      soundBtn.setAttribute('aria-pressed', 'false');
      soundBtn.textContent = 'SOUND OFF';
    } else {
      await audio.on();
      soundBtn.setAttribute('aria-pressed', 'true');
      soundBtn.textContent = 'SOUND ON';
    }
  });

  if (window.StudioEngine) {
    window.StudioEngine.mount4DLab(document.getElementById('cinema4DLab'), {
      title: 'T.A. PICTURES // 4D HYPERCUBE PROJECTION',
      accent: '#e10600',
      secondary: '#f0e9dd',
      light: false
    });
  }
})();
