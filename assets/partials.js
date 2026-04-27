/* Shared nav/footer so pages stay in sync. Pages call MiND.mount(opts). */

window.MiND = window.MiND || {};

window.MiND.Logo = function (size, theme) {
  // Compact neural-convergence mark (self-contained SVG)
  const w = size || 28;
  return `
  <svg viewBox="0 0 72 72" width="${w}" height="${w}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(6,6) scale(0.117)">
      <path d="M184 0C214.9 0 240 25.07 240 56V456C240 486.9 214.9 512 184 512C155.1 512 131.3 490.1 128.3 461.9C123.1 463.3 117.6 464 112 464C76.65 464 48 435.3 48 400C48 392.6 49.27 385.4 51.59 378.8C21.43 367.4 0 338.2 0 304C0 272.1 18.71 244.5 45.77 231.7C37.15 220.8 32 206.1 32 192C32 161.3 53.59 135.7 82.41 129.4C80.84 123.9 80 118 80 112C80 82.06 100.6 56.92 128.3 49.93C131.3 21.86 155.1 0 184 0zM383.7 49.93C411.4 56.92 432 82.06 432 112C432 118 431.2 123.9 429.6 129.4C458.4 135.7 480 161.3 480 192C480 206.1 474.9 220.8 466.2 231.7C493.3 244.5 512 272.1 512 304C512 338.2 490.6 367.4 460.4 378.8C462.7 385.4 464 392.6 464 400C464 435.3 435.3 464 400 464C394.4 464 388.9 463.3 383.7 461.9C380.7 490.1 356.9 512 328 512C297.1 512 272 486.9 272 456V56C272 25.07 297.1 0 328 0C356.9 0 380.7 21.86 383.7 49.93z" stroke="currentColor" stroke-width="22" fill="none" opacity="0.55"/>
    </g>
    <path d="M 18 14 Q 28 28, 36 36" stroke="#00a8a8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 54 14 Q 44 28, 36 36" stroke="#0e8f8f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 14 52 Q 26 44, 36 36" stroke="#48d6d6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 58 52 Q 46 44, 36 36" stroke="#2bb5a0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="18" cy="14" r="3.5" fill="#00a8a8"/>
    <circle cx="54" cy="14" r="3.5" fill="#0e8f8f"/>
    <circle cx="14" cy="52" r="3.5" fill="#48d6d6"/>
    <circle cx="58" cy="52" r="3.5" fill="#2bb5a0"/>
    <circle cx="36" cy="36" r="6" fill="#00a8a8"/>
    <circle cx="36" cy="36" r="3" fill="var(--paper)"/>
  </svg>`;
};

window.MiND.NAV_LINKS = [
  { href: 'index.html',        label: 'Home',         key: 'home' },
  { href: 'research.html',     label: 'Research',     key: 'research' },
  { href: 'people.html',       label: 'People',       key: 'people' },
  { href: 'publications.html', label: 'Publications', key: 'publications' },
  { href: 'resources.html',    label: 'Resources',    key: 'resources' },
];

window.MiND.renderNav = function (activeKey) {
  const links = window.MiND.NAV_LINKS.map(l =>
    `<a href="${l.href}" ${l.key === activeKey ? 'aria-current="page"' : ''}>${l.label}</a>`
  ).join('');
  return `
    <nav class="site-nav" aria-label="Primary">
      <div class="site-nav__inner">
        <a href="index.html" class="site-nav__brand" aria-label="MiND Lab home">
          <span class="mark" style="color: var(--teal-deep);">${window.MiND.Logo(26)}</span>
          <span>MiND LAB</span>
        </a>
        <button class="nav-mobile-toggle" aria-label="Toggle menu">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <div class="site-nav__links">${links}</div>
        <a href="contact.html" class="site-nav__cta">Contact</a>
      </div>
    </nav>
  `;
};

window.MiND.renderFooter = function () {
  return `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__col">
          <div class="site-footer__logo">
            <span class="mark" style="color: rgba(255,255,255,0.55);">${window.MiND.Logo(34)}</span>
            <span style="font-family: var(--sans); font-weight: 600; letter-spacing: 0.2em; font-size: 14px; color: white;">MiND LAB</span>
          </div>
          <p class="site-footer__tag">Multimodal Neurodevelopment Lab — precision health research for neurodivergent children and youth.</p>
        </div>
        <div class="site-footer__col">
          <h4>Explore</h4>
          <ul>
            <li><a href="research.html">Research program</a></li>
            <li><a href="publications.html">Publications</a></li>
            <li><a href="people.html">People</a></li>
            <li><a href="news.html">News</a></li>
          </ul>
        </div>
        <div class="site-footer__col">
          <h4>Engage</h4>
          <ul>
            <li><a href="resources.html">Code &amp; data</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="https://github.com/the-MiND-lab" target="_blank" rel="noopener">GitHub ↗</a></li>
          </ul>
        </div>
        <div class="site-footer__col">
          <h4>Located at</h4>
          <ul>
            <li>Bloorview Research Institute</li>
            <li>Holland Bloorview Kids Rehabilitation Hospital</li>
            <li>150 Kilgour Road</li>
            <li>Toronto, ON M4G 1R8</li>
          </ul>
        </div>
      </div>
      <div class="site-footer__bottom">
        <span>© ${new Date().getFullYear()} MiND Lab</span>
        <span>Last updated Apr 2026</span>
      </div>
    </footer>
  `;
};

window.MiND.mount = function (opts) {
  const { active } = opts || {};
  const navSlot = document.getElementById('site-nav');
  const footerSlot = document.getElementById('site-footer');
  if (navSlot) navSlot.outerHTML = window.MiND.renderNav(active);
  if (footerSlot) footerSlot.outerHTML = window.MiND.renderFooter();
};
