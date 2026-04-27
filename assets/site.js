/* MiND Lab — shared behaviors */

(function () {
  // ---- THEME + DENSITY persistence (via localStorage) ----
  const saved = localStorage.getItem('mind-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  const savedDensity = localStorage.getItem('mind-density');
  if (savedDensity) document.documentElement.setAttribute('data-density', savedDensity);

  // ---- Mobile nav toggle ----
  window.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.nav-mobile-toggle');
    const links = document.querySelector('.site-nav__links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });
    }

    // Animate modality bars into view when visible
    const bars = document.querySelectorAll('.modality__fill');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const el = e.target;
            const v = el.getAttribute('data-value') || '50';
            el.style.transition = 'transform 1.2s cubic-bezier(.2,.7,.2,1)';
            el.style.transform = `scaleX(${v / 100})`;
            io.unobserve(el);
          }
        });
      }, { threshold: 0.3 });
      bars.forEach(b => { b.style.transform = 'scaleX(0)'; io.observe(b); });
    } else {
      bars.forEach(b => { b.style.transform = `scaleX(${(b.getAttribute('data-value') || 50)/100})`; });
    }
  });

  // ---- Hero network vis: gentle pulse ----
  window.MiNDHeroVis = function (container) {
    if (!container) return;
    const svg = container.querySelector('svg.hero-net');
    if (!svg) return;
    const pulses = svg.querySelectorAll('.node-pulse');
    let t = 0;
    function tick() {
      t += 0.016;
      pulses.forEach((n, i) => {
        const k = 0.65 + 0.35 * Math.sin(t * 0.9 + i * 0.6);
        n.setAttribute('opacity', k.toFixed(3));
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  // ---- Expose theme helpers globally ----
  window.MiNDTheme = {
    set(t) {
      document.documentElement.setAttribute('data-theme', t);
      localStorage.setItem('mind-theme', t);
    },
    setDensity(d) {
      document.documentElement.setAttribute('data-density', d);
      localStorage.setItem('mind-density', d);
    }
  };
})();
