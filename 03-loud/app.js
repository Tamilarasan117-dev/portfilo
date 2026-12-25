/* ============================================================
   LOUD — app.js
   ============================================================ */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover)').matches;

  /* loader */
  const loader = $('#loader');
  function ready() {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    loader.classList.add('is-done');
    setTimeout(() => { loader.style.display = 'none'; }, 1100);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  setTimeout(ready, reduced ? 200 : 1250);

  /* who word */
  const who = $('#who');
  const roles = ['RECRUITER', 'FOUNDER', 'FUTURE TEAMMATE', 'HIRING MANAGER', 'CO-FOUNDER?'];
  let roleI = 0;
  setInterval(() => {
    if (!who) return;
    roleI = (roleI + 1) % roles.length;
    who.textContent = roles[roleI];
  }, 2400);

  /* smooth scroll */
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
      if (lenis) lenis.scrollTo(target, { offset: -54, duration: 1.2 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* gsap */
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.from(el, { y: 24, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%' } });
    });

    gsap.utils.toArray('.statement__big > span').forEach((el, i) => {
      gsap.from(el, {
        y: 40, opacity: 0, duration: .8, delay: i * .04, ease: 'power3.out',
        scrollTrigger: { trigger: '.statement__big', start: 'top 85%' }
      });
    });

    gsap.utils.toArray('.row').forEach((row) => {
      gsap.from(row, {
        y: 30, opacity: 0, duration: .7, ease: 'power2.out',
        scrollTrigger: { trigger: row, start: 'top 95%' }
      });
    });

    gsap.utils.toArray('.sticker').forEach((s, i) => {
      gsap.from(s, {
        scale: .6, rotation: 8, opacity: 0, duration: .5, delay: (i % 6) * .04,
        ease: 'back.out(1.7)', scrollTrigger: { trigger: '.stickers', start: 'top 88%' }
      });
    });

    gsap.utils.toArray('.qa').forEach((qa) => {
      gsap.from(qa, { y: 20, opacity: 0, duration: .6, scrollTrigger: { trigger: qa, start: 'top 96%' } });
    });

    gsap.from('.contact__big span', {
      yPercent: 60, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact__big', start: 'top 88%' }
    });
  }

  /* work preview */
  const preview = $('#preview');
  const previewImg = $('#previewImg');
  let px = innerWidth / 2, py = innerHeight / 2, tx = px, ty = py, previewOn = false;

  if (fine) {
    $$('.row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        if (!preview) return;
        previewImg.src = row.dataset.img;
        preview.classList.add('is-on');
        previewOn = true;
      });
      row.addEventListener('mouseleave', () => {
        preview.classList.remove('is-on');
        previewOn = false;
      });
    });
    document.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      px += (tx - px) * .14;
      py += (ty - py) * .14;
      if (preview) preview.style.left = px + 'px';
      if (preview) preview.style.top = py + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* cursor */
  const cursor = $('#cursor');
  if (cursor && fine) {
    let cx = px, cy = py;
    document.addEventListener('pointermove', (e) => {
      cx = e.clientX; cy = e.clientY;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      cursor.classList.toggle('is-link', !!e.target.closest('a, button, summary, .row, .sticker'));
    }, { passive: true });
  }

  /* case modal */
  const modal = $('#case');
  const f = {
    kicker: $('#caseKicker'), title: $('#caseTitle'), copy: $('#caseCopy'),
    points: $('#casePoints'), stack: $('#caseStack')
  };
  let lastFocus = null;

  function openCase(row) {
    lastFocus = row;
    f.kicker.textContent = row.dataset.kicker;
    f.title.textContent = row.dataset.title;
    f.copy.textContent = row.dataset.copy;
    f.stack.textContent = row.dataset.stack;
    f.points.innerHTML = '';
    row.dataset.points.split('|').forEach((p) => {
      const li = document.createElement('li');
      li.textContent = p;
      f.points.appendChild(li);
    });
    modal.hidden = false;
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
    modal.querySelector('.case__close').focus();
    if (audio) audio.thud();
  }
  function closeCase() {
    if (modal.hidden) return;
    modal.hidden = true;
    if (lenis) lenis.start();
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  $$('.row').forEach((row) => {
    row.addEventListener('click', () => openCase(row));
  });
  modal.addEventListener('click', (e) => { if (e.target.hasAttribute('data-close')) closeCase(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCase(); });

  /* audio */
  let audio = null;
  const soundBtn = $('#soundBtn');
  const soundLabel = $('#soundLabel');

  class LoudAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
      this.vinyl();
      this.loop();
    }
    vinyl() {
      const ctx = this.ctx;
      const len = ctx.sampleRate * 3;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * .25;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
      const g = ctx.createGain(); g.gain.value = .018;
      src.connect(hp).connect(lp).connect(g).connect(this.master);
      src.start();
    }
    loop() {
      const ctx = this.ctx;
      const chords = [
        [130.81, 164.81, 196.00, 246.94],
        [98.00, 146.83, 196.00, 246.94],
        [110.00, 164.81, 220.00, 261.63],
        [87.31, 130.81, 174.61, 220.00]
      ];
      let i = 0;
      const play = () => {
        if (this.ctx.state !== 'running') return;
        const chord = chords[i++ % chords.length];
        chord.forEach((freq, n) => {
          const o = ctx.createOscillator();
          o.type = n === 0 ? 'triangle' : 'sine';
          o.frequency.value = freq;
          const g = ctx.createGain();
          const filt = ctx.createBiquadFilter();
          filt.type = 'lowpass'; filt.frequency.value = 1200;
          const t = ctx.currentTime;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(n === 0 ? .020 : .012, t + .03);
          g.gain.exponentialRampToValueAtTime(.0001, t + 3.4);
          o.connect(g).connect(filt).connect(this.master);
          o.start(t); o.stop(t + 3.5);
        });
        // kick-ish thump
        const k = ctx.createOscillator();
        k.type = 'sine';
        k.frequency.setValueAtTime(90, ctx.currentTime);
        k.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + .18);
        const kg = ctx.createGain();
        kg.gain.setValueAtTime(.045, ctx.currentTime);
        kg.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .22);
        k.connect(kg).connect(this.master);
        k.start(); k.stop(ctx.currentTime + .24);
        setTimeout(play, 2800);
      };
      play();
    }
    thud() {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(120, this.ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + .16);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(.05, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, this.ctx.currentTime + .2);
      o.connect(g).connect(this.master);
      o.start(); o.stop(this.ctx.currentTime + .22);
    }
    async on() {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.master.gain.setTargetAtTime(.5, this.ctx.currentTime, .8);
    }
    off() { this.master.gain.setTargetAtTime(0, this.ctx.currentTime, .3); }
  }

  const music = window.StudioEngine ? new window.StudioEngine.StudioMusicEngine('loud') : null;

  soundBtn.addEventListener('click', async () => {
    if (music) {
      const playing = music.toggle();
      soundBtn.setAttribute('aria-pressed', String(playing));
      soundLabel.textContent = playing ? 'SOUND ON' : 'SOUND OFF';
      return;
    }
    if (!audio) audio = new LoudAudio();
    const on = soundBtn.getAttribute('aria-pressed') === 'true';
    if (on) {
      audio.off();
      soundBtn.setAttribute('aria-pressed', 'false');
      soundLabel.textContent = 'SOUND OFF';
    } else {
      await audio.on();
      soundBtn.setAttribute('aria-pressed', 'true');
      soundLabel.textContent = 'SOUND ON';
    }
  });

  if (window.StudioEngine) {
    window.StudioEngine.mount4DLab(document.getElementById('loud4DLab'), {
      title: 'LOUD // 4D TESSERACT & 3D KNOT ENGINE',
      accent: '#e10600',
      secondary: '#15130f',
      light: true
    });
  }

  /* stat counter */
  const facts = $$('.statement__facts b');
  if (facts.length && window.gsap && !reduced) {
    // no fake numbers — just a highlight sweep
    facts.forEach((b) => {
      b.addEventListener('mouseenter', () => {
        b.style.background = 'linear-gradient(to top, #ffe14d 45%, transparent 45%)';
      });
      b.addEventListener('mouseleave', () => { b.style.background = 'none'; });
    });
  }
})();
