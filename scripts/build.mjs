// Builds the whole bilingual site into dist/ (English at the root, Spanish in /es/).
// Run `npm run photos` first when photos change; then `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, DIST, BASE, ORIGIN, NOINDEX, TARGET, ASSET_V, ctx, layout, abs } from './lib.mjs';
import * as P from './pages.mjs';
import { services } from './data/services.mjs';
import { areas } from './data/areas.mjs';
import { posts } from './data/blog.mjs';
import { faq } from './data/faq.mjs';
import { business as B } from './data/business.mjs';

const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);

// ---------------------------------------------------------------- clean (keep processed images)
for (const entry of fs.readdirSync(DIST)) {
  if (['assets', 'apple-touch-icon.png', 'favicon-32.png'].includes(entry)) continue;
  fs.rmSync(path.join(DIST, entry), { recursive: true, force: true });
}
for (const entry of fs.readdirSync(path.join(DIST, 'assets'))) {
  if (entry !== 'img') fs.rmSync(path.join(DIST, 'assets', entry), { recursive: true, force: true });
}

// ---------------------------------------------------------------- chat knowledge base
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9$ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const SVC_KEYS = {
  'epoxy-flooring': ['epoxy', 'epoxi', 'epoxico', 'epoxy floor', 'piso epoxico', 'pisos epoxicos', 'resin', 'resina'],
  'metallic-epoxy-flooring': ['metallic', 'metalico', 'metalicos', 'marble', 'marmol', '3d'],
  'flake-floor-systems': ['flake', 'flakes', 'chip', 'chips', 'escamas', 'hojuelas', 'confetti', 'granite', 'granito'],
  'concrete-polishing': ['polish', 'polished', 'polishing', 'polished concrete', 'pulido', 'pulir', 'concreto pulido'],
  'concrete-grinding': ['grind', 'grinding', 'desbaste', 'desbastar', 'remove paint', 'quitar pintura', 'glue', 'pegamento', 'old epoxy'],
  'concrete-sealing': ['seal', 'sealer', 'sealing', 'sealant', 'sellado', 'sellador', 'sellar', 'driveway', 'entrada de auto'],
  'concrete-coatings': ['coating', 'coatings', 'recubrimiento', 'recubrimientos', 'polyurea', 'poliurea'],
  'concrete-surface-preparation': ['prep', 'preparation', 'surface prep', 'preparacion', 'moisture', 'humedad'],
  'concrete-repairs': ['repair', 'repairs', 'crack', 'cracks', 'cracked', 'spall', 'reparar', 'reparacion', 'grieta', 'grietas'],
  'garage-floor-coatings': ['garage', 'garages', 'garaje', 'garajes', 'cochera', 'hot tire', 'llanta', 'llantas'],
  'commercial-concrete-coatings': ['commercial', 'business', 'restaurant', 'warehouse', 'store', 'shop floor', 'comercial', 'negocio', 'restaurante', 'bodega', 'tienda'],
  'residential-concrete-coatings': ['residential', 'home', 'house', 'residencial', 'casa', 'hogar'],
  'decorative-concrete-finishes': ['decorative', 'color', 'colors', 'custom', 'decorativo', 'decorativos', 'colores', 'diseno'],
  'concrete-restoration': ['restore', 'restoration', 'old concrete', 'stain', 'stains', 'rust', 'restaurar', 'restauracion', 'manchas', 'oxido'],
  'floor-polishing': ['floor polishing', 'shine', 'dull', 'refresh', 'pulido de pisos', 'opaco', 'renovar'],
};
const AREA_KEYS = { 'panama-city-beach': ['pcb'], '30a': ['30 a', 'seaside', 'watercolor', 'seagrove', 'grayton', 'alys beach', 'blue mountain'], 'santa-rosa-beach': ['srb'], 'mexico-beach': ['mexico'] };

function chatKB(lang) {
  const c = ctx(lang, '/');
  const T = c.t;
  const contact = { t: T('Contact options', 'Opciones de contacto'), kind: 'contact' };
  const wa = { t: 'WhatsApp', kind: 'wa' };
  const call = { t: T('Call', 'Llamar'), kind: 'call' };
  const page = (t, p) => ({ t, h: c.u(p) });
  const f = (i) => c.L(faq[i].a);
  const intents = [
    { k: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'hola', 'buenas', 'buenos dias', 'buenas tardes', 'que tal'], a: T('Hi! 👋 How can I help with your concrete project today?', '¡Hola! 👋 ¿En qué te puedo ayudar con tu proyecto de concreto?'), chips: true },
    { k: ['thanks', 'thank you', 'thx', 'gracias', 'muchas gracias'], a: T('You’re welcome! If you need anything else, I’m here — or reach our team directly.', '¡Con gusto! Si necesitas algo más, aquí estoy, o habla directo con nuestro equipo.'), links: [wa, call] },
    { k: ['service', 'services', 'what do you do', 'what do you offer', 'offer', 'servicio', 'servicios', 'que hacen', 'que ofrecen', 'ofrecen'], a: T('We offer 15 concrete services for homes and businesses: epoxy, metallic epoxy and flake floors, garage coatings, polishing, grinding, sealing, repairs, restoration and more.', 'Ofrecemos 15 servicios de concreto para casas y negocios: pisos epóxicos, epóxico metálico y escamas, recubrimientos de garaje, pulido, desbaste, sellado, reparaciones, restauración y más.'), links: [page(T('All services', 'Todos los servicios'), '/services/'), page(c.L(services[9].name), '/services/garage-floor-coatings/'), page(c.L(services[2].name), '/services/flake-floor-systems/')] },
    ...services.map((s) => ({ k: SVC_KEYS[s.slug], a: `${c.L(s.name)}: ${c.L(s.short)}`, links: [page(T('Learn more', 'Ver más'), `/services/${s.slug}/`), contact] })),
    { k: ['area', 'areas', 'where', 'serve', 'service area', 'come to', 'zona', 'zonas', 'donde', 'cobertura', 'trabajan en', 'llegan'], a: T(`We are based in Panama City and serve 15 communities: ${areas.map((a) => a.name).join(', ')}.`, `Estamos en Panama City y atendemos 15 comunidades: ${areas.map((a) => a.name).join(', ')}.`), links: [page(T('Service areas', 'Zonas de servicio'), '/service-areas/')] },
    ...areas.map((a) => ({ k: [norm(a.name), ...(AREA_KEYS[a.slug] || [])], a: T(`Yes! We serve ${a.slug === '30a' ? 'Scenic 30A' : a.name} (${a.county}). We can set up an estimate there.`, `¡Sí! Atendemos ${a.slug === '30a' ? 'la 30A' : a.name} (${a.county}). Podemos agendar una cotización ahí.`), links: [page(a.name, `/service-areas/${a.slug}/`), contact] })),
    { k: ['price', 'prices', 'cost', 'costs', 'how much', 'how much for', 'how much is', 'how much does', 'how much would', 'cuanto cobran', 'cuanto sale', 'cuanto me cuesta', 'pricing', 'quote', 'square foot', 'sq ft', 'per foot', 'precio', 'precios', 'costo', 'cuesta', 'cuanto', 'cuanto cuesta', 'presupuesto', 'pie cuadrado'], a: T('Every floor is different — price depends on size, the condition of the concrete and the system. As a reference, professional flake garage systems typically run about $5–$9 per sq ft. For your exact price, request a free estimate.', 'Cada piso es diferente: el precio depende del tamaño, el estado del concreto y el sistema. Como referencia, los sistemas profesionales de escamas para garaje suelen costar alrededor de $5–$9 por pie cuadrado. Para tu precio exacto, pide una cotización gratis.'), links: [contact, page(T('Cost guide', 'Guía de precios'), '/blog/garage-floor-coating-cost-bay-county/')] },
    { k: ['estimate', 'free estimate', 'appointment', 'schedule a visit', 'visit', 'book', 'cotizacion', 'cotizacion gratis', 'cita', 'agendar', 'visita'], a: B.freeEstimates ? T('Estimates are free! Choose how you’d like to reach us, or fill out the short form.', '¡Las cotizaciones son gratis! Elige cómo quieres contactarnos o llena el formulario corto.') : T('Choose how you’d like to reach us, or fill out the short form.', 'Elige cómo quieres contactarnos o llena el formulario corto.'), links: [contact, page(T('Estimate form', 'Formulario'), '/free-estimate/')] },
    { k: ['call', 'phone', 'number', 'talk', 'person', 'human', 'agent', 'whatsapp', 'text', 'sms', 'contact', 'llamar', 'telefono', 'numero', 'hablar', 'persona', 'humano', 'contacto', 'mensaje'], a: T(`You can reach our team at ${B.phoneDisplay} by call, text or WhatsApp.`, `Puedes hablar con nuestro equipo al ${B.phoneDisplay} por llamada, texto o WhatsApp.`), links: [wa, call, contact] },
    { k: ['hours', 'open', 'opening', 'closed', 'weekend', 'saturday', 'sunday', 'horario', 'horarios', 'abierto', 'abren', 'cierran', 'sabado', 'domingo', 'fin de semana'], a: T('Send us a WhatsApp or text anytime and we’ll reply as soon as we can, or call to set up a visit.', 'Mándanos WhatsApp o mensaje de texto cuando quieras y te respondemos lo antes posible, o llámanos para agendar una visita.'), links: [wa, call] },
    { k: ['address', 'located', 'location', 'office', 'directions', 'direccion', 'ubicados', 'ubicacion', 'oficina', 'como llegar'], a: T(`We are at ${B.street}, ${B.city}, ${B.region} ${B.zip}.`, `Estamos en ${B.street}, ${B.city}, ${B.region} ${B.zip}.`), links: [{ t: 'Google Maps', h: B.googleUrl, ext: true }, page(T('Contact page', 'Contacto'), '/contact/')] },
    { k: ['how long', 'take', 'days', 'duration', 'timeline', 'cuanto tarda', 'cuanto tiempo', 'dias', 'tarda', 'demora'], a: f(3), links: [contact] },
    { k: ['drive', 'park', 'walk on', 'cure', 'curing', 'dry', 'manejar', 'estacionar', 'caminar', 'curado', 'secar', 'seca'], a: f(4) },
    { k: ['slip', 'slippery', 'slick', 'safe', 'resbala', 'resbaloso', 'resbalosa', 'resbaladizo', 'antideslizante', 'seguro'], a: f(7), links: [page(T('Flake floors', 'Pisos de escamas'), '/services/flake-floor-systems/')] },
    { k: ['outdoor', 'outside', 'porch', 'patio', 'pool', 'pool deck', 'lanai', 'splash pad', 'exterior', 'exteriores', 'afuera', 'porche', 'alberca', 'piscina', 'terraza'], a: f(8), links: [page(T('Residential coatings', 'Recubrimientos residenciales'), '/services/residential-concrete-coatings/'), page(T('Gallery', 'Galería'), '/gallery/')] },
    { k: ['polyaspartic', 'poliaspartico', 'difference', 'diferencia', 'vs', 'versus'], a: f(6), links: [page(T('Read the comparison', 'Leer la comparación'), '/blog/epoxy-vs-polyaspartic-florida/')] },
    { k: ['clean', 'cleaning', 'maintain', 'maintenance', 'care', 'limpiar', 'limpieza', 'mantenimiento', 'cuidado', 'cuidar'], a: f(10) },
    { k: ['review', 'reviews', 'rating', 'google', 'testimonials', 'resena', 'resenas', 'opiniones', 'calificacion', 'testimonios'], a: T('Every review on our Google profile is 5 stars — customers mention our professionalism, honesty and fast work.', 'Todas las reseñas de nuestro perfil de Google son de 5 estrellas; los clientes destacan nuestro profesionalismo, honestidad y rapidez.'), links: [{ t: T('View on Google', 'Ver en Google'), h: B.googleUrl, ext: true }] },
    { k: ['photo', 'photos', 'pictures', 'gallery', 'portfolio', 'examples', 'before and after', 'foto', 'fotos', 'galeria', 'trabajos', 'ejemplos', 'antes y despues'], a: T('Take a look at our real projects — a flake garage, a front porch and a backyard splash pad.', 'Mira nuestros proyectos reales: un garaje con escamas, un porche y una zona de juegos acuática.'), links: [page(T('Project gallery', 'Galería'), '/gallery/'), page(T('Before & after', 'Antes y después'), '/before-after/')] },
    { k: ['warranty', 'guarantee', 'garantia'], a: T('Ask us during your estimate — we’ll explain the options for the system you choose.', 'Pregúntanos durante tu cotización y te explicamos las opciones del sistema que elijas.'), links: [contact] },
    { k: ['financing', 'payment', 'pay', 'credit card', 'financiamiento', 'pago', 'pagar', 'tarjeta'], a: T('Ask us about payment options when we send your estimate.', 'Pregúntanos por las formas de pago cuando te enviemos la cotización.'), links: [contact] },
    { k: ['diy', 'kit', 'home depot', 'lowes', 'myself', 'hacerlo yo', 'kit casero'], a: T('Store-bought kits are thin coatings over acid-etched concrete, and in Florida humidity they often peel under hot tires. Professional systems start with diamond grinding and industrial-grade resins.', 'Los kits de tienda son capas delgadas sobre concreto tratado con ácido, y con la humedad de Florida suelen despegarse con las llantas calientes. Los sistemas profesionales empiezan con desbaste con diamante y resinas de grado industrial.'), links: [page(T('Read more', 'Leer más'), '/blog/garage-floor-coating-cost-bay-county/')] },
    { k: ['blog', 'article', 'articles', 'tips', 'guide', 'consejos', 'articulos', 'guia'], a: T('Our blog has guides on prices, materials and care.', 'Nuestro blog tiene guías de precios, materiales y cuidado.'), links: [page('Blog', '/blog/')] },
    { k: ['spanish', 'espanol', 'english', 'ingles'], a: T('This site is available in English and Spanish.', 'Este sitio está disponible en inglés y español.'), links: [{ t: T('Ver en español', 'View in English'), h: BASE + (lang === 'es' ? '' : '/es') + '/' }] },
  ].map((it) => ({ ...it, k: it.k.map(norm) }));
  return {
    greet: T('Hi! 👋 I’m the Concrete Coatings virtual assistant. Ask me about services, prices, areas we serve or timing.', '¡Hola! 👋 Soy el asistente virtual de Concrete Coatings. Pregúntame por servicios, precios, zonas o tiempos.'),
    fallback: T('I’m not sure I got that. You can ask about services, prices, areas or timing — or talk to our team directly:', 'No estoy seguro de haber entendido. Puedes preguntar por servicios, precios, zonas o tiempos, o hablar directo con nuestro equipo:'),
    fallbackLinks: [wa, call, contact],
    chips: [
      [T('Services', 'Servicios'), T('services', 'servicios')],
      [T('Prices', 'Precios'), T('how much does it cost', 'cuanto cuesta')],
      [T('Areas we serve', 'Zonas'), T('areas', 'zonas')],
      [T('How long does it take?', '¿Cuánto tarda?'), T('how long', 'cuanto tarda')],
      [estimateLabel(T), T('free estimate', 'cotizacion gratis')],
      [T('Talk to a person', 'Hablar con alguien'), T('talk to a person', 'hablar con una persona')],
    ],
    intents,
  };
}
function estimateLabel(T) {
  return B.freeEstimates ? T('Free estimate', 'Cotización gratis') : T('Estimate', 'Cotización');
}

const kbV = {};
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
for (const lang of ['en', 'es']) {
  const json = JSON.stringify(chatKB(lang));
  kbV[lang] = hash(json);
  fs.writeFileSync(path.join(DIST, `assets/chat-kb-${lang}.json`), json);
}

// ---------------------------------------------------------------- css / js with content hashes
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
const js = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8').replace('__KB_EN__', kbV.en).replace('__KB_ES__', kbV.es);
fs.writeFileSync(path.join(DIST, 'assets/styles.css'), css);
fs.writeFileSync(path.join(DIST, 'assets/app.js'), js);
ASSET_V['styles.css'] = hash(css);
ASSET_V['app.js'] = hash(js);

// Speckle tile (the "flake floor" texture used on dark sections), seeded so builds are stable.
function speckle(fill, n, seed) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = rnd() * 320, y = rnd() * 320, r = 1.2 + rnd() * 2.6, k = 4 + Math.floor(rnd() * 3), rot = rnd() * 6.28;
    const pts = [];
    for (let j = 0; j < k; j++) {
      const a = rot + (j * 6.28) / k + (rnd() - 0.5) * 0.7, rr = r * (0.55 + rnd() * 0.6);
      pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
    }
    out += `<polygon points="${pts.join(' ')}" opacity="${(0.05 + rnd() * 0.13).toFixed(2)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" fill="${fill}">${out}</svg>`;
}
fs.writeFileSync(path.join(DIST, 'assets/speckle-light.svg'), speckle('#ffffff', 170, 42));


// ---------------------------------------------------------------- pages
const written = [];
function write(lang, p, page, { sitemap = true } = {}) {
  const c = ctx(lang, p);
  const html = layout(c, page);
  const rel = (lang === 'es' ? 'es' : '') + p;
  const file = p.endsWith('.html') ? path.join(DIST, rel) : path.join(DIST, rel, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (sitemap && lang === 'en') written.push(p);
}

for (const lang of ['en', 'es']) {
  const c = (p) => ctx(lang, p);
  write(lang, '/', P.home(c('/')));
  write(lang, '/about/', P.about(c('/about/')));
  write(lang, '/services/', P.servicesHub(c('/services/')));
  for (const s of services) write(lang, `/services/${s.slug}/`, P.servicePage(c(`/services/${s.slug}/`), s));
  write(lang, '/service-areas/', P.areasHub(c('/service-areas/')));
  areas.forEach((a, i) => write(lang, `/service-areas/${a.slug}/`, P.areaPage(c(`/service-areas/${a.slug}/`), a, i)));
  write(lang, '/gallery/', P.gallery(c('/gallery/')));
  write(lang, '/before-after/', P.beforeAfterPage(c('/before-after/')));
  write(lang, '/blog/', P.blogIndex(c('/blog/')));
  for (const post of posts) write(lang, `/blog/${post.slug}/`, P.blogPost(c(`/blog/${post.slug}/`), post));
  write(lang, '/faq/', P.faqPage(c('/faq/')));
  write(lang, '/contact/', P.contact(c('/contact/')));
  write(lang, '/free-estimate/', P.estimate(c('/free-estimate/')));
}
// 404 (GitHub Pages serves /404.html for any missing path)
{
  const page = P.notFound(ctx('en', '/'));
  fs.writeFileSync(path.join(DIST, '404.html'), layout(ctx('en', '/'), { ...page, noindex: true }));
  fs.writeFileSync(path.join(DIST, 'es/404.html'), layout(ctx('es', '/'), { ...P.notFound(ctx('es', '/')), noindex: true }));
}

// ---------------------------------------------------------------- sitemap / robots
const today = new Date().toISOString().slice(0, 10);
const sm = written
  .map(
    (p) => `<url><loc>${abs('en', p)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${abs('en', p)}"/><xhtml:link rel="alternate" hreflang="es" href="${abs('es', p)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs('en', p)}"/></url>
<url><loc>${abs('es', p)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${abs('en', p)}"/><xhtml:link rel="alternate" hreflang="es" href="${abs('es', p)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs('en', p)}"/></url>`,
  )
  .join('\n');
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}${BASE}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

console.log(`[${TARGET}] ${written.length * 2} pages (EN+ES) -> dist/  base="${BASE}"`);
