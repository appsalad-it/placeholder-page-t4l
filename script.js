(function () {
  'use strict';

  // Optional: add subtle parallax to orbs on mouse move (disabled if reduced motion)
  const orbs = document.querySelectorAll('.gradient-orb');
  if (orbs.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let ticking = false;
  let lastX = 0;
  let lastY = 0;

  function onMove(e) {
    lastX = (e.clientX / window.innerWidth - 0.5) * 20;
    lastY = (e.clientY / window.innerHeight - 0.5) * 20;
    if (!ticking) {
      requestAnimationFrame(updateOrbs);
      ticking = true;
    }
  }

  function updateOrbs() {
    orbs.forEach(function (orb, i) {
      const sign = i % 2 === 0 ? 1 : -1;
      orb.style.transform = `translate(${lastX * sign}px, ${lastY * sign}px)`;
    });
    ticking = false;
  }

  window.addEventListener('mousemove', onMove, { passive: true });
})();
