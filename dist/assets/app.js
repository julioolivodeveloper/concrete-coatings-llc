/* Concrete Coatings LLC — site behaviour (no dependencies; Leaflet loads on demand for maps). */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const body = document.body;
  const BASE = body.dataset.base || '';
  const LANG = body.dataset.lang === 'es' ? 'es' : 'en';
  const WA = '19122306978';
  const TEL = '+19122306978';
  const KB_V = LANG === 'es' ? 'c5bff622bc' : '2ff35b0215';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const S = {
    en: {
      base: 'Hi Concrete Coatings LLC! I’d like a free estimate for my concrete project.',
      topic: (t) => `Hi Concrete Coatings LLC! I’d like a free estimate for ${t}.`,
      copied: 'Copied!',
      offline: 'Sorry, the assistant is unavailable right now. Please call, text or WhatsApp (912) 230-6978.',
      estHeader: 'Estimate request — Concrete Coatings LLC',
      f: { name: 'Name', phone: 'Phone', city: 'City', service: 'Service', ptype: 'Property', area: 'Area', size: 'Approx. size', details: 'Details' },
      sqft: 'sq ft',
      toast: 'Would you like to see this site in English?',
      toastEs: '¿Prefieres ver este sitio en español?',
      toastBtn: 'Ver en español',
      close: 'Close',
    },
    es: {
      base: '¡Hola Concrete Coatings LLC! Me gustaría una cotización gratis para mi proyecto de concreto.',
      topic: (t) => `¡Hola Concrete Coatings LLC! Me gustaría una cotización gratis para ${t}.`,
      copied: '¡Copiado!',
      offline: 'Perdón, el asistente no está disponible ahora. Llama, manda texto o WhatsApp al (912) 230-6978.',
      estHeader: 'Solicitud de cotización — Concrete Coatings LLC',
      f: { name: 'Nombre', phone: 'Teléfono', city: 'Ciudad', service: 'Servicio', ptype: 'Propiedad', area: 'Área', size: 'Tamaño aprox.', details: 'Detalles' },
      sqft: 'pies²',
      close: 'Cerrar',
    },
  }[LANG];
  const waHref = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const smsHref = (msg) => `sms:${TEL}?&body=${encodeURIComponent(msg)}`;

  /* ---------------------------------------------------------- header + mobile nav */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('.nav-toggle');
  const mnav = $('#mobile-nav');
  const setNav = (open) => {
    if (!toggle || !mnav) return;
    toggle.setAttribute('aria-expanded', String(open));
    mnav.hidden = !open;
    body.classList.toggle('nav-open', open);
  };
  toggle && toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
  mnav && mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1200) setNav(false); });

  /* ---------------------------------------------------------- contact modal */
  const modal = $('#contact-modal');
  let lastFocus = null;
  const focusables = (el) => $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', el).filter((x) => x.offsetParent !== null);
  function openModal(topic) {
    if (!modal) return;
    const msg = topic ? S.topic(topic) : S.base;
    $('[data-cm="wa"]', modal).href = waHref(msg);
    $('[data-cm="sms"]', modal).href = smsHref(msg);
    lastFocus = document.activeElement;
    modal.hidden = false;
    body.classList.add('modal-open');
    setNav(false);
    requestAnimationFrame(() => $('.modal-card', modal).focus());
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    body.classList.remove('modal-open');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-contact]');
    if (trigger) { e.preventDefault(); openModal(trigger.dataset.topic || ''); return; }
    if (e.target.closest('[data-close]')) closeModal();
  });
  modal && modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = focusables(modal);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.modal-card', modal))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    const label = $('[data-copy-label]', btn);
    const prev = label.textContent;
    try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (_) { /* clipboard blocked: nothing to do */ }
    label.textContent = S.copied;
    setTimeout(() => { label.textContent = prev; }, 1800);
  }));

  /* ---------------------------------------------------------- chat assistant */
  const chat = $('[data-chat]');
  if (chat) {
    const panel = $('.chat-panel', chat);
    const launcher = $('.chat-launcher', chat);
    const log = $('.chat-log', chat);
    const chips = $('.chat-chips', chat);
    const form = $('.chat-form', chat);
    const input = $('input', form);
    let kb = null, started = false;
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9$ ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const loadKB = () => kb ? Promise.resolve(kb) : fetch(`${BASE}/assets/chat-kb-${LANG}.json?v=${KB_V}`).then((r) => r.json()).then((j) => (kb = j));

    function addMsg(text, who, links) {
      const d = document.createElement('div');
      d.className = `msg ${who}`;
      d.textContent = text;
      if (links && links.length) {
        const w = document.createElement('div');
        w.className = 'msg-links';
        links.forEach((l) => {
          let el;
          if (l.kind === 'contact') {
            el = document.createElement('button');
            el.type = 'button';
            el.addEventListener('click', () => openModal(''));
          } else {
            el = document.createElement('a');
            if (l.kind === 'wa') { el.href = waHref(S.base); el.target = '_blank'; el.rel = 'noopener'; el.className = 'is-wa'; }
            else if (l.kind === 'call') el.href = `tel:${TEL}`;
            else { el.href = l.h; if (l.ext) { el.target = '_blank'; el.rel = 'noopener'; } }
          }
          el.textContent = l.t;
          w.appendChild(el);
        });
        d.appendChild(w);
      }
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
    }
    function botSay(text, links) {
      const t = document.createElement('div');
      t.className = 'msg bot typing';
      t.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(t);
      log.scrollTop = log.scrollHeight;
      setTimeout(() => { t.remove(); addMsg(text, 'bot', links); }, reduced ? 50 : 420 + Math.min(text.length * 5, 650));
    }
    function renderChips(list) {
      chips.innerHTML = '';
      list.forEach(([label, q]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.addEventListener('click', () => ask(label, q));
        chips.appendChild(b);
      });
    }
    function answer(q) {
      const padded = ` ${norm(q)} `;
      let best = null, score = 0;
      kb.intents.forEach((it) => {
        let s = 0;
        it.k.forEach((k) => { if (k && padded.includes(` ${k} `)) s += k.length; });
        if (s > score) { score = s; best = it; }
      });
      if (!best) botSay(kb.fallback, kb.fallbackLinks);
      else botSay(best.a, best.links);
    }
    function ask(shown, q) {
      addMsg(shown, 'user');
      loadKB().then(() => answer(q || shown)).catch(() => botSay(S.offline));
    }
    function openChat() {
      panel.hidden = false;
      chat.classList.add('is-open');
      launcher.setAttribute('aria-expanded', 'true');
      if (!started) {
        started = true;
        loadKB().then((k) => { botSay(k.greet); renderChips(k.chips); }).catch(() => botSay(S.offline));
      }
      if (window.matchMedia('(min-width: 761px)').matches) setTimeout(() => input.focus({ preventScroll: true }), 60);
    }
    function closeChat() {
      panel.hidden = true;
      chat.classList.remove('is-open');
      launcher.setAttribute('aria-expanded', 'false');
    }
    launcher.addEventListener('click', () => (panel.hidden ? openChat() : closeChat()));
    $('[data-chat-close]', chat).addEventListener('click', closeChat);
    $$('[data-chat-open]').forEach((b) => b.addEventListener('click', openChat));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      ask(q);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden && (!modal || modal.hidden)) closeChat(); });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) closeModal();
    else if (mnav && !mnav.hidden) setNav(false);
  });

  /* ---------------------------------------------------------- home hero slideshow */
  const hero = $('[data-hero]');
  if (hero) {
    const slides = $$('.hero-slide', hero);
    const dots = $$('.hs-dot', hero);
    const count = $('.hs-count b', hero);
    const title = $('.hs-title', hero);
    const DUR = 6500;
    let cur = 0, timer = null, visible = true;
    hero.style.setProperty('--hs-dur', `${DUR}ms`);
    const go = (n) => {
      n = (n + slides.length) % slides.length;
      if (n === cur) return;
      slides.forEach((s) => s.classList.remove('is-prev'));
      slides[cur].classList.replace('is-active', 'is-prev');
      slides[n].classList.add('is-active');
      dots[cur].classList.remove('is-active');
      dots[n].classList.add('is-active');
      count.textContent = String(n + 1).padStart(2, '0');
      title.textContent = dots[n].dataset.title;
      cur = n;
    };
    const stop = () => { clearInterval(timer); timer = null; hero.classList.remove('is-playing'); };
    const play = () => {
      stop();
      if (reduced || !visible || document.hidden) return;
      void hero.offsetWidth; // restart the progress bar animation
      hero.classList.add('is-playing');
      timer = setInterval(() => go(cur + 1), DUR);
    };
    dots.forEach((d, n) => d.addEventListener('click', () => { go(n); play(); }));
    document.addEventListener('visibilitychange', play);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; play(); }, { threshold: 0.15 }).observe(hero);
    }
    play();
  }

  /* ---------------------------------------------------------- reveal on scroll */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sibs = Array.from(e.target.parentElement.children).filter((x) => x.classList.contains('reveal'));
      e.target.style.transitionDelay = `${(sibs.indexOf(e.target) % 4) * 80}ms`;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((r) => io.observe(r));
  } else reveals.forEach((r) => r.classList.add('is-in'));
  // Anything already scrolled past (anchor jumps, fast flicks) is shown too.
  let rq = 0;
  window.addEventListener('scroll', () => {
    if (rq) return;
    rq = requestAnimationFrame(() => {
      rq = 0;
      reveals.forEach((r) => { if (!r.classList.contains('is-in') && r.getBoundingClientRect().top < window.innerHeight) r.classList.add('is-in'); });
    });
  }, { passive: true });

  /* ---------------------------------------------------------- before / after sliders */
  $$('[data-ba]').forEach((ba) => {
    const stage = $('.ba-stage', ba);
    const range = $('.ba-range', ba);
    const set = (v) => stage.style.setProperty('--pos', `${v}%`);
    range.addEventListener('input', () => set(range.value));
    if (reduced || !('IntersectionObserver' in window)) return;
    // One gentle sweep the first time the slider is seen, to show it can be dragged.
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const keys = [[0, 50], [700, 22], [1500, 78], [2200, 50]];
      const t0 = performance.now();
      let touched = false;
      range.addEventListener('pointerdown', () => { touched = true; }, { once: true });
      const tick = (now) => {
        if (touched) return;
        const t = now - t0;
        let i = 0;
        while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
        const [ta, va] = keys[i], [tb, vb] = keys[i + 1];
        const p = Math.min(1, Math.max(0, (t - ta) / (tb - ta)));
        const ease = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const v = va + (vb - va) * ease;
        set(v.toFixed(2));
        range.value = Math.round(v);
        if (t < keys[keys.length - 1][0]) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 400);
    }, { threshold: 0.6 });
    io.observe(stage);
  });

  /* ---------------------------------------------------------- layer explorer tabs */
  $$('[data-layers]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  });

  /* ---------------------------------------------------------- gallery filters + lightbox */
  const filters = $$('.filter');
  filters.forEach((f) => f.addEventListener('click', () => {
    filters.forEach((x) => { x.classList.toggle('is-active', x === f); x.setAttribute('aria-pressed', String(x === f)); });
    $$('.g-item').forEach((g) => g.classList.toggle('is-hidden', f.dataset.filter !== 'all' && g.dataset.project !== f.dataset.filter));
  }));
  const lb = $('.lightbox');
  if (lb) {
    const lbImg = $('img', lb), lbCap = $('figcaption', lb);
    let items = [], idx = 0, opener = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      lbImg.src = items[idx].dataset.full;
      lbImg.alt = items[idx].dataset.caption;
      lbCap.textContent = items[idx].dataset.caption;
    };
    const close = () => { lb.hidden = true; body.classList.remove('modal-open'); opener && opener.focus(); };
    $$('[data-lb]').forEach((b) => b.addEventListener('click', () => {
      items = $$('[data-lb]').filter((x) => !x.closest('.is-hidden'));
      opener = b;
      show(items.indexOf(b));
      lb.hidden = false;
      body.classList.add('modal-open');
      $('.lb-close', lb).focus();
    }));
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', () => show(idx - 1));
    $('.lb-next', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      target && target.classList.add('is-in');
    }
  }

  /* ---------------------------------------------------------- maps (Leaflet on demand) */
  let leafletP = null;
  const loadLeaflet = () => {
    if (window.L) return Promise.resolve();
    if (leafletP) return leafletP;
    leafletP = new Promise((res, rej) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      css.crossOrigin = '';
      document.head.appendChild(css);
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      s.crossOrigin = '';
      s.onload = res;
      s.onerror = rej;
      document.head.appendChild(s);
    });
    return leafletP;
  };
  function initMap(el) {
    const cfg = JSON.parse(el.dataset.map);
    loadLeaflet().then(() => {
      const L = window.L;
      const map = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25 });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const pin = (cls, size) => L.divIcon({ className: 'cc-marker', html: `<span class="cc-pin ${cls}"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size * 1.2] });
      const pts = [cfg.base];
      L.marker(cfg.base, { icon: pin('base', 26), zIndexOffset: 500, keyboard: false })
        .addTo(map)
        .bindTooltip(cfg.baseLabel, { direction: 'top', offset: [0, -30] });
      cfg.points.forEach((p) => {
        const focus = p.s === cfg.focus;
        const m = L.marker(p.p, { icon: pin(focus ? 'focus' : '', focus ? 34 : 26), zIndexOffset: focus ? 1000 : 0, title: p.n });
        m.addTo(map).bindTooltip(p.n, { direction: 'top', offset: [0, focus ? -40 : -30], permanent: focus });
        if (!focus) m.on('click', () => { window.location.href = p.h; });
        pts.push(p.p);
      });
      if (cfg.focus && cfg.points.length === 1) L.polyline([cfg.base, cfg.points[0].p], { color: '#0b66ad', weight: 2.5, dashArray: '6 8', opacity: 0.85 }).addTo(map);
      map.fitBounds(pts, { padding: [46, 46], maxZoom: 11.5 });
      map.on('click focus', () => map.scrollWheelZoom.enable());
      el.classList.add('is-ready');
    }).catch(() => { /* map tiles unavailable: the placeholder stays */ });
  }
  const maps = $$('[data-map]');
  if (maps.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); initMap(e.target); } }), { rootMargin: '300px' });
      maps.forEach((m) => io.observe(m));
    } else maps.forEach(initMap);
  }

  /* ---------------------------------------------------------- estimate form → WhatsApp / SMS */
  const est = $('[data-estimate]');
  if (est) {
    const field = (n) => est.elements.namedItem(n);
    const pre = new URLSearchParams(location.search).get('service');
    if (pre && $(`option[value="${CSS.escape(pre)}"]`, field('service'))) field('service').value = pre;
    let via = 'wa';
    $$('[data-send]', est).forEach((b) => b.addEventListener('click', () => { via = b.dataset.send; }));
    est.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = field('name').value.trim();
      const phone = field('phone').value.trim();
      field('name').classList.toggle('is-invalid', !name);
      field('phone').classList.toggle('is-invalid', !phone);
      const err = $('.ef-error', est);
      if (!name || !phone) { err.hidden = false; (name ? field('phone') : field('name')).focus(); return; }
      err.hidden = true;
      const txt = (n) => { const el = field(n); return el && el.value ? el.options[el.selectedIndex].text : ''; };
      const ptype = (est.querySelector('input[name="ptype"]:checked') || {}).value || '';
      const size = field('size').value.trim();
      const details = field('details').value.trim();
      const lines = [S.estHeader, '', `${S.f.name}: ${name}`, `${S.f.phone}: ${phone}`];
      if (txt('city')) lines.push(`${S.f.city}: ${txt('city')}`);
      if (txt('service')) lines.push(`${S.f.service}: ${txt('service')}`);
      if (ptype) lines.push(`${S.f.ptype}: ${ptype}`);
      if (txt('area')) lines.push(`${S.f.area}: ${txt('area')}`);
      if (size) lines.push(`${S.f.size}: ${size} ${S.sqft}`);
      if (details) lines.push(`${S.f.details}: ${details}`);
      const text = lines.join('\n');
      if (via === 'wa') window.open(waHref(text), '_blank', 'noopener');
      else window.location.href = smsHref(text);
    });
  }

  /* ---------------------------------------------------------- language preference */
  $$('[data-lang-switch]').forEach((a) => a.addEventListener('click', () => {
    try { localStorage.setItem('cc-lang', a.dataset.langSwitch); } catch (_) { /* private mode */ }
  }));
  try {
    const pref = localStorage.getItem('cc-lang');
    const wantsEs = (navigator.languages || [navigator.language || '']).some((l) => /^es\b/i.test(l));
    // Desktop only: on phones the EN | ES switch sits in the header next to the menu.
    if (LANG === 'en' && !pref && wantsEs && window.matchMedia('(min-width: 761px)').matches) {
      setTimeout(() => {
        const t = document.createElement('div');
        t.className = 'lang-toast';
        t.setAttribute('role', 'status');
        t.innerHTML = `<span>${S.toastEs}</span><a href="${body.dataset.alt}" hreflang="es">${S.toastBtn}</a><button type="button" aria-label="${S.close}"><svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z"/></svg></button>`;
        $('a', t).addEventListener('click', () => localStorage.setItem('cc-lang', 'es'));
        $('button', t).addEventListener('click', () => { localStorage.setItem('cc-lang', 'en'); t.remove(); });
        body.appendChild(t);
      }, 1800);
    }
  } catch (_) { /* storage unavailable */ }
})();
