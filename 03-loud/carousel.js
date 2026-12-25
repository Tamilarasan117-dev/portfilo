/* ============================================================
   COLUMN CAROUSEL — vanilla port of the supplied reference.
   Markup: 7 columns x 12 cards (3 sets of 4) so the flow loop
   travels exactly one set and has no seam. Animation is 100% CSS;
   this file only builds the cards, runs the on-screen check, and
   provides the playing toggle.
   ============================================================ */
(() => {
  'use strict';

  const IMAGES = [
    '../assets/media/thumbs/factory.jpg',
    '../assets/media/thumbs/servers.jpg',
    '../assets/media/thumbs/circuit.jpg',
    '../assets/media/thumbs/engineer.jpg',
    '../assets/media/thumbs/abstract1.jpg',
    '../assets/media/thumbs/abstract2.jpg',
    '../assets/media/thumbs/code.jpg',
    '../assets/media/thumbs/desk.jpg',
    '../assets/media/thumbs/team.jpg'
  ];

  const COLUMNS = [0, 1, 2, 3, 4, 5, 6];
  const CARDS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const root = document.getElementById('columnCarousel');
  const plane = document.getElementById('carouselPlane');
  const toggle = document.getElementById('carouselPause');
  if (!root || !plane) return;

  COLUMNS.forEach((column) => {
    const colEl = document.createElement('div');
    colEl.className = 'velox-column-carousel__column';

    CARDS.forEach((card) => {
      const cardEl = document.createElement('div');
      cardEl.className = 'velox-column-carousel__card';

      const img = document.createElement('img');
      img.className = 'velox-column-carousel__image';
      img.src = IMAGES[(column * 4 + (card % 4)) % IMAGES.length];
      img.alt = '';
      img.width = 1120;
      img.height = 841;
      img.decoding = 'async';
      img.draggable = false;

      cardEl.appendChild(img);
      colEl.appendChild(cardEl);
    });

    plane.appendChild(colEl);
  });

  /* run only while the band is on screen */
  const observer = new IntersectionObserver(([entry]) => {
    root.toggleAttribute('data-running', entry.isIntersecting);
  });
  observer.observe(root);

  /* playing={false} pauses every animation in place */
  if (toggle) {
    toggle.addEventListener('click', () => {
      const paused = root.getAttribute('data-playing') === 'false';
      root.setAttribute('data-playing', String(!paused));
      toggle.setAttribute('aria-pressed', String(!paused));
      toggle.textContent = paused ? 'PAUSE MOTION' : 'PLAY MOTION';
    });
  }

  window.addEventListener('pagehide', () => {
    observer.disconnect();
    root.removeAttribute('data-running');
  });
})();
