/* ============================================================
   TAMIL://OS — window manager, boot, palette, audio
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isMobile = () => window.innerWidth <= 860;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- boot ---------------- */
  const boot = $('#boot');
  const log = $('#bootLog');
  const bar = $('#bootBar');
  let booted = false;

  const lines = [
    'TAMIL-OS BIOS v2.0.26 — CHENNAI SYSTEMS GROUP',
    'Copyright (c) 2026 Tamil Arasan. All rights reserved.',
    '',
    'CPU ......... HUMAN / 8-CORE CURIOSITY',
    'MEMORY ...... 32 GB (31 GB USED BY BROWSER TABS)',
    'CHECKING /DEV/REACT ......... OK',
    'CHECKING /DEV/TYPESCRIPT .... OK',
    'CHECKING /DEV/POSTGRES ...... OK',
    'CHECKING /DEV/FACTORY ....... OK',
    '',
    'MOUNTING /skills ............ 21 MODULES',
    'MOUNTING /work .............. 5 SYSTEMS',
    'MOUNTING /coffee ............ CRITICAL',
    'MOUNTING /rizz .............. <b>ENOUGH</b>',
    '',
    'STARTING TAMIL-OS ...',
    '> a portfolio that boots.',
  ];

  let progress = 0;
  const progressTimer = setInterval(() => {
    progress = Math.min(96, progress + Math.random() * 7);
    bar.style.width = progress + '%';
  }, 140);

  let lineIndex = 0;
  function typeLine() {
    if (booted) return;
    if (lineIndex >= lines.length) {
      bar.style.width = '100%';
      setTimeout(finishBoot, 500);
      return;
    }
    const p = document.createElement('div');
    p.innerHTML = lines[lineIndex] || '&nbsp;';
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    lineIndex++;
    setTimeout(typeLine, lines[lineIndex - 1] === '' ? 80 : 105 + Math.random() * 90);
  }

  function finishBoot() {
    if (booted) return;
    booted = true;
    clearInterval(progressTimer);
    bar.style.width = '100%';
    boot.classList.add('is-done');
    document.body.classList.add('booted');
    $('#screen').setAttribute('aria-hidden', 'false');
    setTimeout(() => { openWindow('about'); }, 620);
    if (audio && soundBtn.getAttribute('aria-pressed') === 'true') audio.chime();
    setTimeout(() => boot.remove(), 900);
  }

  setTimeout(finishBoot, reduced ? 400 : 7200);
  $('#skipBoot').addEventListener('click', finishBoot);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !booted) finishBoot(); });
  if (!reduced) setTimeout(typeLine, 400);
  else { log.textContent = lines.join('\n'); }

  /* ---------------- windows ---------------- */
  let zTop = 10;
  const chips = new Map();

  function openWindow(id) {
    const win = document.getElementById('win-' + id);
    if (!win) return;
    win.hidden = false;
    win.classList.add('is-open');
    win.style.zIndex = ++zTop;
    if (!win.style.left && !isMobile()) {
      const offsets = { about: [18, 10], work: [28, 8], skills: [34, 14], timeline: [24, 18], contact: [38, 22], player: [42, 16], project: [32, 12] };
      const [x, y] = offsets[id] || [30, 12];
      win.style.left = x + '%';
      win.style.top = y + '%';
    }
    addChip(id, win);
    if (isMobile()) setTimeout(() => win.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  function closeWindow(id, win) {
    win = win || document.getElementById('win-' + id);
    if (!win) return;
    win.hidden = true;
    win.classList.remove('is-open', 'is-max');
    removeChip(id);
  }

  function addChip(id, win) {
    if (chips.has(id)) return;
    const chip = document.createElement('button');
    chip.className = 'task-chip';
    chip.type = 'button';
    chip.textContent = (win.dataset.title || id).replace('.TXT', '').replace('.EXE', '');
    chip.addEventListener('click', () => {
      if (!win.hidden) { win.hidden = true; chip.classList.remove('is-active'); }
      else { win.hidden = false; win.style.zIndex = ++zTop; chip.classList.add('is-active'); }
    });
    $('#taskbarApps').appendChild(chip);
    chips.set(id, chip);
  }
  function removeChip(id) {
    const chip = chips.get(id);
    if (chip) { chip.remove(); chips.delete(id); }
  }

  $$('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => openWindow(btn.dataset.open));
  });

  $$('.window').forEach((win) => {
    const id = win.id.replace('win-', '');
    win.addEventListener('pointerdown', () => { win.style.zIndex = ++zTop; });
    const close = win.querySelector('[data-close]');
    const min = win.querySelector('[data-min]');
    const max = win.querySelector('[data-max]');
    if (close) close.addEventListener('click', (e) => { e.stopPropagation(); closeWindow(id, win); });
    if (min) min.addEventListener('click', (e) => {
      e.stopPropagation();
      win.hidden = true;
      const chip = chips.get(id);
      if (chip) chip.classList.remove('is-active');
    });
    if (max) max.addEventListener('click', (e) => {
      e.stopPropagation();
      win.classList.toggle('is-max');
    });

    /* drag */
    const barEl = win.querySelector('.window__bar');
    if (!barEl) return;
    let drag = null;
    barEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || isMobile() || win.classList.contains('is-max')) return;
      drag = { x: e.clientX, y: e.clientY, left: win.offsetLeft, top: win.offsetTop };
      barEl.setPointerCapture(e.pointerId);
      win.style.zIndex = ++zTop;
    });
    barEl.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const stage = $('#stage').getBoundingClientRect();
      let left = drag.left + (e.clientX - drag.x);
      let top = drag.top + (e.clientY - drag.y);
      left = Math.max(-win.offsetWidth + 120, Math.min(stage.width - 120, left));
      top = Math.max(0, Math.min(stage.height - 46, top));
      win.style.left = left + 'px';
      win.style.top = top + 'px';
    });
    const endDrag = () => { drag = null; };
    barEl.addEventListener('pointerup', endDrag);
    barEl.addEventListener('pointercancel', endDrag);
  });

  /* ---------------- projects ---------------- */
  const projects = {
    dms: {
      title: 'Dispatch Management System', kicker: 'CASE 01 — LOGISTICS',
      copy: 'A dispatch desk that used to live in registers and phone calls, rebuilt as one continuous flow: work order, packing, loading, vehicle allocation, gate processing and documentation.',
      points: ['Six connected workflow stages', 'Role-based access with database policies', 'Real-time packed / loaded visibility', 'Gate-pass and dispatch documentation'],
      stack: 'React · Vite · Supabase · PostgreSQL'
    },
    epms: {
      title: 'Enterprise Project Management', kicker: 'CASE 02 — OPERATIONS',
      copy: 'Projects, milestones, assignments, planned dates and progress in one room — built around the way work actually slips, not the way a chart pretends it does not.',
      points: ['Milestones and task ownership', 'Gantt-style schedule visibility', 'Role and permission management', 'Backend validation for access control'],
      stack: 'React · Node.js · Supabase · PostgreSQL'
    },
    capex: {
      title: 'CAPEX Tracker', kicker: 'CASE 03 — FINANCE',
      copy: 'Capital expenditure consolidated. Budgets, purchase requisitions, purchase orders and invoice records stop living in four spreadsheets with four different truths.',
      points: ['Budget vs. commitment visibility', 'Purchase requisition and PO tracking', 'Invoice-linked records', 'Review-ready reporting structure'],
      stack: 'React · Database-backed workflow'
    },
    kiosk: {
      title: 'Shop-floor Kiosk', kicker: 'CASE 04 — INDUSTRIAL',
      copy: 'A workstation kiosk that puts machine status where the operator stands — including pause and resume — designed for glare, gloves, and a shift that cannot wait for a spinner.',
      points: ['Machine operation monitoring', 'Kiosk deployment and configuration', 'Operator training and rollout', 'Issue tracking across workflows'],
      stack: 'Kiosk UI · Industrial integration · On-site rollout'
    },
    ai: {
      title: 'Local AI Agent', kicker: 'CASE 05 — EXPERIMENTS',
      copy: 'A private assistant running on the machine, not somebody else’s cloud. Tool calling for calculations, dates and documents, embeddings for retrieval, and a memory that persists.',
      points: ['Ollama + Llama 3.2, fully local', 'Tool calling for utilities', 'nomic-embed-text retrieval', 'Persistent conversation context'],
      stack: 'Python · Ollama · Llama 3.2 · RAG'
    }
  };

  $$('.file').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = projects[btn.dataset.project];
      if (!p) return;
      $('#projTitle').textContent = p.title.toUpperCase();
      $('#projBody').innerHTML = `
        <div class="proj">
          <p class="proj__kicker">${p.kicker}</p>
          <h2>${p.title}</h2>
          <p class="proj__copy">${p.copy}</p>
          <ul class="proj__list">${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>
          <p class="proj__stack">${p.stack}</p>
          <a class="proj__cta" href="mailto:tamil636@gmail.com">ASK ME ABOUT IT ↗</a>
        </div>`;
      openWindow('project');
      const win = $('#win-project');
      win.style.left = isMobile() ? '' : '34%';
      win.style.top = isMobile() ? '' : '18%';
    });
  });

  /* ---------------- menu buttons ---------------- */
  $$('.menu-item').forEach((m) => {
    m.addEventListener('click', () => {
      const which = m.dataset.menu;
      if (which === 'file') openWindow('about');
      if (which === 'go') openWindow('work');
      if (which === 'help') openPalette();
    });
  });

  /* ---------------- clock ---------------- */
  function tick() {
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    $('#osClock').textContent = t + ' IST';
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- command palette ---------------- */
  const palette = $('#palette');
  const input = $('#paletteInput');
  const list = $('#paletteList');
  let active = 0;

  const commands = [
    { label: 'Open About', hint: 'about', run: () => openWindow('about') },
    { label: 'Open Work', hint: 'work', run: () => openWindow('work') },
    { label: 'Open Skills', hint: 'skills', run: () => openWindow('skills') },
    { label: 'Open Timeline', hint: 'timeline', run: () => openWindow('timeline') },
    { label: 'Open Contact', hint: 'contact', run: () => openWindow('contact') },
    { label: 'Open Music Player', hint: 'player', run: () => openWindow('player') },
    { label: 'Toggle Sound', hint: 'audio', run: () => toggleSound() },
    { label: 'Send Email', hint: 'mailto', run: () => { location.href = 'mailto:tamil636@gmail.com'; } },
    { label: 'Open GitHub', hint: 'external', run: () => window.open('https://github.com/Tamilarasan117-dev', '_blank') },
    { label: 'Open LinkedIn', hint: 'external', run: () => window.open('https://linkedin.com/in/tamil-arasan-9b2418258', '_blank') },
    { label: 'Close All Windows', hint: 'cleanup', run: () => { $$('.window').forEach((w) => { w.hidden = true; w.classList.remove('is-open'); }); chips.forEach((c) => c.remove()); chips.clear(); } },
    { label: 'Shut Down', hint: 'reboot', run: () => location.reload() },
  ];

  function render(filter = '') {
    const q = filter.toLowerCase();
    const rows = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q));
    list.innerHTML = '';
    rows.forEach((c, i) => {
      const li = document.createElement('li');
      li.innerHTML = `<b>${c.label}</b><span>${c.hint}</span>`;
      li.className = i === 0 ? 'is-active' : '';
      li.addEventListener('click', () => { closePalette(); c.run(); });
      list.appendChild(li);
    });
    active = 0;
    list.dataset.count = rows.length;
  }

  function openPalette() {
    palette.hidden = false;
    input.value = '';
    render();
    setTimeout(() => input.focus(), 30);
  }
  function closePalette() { palette.hidden = true; }

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (e) => {
    const items = $$('#paletteList li');
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = (active + 1) % items.length;
      items.forEach((li, i) => li.classList.toggle('is-active', i === active));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active - 1 + items.length) % items.length;
      items.forEach((li, i) => li.classList.toggle('is-active', i === active));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const label = items[active].querySelector('b').textContent;
      const cmd = commands.find((c) => c.label === label);
      closePalette();
      if (cmd) cmd.run();
    }
  });
  palette.addEventListener('click', (e) => { if (e.target === palette) closePalette(); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.hidden ? openPalette() : closePalette();
    }
    if (e.key === 'Escape') closePalette();
  });

  /* ---------------- audio ---------------- */
  let audio = null;
  const soundBtn = $('#soundBtn');
  const playBtn = $('#playBtn');
  const player = $('.player');

  class OsAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      this.delay = this.ctx.createDelay(1.2);
      this.delay.delayTime.value = 0.42;
      this.fb = this.ctx.createGain();
      this.fb.gain.value = 0.32;
      this.delay.connect(this.fb).connect(this.delay);
      this.delay.connect(this.master);

      this.hum();
      this.ambient = false;
      this.chordIndex = 0;
    }
    hum() {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      osc.type = 'sine'; osc.frequency.value = 60;
      const g = ctx.createGain(); g.gain.value = 0.05;
      osc.connect(g).connect(this.master);
      osc.start();

      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.4;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      const ng = ctx.createGain(); ng.gain.value = 0.02;
      src.connect(lp).connect(ng).connect(this.master);
      src.start();
    }
    click() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1500 + Math.random() * 300, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.02, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      osc.connect(g).connect(this.master);
      osc.start(t); osc.stop(t + 0.04);
    }
    chime() {
      const ctx = this.ctx;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine'; o.frequency.value = f;
        const g = ctx.createGain();
        const t = ctx.currentTime + i * 0.11;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.055, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
        o.connect(g); g.connect(this.delay); g.connect(this.master);
        o.start(t); o.stop(t + 1.5);
      });
    }
    startAmbient() {
      if (this.ambient) return;
      this.ambient = true;
      this.chordIndex = 0;
      const playChord = () => {
        if (!this.ambient) return;
        const ctx = this.ctx;
        const chords = [
          [130.81, 164.81, 196.00, 246.94],
          [110.00, 130.81, 164.81, 196.00],
          [87.31, 130.81, 174.61, 220.00],
          [98.00, 146.83, 196.00, 246.94]
        ];
        const chord = chords[this.chordIndex % chords.length];
        this.chordIndex++;
        chord.forEach((f, i) => {
          const o = ctx.createOscillator();
          o.type = i === 0 ? 'triangle' : 'sine';
          o.frequency.value = f;
          o.detune.value = (Math.random() - 0.5) * 8;
          const g = ctx.createGain();
          const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
          g.gain.setValueAtTime(0, ctx.currentTime);
          g.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.8);
          g.gain.setValueAtTime(0.012, ctx.currentTime + 3.4);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 5.2);
          o.connect(g).connect(lp).connect(this.master);
          o.start();
          o.stop(ctx.currentTime + 5.4);
        });
        setTimeout(playChord, 4400);
      };
      playChord();
    }
    stopAmbient() { this.ambient = false; }
    async on() {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.master.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.6);
    }
    off() { this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4); }
  }

  const music = window.StudioEngine ? new window.StudioEngine.StudioMusicEngine('os') : null;

  async function toggleSound() {
    if (music) {
      const playing = music.toggle();
      soundBtn.setAttribute('aria-pressed', String(playing));
      player.classList.toggle('is-playing', playing);
      playBtn.textContent = playing ? '❚❚ PAUSE AMBIENT' : '▶ PLAY AMBIENT';
      return;
    }
    if (!audio) audio = new OsAudio();
    const on = soundBtn.getAttribute('aria-pressed') === 'true';
    if (on) {
      audio.off(); audio.stopAmbient();
      soundBtn.setAttribute('aria-pressed', 'false');
      player.classList.remove('is-playing');
      playBtn.textContent = '▶ PLAY AMBIENT';
    } else {
      await audio.on();
      audio.chime();
      soundBtn.setAttribute('aria-pressed', 'true');
    }
  }

  soundBtn.addEventListener('click', toggleSound);

  playBtn.addEventListener('click', toggleSound);

  document.addEventListener('pointerover', (e) => {
    if (music && music.isPlaying && e.target.closest('button, a, .file, .icon')) music.sfx('hover');
    else if (audio && e.target.closest('button, a, .file, .icon')) audio.click();
  });

  if (window.StudioEngine) {
    window.StudioEngine.mount4DLab(document.getElementById('os4DLab'), {
      title: 'TAMIL://OS — 4D HYPERCUBE KERNEL',
      accent: '#5ce1e6',
      secondary: '#b8ff3b',
      light: false
    });
  }

  /* ---------------- cursor trail ---------------- */
  if (!isMobile() && matchMedia('(hover:hover)').matches) {
    const dots = [];
    for (let i = 0; i < 5; i++) {
      const d = document.createElement('div');
      d.className = 'cursor-square';
      d.style.opacity = String(0.55 - i * 0.1);
      document.body.appendChild(d);
      dots.push({ el: d, x: innerWidth / 2, y: innerHeight / 2 });
    }
    let mx = innerWidth / 2, my = innerHeight / 2;
    document.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function trail() {
      dots.forEach((dot, i) => {
        const f = 0.35 - i * 0.05;
        dot.x += (mx - dot.x) * f;
        dot.y += (my - dot.y) * f;
        dot.el.style.transform = `translate(${dot.x}px, ${dot.y}px) translate(-50%,-50%)`;
      });
      requestAnimationFrame(trail);
    })();
  }
})();
