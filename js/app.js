/* ============================================================
   TULSI FAMILY FOOD JUNCTION — app.js
   ============================================================ */

(function () {
  'use strict';

  /* ── Menu Data ────────────────────────────────────────── */
  const U = (id) => `https://images.unsplash.com/photo-${id}?w=500&h=320&fit=crop&auto=format&q=80`;

  const menuData = {
    mains: [
      { emoji: '🍛', name: 'Maratha Masala Sabzi',  price: '₹180', desc: 'A robust medley of seasonal vegetables in a bold Maratha spice base.',           img: U('1585937421612-70a008356fbe') },
      { emoji: '🌶', name: 'Kolhapuri Mixed Veg',   price: '₹200', desc: 'Fiery Kolhapuri masala with farm-fresh vegetables. Not for the faint-hearted.',   img: "generate._Don't_laugh,_generate_a_202605051633.jpeg" },
      { emoji: '🧀', name: 'Paneer Mirch Masala',   price: '₹220', desc: 'Soft paneer tossed with green chillies in a fragrant tomato gravy.',              img: U('1631452180519-c014fe946bc7') },
      { emoji: '👑', name: 'Shahi Paneer',           price: '₹240', desc: 'Paneer in a regal cashew-cream gravy, kissed with saffron.',                      img: 'Generate_a_image_of._Shahi_202605051631.jpeg' },
      { emoji: '🫛', name: 'Matar Paneer',           price: '₹200', desc: 'Green peas and paneer in a velvety, mildly spiced tomato base.',                  img: 'Matar_Paneer_Genrate_image_2K_202605051850.jpeg' },
      { emoji: '🌰', name: 'Chana Masala',           price: '₹160', desc: 'Chickpeas slow-cooked in tangy onion-tomato masala. A timeless classic.',         img: U('1587033649773-5c231faa21e3') },
      { emoji: '🥜', name: 'Kaju Curry',             price: '₹250', desc: 'Whole cashews in a rich, aromatic golden gravy. Pure indulgence.',                img: 'Generate_a_image_of_Kaju_202605051635.jpeg' },
      { emoji: '🌿', name: 'Sev Bhaji',              price: '₹150', desc: 'A uniquely Maharashtrian sev-based sabzi — light, comforting, and delicious.',    img: 'Sev_Bhaji_GENARATE_IMAGE_2K_202605051858.jpeg' },
      { emoji: '🫕', name: 'Handi Veg',              price: '₹210', desc: 'Slow-cooked mixed vegetables in an earthen handi for deep, smoky flavour.',       img: U('1574484284002-952d92456975') },
    ],
    rice: [
      { emoji: '🍚', name: 'Veg Biryani',  price: '₹220', desc: 'Fragrant basmati layered with spiced vegetables, saffron, and fried onions.', img: U('1565299624946-b28f40a0ae38') },
      { emoji: '🌾', name: 'Jeera Rice',   price: '₹120', desc: 'Basmati tossed with cumin and a touch of ghee. Perfect accompaniment.',       img: U('1536304993881-ff86d42818ef') },
      { emoji: '🍙', name: 'Steamed Rice', price: '₹80',  desc: 'Plain steamed basmati — pure, light, and freshly made.',                      img: U('1536304993881-ff86d42818ef') },
    ],
    breads: [
      { emoji: '🫓', name: 'Chapati',        price: '₹15', desc: 'Thin whole-wheat flatbread made fresh on the tawa every order.',                        img: U('1572357631174-64e99c7a3a57') },
      { emoji: '🧈', name: 'Butter Chapati', price: '₹20', desc: 'Our signature chapati finished with a generous slathering of white butter.',            img: U('1567620832954-359153e4a99b') },
      { emoji: '🫓', name: 'Butter Naan',    price: '₹40', desc: 'Soft, pillowy tandoor-baked naan with melted butter. Crowd favourite.',                 img: U('1567620905732-2d1ec7ab7445') },
    ],
    starters: [
      { emoji: '🥟', name: 'Samosa',       price: '₹30',  desc: 'Crispy pastry filled with spiced potato and peas. Two pieces per serving.',             img: U('1601050690597-df0568f70950') },
      { emoji: '🔥', name: 'Paneer Tikka', price: '₹180', desc: 'Marinated paneer cubes grilled to smoky perfection with capsicum and onion.',           img: U('1630383249896-983b94414088') },
      { emoji: '🥔', name: 'Aloo Tikki',   price: '₹60',  desc: 'Golden-fried potato patties served with mint chutney and sweet tamarind.',              img: U('1512058553646-35d5e3baffef') },
      { emoji: '🌶', name: 'Misal Pav',    price: '₹90',  desc: 'Spicy sprouted moth bean curry topped with farsan, served with soft pav.',              img: U('1580822184713-fc5400e7fe10') },
      { emoji: '🫓', name: 'Pav Bhaji',    price: '₹100', desc: 'Mumbai-style mashed vegetable bhaji loaded with butter, served with toasted pav.',      img: U('1606491956689-2ea866880c84') },
    ],
    drinks: [
      { emoji: '🥭', name: 'Mango Lassi',  price: '₹80', desc: 'Thick, sweet yogurt blended with real Alphonso mango pulp.',                            img: U('1553979459-d1028be3f7ab') },
      { emoji: '🥛', name: 'Sweet Lassi',  price: '₹60', desc: 'Chilled, creamy yogurt sweetened with sugar and a pinch of cardamom.',                  img: U('1572502742838-0fcf7cfaf0da') },
      { emoji: '🍵', name: 'Masala Chaas', price: '₹40', desc: 'Spiced buttermilk with roasted cumin, green chilli, and fresh coriander.',              img: U('1541167760496-1ea7e48f3c7a') },
      { emoji: '🍋', name: 'Lime Soda',    price: '₹50', desc: 'Freshly squeezed lime over chilled sparkling water. Sweet or salted.',                  img: U('1619566636213-3e4468079898') },
    ],
  };

  /* ================================================================
     1. LOADER + HERO ENTRANCE  (must run first — independent of CDNs)
  ================================================================ */
  const loader = document.getElementById('loader');
  const fill   = document.querySelector('.loader-fill');

  function heroEntrance() {
    const badge  = document.querySelector('.hero-badge');
    const lines  = document.querySelectorAll('.title-line');
    const sub    = document.querySelector('.hero-sub');
    const ctas   = document.querySelector('.hero-ctas');
    const zomato = document.querySelector('.zomato-badge');
    const hint   = document.querySelector('.hero-scroll-hint');

    const els = [badge, ...lines, sub, ctas, zomato, hint].filter(Boolean);
    gsap.set(els, { opacity: 0, y: 50 });

    gsap.timeline({ delay: 0.1 })
      .to(badge,  { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .to(lines,  { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=0.3')
      .to(sub,    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .to(ctas,   { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .to(zomato, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .to(hint,   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
  }

  gsap.timeline()
    .to(fill,   { width: '100%', duration: 2.2, ease: 'power2.inOut' })
    .to(loader, { opacity: 0,   duration: 0.5, ease: 'power2.in'    }, '+=0.1')
    .set(loader, { display: 'none' })
    .call(heroEntrance);

  /* ================================================================
     2. CUSTOM CURSOR
  ================================================================ */
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  if (dot && ring) {
    document.addEventListener('mousemove', (e) => {
      dot.style.transform  = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      gsap.to(ring, { x: e.clientX - 18, y: e.clientY - 18, duration: 0.18, ease: 'power2.out' });
    });

    const hoverTargets = 'a, button, .menu-card, .special-card, .tab-btn';
    document.querySelectorAll(hoverTargets).forEach(addCursorHover);

    document.addEventListener('mouseleave', () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 }));
    document.addEventListener('mouseenter', () => gsap.to([dot, ring], { opacity: 1, duration: 0.3 }));
  }

  function addCursorHover(el) {
    el.addEventListener('mouseenter', () => { dot.classList.add('hovered'); ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('hovered'); ring.classList.remove('hovered'); });
  }

  /* ================================================================
     3. LENIS SMOOTH SCROLL (optional — graceful fallback if CDN fails)
  ================================================================ */
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  try {
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({ duration: 1.3, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      lenis.on('scroll', ScrollTrigger.update);
    }
  } catch (e) {
    console.warn('Lenis unavailable, using native scroll.', e);
  }

  /* Smooth anchor links — works with or without Lenis */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.6 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ================================================================
     4. NAV — scrolled class
  ================================================================ */
  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: 'top -80',
    onEnter:     () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  });

  const hamburger = document.querySelector('.nav-hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', () => nav.classList.toggle('nav-open'));
    document.querySelectorAll('.nav-links a').forEach((l) => l.addEventListener('click', () => nav.classList.remove('nav-open')));
  }

  /* ================================================================
     5. STATS COUNT-UP
  ================================================================ */
  document.querySelectorAll('.stat-count').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const obj    = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        onUpdate() { el.textContent = Math.round(obj.val); },
      }),
    });
  });

  /* ================================================================
     6. MENU — render + tab switching + card tilt
  ================================================================ */
  const grid = document.getElementById('menu-grid');

  function renderCards(category) {
    grid.innerHTML = (menuData[category] || []).map((item) => `
      <div class="menu-card">
        <div class="menu-card-img-wrap">
          <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy"
               onerror="this.onerror=null;this.closest('.menu-card-img-wrap').classList.add('img-fallback')">
          <span class="menu-card-emoji">${item.emoji}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-desc">${item.desc}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.price}</span>
            <span class="menu-card-tag">Pure Veg</span>
          </div>
        </div>
      </div>`).join('');
    grid.querySelectorAll('.menu-card').forEach(addCursorHover);
  }

  function animateCardsIn() {
    gsap.fromTo(grid.querySelectorAll('.menu-card'),
      { opacity: 0, y: 36, scale: 0.96 },
      { opacity: 1, y: 0,  scale: 1, stagger: 0.06, duration: 0.55, ease: 'power3.out' }
    );
  }

  renderCards('mains');
  animateCardsIn();

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const existing = grid.querySelectorAll('.menu-card');
      gsap.to(existing, {
        opacity: 0, y: 20, stagger: 0.04, duration: 0.3, ease: 'power2.in',
        onComplete: () => { renderCards(btn.dataset.tab); animateCardsIn(); },
      });
    });
  });

  /* Card tilt on mouse */
  grid.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.menu-card');
    if (!card) return;
    const r  = card.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width  - 0.5;
    const cy = (e.clientY - r.top)  / r.height - 0.5;
    gsap.to(card, { rotateY: cx * 10, rotateX: -cy * 8, duration: 0.4, ease: 'power2.out', transformPerspective: 600 });
  });
  grid.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.menu-card');
    if (card) gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power3.out' });
  }, true);

  /* ================================================================
     7. SPECIALS MARQUEE
  ================================================================ */
  const track = document.querySelector('.marquee-track');
  if (track) {
    gsap.to(track, { x: '-50%', duration: 26, ease: 'none', repeat: -1 });
  }

  /* ================================================================
     8. SECTION REVEALS — varied animation per section
  ================================================================ */
  const revealMap = {
    'data-reveal':       {},
    'data-reveal-left':  {},
    'data-reveal-right': {},
    'data-reveal-scale': {},
    'data-reveal-clip':  {},
  };

  Object.keys(revealMap).forEach((attr) => {
    document.querySelectorAll(`[${attr}]`).forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => setTimeout(() => el.classList.add('revealed'), (i % 4) * 80),
      });
    });
  });

  /* ================================================================
     9. SCROLL-DRIVEN EFFECTS (skill: parallax, pin, horizontal drift)
  ================================================================ */

  /* Hero title horizontal drift */
  gsap.to('.hero-title', {
    xPercent: -3,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
  });

  /* Stats bar depth */
  gsap.fromTo('#stats .stat-item',
    { y: 30 },
    { y: 0, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: '#stats', start: 'top 80%', end: 'top 40%', scrub: 1 } }
  );

  /* Menu heading clip-path reveal */
  const menuHeader = document.querySelector('#menu .section-header');
  if (menuHeader) {
    gsap.fromTo(menuHeader,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: menuHeader, start: 'top 82%', once: true } }
    );
  }

  /* About canvas pin — only on wide screens */
  if (window.innerWidth >= 900) {
    ScrollTrigger.create({
      trigger: '#about',
      start: 'top top',
      end: '+=40%',
      pin: '#about .about-canvas-wrap',
      pinSpacing: false,
    });
  }

  /* Specials heading entrance */
  gsap.fromTo('#specials .section-header',
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#specials .section-header', start: 'top 85%', once: true } }
  );

  /* Contact map parallax */
  gsap.to('#contact .map-frame', {
    y: -30, ease: 'none',
    scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: 2 },
  });

  /* Footer fade */
  gsap.fromTo('#footer .footer-inner',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '#footer', start: 'top 90%', once: true } }
  );

})();
