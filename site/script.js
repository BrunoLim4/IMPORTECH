/* =========================================================
   IMPORTECH TECH — interações
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Partículas no hero ---------- */
  const particles = $('#particles');
  if (particles && !reduceMotion) {
    const count = window.innerWidth < 768 ? 18 : 40;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.setProperty('--size', `${Math.random() * 3 + 1}px`);
      p.style.setProperty('--dur', `${Math.random() * 10 + 8}s`);
      p.style.setProperty('--delay', `${Math.random() * -18}s`);
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
      particles.appendChild(p);
    }
  }

  /* ---------- Glow que segue o mouse ---------- */
  const glow = $('#cursorGlow');
  if (glow && isDesktop) {
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Barra de progresso + header + voltar ao topo ---------- */
  const progress = $('#scrollProgress');
  const header = $('#header');
  const backTop = $('#backTop');
  let ticking = false;

  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? (scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${pct}%`;
    if (header) header.classList.toggle('scrolled', scrollY > 30);
    if (backTop) backTop.classList.toggle('visible', scrollY > 600);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Menu mobile ---------- */
  const mobileBtn = $('#mobileMenu');
  const mobileNav = $('#mobileNav');
  const toggleMobile = (open) => {
    mobileBtn?.classList.toggle('open', open);
    mobileNav?.classList.toggle('open', open);
    mobileBtn?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
  };
  mobileBtn?.addEventListener('click', () => toggleMobile(!mobileNav.classList.contains('open')));
  $$('#mobileNav a').forEach((a) => a.addEventListener('click', () => toggleMobile(false)));

  /* ---------- Link ativo conforme a seção visível ---------- */
  const sections = $$('main section[id]');
  const menuLinks = $$('.menu a');
  const visible = new Set();
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    });
    const current = sections.find((s) => visible.has(s.id));
    if (!current) return;
    const id = `#${current.id}`;
    menuLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
  }, { rootMargin: '-30% 0px -55% 0px' });
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Animações de entrada ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Botões magnéticos ---------- */
  if (isDesktop && !reduceMotion) {
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Spotlight nos cards ---------- */
  if (isDesktop) {
    $$('.spotlight').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Tilt 3D ---------- */
  if (isDesktop && !reduceMotion) {
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -12;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
        el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    $$('.tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Parallax leve no hero ---------- */
  if (isDesktop && !reduceMotion) {
    const parallaxEls = $$('[data-parallax]');
    const hero = $('.hero');
    hero?.addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      parallaxEls.forEach((el) => {
        const f = parseFloat(el.dataset.parallax) * 40;
        el.style.transform = `translate(${x * f}px, ${y * f}px)`;
      });
    });
  }

  /* ---------- Ano do copyright ---------- */
  const yearEl = $('.footer-bottom-content p');
  if (yearEl) yearEl.innerHTML = `© ${new Date().getFullYear()} Importech Tech. Todos os direitos reservados.`;
});
