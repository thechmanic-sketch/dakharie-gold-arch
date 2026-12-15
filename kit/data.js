/* Dakharie Scenes shared content: services, photos and a small lightbox. Layouts live in each page. */
window.DS = (() => {
  const rm = document.documentElement.classList.contains('rm');
  const wa = t => 'https://wa.me/27670713717?text=' + encodeURIComponent(t);
  const I = n => `images/${n}.jpg`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* name, price, description, photo, second photo, short tag */
  const SERVICES = [
    ['Matrimonial packages', 'from R22 450', 'Photo and video from 4 hours to a full day. Premium adds a cinematic reel and a 15-minute after movie.', '02-location-2', '09-weddings-4-hours-1', 'love'],
    ['Weddings, 4 hours', 'R13 850', 'Four hours of photography, from the vows to the dance floor.', '09-weddings-4-hours-1', '08-decor-1', 'love'],
    ['Matric ball, ultimate', 'from R10 500', 'Make-up to the ball: images, a reel, a magazine and 2 canvas portraits.', '11-matric-ball-untimate-1', '22-svc-gown-02', 'matric'],
    ['Matric dance house call', 'from R4 300', 'Two hours at home or on location, images only.', '10-matric-dance-house-call-1', '22-svc-gown-03', 'matric'],
    ['Graduation shoot', 'R1 500', 'One hour with professional lighting. Bring the bouquet and the family.', '22-svc-grad-04', '03-graduations-shoot-3', 'grad'],
    ['Conferences & corporate', 'from R15 000', 'Full-day coverage of speakers, delegates and key moments.', '15-conferences-business-seminars-corporate-functions-1', '22-svc-corp-01', 'corp'],
    ['Summits & year-end functions', 'from R15 000', 'Full-day coverage for summits, galas and company celebrations.', '14-powered-summits-end-year-functions-1', '22-svc-event-02', 'corp'],
    ['Social events', 'R3 500', 'One hour of candid coverage for parties, launches and celebrations.', '22-svc-event-05', '22-svc-event-06', 'events'],
    ['Girls night out', 'R2 500 per hour', 'Birthdays, pyjama parties and nights out, every laugh captured.', '22-svc-night-07', '06-social-event-coverage-informal-1', 'events'],
    ['Reels', 'R3 500', 'Short vertical films for your brand, venue or big day.', '01-reels-3', '01-reels-1', 'events'],
    ['Location shoot', 'R2 500', 'One hour at a place that feels like you.', '02-location-4', '02-location-7', 'portrait'],
    ['Studio & house calls', 'R1 850 per hour', 'Expert lighting and posing, in studio or at your home.', '04-studio-house-calls-1', '04-studio-house-calls-7', 'portrait'],
    ['Private shoot', 'R2 500', 'A one-hour private session in a comfortable, discreet setting.', '02-location-10', '02-location-3', 'portrait'],
    ['High-end retouching', 'R1 500 for 5 images', 'Colour, skin and light refined by hand.', '05-high-end-retouching-editing-1', '05-high-end-retouching-editing-6', 'portrait'],
    ['Food & venue shoots', 'Ask for a quote', 'Menus, cocktails and spaces, lit to make people hungry.', '20-catering-drinks-1', '21-food-03', 'food'],
    ['Decor', 'R1 500', 'Tables, florals and styling, photographed before guests arrive.', '08-decor-1', '21-drinks-06', 'events'],
    ['Aerial footage & drones', 'R3 850 per hour', 'Establishing shots that show the full scale of a venue or property.', '18-areal-footage-drones-1', '19-architectural-photography-1', 'corp'],
    ['Architectural photography', 'R3 000', 'Ground and aerial images of your building or project.', '19-architectural-photography-1', '18-areal-footage-drones-1', 'corp']
  ].map(([name, price, desc, a, b, tag]) => ({ name, price, desc, a: I(a), b: I(b), tag, book: wa(`Hi Dakharie Scenes, I'd like to book: ${name}`) }));

  /* categories checked photo by photo (see kit/photo-log.md); near-duplicates left out */
  const CATS = [
    ['love', 'Weddings & romance', ['09-weddings-4-hours-1', '02-location-2', '22-couple-01', '08-decor-1', '22-romance-03', '22-romance-05', '22-romance-07', '22-romance-08', '21-romance-02', '22-svc-roses-07', '22-svc-roses-03', '22-romance-06']],
    ['matric', 'Matric & formal', ['11-matric-ball-untimate-1', '22-svc-gown-02', '22-svc-gown-03', '22-svc-gown-04', '10-matric-dance-house-call-1', '21-romance-01', '22-svc-gown-01', '22-svc-suit-01', '22-svc-roses-04']],
    ['grad', 'Graduation', ['22-svc-grad-04', '03-graduations-shoot-3', '22-svc-grad-01', '22-svc-grad-05', '03-graduations-shoot-1', '22-svc-grad-07', '22-svc-roses-05', '03-graduations-shoot-4', '22-svc-grad-02', '22-svc-grad-08', '03-graduations-shoot-5', '22-svc-roses-01', '22-svc-suit-02', '22-svc-grad-03', '03-graduations-shoot-2', '22-svc-roses-02', '22-romance-09']],
    ['events', 'Events & nightlife', ['22-svc-night-01', '22-svc-event-06', '22-svc-night-05', '06-social-event-coverage-informal-2', '22-svc-night-07', '22-svc-night-03', '22-svc-night-04', '06-social-event-coverage-informal-1', '22-svc-night-08', '22-svc-event-07', '22-svc-night-06', '22-svc-event-05', '05-high-end-retouching-editing-3', '22-svc-night-02', '22-svc-car-01']],
    ['corp', 'Corporate & functions', ['15-conferences-business-seminars-corporate-functions-1', '22-svc-corp-01', '14-powered-summits-end-year-functions-1', '22-svc-corp-02', '22-svc-event-01', '22-svc-corp-03', '22-svc-event-04', '14-powered-summits-end-year-functions-2', '22-svc-event-02', '22-svc-event-03', '18-areal-footage-drones-1', '19-architectural-photography-1']],
    ['portrait', 'Portraits & studio', ['22-svc-portrait-04', '04-studio-house-calls-1', '22-svc-culture-01', '02-location-4', '04-studio-house-calls-4', '22-svc-portrait-06', '05-high-end-retouching-editing-1', '04-studio-house-calls-6', '22-svc-portrait-08', '02-location-3', '22-svc-portrait-10', '04-studio-house-calls-3', '22-svc-portrait-07', '05-high-end-retouching-editing-6', '04-studio-house-calls-7', '22-svc-portrait-03', '02-location-10', '22-svc-portrait-05', '05-high-end-retouching-editing-8', '22-svc-culture-02', '04-studio-house-calls-2', '22-svc-gown-05', '02-location-6', '04-studio-house-calls-5', '22-svc-portrait-09', '02-location-8', '22-svc-portrait-02', '02-location-5', '02-location-7']],
    ['family', 'Family & newborn', ['04-studio-house-calls-8', '22-svc-newborn-01']],
    ['food', 'Food & drinks', ['20-catering-drinks-1', '21-drinks-07', '21-food-03', '21-drinks-02', '21-food-04', '21-drinks-06', '21-food-02', '21-drinks-09', '21-food-06']]
  ];
  /* all photos, categories interleaved so "all" is a real mix */
  const PHOTOS = [];
  { const pools = CATS.map(([k, l, ns]) => ns.map(n => ({ k, l, src: I(n) }))); const total = pools.reduce((a, p) => a + p.length, 0);
    for (let i = 0; PHOTOS.length < total; i++) pools.forEach(p => p[i] && PHOTOS.push(p[i])); }
  /* love and romance photos with what each one really shows */
  const LOVEDATA = [['02-location-2', 'A couple on the stairs'], ['09-weddings-4-hours-1', 'The bride'], ['22-romance-07', 'A toast in the park'], ['22-couple-01', 'Graduation day, together'], ['22-romance-03', 'Red in the garden'], ['21-romance-02', 'Roses and pearls'], ['22-svc-roses-07', 'An armful of roses'], ['22-romance-06', 'A picnic for one'], ['22-romance-08', 'Roses and a smile'], ['22-svc-roses-03', 'Roses and tradition'], ['22-romance-05', 'In the greenery']];
  const LOVE = LOVEDATA.map(([n]) => I(n)), LOVECAP = LOVEDATA.map(([, c]) => c);
  const REELS = [['reel-01', 'On the road'], ['reel-02', 'Behind the camera'], ['reel-03', 'Graduation walk'], ['reel-04', 'Product reel'], ['reel-05', 'Venue reveal'], ['reel-06', 'Event styling']].map(([n, l]) => ({ src: `reels/${n}.webm`, label: l }));
  const FAQ = [
    ['How do I book?', 'Send a WhatsApp to 067 071 3717 with your date, the occasion and the location. We confirm availability and the package.', false],
    ['Do you travel outside Johannesburg?', 'Yes. Travel is quoted separately.', 'To fill in: distances and travel fees.'],
    ['When do we get our photos?', 'Images are delivered by email link.', 'To fill in: how many days until delivery.'],
    ['Can you do photos and video together?', 'Yes. Matrimonial Premium includes a cinematic reel and a 15-minute after movie, and reels can be added to most shoots.', false],
    ['Is a deposit required?', '', 'To fill in: deposit amount and terms.']
  ];

  /* lightbox: pages restyle .ds-lb */
  let lb, lbi, lbc, list = [], cur = 0;
  function show(i) { cur = (i + list.length) % list.length; lbi.src = list[cur].src; lbc.textContent = `${list[cur].l || ''}  ${cur + 1} / ${list.length}`; }
  function open(items, i) {
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'ds-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
      lb.innerHTML = '<img alt=""><p></p><button class="x">Close</button><button class="pv" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="nx" aria-label="Next photo"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
      document.body.appendChild(lb); lbi = lb.querySelector('img'); lbc = lb.querySelector('p');
      lb.querySelector('.x').onclick = () => lb.classList.remove('on');
      lb.querySelector('.pv').onclick = () => show(cur - 1); lb.querySelector('.nx').onclick = () => show(cur + 1);
      lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
      addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lb.classList.remove('on'); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
      const st = document.createElement('style');
      st.textContent = '.ds-lb{position:fixed;inset:0;z-index:300;display:none;place-items:center;background:rgba(0,0,0,.92)}.ds-lb.on{display:grid}.ds-lb img{max-width:88vw;max-height:82vh;object-fit:contain}.ds-lb p{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#fff;font:500 13px system-ui}.ds-lb button{position:absolute;color:#fff;font:500 15px system-ui;padding:12px 16px}.ds-lb .x{top:12px;right:12px}.ds-lb .pv,.ds-lb .nx{top:50%;transform:translateY(-50%);font-size:44px}.ds-lb .pv{left:8px}.ds-lb .nx{right:8px}';
      document.head.prepend(st);
    }
    list = items; show(i); lb.classList.add('on'); lb.querySelector('.x').focus();
  }
  /* scroll progress of a tall section: 0 at its top, 1 when its end reaches the bottom of the screen */
  const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };
  const seen = (els, cb, opt = { threshold: .2 }) => { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cb(e.target); o.unobserve(e.target); } }), opt); els.forEach(x => o.observe(x)); };
  const frames = []; const tick = () => { frames.forEach(f => f()); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  const playWhenSeen = vids => { const o = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 }); vids.forEach(v => o.observe(v)); };
  return { rm, wa, I, clamp, $$, SERVICES, CATS, PHOTOS, LOVE, LOVECAP, REELS, FAQ, open, prog, seen, frame: f => frames.push(f), playWhenSeen };
})();
