/* ============================================================
   PLAYGROUND — draggable tiles, pastel physics, soft noise
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover)').matches;
  const mobile = () => window.innerWidth <= 860;

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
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
      if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.3 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------------- tiles ---------------- */
  const tilesWrap = $('#tiles');
  const tiles = $$('.tile');
  let z = 10;

  function layoutTiles() {
    if (mobile() || !tilesWrap) return;
    const W = tilesWrap.clientWidth;
    const H = tilesWrap.clientHeight;
    tiles.forEach((tile) => {
      const x = parseFloat(tile.dataset.x || '50');
      const y = parseFloat(tile.dataset.y || '50');
      const w = parseFloat(tile.dataset.w || '160');
      tile.style.width = w + 'px';
      tile.style.left = Math.round((W * x) / 100) + 'px';
      tile.style.top = Math.round((H * y) / 100) + 'px';
      tile.style.rotate = (tile.dataset.r || '0') + 'deg';
      tile.dataset.placed = '1';
    });
  }

  layoutTiles();
  let resizeT;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!mobile()) {
        tiles.forEach((t) => { t.style.left = ''; t.style.top = ''; });
        layoutTiles();
      }
    }, 200);
  });

  function dragTile(tile) {
    let start = null;
    let moved = 0;

    tile.addEventListener('pointerdown', (e) => {
      if (mobile() || !fine) return;
      if (e.button !== 0) return;
      const rect = tile.getBoundingClientRect();
      const wrapRect = tilesWrap.getBoundingClientRect();
      start = {
        px: e.clientX,
        py: e.clientY,
        left: rect.left - wrapRect.left,
        top: rect.top - wrapRect.top
      };
      moved = 0;
      tile.style.zIndex = ++z;
      tile.classList.add('is-drag');
      tile.setPointerCapture(e.pointerId);
      if (audio) audio.pop();
    });

    tile.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.px;
      const dy = e.clientY - start.py;
      moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      const W = tilesWrap.clientWidth;
      const H = tilesWrap.clientHeight;
      const w = tile.offsetWidth;
      const h = tile.offsetHeight;
      let left = start.left + dx;
      let top = start.top + dy;
      left = Math.max(-w * 0.4, Math.min(W - w * 0.6, left));
      top = Math.max(-h * 0.4, Math.min(H - h * 0.6, top));
      tile.style.left = left + 'px';
      tile.style.top = top + 'px';
    });

    const end = () => {
      if (!start) return;
      start = null;
      tile.classList.remove('is-drag');
      tile.style.zIndex = ++z;
    };
    tile.addEventListener('pointerup', end);
    tile.addEventListener('pointercancel', end);

    tile.addEventListener('click', (e) => {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); return; }
      if (tile.dataset.project) openCase(tile.dataset.project);
    });
  }
  tiles.forEach(dragTile);

  /* ---------------- cursor ---------------- */
  const cursor = $('#cursor');
  if (cursor && fine) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    document.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      const overTile = e.target.closest('.tile');
      const overCard = e.target.closest('.pcard');
      const overLink = e.target.closest('a, button');
      cursor.classList.add('is-on');
      cursor.classList.toggle('is-link', !!overLink && !overTile);
      cursor.textContent = overTile ? 'drag' : overCard ? 'open' : overLink ? 'click' : '✳';
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- projects ---------------- */
  const projects = {
    dms: {
      kicker: 'CASE 01 — LOGISTICS',
      title: 'Dispatch Management System',
      copy: 'A dispatch desk rebuilt as one continuous flow — work order, packing, loading, vehicle allocation, gate processing and documentation. The register is gone. The visibility stayed.',
      points: ['Six connected workflow stages', 'Role-based access with database policies', 'Real-time packed / loaded visibility', 'Gate-pass and dispatch documentation'],
      stack: 'React · Vite · Supabase · PostgreSQL'
    },
    epms: {
      kicker: 'CASE 02 — OPERATIONS',
      title: 'Enterprise Project Management',
      copy: 'Projects, milestones, assignments, dates and progress in one room. Built around the way a project actually slips, not the way a Gantt chart pretends it does not.',
      points: ['Milestones and task ownership', 'Gantt-style schedule visibility', 'Role and permission management', 'Backend validation for access control'],
      stack: 'React · Node.js · Supabase · PostgreSQL'
    },
    capex: {
      kicker: 'CASE 03 — FINANCE',
      title: 'CAPEX Tracker',
      copy: 'Capital expenditure consolidated. Budgets, purchase requisitions, purchase orders and invoices stop living in four spreadsheets with four different truths.',
      points: ['Budget vs. commitment visibility', 'Purchase requisition and PO tracking', 'Invoice-linked records', 'Review-ready reporting structure'],
      stack: 'React · Database-backed workflow'
    },
    kiosk: {
      kicker: 'CASE 04 — INDUSTRIAL',
      title: 'Shop-floor Kiosk',
      copy: 'A workstation kiosk that puts machine status where the operator stands — including pause and resume — designed for glare, gloves, and a shift that cannot wait for a spinner.',
      points: ['Machine operation monitoring', 'Kiosk deployment and configuration', 'Operator training and rollout', 'Issue tracking across machine workflows'],
      stack: 'Kiosk UI · Industrial integration · On-site rollout'
    },
    ai: {
      kicker: 'CASE 05 — EXPERIMENTS',
      title: 'Local AI Agent',
      copy: 'A private assistant running on the machine, not somebody else’s cloud. Tool calling for calculations, dates and documents, embeddings for retrieval, and a memory that persists.',
      points: ['Ollama + Llama 3.2, fully local', 'Tool calling for utilities', 'nomic-embed-text retrieval', 'Persistent conversation context'],
      stack: 'Python · Ollama · Llama 3.2 · RAG'
    }
  };

  const modal = $('#case');
  const f = {
    kicker: $('#caseKicker'), title: $('#caseTitle'), copy: $('#caseCopy'),
    points: $('#casePoints'), stack: $('#caseStack')
  };
  let lastFocus = null;

  function openCase(key) {
    const p = projects[key];
    if (!p || !modal) return;
    lastFocus = document.activeElement;
    f.kicker.textContent = p.kicker;
    f.title.textContent = p.title;
    f.copy.textContent = p.copy;
    f.stack.textContent = p.stack;
    f.points.innerHTML = '';
    p.points.forEach((x) => {
      const li = document.createElement('li');
      li.textContent = x;
      f.points.appendChild(li);
    });
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    modal.querySelector('.case__close').focus();
    if (audio) audio.pop();
  }
  function closeCase() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target.hasAttribute('data-close')) closeCase(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase(); });
  }
  $$('.pcard').forEach((card) => {
    card.addEventListener('click', () => openCase(card.dataset.project));
  });

  /* ---------------- reveal ---------------- */
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    const groups = [
      ['.work__head h2', 0],
      ['.pcard', 0.06],
      ['.about__main h2', 0],
      ['.about__copy', 0.1],
      ['.belt__item', 0.05],
      ['.contact__big', 0]
    ];
    groups.forEach(([sel, stagger]) => {
      gsap.utils.toArray(sel).forEach((el, i) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          rotate: 1.5,
          duration: 0.85,
          delay: i * stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%' }
        });
      });
    });
    gsap.to('.blob--1', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.board', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.blob--2', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.board', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------------- audio ---------------- */
  let audio = null;
  const soundBtn = $('#soundBtn');

  class PlayAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      this.delay = this.ctx.createDelay(1);
      this.delay.delayTime.value = 0.28;
      this.fb = this.ctx.createGain();
      this.fb.gain.value = 0.28;
      this.delay.connect(this.fb).connect(this.delay);
      this.delay.connect(this.master);

      this.ambient();
    }
    ambient() {
      const ctx = this.ctx;
      const notes = [261.63, 329.63, 392.0, 523.25, 440.0, 587.33];
      let step = 0;
      const tickLoop = () => {
        if (this.ctx.state === 'running') {
          const f = notes[step % notes.length];
          const o = ctx.createOscillator();
          o.type = 'triangle';
          o.frequency.value = f;
          const g = ctx.createGain();
          const t = ctx.currentTime;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.022, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
          o.connect(g);
          g.connect(this.delay);
          g.connect(this.master);
          o.start(t); o.stop(t + 1.7);

          if (step % 4 === 0) {
            const bass = ctx.createOscillator();
            bass.type = 'sine';
            bass.frequency.value = step % 8 === 0 ? 130.81 : 98.0;
            const bg = ctx.createGain();
            bg.gain.setValueAtTime(0.035, t);
            bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
            bass.connect(bg).connect(this.master);
            bass.start(t); bass.stop(t + 2);
          }
          step++;
        }
        setTimeout(tickLoop, 620);
      };
      tickLoop();
    }
    pop() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(240, t + 0.09);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + 0.18);
    }
    async on() {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.master.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.8);
    }
    off() { this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3); }
  }

  const music = window.StudioEngine ? new window.StudioEngine.StudioMusicEngine('playground') : null;

  soundBtn.addEventListener('click', async () => {
    if (music) {
      const playing = music.toggle();
      soundBtn.setAttribute('aria-pressed', String(playing));
      soundBtn.innerHTML = playing ? '<span>♪</span> sound on' : '<span>♪</span> sound off';
      return;
    }
    if (!audio) audio = new PlayAudio();
    const on = soundBtn.getAttribute('aria-pressed') === 'true';
    if (on) {
      audio.off();
      soundBtn.setAttribute('aria-pressed', 'false');
      soundBtn.innerHTML = '<span>♪</span> sound off';
    } else {
      await audio.on();
      soundBtn.setAttribute('aria-pressed', 'true');
      soundBtn.innerHTML = '<span>♪</span> sound on';
    }
  });

  if (window.StudioEngine) {
    window.StudioEngine.mount4DLab(document.getElementById('playground4DLab'), {
      title: 'PLAYGROUND // INTERACTIVE 3D & 4D TESSERACT',
      accent: '#6c47ff',
      secondary: '#ff5d47',
      light: true
    });
  }

  /* ---------------- idle nudge ---------------- */
  if (!mobile() && !reduced) {
    setTimeout(() => {
      const hint = $('.board__hint');
      if (hint) {
        hint.animate(
          [{ transform: 'rotate(0)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0)' }],
          { duration: 700, iterations: 2 }
        );
      }
    }, 3200);
  }
})();
