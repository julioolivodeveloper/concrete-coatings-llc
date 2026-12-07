// Shared helpers, components and the page layout.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { business as B, photos } from './data/business.mjs';
import { services } from './data/services.mjs';
import { areas } from './data/areas.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DIST = path.join(ROOT, 'dist');
export const TARGET = process.env.TARGET || 'ghpages';
export const BASE = TARGET === 'live' ? '' : '/concrete-coatings-llc';
export const ORIGIN = TARGET === 'live' ? process.env.SITE_URL || 'https://www.concretecoatingsllc.com' : 'https://julioolivodeveloper.github.io';
export const NOINDEX = TARGET !== 'live';
export const YEAR = new Date().getFullYear();
export const MANIFEST = JSON.parse(fs.readFileSync(path.join(DIST, 'assets/img/manifest.json'), 'utf8'));
export const ASSET_V = {}; // filled by build.mjs (content hashes)

export const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Per-page context: language helpers and URL builder. */
export function ctx(lang, pagePath) {
  return {
    lang,
    path: pagePath,
    t: (en, es) => (lang === 'es' ? es : en),
    L: (obj) => (obj && typeof obj === 'object' && 'en' in obj ? obj[lang] : obj),
    u: (p) => BASE + (lang === 'es' ? '/es' : '') + p,
  };
}
export const abs = (lang, p) => ORIGIN + BASE + (lang === 'es' ? '/es' : '') + p;
export const asset = (p) => `${BASE}/assets/${p}${ASSET_V[p] ? `?v=${ASSET_V[p]}` : ''}`;

// ------------------------------------------------------------------ icons
const iconCache = new Map();
export function icon(name, weight = 'duotone', cls = '') {
  const key = `${name}:${weight}`;
  if (!iconCache.has(key)) {
    const file = weight === 'regular' ? `${name}.svg` : `${name}-${weight}.svg`;
    const raw = fs.readFileSync(path.join(ROOT, 'node_modules/@phosphor-icons/core/assets', weight, file), 'utf8');
    iconCache.set(key, raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''));
  }
  return `<svg class="ic${cls ? ` ${cls}` : ''}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false">${iconCache.get(key)}</svg>`;
}
export const googleG = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
export const stars = (n = 5) => `<span class="stars" aria-label="${n} stars">${icon('star', 'fill').repeat(n)}</span>`;
export const logoMark = `<span class="logo-mark" aria-hidden="true"><img src="${BASE}/assets/img/logo-icon.webp" alt="" width="160" height="104"></span>`;
const brandImg = (cls = 'brand-logo') => `<img class="${cls}" src="${BASE}/assets/img/logo-h.webp" width="${MANIFEST['logo-h'].w}" height="${MANIFEST['logo-h'].h}" alt="Concrete Coatings LLC">`;

// ------------------------------------------------------------------ images
export function img(c, id, { alt, sizes = '100vw', cls = '', eager = false } = {}) {
  const m = MANIFEST[id];
  if (!m) throw new Error(`missing image ${id}`);
  const vs = m.variants;
  const src = vs.find((v) => v.w >= 960) || vs[vs.length - 1];
  const srcset = vs.map((v) => `${BASE}/assets/img/${v.file} ${v.w}w`).join(', ');
  const a = alt ?? (photos[id] ? photos[id].alt[c.lang] : '');
  return `<img src="${BASE}/assets/img/${src.file}" srcset="${srcset}" sizes="${sizes}" width="${src.w}" height="${src.h}" alt="${esc(a)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="background-color:${m.color}">`;
}

// ------------------------------------------------------------------ small parts
export const svcBy = Object.fromEntries(services.map((s) => [s.slug, s]));
export const areaBy = Object.fromEntries(areas.map((a) => [a.slug, a]));
export const areaLabel = (c, a) => (a.longName ? c.L(a.longName) : a.name);

export const waLink = (text) => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
export const smsLink = (text) => `sms:${B.phoneE164}?&body=${encodeURIComponent(text)}`;
export const telLink = `tel:${B.phoneE164}`;
export const estimateWord = (c) =>
  B.freeEstimates ? c.t('Free Estimate', 'Cotización gratis') : c.t('Get an Estimate', 'Pide una cotización');
export const estimateCta = (c) =>
  B.freeEstimates ? c.t('Get a Free Estimate', 'Pide tu cotización gratis') : c.t('Request an Estimate', 'Pide una cotización');

/** A button that opens the contact popup. `topic` personalises the WhatsApp/SMS text. */
export function contactBtn(c, { label, cls = 'btn btn-primary', topic = '', withIcon = true } = {}) {
  return `<button type="button" class="${cls}" data-contact${topic ? ` data-topic="${esc(topic)}"` : ''}>${esc(label ?? estimateCta(c))}${withIcon ? icon('arrow-right', 'bold') : ''}</button>`;
}
export const callBtn = (c, cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="${telLink}">${icon('phone')}<span>${B.phoneDisplay}</span></a>`;

export function eyebrow(text, light = false) {
  return `<p class="eyebrow${light ? ' eyebrow-light' : ''}">${esc(text)}</p>`;
}
export function sectionHead(c, { eyebrowText, title, lead, center = false, light = false }) {
  return `<div class="section-head${center ? ' center' : ''}">${eyebrowText ? eyebrow(eyebrowText, light) : ''}<h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
}

export function crumbs(c, items) {
  const all = [{ name: c.t('Home', 'Inicio'), href: '/' }, ...items];
  const html = `<nav class="crumbs" aria-label="${c.t('Breadcrumb', 'Ruta')}"><ol>${all
    .map((it, i) =>
      i === all.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${c.u(it.href)}">${esc(it.name)}</a></li>`,
    )
    .join('')}</ol></nav>`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(c.lang, it.href) })),
  };
  return { html, schema };
}

export function faqList(c, items, { open = 0 } = {}) {
  return `<div class="faq-list">${items
    .map(
      (f, i) =>
        `<details class="faq-item"${i < open ? ' open' : ''}><summary><span>${esc(c.L(f.q))}</span><span class="faq-icon" aria-hidden="true">${icon('plus', 'bold')}</span></summary><div class="faq-a"><p>${esc(c.L(f.a))}</p></div></details>`,
    )
    .join('')}</div>`;
}
export const faqSchema = (c, items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: c.L(f.q), acceptedAnswer: { '@type': 'Answer', text: c.L(f.a) } })),
});

export function serviceCard(c, s, { compact = false, photo = false } = {}) {
  const bg = photo && s.card;
  return `<a class="svc-card${compact ? ' compact' : ''}${bg ? ' has-photo' : ''}" href="${c.u(`/services/${s.slug}/`)}">
    ${bg ? `<span class="svc-bg" aria-hidden="true" style="--op:${s.card.pos}">${img(c, s.card.img, { alt: '', sizes: '(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 380px' })}</span>` : ''}
    <span class="svc-icon">${icon(s.icon)}</span>
    <span class="svc-body"><strong>${esc(c.L(s.name))}</strong>${compact ? '' : `<span>${esc(c.L(s.short))}</span>`}</span>
    <span class="svc-more">${compact ? '' : `<span>${c.t('Learn more', 'Ver más')}</span>`}${icon('arrow-right', 'bold')}</span>
  </a>`;
}

export function ctaBand(c, { title, text, topic = '' } = {}) {
  return `<section class="cta-band"><div class="container cta-in">
    <div class="cta-copy">
      <h2>${title ?? c.t('Ready for a floor you’ll <em>love</em>?', '¿Listo para un piso que te <em>encante</em>?')}</h2>
      <p>${esc(text ?? c.t('Tell us about your project. We’ll look at your concrete and give you a clear, honest price.', 'Cuéntanos de tu proyecto. Revisamos tu concreto y te damos un precio claro y honesto.'))}</p>
    </div>
    <div class="cta-actions">
      ${contactBtn(c, { cls: 'btn btn-light btn-lg', topic })}
      <a class="btn btn-outline-light btn-lg" href="${telLink}">${icon('phone')}<span>${B.phoneDisplay}</span></a>
    </div>
  </div></section>`;
}

export function reviewCard(c, r, { big = false } = {}) {
  const initials = r.name.split(' ').map((p) => p[0]).join('').slice(0, 2);
  const body = r.text.length
    ? `${r.title ? `<p class="rv-title">${esc(r.title)}</p>` : ''}${r.text.map((p) => `<p>${esc(p)}</p>`).join('')}`
    : `<p class="rv-empty">${c.t('Left a 5-star rating on Google.', 'Dejó una calificación de 5 estrellas en Google.')}</p>${
        r.ownerReply ? `<div class="rv-reply"><span>${c.t('Response from the owner', 'Respuesta del propietario')}</span><p>${esc(r.ownerReply)}</p></div>` : ''
      }`;
  return `<article class="review${big ? ' review-big' : ''}">
    <header><span class="rv-avatar" style="background:${r.color}">${esc(initials)}</span><span class="rv-who"><strong>${esc(r.name)}</strong><small>${esc(c.L(r.meta))}</small></span>${googleG}</header>
    ${stars()}
    <div class="rv-body">${body}</div>
    <a class="rv-link" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span>${c.t('View on Google', 'Ver en Google')}</span>${icon('arrow-up-right', 'bold')}</a>
  </article>`;
}

/** Leaflet map placeholder; app.js loads Leaflet when it scrolls into view. */
export function mapBox(c, { focus = null, height = 'tall', points = areas } = {}) {
  const cfg = {
    base: [B.lat, B.lng],
    baseLabel: c.t('Concrete Coatings LLC — 1001 McKenzie Ave', 'Concrete Coatings LLC — 1001 McKenzie Ave'),
    focus,
    points: points.map((a) => ({ n: a.name, s: a.slug, p: [a.lat, a.lng], h: c.u(`/service-areas/${a.slug}/`) })),
  };
  return `<div class="map-box map-${height}" data-map='${esc(JSON.stringify(cfg))}' role="img" aria-label="${c.t('Map of our service area in Northwest Florida', 'Mapa de nuestra zona de servicio en el noroeste de Florida')}"><div class="map-fallback">${icon('map-trifold')}<span>${c.t('Loading map…', 'Cargando mapa…')}</span></div></div>`;
}

// ------------------------------------------------------------------ layout
const navServices = (c) =>
  services
    .map((s) => `<a class="mega-item" href="${c.u(`/services/${s.slug}/`)}"><span class="mi-icon">${icon(s.icon)}</span><span>${esc(c.L(s.name))}</span></a>`)
    .join('');
const navAreas = (c) =>
  areas.map((a) => `<a class="mega-item area" href="${c.u(`/service-areas/${a.slug}/`)}">${icon('map-pin')}<span>${esc(a.name)}</span></a>`).join('');

/** EN | ES side by side; the current language is highlighted. */
function langSeg(c, cls = '') {
  const link = (l) => {
    const on = c.lang === l;
    return `<a href="${BASE}${l === 'es' ? '/es' : ''}${c.path}" hreflang="${l}" lang="${l}"${on ? ' aria-current="true" class="is-active"' : ` data-lang-switch="${l}"`}>${l.toUpperCase()}</a>`;
  };
  return `<div class="lang-seg${cls ? ` ${cls}` : ''}" role="group" aria-label="${c.t('Language', 'Idioma')}">${icon('translate')}${link('en')}${link('es')}</div>`;
}

function header(c, altHref) {
  const other = c.lang === 'en' ? 'es' : 'en';
  return `<a class="skip" href="#main">${c.t('Skip to content', 'Saltar al contenido')}</a>
<div class="topbar"><div class="container topbar-in">
  <p>${icon('map-pin')}<span>${c.t('Serving Bay County, 30A & Destin from Panama City, FL', 'Servimos el condado de Bay, la 30A y Destin desde Panama City, FL')}</span></p>
  <p class="topbar-r"><a href="${B.googleUrl}" target="_blank" rel="noopener" class="tb-rating">${stars()}<span>${c.t('5-star reviews on Google', 'Reseñas de 5 estrellas en Google')}</span></a><a href="${telLink}" class="tb-phone">${icon('phone')}<span>${B.phoneDisplay}</span></a></p>
</div></div>
<header class="site-header" data-header>
  <div class="container header-in">
    <a class="brand" href="${c.u('/')}" aria-label="Concrete Coatings LLC — ${c.t('home', 'inicio')}">${brandImg()}</a>
    <nav class="main-nav" aria-label="${c.t('Main', 'Principal')}">
      <ul>
        <li class="has-menu"><a class="nav-link" href="${c.u('/services/')}">${c.t('Services', 'Servicios')}${icon('caret-down', 'bold', 'caret')}</a>
          <div class="mega"><div class="mega-head"><p>${c.t('15 concrete services for homes & businesses', '15 servicios de concreto para casas y negocios')}</p><a href="${c.u('/services/')}">${c.t('All services', 'Todos los servicios')}${icon('arrow-right', 'bold')}</a></div><div class="mega-grid">${navServices(c)}</div></div></li>
        <li class="has-menu"><a class="nav-link" href="${c.u('/service-areas/')}">${c.t('Service Areas', 'Zonas')}${icon('caret-down', 'bold', 'caret')}</a>
          <div class="mega mega-areas"><div class="mega-head"><p>${c.t('Bay County & the Emerald Coast', 'El condado de Bay y la Costa Esmeralda')}</p><a href="${c.u('/service-areas/')}">${c.t('All areas', 'Todas las zonas')}${icon('arrow-right', 'bold')}</a></div><div class="mega-grid">${navAreas(c)}</div></div></li>
        <li class="has-menu"><a class="nav-link" href="${c.u('/gallery/')}">${c.t('Projects', 'Proyectos')}${icon('caret-down', 'bold', 'caret')}</a>
          <div class="drop"><a href="${c.u('/gallery/')}">${icon('images')}<span>${c.t('Project Gallery', 'Galería de proyectos')}</span></a><a href="${c.u('/before-after/')}">${icon('arrows-left-right')}<span>${c.t('Before & After', 'Antes y después')}</span></a></div></li>
        <li><a class="nav-link" href="${c.u('/about/')}">${c.t('About', 'Nosotros')}</a></li>
        <li><a class="nav-link" href="${c.u('/blog/')}">Blog</a></li>
        <li><a class="nav-link" href="${c.u('/faq/')}">FAQ</a></li>
        <li><a class="nav-link" href="${c.u('/contact/')}">${c.t('Contact', 'Contacto')}</a></li>
      </ul>
    </nav>
    <div class="header-actions">
      <a class="lang-switch" href="${altHref}" hreflang="${other}" lang="${other}" data-lang-switch="${other}" title="${c.t('Ver en español', 'View in English')}">${icon('translate')}<span>${other.toUpperCase()}</span></a>
      ${langSeg(c, 'lang-seg-header')}
      ${contactBtn(c, { label: estimateWord(c), cls: 'btn btn-primary btn-sm header-cta', withIcon: false })}
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="${c.t('Open menu', 'Abrir menú')}"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" hidden>
  <div class="mn-inner">
    <div class="mn-lang-top"><span>${c.t('Language', 'Idioma')}</span>${langSeg(c)}</div>
    <a class="mn-link" href="${c.u('/')}">${c.t('Home', 'Inicio')}</a>
    <details class="mn-group"><summary>${c.t('Services', 'Servicios')}${icon('caret-down', 'bold')}</summary><div class="mn-sub"><a href="${c.u('/services/')}"><strong>${c.t('All services', 'Todos los servicios')}</strong></a>${services.map((s) => `<a href="${c.u(`/services/${s.slug}/`)}">${esc(c.L(s.name))}</a>`).join('')}</div></details>
    <details class="mn-group"><summary>${c.t('Service Areas', 'Zonas de servicio')}${icon('caret-down', 'bold')}</summary><div class="mn-sub cols"><a href="${c.u('/service-areas/')}"><strong>${c.t('All areas', 'Todas las zonas')}</strong></a>${areas.map((a) => `<a href="${c.u(`/service-areas/${a.slug}/`)}">${esc(a.name)}</a>`).join('')}</div></details>
    <a class="mn-link" href="${c.u('/gallery/')}">${c.t('Project Gallery', 'Galería de proyectos')}</a>
    <a class="mn-link" href="${c.u('/before-after/')}">${c.t('Before & After', 'Antes y después')}</a>
    <a class="mn-link" href="${c.u('/about/')}">${c.t('About Us', 'Nosotros')}</a>
    <a class="mn-link" href="${c.u('/blog/')}">Blog</a>
    <a class="mn-link" href="${c.u('/faq/')}">${c.t('FAQ', 'Preguntas frecuentes')}</a>
    <a class="mn-link" href="${c.u('/contact/')}">${c.t('Contact Us', 'Contacto')}</a>
    <a class="mn-link" href="${c.u('/free-estimate/')}">${estimateWord(c)}</a>
    <div class="mn-actions">
      ${contactBtn(c, { cls: 'btn btn-primary btn-block' })}
      <a class="btn btn-ghost btn-block" href="${telLink}">${icon('phone')}<span>${B.phoneDisplay}</span></a>
    </div>
  </div>
</div>`;
}

function footer(c, altHref) {
  const other = c.lang === 'en' ? 'es' : 'en';
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="f-brand">
      <a class="brand brand-card" href="${c.u('/')}" aria-label="Concrete Coatings LLC — ${c.t('home', 'inicio')}">${brandImg()}</a>
      <p>${esc(c.t(DESCRIPTION.en, DESCRIPTION.es))}</p>
      <ul class="f-contact">
        <li>${icon('phone')}<a href="${telLink}">${B.phoneIntl}</a></li>
        <li>${icon('whatsapp-logo')}<a href="${waLink(c.t('Hi! I have a question about concrete coatings.', '¡Hola! Tengo una pregunta sobre recubrimientos de concreto.'))}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li>${icon('map-pin')}<a href="${B.googleUrl}" target="_blank" rel="noopener">${B.street}, ${B.city}, ${B.region} ${B.zip}</a></li>
      </ul>
      <a class="f-google" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span><strong>${c.t('Find us on Google', 'Encuéntranos en Google')}</strong>${stars()}</span></a>
    </div>
    <div class="f-col"><h3>${c.t('Services', 'Servicios')}</h3><ul>${services.map((s) => `<li><a href="${c.u(`/services/${s.slug}/`)}">${esc(c.L(s.name))}</a></li>`).join('')}</ul></div>
    <div class="f-col"><h3>${c.t('Service Areas', 'Zonas de servicio')}</h3><ul>${areas.map((a) => `<li><a href="${c.u(`/service-areas/${a.slug}/`)}">${esc(a.name)}</a></li>`).join('')}</ul></div>
    <div class="f-col"><h3>${c.t('Company', 'Empresa')}</h3><ul>
      <li><a href="${c.u('/about/')}">${c.t('About Us', 'Nosotros')}</a></li>
      <li><a href="${c.u('/gallery/')}">${c.t('Project Gallery', 'Galería de proyectos')}</a></li>
      <li><a href="${c.u('/before-after/')}">${c.t('Before & After', 'Antes y después')}</a></li>
      <li><a href="${c.u('/blog/')}">Blog</a></li>
      <li><a href="${c.u('/faq/')}">${c.t('FAQ', 'Preguntas frecuentes')}</a></li>
      <li><a href="${c.u('/contact/')}">${c.t('Contact Us', 'Contacto')}</a></li>
      <li><a href="${c.u('/free-estimate/')}">${estimateWord(c)}</a></li>
    </ul></div>
  </div>
  <div class="container f-bottom">
    <p>© ${YEAR} Concrete Coatings LLC · ${c.t('All rights reserved.', 'Todos los derechos reservados.')}</p>
    <a class="f-lang" href="${altHref}" hreflang="${other}" data-lang-switch="${other}">${icon('translate')}<span>${c.t('Español', 'English')}</span></a>
  </div>
</footer>`;
}

function contactModal(c) {
  return `<div class="modal" id="contact-modal" hidden>
  <div class="modal-backdrop" data-close></div>
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cm-title" tabindex="-1">
    <button class="modal-x" type="button" data-close aria-label="${c.t('Close', 'Cerrar')}">${icon('x', 'bold')}</button>
    <div class="cm-head">${logoMark}<div><h2 id="cm-title">${c.t('How would you like to reach us?', '¿Cómo prefieres contactarnos?')}</h2><p data-cm-topic>${c.t('Pick an option — we’ll get back to you as soon as possible.', 'Elige una opción y te respondemos lo antes posible.')}</p></div></div>
    <div class="cm-options">
      <a class="cm-opt cm-wa" data-cm="wa" href="${waLink('')}" target="_blank" rel="noopener"><span class="cm-ic">${icon('whatsapp-logo', 'fill')}</span><span class="cm-txt"><strong>WhatsApp</strong><small>${c.t('Chat with us — send photos of your floor', 'Escríbenos y manda fotos de tu piso')}</small></span>${icon('arrow-right', 'bold', 'cm-go')}</a>
      <a class="cm-opt cm-sms" data-cm="sms" href="${smsLink('')}"><span class="cm-ic">${icon('chat-circle-text', 'fill')}</span><span class="cm-txt"><strong>${c.t('Text message', 'Mensaje de texto')}</strong><small>${c.t('Send us an SMS', 'Mándanos un SMS')}</small></span>${icon('arrow-right', 'bold', 'cm-go')}</a>
      <a class="cm-opt cm-call" href="${telLink}"><span class="cm-ic">${icon('phone', 'fill')}</span><span class="cm-txt"><strong>${c.t('Call us', 'Llámanos')}</strong><small>${B.phoneDisplay}</small></span>${icon('arrow-right', 'bold', 'cm-go')}</a>
    </div>
    <div class="cm-foot">
      <button type="button" class="cm-copy" data-copy="${B.phoneIntl}">${icon('copy')}<span data-copy-label>${c.t('Copy number', 'Copiar número')}</span></button>
      <a href="${c.u('/free-estimate/')}" class="cm-form">${c.t('Prefer a form? Request an estimate', '¿Prefieres un formulario? Pide tu cotización')}${icon('arrow-right', 'bold')}</a>
    </div>
  </div>
</div>`;
}

function chatWidget(c) {
  return `<div class="chat" data-chat>
  <div class="chat-panel" id="chat-panel" role="dialog" aria-label="${c.t('Customer chat', 'Chat de atención')}" hidden>
    <header class="chat-head">
      ${logoMark}<div><strong>Concrete Coatings</strong><small><span class="online"></span>${c.t('Virtual assistant · Ask us anything', 'Asistente virtual · Pregúntanos lo que quieras')}</small></div>
      <button type="button" class="chat-x" data-chat-close aria-label="${c.t('Close chat', 'Cerrar chat')}">${icon('x', 'bold')}</button>
    </header>
    <div class="chat-log" aria-live="polite"></div>
    <div class="chat-chips"></div>
    <form class="chat-form" autocomplete="off">
      <label class="sr-only" for="chat-input">${c.t('Type your question', 'Escribe tu pregunta')}</label>
      <input id="chat-input" type="text" maxlength="300" placeholder="${c.t('Type your question…', 'Escribe tu pregunta…')}">
      <button type="submit" aria-label="${c.t('Send', 'Enviar')}">${icon('paper-plane-right', 'fill')}</button>
    </form>
    <div class="chat-human">${c.t('Prefer a person?', '¿Prefieres a una persona?')} <a href="${waLink(c.t('Hi! I have a question about concrete coatings.', '¡Hola! Tengo una pregunta sobre recubrimientos de concreto.'))}" target="_blank" rel="noopener">WhatsApp</a> · <a href="${telLink}">${c.t('Call', 'Llamar')}</a></div>
  </div>
  <button class="chat-launcher" type="button" aria-controls="chat-panel" aria-expanded="false">
    <span class="cl-open">${icon('chats-circle', 'fill')}</span><span class="cl-close">${icon('x', 'bold')}</span>
    <span class="cl-label">${c.t('Chat with us', 'Chatea con nosotros')}</span>
  </button>
</div>`;
}

function mobileBar(c) {
  return `<div class="mbar" role="navigation" aria-label="${c.t('Quick contact', 'Contacto rápido')}">
  <a href="${telLink}">${icon('phone', 'fill')}<span>${c.t('Call', 'Llamar')}</span></a>
  <a href="${waLink(c.t('Hi! I’d like a free estimate for my concrete project.', '¡Hola! Me gustaría una cotización gratis para mi proyecto de concreto.'))}" target="_blank" rel="noopener" class="mb-wa">${icon('whatsapp-logo', 'fill')}<span>WhatsApp</span></a>
  <button type="button" data-contact class="mb-cta">${icon('clipboard-text', 'fill')}<span>${B.freeEstimates ? c.t('Free Estimate', 'Cotizar gratis') : c.t('Estimate', 'Cotizar')}</span></button>
</div>`;
}

export const DESCRIPTION = {
  en: 'We specialize in professional concrete coatings, epoxy flooring, concrete polishing, and restoration services for residential and commercial properties. We proudly serve Bay County and surrounding areas in Florida, providing flooring solutions designed to enhance the appearance, durability, and functionality of your property.',
  es: 'Nos especializamos en recubrimientos de concreto profesionales, pisos epóxicos, pulido y restauración de concreto para propiedades residenciales y comerciales. Servimos con orgullo al condado de Bay y sus alrededores en Florida, con soluciones de pisos diseñadas para mejorar la apariencia, la durabilidad y la funcionalidad de tu propiedad.',
};

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${ORIGIN}${BASE}/#business`,
    name: B.name,
    url: `${ORIGIN}${BASE}/`,
    telephone: '+1-912-230-6978',
    image: `${ORIGIN}${BASE}/assets/img/og-image.jpg`,
    logo: `${ORIGIN}${BASE}/assets/img/logo-512.png`,
    description: DESCRIPTION.en,
    address: { '@type': 'PostalAddress', streetAddress: B.street, addressLocality: B.city, addressRegion: B.region, postalCode: B.zip, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: B.lat, longitude: B.lng },
    hasMap: B.googleUrl,
    sameAs: [B.googlePlaceUrl],
    areaServed: areas.map((a) => ({ '@type': a.slug === '30a' ? 'Place' : 'City', name: a.slug === '30a' ? 'Scenic Highway 30A, FL' : `${a.name}, FL` })),
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name.en, url: abs('en', `/services/${s.slug}/`) } })),
  };
}

/**
 * Full HTML document. `c.path` is the language-neutral path ("/services/").
 */
export function layout(c, { title, desc, body, schema = [], image, type = 'website', bodyClass = '', noindex = false }) {
  const altLang = c.lang === 'en' ? 'es' : 'en';
  const altHref = BASE + (altLang === 'es' ? '/es' : '') + c.path;
  const canonical = abs(c.lang, c.path);
  const ogImg = image ? `${ORIGIN}${BASE}/assets/img/${MANIFEST[image].variants.at(-1).file}` : `${ORIGIN}${BASE}/assets/img/og-image.jpg`;
  // Brand suffix only when it still fits in what Google shows (~65 chars).
  const fullTitle = title.includes('Concrete Coatings LLC') || title.length > 44 ? title : `${title} | Concrete Coatings LLC`;
  const ld = [businessSchema(), ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${NOINDEX || noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${abs('en', c.path)}">
<link rel="alternate" hreflang="es" href="${abs('es', c.path)}">
<link rel="alternate" hreflang="x-default" href="${abs('en', c.path)}">
<meta name="theme-color" content="#0B1626">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Concrete Coatings LLC">
<meta property="og:locale" content="${c.lang === 'es' ? 'es_US' : 'en_US'}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${BASE}/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${BASE}/assets/img/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${BASE}/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${asset('styles.css')}">
${ld}
</head>
<body class="${bodyClass}" data-base="${BASE}" data-lang="${c.lang}" data-alt="${altHref}">
${header(c, altHref)}
<main id="main">
${body}
</main>
${footer(c, altHref)}
${contactModal(c)}
${chatWidget(c)}
${mobileBar(c)}
<script src="${asset('app.js')}" defer></script>
</body>
</html>
`;
}
