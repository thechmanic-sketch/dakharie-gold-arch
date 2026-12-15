/* Dakharie Scenes: menu, page transitions and smooth scroll, shared by every page of a design. */
(() => {
  const d = document.documentElement, rm = d.classList.contains('rm');

  /* smooth scroll: pages with their own Lenis set window.__ownLenis first */
  let lenis = window.__lenis || null;
  if (!window.__ownLenis && !rm && window.Lenis) { lenis = new Lenis({ lerp: .09 }); window.__lenis = lenis; }
  if (window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (lenis && !window.__ownLenis) {
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
  } else if (lenis && !window.__ownLenis) { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

  /* menu */
  const pages = [['index.html', 'Home'], ['portfolio.html', 'Portfolio'], ['services.html', 'Services'], ['about.html', 'About'], ['book.html', 'Book a shoot']];
  const here = location.pathname.split('/').pop() || 'index.html';
  const m = document.createElement('div');
  m.className = 'mnu'; m.id = 'mnu'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Menu');
  m.innerHTML = `<button class="mnu-x" type="button">Close</button>
    <nav aria-label="Pages"><ul>${pages.map(([h, l], i) => `<li style="--i:${i}"><a href="${h}"${h === here ? ' aria-current="page"' : ''}><span>${l}</span></a></li>`).join('')}</ul></nav>
    <div class="mnu-f"><a href="https://wa.me/27670713717">WhatsApp 067 071 3717</a><a href="https://instagram.com/dakhariescenes">Instagram</a></div>`;
  document.body.appendChild(m);
  document.querySelectorAll('.top-n a, .ft nav a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });
  let opener = null;
  const openM = b => {
    opener = b; const r = b.getBoundingClientRect();
    m.style.setProperty('--ox', r.left + r.width / 2 + 'px'); m.style.setProperty('--oy', r.top + r.height / 2 + 'px');
    m.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('on')));
    document.querySelectorAll('.menu-btn').forEach(x => x.setAttribute('aria-expanded', 'true'));
    lenis && lenis.stop(); setTimeout(() => m.querySelector('.mnu-x').focus({ preventScroll: true }), 50);
  };
  const closeM = () => {
    m.classList.remove('on'); document.querySelectorAll('.menu-btn').forEach(x => x.setAttribute('aria-expanded', 'false'));
    lenis && lenis.start(); setTimeout(() => { if (!m.classList.contains('on')) m.hidden = true; }, 750); opener && opener.focus({ preventScroll: true });
  };
  document.querySelectorAll('.menu-btn').forEach(b => { b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mnu'); b.addEventListener('click', () => openM(b)); });
  m.querySelector('.mnu-x').onclick = closeM;
  addEventListener('keydown', e => {
    if (!m.classList.contains('on')) return;
    if (e.key === 'Escape') closeM();
    if (e.key === 'Tab') { const f = [...m.querySelectorAll('a,button')], a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  /* page transitions: cover on the way out, uncover on the way in */
  if (d.classList.contains('tr-in')) setTimeout(() => { d.classList.add('tr-done'); setTimeout(() => d.classList.remove('tr-in', 'tr-done'), 1100); }, 40);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/(\.html|\/)$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.hash) return;
    e.preventDefault();
    if (rm) { location.href = u.href; return; }
    sessionStorage.setItem('dsTr', '1'); d.classList.add('tr-out');
    setTimeout(() => { location.href = u.href; }, 640);
  });
  addEventListener('pageshow', e => { if (e.persisted) d.classList.remove('tr-out', 'tr-in'); });
})();
