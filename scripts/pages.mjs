// Page bodies. Every function returns { title, desc, body, schema, ... } for layout().
import { business as B, projects, reviews, photos, beforeAfter } from './data/business.mjs';
import { services, processes } from './data/services.mjs';
import { areas } from './data/areas.mjs';
import { faq } from './data/faq.mjs';
import { posts } from './data/blog.mjs';
import {
  esc, icon, img, googleG, stars, logoMark, contactBtn, callBtn, eyebrow, sectionHead, crumbs, faqList, faqSchema,
  serviceCard, ctaBand, reviewCard, mapBox, svcBy, areaBy, areaLabel, waLink, smsLink, telLink, estimateWord,
  estimateCta, abs, ORIGIN, BASE, DESCRIPTION,
} from './lib.mjs';

const COUNTY_ES = { 'Bay County': 'Condado de Bay', 'Walton County': 'Condado de Walton', 'Okaloosa County': 'Condado de Okaloosa' };
const county = (c, name) => c.t(name, COUNTY_ES[name]);
const projectOf = (id) => projects.find((p) => p.id === photos[id].project);
const waMsg = (c, topic) =>
  topic
    ? c.t(`Hi Concrete Coatings LLC! I’d like a free estimate for ${topic}.`, `¡Hola Concrete Coatings LLC! Me gustaría una cotización gratis para ${topic}.`)
    : c.t('Hi Concrete Coatings LLC! I’d like a free estimate for my concrete project.', '¡Hola Concrete Coatings LLC! Me gustaría una cotización gratis para mi proyecto de concreto.');

/** Background photo slideshow (home + services heroes). slides: [{ id, pos, title }] */
function slideshow(c, slides) {
  const total = String(slides.length).padStart(2, '0');
  return {
    bg: `<div class="hero-media-bg" aria-hidden="true">${slides.map((s, i) => `<div class="hero-slide${i === 0 ? ' is-active' : ''}" style="--op:${s.pos}">${img(c, s.id, { alt: '', sizes: '100vw', eager: i === 0 })}</div>`).join('')}</div>
  <div class="hero-shade" aria-hidden="true"></div>`,
    controls: `<div class="container hero-controls">
    <p class="hs-caption"><span class="hs-count"><b>01</b> / ${total}</span><span class="hs-title">${esc(slides[0].title)}</span></p>
    <div class="hs-dots">${slides.map((s, i) => `<button type="button" class="hs-dot${i === 0 ? ' is-active' : ''}" data-title="${esc(s.title)}" aria-label="${c.t('Show photo', 'Ver foto')} ${i + 1}: ${esc(s.title)}"><span></span></button>`).join('')}</div>
  </div>`,
  };
}

const heroTrust = (c) => `<ul class="hero-trust">
        <li><a href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span>${stars()}<small>${c.t('5-star reviews on Google', 'Reseñas de 5 estrellas en Google')}</small></span></a></li>
        <li>${icon('house-line')}<span><strong>${c.t('Residential', 'Residencial')}</strong><small>${c.t('& commercial', 'y comercial')}</small></span></li>
        <li>${icon('shield-check')}<span><strong>${c.t('Prep-first', 'Preparación')}</strong><small>${c.t('built to last', 'que dura')}</small></span></li>
      </ul>`;

function pageHero(c, { cr, eyebrowText, title, lead, media = '', actions = true, topic = '', cls = '', slides = null, trust = false }) {
  const show = slides ? slideshow(c, slides) : null;
  return `<section class="page-hero ${cls}${show ? ' hero-slides' : ''}"${show ? ' data-hero' : ''}>${show ? show.bg : '<div class="page-hero-bg" aria-hidden="true"></div>'}<div class="container"><div class="ph-grid${media ? ' has-media' : ''}"><div class="ph-copy">${cr.html}${eyebrowText ? eyebrow(eyebrowText, true) : ''}<h1>${title}</h1>${lead ? `<p class="ph-lead">${lead}</p>` : ''}${
    actions ? `<div class="ph-actions">${contactBtn(c, { topic })}${callBtn(c, 'btn btn-glass')}</div>` : ''
  }${trust ? heroTrust(c) : ''}</div>${media}</div></div>${show ? show.controls : ''}</section>`;
}

function processSteps(c) {
  const steps = [
    ['chat-circle-text', c.t('Free estimate', 'Cotización gratis'), c.t('Call, text or WhatsApp us. We look at your concrete, talk colors and give you a clear price.', 'Llámanos o escríbenos por texto o WhatsApp. Revisamos tu concreto, elegimos colores y te damos un precio claro.')],
    ['disc', c.t('Surface prep', 'Preparación'), c.t('Diamond grinding, a moisture check and crack repair create the foundation for a lasting bond.', 'Desbaste con diamante, revisión de humedad y reparación de grietas crean la base para una adherencia duradera.')],
    ['paint-roller', c.t('Coating system', 'Sistema de recubrimiento'), c.t('Base coat, your flakes, metallics or color, then a tough clear topcoat.', 'Capa base, tus escamas, metálicos o color, y después una capa final transparente y resistente.')],
    ['seal-check', c.t('Enjoy your floor', 'Disfruta tu piso'), c.t('We walk the finished floor with you and share simple care tips.', 'Revisamos contigo el piso terminado y te damos consejos sencillos de cuidado.')],
  ];
  if (!B.freeEstimates) steps[0][1] = c.t('Estimate', 'Cotización');
  return `<ol class="steps">${steps
    .map(([ic, t, d], i) => `<li class="step reveal"><span class="step-n">0${i + 1}</span><span class="step-ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`)
    .join('')}</ol>`;
}

function reviewsStrip(c, pick = [0, 1, 2]) {
  return `<section class="section section-sand"><div class="container">
    <div class="rv-head">${sectionHead(c, { eyebrowText: c.t('Google reviews', 'Reseñas de Google'), title: c.t('Trusted by our <em>neighbors</em>', 'La confianza de nuestros <em>vecinos</em>') })}
    <a class="rv-summary" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span><strong>${c.t('5-star reviews', 'Reseñas de 5 estrellas')}</strong>${stars()}<small>${c.t('Read them all on Google', 'Léelas todas en Google')}</small></span></a></div>
    <div class="rv-row">${pick.map((i) => reviewCard(c, reviews[i])).join('')}</div>
  </div></section>`;
}

function baSlider(c, { before, after, beforeLabel, afterLabel, note, eager = false }) {
  return `<figure class="ba" data-ba>
    <div class="ba-stage">
      <div class="ba-img ba-after">${img(c, after, { alt: afterLabel, sizes: '(max-width: 900px) 94vw, 640px', eager })}</div>
      <div class="ba-img ba-before">${img(c, before, { alt: beforeLabel, sizes: '(max-width: 900px) 94vw, 640px', eager })}</div>
      <span class="ba-tag ba-tag-l">${esc(beforeLabel)}</span><span class="ba-tag ba-tag-r">${esc(afterLabel)}</span>
      <span class="ba-line" aria-hidden="true"><span class="ba-knob">${icon('arrows-left-right', 'bold')}</span></span>
      <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="${c.t('Drag to compare before and after', 'Desliza para comparar antes y después')}">
    </div>
    ${note ? `<figcaption>${icon('info')}<span>${note}</span></figcaption>` : ''}
  </figure>`;
}

const illustrationSlider = (c, eager = false) =>
  baSlider(c, {
    before: 'tex-bare',
    after: 'tex-flake',
    beforeLabel: c.t('Bare concrete', 'Concreto sin recubrir'),
    afterLabel: c.t('Flake system', 'Sistema de escamas'),
    note: c.t('Illustration: stained, cracked bare concrete vs. a full-broadcast flake floor. Drag the handle to compare.', 'Ilustración: concreto manchado y agrietado vs. un piso de escamas a saturación. Desliza para comparar.'),
    eager,
  });

// ================================================================== HOME
// Hero background slideshow: [photo id, object-position]. All are the client's real projects.
const HERO_SLIDES = [['garage-closeup', '50% 62%'], ['porch-sunset', '50% 62%'], ['garage-interior', '50% 62%'], ['splash-flake', '50% 50%'], ['porch-front', '50% 58%'], ['splash-pad', '50% 64%']];
export function home(c) {
  const featured = ['garage-floor-coatings', 'flake-floor-systems', 'epoxy-flooring', 'metallic-epoxy-flooring', 'concrete-polishing', 'commercial-concrete-coatings'].map((s) => svcBy[s]);
  const others = services.filter((s) => !featured.includes(s));
  const why = [
    ['disc', c.t('Diamond-ground, never just painted', 'Desbaste con diamante, nunca solo pintura'), c.t('We grind every slab so the coating bonds to the concrete — the step most DIY kits and cheap installs skip.', 'Desbastamos cada losa para que el recubrimiento se adhiera al concreto, el paso que se saltan los kits caseros y las instalaciones baratas.')],
    ['sun', c.t('Made for Florida conditions', 'Hecho para las condiciones de Florida'), c.t('UV-stable topcoats, moisture-tolerant primers and slip-resistant textures for heat, humidity and salt air.', 'Capas finales estables a los rayos UV, primers tolerantes a la humedad y texturas antideslizantes para el calor, la humedad y el aire salado.')],
    ['handshake', c.t('Honest pricing, clear answers', 'Precios honestos, respuestas claras'), c.t('You get a clear written price and straight answers — no pressure and no surprises.', 'Recibes un precio claro por escrito y respuestas directas, sin presión ni sorpresas.')],
    ['map-pin', c.t('Local & accountable', 'Locales y responsables'), c.t('We are based at 1001 McKenzie Ave in Panama City and we stand behind every floor we install.', 'Estamos en 1001 McKenzie Ave en Panama City y respondemos por cada piso que instalamos.')],
  ];
  const homeFaq = [faq[0], faq[3], faq[4], faq[7], faq[11]];
  const hs = slideshow(c, HERO_SLIDES.map(([id, pos]) => ({ id, pos, title: c.L(projectOf(id).title) })));
  const body = `
<section class="hero hero-slides" data-hero>
  ${hs.bg}
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="pill">${icon('map-pin', 'fill')}<span>${c.t('Panama City · Bay County · 30A · Destin', 'Panama City · Condado de Bay · 30A · Destin')}</span></p>
      <h1>${c.t('Concrete floors built for the <em>Florida coast.</em>', 'Pisos de concreto hechos para la <em>costa de Florida.</em>')}</h1>
      <p class="hero-lead">${c.t('Epoxy, flake, metallic and polished concrete for homes and businesses — installed with real surface prep and materials made for heat, humidity and salt air.', 'Pisos epóxicos, de escamas, metálicos y concreto pulido para casas y negocios, instalados con una preparación real y materiales hechos para el calor, la humedad y el aire salado.')}</p>
      <div class="hero-ctas">${contactBtn(c, { cls: 'btn btn-primary btn-lg' })}${callBtn(c, 'btn btn-glass btn-lg')}</div>
      ${heroTrust(c)}
    </div>
    <aside class="hero-review" aria-label="${c.t('Google review', 'Reseña de Google')}">
      <div class="hr-top">${stars()}${googleG}</div>
      <p>“Outstanding work and exceptional service!”</p>
      <span>Kris Hefner · ${c.t('Google review', 'Reseña en Google')}</span>
    </aside>
  </div>
  ${hs.controls}
</section>
<div class="marquee" aria-hidden="true"><div class="marquee-track">${[...services, ...services].map((s) => `<span>${icon(s.icon)}${esc(c.L(s.name))}</span>`).join('')}</div></div>

<section class="section" id="services"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('What we do', 'Lo que hacemos'), title: c.t('Coatings & finishes for <em>every</em> kind of concrete', 'Recubrimientos y acabados para <em>todo</em> tipo de concreto'), lead: c.t('From a single garage to a full commercial floor, we design the right system for your slab, your space and the way you use it.', 'Desde un garaje hasta un piso comercial completo, diseñamos el sistema correcto para tu losa, tu espacio y el uso que le das.'), center: true })}
  <div class="svc-grid photo">${featured.map((s) => serviceCard(c, s, { photo: true })).join('')}</div>
  <div class="svc-also"><p>${c.t('We also offer', 'También ofrecemos')}</p><div class="chips">${others.map((s) => `<a class="chip" href="${c.u(`/services/${s.slug}/`)}">${icon(s.icon)}${esc(c.L(s.name))}</a>`).join('')}</div>
  <a class="btn btn-ghost" href="${c.u('/services/')}">${c.t('See all 15 services', 'Ver los 15 servicios')}${icon('arrow-right', 'bold')}</a></div>
</div></section>

<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Recent projects', 'Proyectos recientes'), title: c.t('Real floors. <em>Real results.</em>', 'Pisos reales. <em>Resultados reales.</em>'), lead: c.t('Every photo in our project gallery is our own work in Northwest Florida.', 'Todas las fotos de nuestra galería de proyectos son trabajos nuestros en el noroeste de Florida.') })}
  <div class="proj-grid">${projects
    .map(
      (p) => `<a class="proj reveal" href="${c.u(`/gallery/#${p.id}`)}"><div class="proj-media">${img(c, p.photos[0], { sizes: '(max-width: 900px) 92vw, 400px' })}<span class="proj-thumb">${img(c, p.photos[1], { sizes: '120px' })}</span></div><div class="proj-body"><span class="tag">${esc(c.L(p.tag))}</span><h3>${esc(c.L(p.title))}</h3><p>${esc(c.L(p.text))}</p><span class="proj-more">${c.t('View project', 'Ver proyecto')}${icon('arrow-right', 'bold')}</span></div></a>`,
    )
    .join('')}</div>
</div></section>

<section class="why">
  <div class="why-bg" aria-hidden="true">${img(c, 'garage-closeup', { alt: '', sizes: '100vw' })}</div>
  <div class="container why-grid">
    <div class="why-copy">
      ${eyebrow(c.t('Why Concrete Coatings LLC', 'Por qué Concrete Coatings LLC'), true)}
      <h2>${c.t('The prep is what you don’t see. <em>It’s why our floors last.</em>', 'La preparación no se ve. <em>Por eso nuestros pisos duran.</em>')}</h2>
      <p>${c.t('A coating is only as good as the concrete under it. We take the time to grind, test and repair every slab before a single coat goes down — then we finish with professional-grade materials chosen for the Gulf Coast.', 'Un recubrimiento es tan bueno como el concreto que tiene debajo. Nos tomamos el tiempo de desbastar, medir y reparar cada losa antes de aplicar la primera capa, y terminamos con materiales de grado profesional elegidos para la costa del Golfo.')}</p>
      <blockquote class="why-quote">${icon('quotes', 'fill')}<p>Professional, honest &amp; gets the job done fast!</p><cite>${stars()} Flossy Mulligan · ${c.t('Google review', 'Reseña en Google')}</cite></blockquote>
    </div>
    <div class="why-list">${why.map(([ic, t, d]) => `<div class="why-item reveal"><span class="why-ic">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
  </div>
</section>

<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('How it works', 'Cómo trabajamos'), title: c.t('From bare concrete to a finished floor in <em>4 steps</em>', 'Del concreto desnudo a un piso terminado en <em>4 pasos</em>'), lead: c.t('Most residential garages are finished in 1–2 days.', 'La mayoría de los garajes residenciales quedan listos en 1 o 2 días.'), center: true })}
  ${processSteps(c)}
</div></section>

<section class="section section-ink ba-teaser"><div class="container ba-split">
  <div class="ba-copy">
    ${eyebrow(c.t('Before & after', 'Antes y después'), true)}
    <h2>${c.t('Drag to see the <em>difference</em>', 'Desliza para ver la <em>diferencia</em>')}</h2>
    <p>${c.t('Stains, cracks and dust disappear under a seamless, textured flake floor that is easy to clean and built to last.', 'Las manchas, grietas y el polvo desaparecen bajo un piso de escamas continuo y con textura, fácil de limpiar y hecho para durar.')}</p>
    <a class="btn btn-light" href="${c.u('/before-after/')}">${c.t('See the full transformation', 'Ver la transformación completa')}${icon('arrow-right', 'bold')}</a>
  </div>
  ${illustrationSlider(c)}
</div></section>

<section class="section" id="reviews"><div class="container">
  <div class="rv-head">${sectionHead(c, { eyebrowText: c.t('Reviews', 'Reseñas'), title: c.t('What our customers <em>say</em>', 'Lo que dicen nuestros <em>clientes</em>') })}
  <a class="rv-summary" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span><strong>${c.t('5-star reviews', 'Reseñas de 5 estrellas')}</strong>${stars()}<small>${c.t('Read them all on Google', 'Léelas todas en Google')}</small></span></a></div>
  <div class="rv-grid">${reviewCard(c, reviews[0], { big: true })}<div class="rv-stack">${reviews.slice(1).map((r) => reviewCard(c, r)).join('')}</div></div>
</div></section>

<section class="section section-sand"><div class="container areas-split">
  <div>
    ${sectionHead(c, { eyebrowText: c.t('Service areas', 'Zonas de servicio'), title: c.t('Proudly serving Bay County <em>& the Emerald Coast</em>', 'Orgullosamente en el condado de Bay <em>y la Costa Esmeralda</em>'), lead: c.t('From our base in Panama City we cover 15 communities, from Mexico Beach to 30A and Destin.', 'Desde nuestra base en Panama City cubrimos 15 comunidades, de Mexico Beach a la 30A y Destin.') })}
    <div class="area-chips">${areas.map((a) => `<a class="chip chip-area" href="${c.u(`/service-areas/${a.slug}/`)}">${icon('map-pin', 'fill')}${esc(a.name)}</a>`).join('')}</div>
    <a class="btn btn-ghost" href="${c.u('/service-areas/')}">${c.t('Explore service areas', 'Ver zonas de servicio')}${icon('arrow-right', 'bold')}</a>
  </div>
  ${mapBox(c)}
</div></section>

<section class="section"><div class="container faq-split">
  <div>
    ${sectionHead(c, { eyebrowText: 'FAQ', title: c.t('Questions? <em>We’ve got answers.</em>', '¿Preguntas? <em>Tenemos respuestas.</em>'), lead: c.t('Quick answers about timing, products and estimates. Still curious? Ask our virtual assistant or give us a call.', 'Respuestas rápidas sobre tiempos, materiales y cotizaciones. ¿Te quedó alguna duda? Pregúntale a nuestro asistente virtual o llámanos.') })}
    <div class="row-btns"><a class="btn btn-ghost" href="${c.u('/faq/')}">${c.t('All questions', 'Todas las preguntas')}${icon('arrow-right', 'bold')}</a><button class="btn btn-soft" type="button" data-chat-open>${icon('chats-circle', 'fill')}${c.t('Ask the assistant', 'Preguntar al asistente')}</button></div>
  </div>
  ${faqList(c, homeFaq, { open: 1 })}
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('Concrete Coatings LLC | Epoxy & Concrete Coatings in Panama City, FL', 'Concrete Coatings LLC | Pisos epóxicos y recubrimientos en Panama City'),
    desc: c.t('Epoxy flooring, flake garage floors, metallic epoxy, concrete polishing and sealing in Panama City, Bay County, 30A and Destin. Residential & commercial. Call (912) 230-6978.', 'Pisos epóxicos, garajes con escamas, epóxico metálico, pulido y sellado de concreto en Panama City, el condado de Bay, la 30A y Destin. Residencial y comercial. Llama al (912) 230-6978.'),
    body,
    bodyClass: 'is-home',
    schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Concrete Coatings LLC', url: abs(c.lang, '/'), inLanguage: c.lang }],
  };
}

// ================================================================== ABOUT
export function about(c) {
  const cr = crumbs(c, [{ name: c.t('About Us', 'Nosotros'), href: '/about/' }]);
  const values = [
    ['ruler', c.t('Craftsmanship', 'Calidad artesanal'), c.t('Clean lines, sealed edges and consistent texture. We take pride in the details you notice every day.', 'Líneas limpias, orillas selladas y textura pareja. Cuidamos los detalles que notas todos los días.')],
    ['handshake', c.t('Honesty', 'Honestidad'), c.t('If a slab needs repair, or a cheaper option makes more sense, we tell you. Straight answers, written prices.', 'Si una losa necesita reparación o si una opción más económica te conviene, te lo decimos. Respuestas directas y precios por escrito.')],
    ['lightning', c.t('Efficiency', 'Eficiencia'), c.t('We show up prepared and finish on schedule, so you get your garage, porch or business back fast.', 'Llegamos preparados y terminamos a tiempo para que recuperes pronto tu garaje, porche o negocio.')],
    ['broom', c.t('Respect', 'Respeto'), c.t('Dust-controlled equipment, protected surroundings and a tidy job site from start to finish.', 'Equipo con control de polvo, áreas protegidas y un espacio de trabajo ordenado de principio a fin.')],
  ];
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('About us', 'Nosotros'),
    title: c.t('Local concrete coating pros in <em>Panama City, FL</em>', 'Expertos locales en recubrimientos en <em>Panama City, FL</em>'),
    lead: esc(c.t(DESCRIPTION.en, DESCRIPTION.es)),
  })}
<section class="section"><div class="container about-split">
  <div class="about-photos reveal">${img(c, 'porch-front', { sizes: '(max-width: 900px) 60vw, 300px', cls: 'ap-a' })}${img(c, 'garage-interior', { sizes: '(max-width: 900px) 60vw, 300px', cls: 'ap-b' })}${img(c, 'splash-pad', { sizes: '(max-width: 900px) 50vw, 240px', cls: 'ap-c' })}</div>
  <div class="prose">
    ${eyebrow(c.t('Our story', 'Nuestra historia'))}
    <h2>${c.t('Floors done right, <em>by people who care</em>', 'Pisos bien hechos, <em>por gente a la que le importa</em>')}</h2>
    <p>${c.t('Concrete Coatings LLC is a local company based at 1001 McKenzie Ave in Panama City. We transform plain, stained and worn concrete into floors that look great and stand up to Florida life — garages, porches, patios, pool decks, splash pads and commercial spaces.', 'Concrete Coatings LLC es una empresa local con base en 1001 McKenzie Ave, en Panama City. Transformamos el concreto opaco, manchado o desgastado en pisos que lucen increíbles y aguantan la vida en Florida: garajes, porches, patios, terrazas de alberca, zonas de juegos acuáticas y espacios comerciales.')}</p>
    <p>${c.t('Our approach is simple: prepare the concrete the right way, use professional-grade materials made for heat, humidity and salt air, and treat every property like our own. It’s why our customers describe us as professional, honest and fast — and why every review on our Google profile is five stars.', 'Nuestra forma de trabajar es sencilla: preparar bien el concreto, usar materiales de grado profesional hechos para el calor, la humedad y el aire salado, y tratar cada propiedad como si fuera nuestra. Por eso nuestros clientes nos describen como profesionales, honestos y rápidos, y por eso todas las reseñas de nuestro perfil de Google son de cinco estrellas.')}</p>
    <ul class="check-list">
      <li>${icon('check', 'bold')}${c.t('Residential and commercial projects', 'Proyectos residenciales y comerciales')}</li>
      <li>${icon('check', 'bold')}${c.t('15 concrete services under one roof', '15 servicios de concreto en un solo lugar')}</li>
      <li>${icon('check', 'bold')}${c.t('Serving Bay County, 30A, Santa Rosa Beach and Destin', 'Servimos el condado de Bay, la 30A, Santa Rosa Beach y Destin')}</li>
    </ul>
  </div>
</div></section>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('What we stand for', 'Nuestros valores'), title: c.t('Four promises on <em>every</em> job', 'Cuatro promesas en <em>cada</em> trabajo'), center: true })}
  <div class="values">${values.map(([ic, t, d]) => `<div class="value reveal"><span class="why-ic">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Our services', 'Nuestros servicios'), title: c.t('Everything concrete, <em>from prep to polish</em>', 'Todo en concreto, <em>de la preparación al pulido</em>') })}
  <div class="svc-grid compact">${services.map((s) => serviceCard(c, s, { compact: true })).join('')}</div>
</div></section>
${reviewsStrip(c, [0, 1, 2])}
${ctaBand(c)}`;
  return {
    title: c.t('About Us — Local Concrete Coating Company in Panama City, FL', 'Nosotros — Empresa local de recubrimientos de concreto en Panama City, FL'),
    desc: c.t('Meet Concrete Coatings LLC, a local Panama City company specializing in epoxy flooring, flake systems, polishing and concrete restoration for homes and businesses.', 'Conoce a Concrete Coatings LLC, empresa local de Panama City especializada en pisos epóxicos, sistemas de escamas, pulido y restauración de concreto para casas y negocios.'),
    body,
    schema: [cr.schema],
  };
}

// ================================================================== SERVICES HUB
export function servicesHub(c) {
  const cr = crumbs(c, [{ name: c.t('Services', 'Servicios'), href: '/services/' }]);
  const heroSlides = ['garage-floor-coatings', 'metallic-epoxy-flooring', 'concrete-polishing', 'commercial-concrete-coatings', 'flake-floor-systems', 'residential-concrete-coatings', 'decorative-concrete-finishes', 'concrete-grinding']
    .map((slug) => ({ id: svcBy[slug].card.img, pos: svcBy[slug].card.pos, title: c.L(svcBy[slug].name) }));
  const groups = [
    { id: 'coatings', title: c.t('Coating systems', 'Sistemas de recubrimiento'), text: c.t('Seamless, durable floors with the color, texture and finish you choose.', 'Pisos continuos y resistentes con el color, la textura y el acabado que elijas.'), list: ['concrete-coatings', 'epoxy-flooring', 'flake-floor-systems', 'metallic-epoxy-flooring', 'garage-floor-coatings', 'residential-concrete-coatings', 'commercial-concrete-coatings', 'decorative-concrete-finishes'] },
    { id: 'polishing', title: c.t('Polishing', 'Pulido'), text: c.t('A natural shine that comes from the concrete itself.', 'Un brillo natural que sale del mismo concreto.'), list: ['concrete-polishing', 'floor-polishing'] },
    { id: 'prep', title: c.t('Prep, repair & protection', 'Preparación, reparación y protección'), text: c.t('The groundwork that makes every floor last — and the fixes that bring tired concrete back.', 'La base que hace que cada piso dure, y las reparaciones que reviven el concreto desgastado.'), list: ['concrete-surface-preparation', 'concrete-grinding', 'concrete-repairs', 'concrete-restoration', 'concrete-sealing'] },
  ];
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Our services', 'Nuestros servicios'),
    title: c.t('Concrete coating services in <em>Panama City & Bay County</em>', 'Servicios de recubrimiento de concreto en <em>Panama City y el condado de Bay</em>'),
    lead: c.t('Fifteen specialized services for residential and commercial concrete — all from one local team.', 'Quince servicios especializados para concreto residencial y comercial, todos con un mismo equipo local.'),
    slides: heroSlides,
    trust: true,
  })}
<section class="section"><div class="container">
  <nav class="group-nav" aria-label="${c.t('Service groups', 'Grupos de servicios')}">${groups.map((g) => `<a href="#${g.id}">${esc(g.title)}<span>${g.list.length}</span></a>`).join('')}</nav>
  ${groups
    .map(
      (g) => `<div class="svc-group" id="${g.id}"><div class="svc-group-head"><h2>${esc(g.title)}</h2><p>${esc(g.text)}</p></div><div class="svc-grid photo">${g.list.map((s) => serviceCard(c, svcBy[s], { photo: true })).join('')}</div></div>`,
    )
    .join('')}
  <div class="help-box reveal">${icon('question')}<div><h3>${c.t('Not sure which service you need?', '¿No sabes qué servicio necesitas?')}</h3><p>${c.t('Send us a photo of your concrete and tell us how you use the space. We’ll recommend the right system — no pressure.', 'Mándanos una foto de tu concreto y cuéntanos cómo usas el espacio. Te recomendamos el sistema correcto, sin presión.')}</p></div>${contactBtn(c, { label: c.t('Get a recommendation', 'Pide una recomendación') })}</div>
</div></section>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('How it works', 'Cómo trabajamos'), title: c.t('A simple, <em>proven</em> process', 'Un proceso sencillo y <em>probado</em>'), center: true })}
  ${processSteps(c)}
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('Concrete Coating Services in Panama City, FL', 'Servicios de recubrimiento de concreto en Panama City, FL'),
    desc: c.t('Epoxy flooring, metallic epoxy, flake floors, concrete polishing, grinding, sealing, repairs and restoration for homes and businesses in Bay County, FL.', 'Pisos epóxicos, epóxico metálico, pisos de escamas, pulido, desbaste, sellado, reparación y restauración de concreto para casas y negocios en el condado de Bay, FL.'),
    body,
    schema: [cr.schema, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: c.L(s.name), url: abs(c.lang, `/services/${s.slug}/`) })) }],
  };
}

// ================================================================== SERVICE PAGE
export function servicePage(c, s) {
  const name = c.L(s.name);
  const cr = crumbs(c, [{ name: c.t('Services', 'Servicios'), href: '/services/' }, { name, href: `/services/${s.slug}/` }]);
  const proj = projectOf(s.img);
  const topic = c.t(name, name.toLowerCase());
  const msg = waMsg(c, topic);
  const media = `<figure class="ph-media">${img(c, s.img, { eager: true, sizes: '(max-width: 900px) 92vw, 460px' })}<figcaption>${icon('seal-check', 'fill')}<span>${c.t('Real project', 'Proyecto real')}: ${esc(c.L(proj.title))}</span></figcaption></figure>`;
  const others = services.filter((x) => x.slug !== s.slug);
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Service', 'Servicio'),
    title: `${esc(name)} <em>${c.t('in Panama City, FL', 'en Panama City, FL')}</em>`,
    lead: `${esc(c.L(s.short))} ${c.t('Serving Bay County, 30A & Destin.', 'Servimos el condado de Bay, la 30A y Destin.')}`,
    media,
    topic,
  })}
<section class="section"><div class="container svc-layout">
  <article class="svc-main">
    <div class="prose"><h2>${c.t('Overview', 'Descripción')}</h2><p class="lead-p">${esc(c.L(s.intro))}</p></div>
    <div class="benefits">${s.benefits.map((b) => `<div class="benefit reveal">${icon('check-circle', 'fill')}<div><h3>${esc(c.L(b.t))}</h3><p>${esc(c.L(b.d))}</p></div></div>`).join('')}</div>
    <div class="gulf-callout reveal"><span class="gc-ic">${icon('waves')}</span><div><h3>${c.t('Built for the Gulf Coast', 'Hecho para la costa del Golfo')}</h3><p>${esc(c.L(s.gulf))}</p></div></div>
    <h2>${c.t('Our process', 'Nuestro proceso')}</h2>
    <ol class="mini-steps">${processes[s.family].map((p, i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(c.L(p.t))}</h3><p>${esc(c.L(p.d))}</p></div></li>`).join('')}</ol>
    <h2>${c.t('Ideal for', 'Ideal para')}</h2>
    <ul class="ideal">${s.bestFor[c.lang].map((x) => `<li>${icon('check', 'bold')}<span>${esc(x)}</span></li>`).join('')}</ul>
    <h2>${c.t('Frequently asked questions', 'Preguntas frecuentes')}</h2>
    ${faqList(c, s.faqs, { open: 1 })}
  </article>
  <aside class="svc-aside">
    <div class="aside-card aside-cta">
      <p class="aside-kicker">${icon('clipboard-text', 'fill')}${estimateWord(c)}</p>
      <h3>${c.t(`Get a price on ${esc(name)}`, `Cotiza ${esc(name.toLowerCase())}`)}</h3>
      <p>${c.t('Send us a few photos and the approximate size — we’ll reply with the next steps.', 'Mándanos unas fotos y el tamaño aproximado; te respondemos con los siguientes pasos.')}</p>
      <div class="aside-btns">
        <a class="btn btn-wa btn-block" href="${waLink(msg)}" target="_blank" rel="noopener">${icon('whatsapp-logo', 'fill')}<span>WhatsApp</span></a>
        <a class="btn btn-dark btn-block" href="${smsLink(msg)}">${icon('chat-circle-text', 'fill')}<span>${c.t('Text message', 'Mensaje de texto')}</span></a>
        <a class="btn btn-ghost btn-block" href="${telLink}">${icon('phone', 'fill')}<span>${B.phoneDisplay}</span></a>
      </div>
      <a class="aside-link" href="${c.u(`/free-estimate/?service=${s.slug}`)}">${c.t('Or fill out the estimate form', 'O llena el formulario de cotización')}${icon('arrow-right', 'bold')}</a>
    </div>
  </aside>
</div></section>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Related services', 'Servicios relacionados'), title: c.t('Often paired with', 'Suele combinarse con') })}
  <div class="svc-grid">${s.related.map((r) => serviceCard(c, svcBy[r])).join('')}</div>
  <div class="near">
    <h3>${c.t('Other services', 'Otros servicios')}</h3>
    <div class="chips">${others.map((x) => `<a class="chip" href="${c.u(`/services/${x.slug}/`)}">${icon(x.icon)}${esc(c.L(x.name))}</a>`).join('')}</div>
  </div>
  <div class="near">
    <h3>${c.t(`${esc(name)} near you`, `${esc(name)} cerca de ti`)}</h3>
    <div class="area-chips">${areas.map((a) => `<a class="chip chip-area" href="${c.u(`/service-areas/${a.slug}/`)}">${icon('map-pin', 'fill')}${esc(a.name)}</a>`).join('')}</div>
  </div>
</div></section>
${reviewsStrip(c, [0, 2, 1])}
${ctaBand(c, { topic })}`;
  return {
    title: c.t(`${s.name.en} in Panama City, FL`, `${s.name.es} en Panama City, FL`),
    desc: `${c.L(s.short)} ${c.t('Serving Panama City, Bay County, 30A & Destin. Call (912) 230-6978.', 'En Panama City, el condado de Bay, la 30A y Destin. Llama al (912) 230-6978.')}`,
    body,
    image: s.img,
    schema: [
      cr.schema,
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        serviceType: s.name.en,
        description: c.L(s.intro),
        url: abs(c.lang, `/services/${s.slug}/`),
        provider: { '@id': `${ORIGIN}${BASE}/#business` },
        areaServed: areas.map((a) => (a.slug === '30a' ? 'Scenic Highway 30A, FL' : `${a.name}, FL`)),
      },
      faqSchema(c, s.faqs),
    ],
  };
}

// ================================================================== AREAS HUB
export function areasHub(c) {
  const cr = crumbs(c, [{ name: c.t('Service Areas', 'Zonas de servicio'), href: '/service-areas/' }]);
  const counties = ['Bay County', 'Walton County', 'Okaloosa County'];
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Service areas', 'Zonas de servicio'),
    title: c.t('Serving Bay County <em>& the Emerald Coast</em>', 'Servimos el condado de Bay <em>y la Costa Esmeralda</em>'),
    lead: c.t('From our base at 1001 McKenzie Ave in Panama City, we install concrete coatings in 15 communities across Bay, Walton and Okaloosa counties.', 'Desde nuestra base en 1001 McKenzie Ave, en Panama City, instalamos recubrimientos de concreto en 15 comunidades de los condados de Bay, Walton y Okaloosa.'),
  })}
<section class="section"><div class="container">
  ${mapBox(c, { height: 'xl' })}
  ${counties
    .map((ct) => {
      const list = areas.filter((a) => a.county === ct);
      return `<div class="county"><h2>${esc(county(c, ct))}<span>${list.length} ${list.length === 1 ? c.t('community', 'comunidad') : c.t('communities', 'comunidades')}</span></h2><div class="area-grid">${list
        .map(
          (a) => `<a class="area-card reveal" href="${c.u(`/service-areas/${a.slug}/`)}"><span class="ac-pin">${icon('map-pin', 'fill')}</span><span class="ac-body"><strong>${esc(a.slug === '30a' ? c.L(a.longName) : a.name)}</strong><small>${c.t('Popular', 'Populares')}: ${a.popular.slice(0, 2).map((p) => esc(c.L(svcBy[p].name))).join(' · ')}</small></span>${icon('arrow-right', 'bold', 'ac-go')}</a>`,
        )
        .join('')}</div></div>`;
    })
    .join('')}
  <div class="help-box reveal">${icon('compass')}<div><h3>${c.t('Near Bay County but not on the list?', '¿Estás cerca del condado de Bay pero no apareces en la lista?')}</h3><p>${c.t('Reach out anyway — tell us where your project is and we’ll let you know if we can help.', 'Escríbenos de todos modos: dinos dónde está tu proyecto y te decimos si podemos ayudarte.')}</p></div>${contactBtn(c, { label: c.t('Ask us', 'Pregúntanos') })}</div>
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('Service Areas — Bay County, 30A & Destin', 'Zonas de servicio — Condado de Bay, 30A y Destin'),
    desc: c.t('Concrete coatings, epoxy floors and polished concrete in Panama City, Panama City Beach, Lynn Haven, Callaway, Mexico Beach, 30A, Santa Rosa Beach, Destin and more.', 'Recubrimientos de concreto, pisos epóxicos y concreto pulido en Panama City, Panama City Beach, Lynn Haven, Callaway, Mexico Beach, la 30A, Santa Rosa Beach, Destin y más.'),
    body,
    schema: [cr.schema],
  };
}

// ================================================================== AREA PAGE
const dist = (a, b) => {
  const R = 3959, r = (x) => (x * Math.PI) / 180;
  const dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const PHOTO_ROTATION = ['garage-interior', 'porch-sunset', 'splash-pad', 'porch-front', 'garage-closeup', 'splash-flake'];

export function areaPage(c, a, idx) {
  const place = a.slug === '30a' ? '30A' : `${a.name}, FL`;
  const label = areaLabel(c, a);
  const cr = crumbs(c, [{ name: c.t('Service Areas', 'Zonas de servicio'), href: '/service-areas/' }, { name: a.name, href: `/service-areas/${a.slug}/` }]);
  const near = areas.filter((x) => x !== a).sort((x, y) => dist(a, x) - dist(a, y)).slice(0, 6);
  const photo = PHOTO_ROTATION[idx % PHOTO_ROTATION.length];
  const localFaq = [
    {
      q: { en: `Do you offer free estimates in ${a.name}?`, es: `¿Dan cotizaciones gratis en ${a.name}?` },
      a: {
        en: `Yes. We serve ${label} from our base in Panama City. Call, text or WhatsApp (912) 230-6978 and we’ll set up a time to look at your concrete.`,
        es: `Sí. Atendemos ${a.slug === '30a' ? 'la 30A' : a.name} desde nuestra base en Panama City. Llama, manda mensaje de texto o WhatsApp al (912) 230-6978 y agendamos una visita para revisar tu concreto.`,
      },
    },
    {
      q: { en: `Do you work on homes and businesses in ${a.name}?`, es: `¿Trabajan en casas y negocios en ${a.name}?` },
      a: {
        en: `Both. We coat garages, porches, patios and pool decks for homeowners in ${a.name}, and we install commercial coatings and polished concrete for local businesses.`,
        es: `Ambos. Recubrimos garajes, porches, patios y terrazas de alberca para propietarios en ${a.name}, e instalamos recubrimientos comerciales y concreto pulido para negocios locales.`,
      },
    },
    {
      q: { en: `What should I keep in mind for concrete in ${a.name}?`, es: `¿Qué debo considerar para el concreto en ${a.name}?` },
      a: { en: `${a.notes.en[0]} ${a.notes.en[1]}`, es: `${a.notes.es[0]} ${a.notes.es[1]}` },
    },
  ];
  const topic = c.t(`a project in ${a.name}`, `un proyecto en ${a.name}`);
  const body = `${pageHero(c, {
    cr,
    eyebrowText: `${c.t('Service area', 'Zona de servicio')} · ${county(c, a.county)}`,
    title: c.t(`Concrete Coatings in <em>${esc(place)}</em>`, `Recubrimientos de concreto en <em>${esc(place)}</em>`),
    lead: c.t(`Epoxy, flake, metallic and polished concrete for homes and businesses in ${esc(label)} — installed by a local team from Panama City.`, `Pisos epóxicos, de escamas, metálicos y concreto pulido para casas y negocios en ${esc(label)}, instalados por un equipo local de Panama City.`),
    media: `<div class="ph-map">${mapBox(c, { focus: a.slug, height: 'hero', points: [a] })}</div>`,
    topic,
  })}
<section class="section"><div class="container area-intro">
  <div class="prose">
    ${eyebrow(a.name)}
    <h2>${c.t(`Your local concrete coating team in <em>${esc(label)}</em>`, `Tu equipo local de recubrimientos en <em>${esc(label)}</em>`)}</h2>
    <p class="lead-p">${esc(c.L(a.intro))}</p>
    <ul class="check-list">${a.notes[c.lang].map((n) => `<li>${icon('check', 'bold')}<span>${esc(n)}</span></li>`).join('')}</ul>
    <div class="row-btns">${contactBtn(c, { topic })}${callBtn(c)}</div>
  </div>
  <figure class="area-photo reveal">${img(c, photo, { sizes: '(max-width: 900px) 92vw, 480px' })}<figcaption>${icon('seal-check', 'fill')}<span>${c.t('Our work', 'Nuestro trabajo')}: ${esc(c.L(projectOf(photo).title))}</span></figcaption></figure>
</div></section>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Popular services', 'Servicios populares'), title: c.t(`Popular in <em>${esc(a.name)}</em>`, `Populares en <em>${esc(a.name)}</em>`) })}
  <div class="svc-grid four">${a.popular.map((p) => serviceCard(c, svcBy[p])).join('')}</div>
  <div class="near"><h3>${c.t(`All services available in ${esc(a.name)}`, `Todos los servicios disponibles en ${esc(a.name)}`)}</h3><div class="chips">${services.map((s) => `<a class="chip" href="${c.u(`/services/${s.slug}/`)}">${icon(s.icon)}${esc(c.L(s.name))}</a>`).join('')}</div></div>
</div></section>
<section class="section"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('How it works', 'Cómo trabajamos'), title: c.t('Simple from <em>start to finish</em>', 'Sencillo de <em>principio a fin</em>'), center: true })}
  ${processSteps(c)}
</div></section>
${reviewsStrip(c, [idx % 2 === 0 ? 0 : 1, 2, 3])}
<section class="section"><div class="container faq-split">
  <div>${sectionHead(c, { eyebrowText: 'FAQ', title: c.t(`Questions from <em>${esc(a.name)}</em>`, `Preguntas desde <em>${esc(a.name)}</em>`) })}
  <div class="near-inline"><h3>${c.t('Nearby areas we serve', 'Zonas cercanas que atendemos')}</h3><div class="area-chips">${near.map((n) => `<a class="chip chip-area" href="${c.u(`/service-areas/${n.slug}/`)}">${icon('map-pin', 'fill')}${esc(n.name)}</a>`).join('')}</div></div></div>
  ${faqList(c, localFaq, { open: 1 })}
</div></section>
${ctaBand(c, { title: c.t(`Ready to upgrade your concrete in <em>${esc(a.name)}</em>?`, `¿Listo para renovar tu concreto en <em>${esc(a.name)}</em>?`), topic })}`;
  return {
    title: c.t(`Concrete Coatings & Epoxy Floors in ${place}`, `Recubrimientos de concreto y pisos epóxicos en ${place}`),
    desc: c.t(`Epoxy flooring, flake garage floors, polished concrete and sealing in ${label}. Local team from Panama City, FL. Call (912) 230-6978.`, `Pisos epóxicos, garajes con escamas, concreto pulido y sellado en ${label}. Equipo local de Panama City, FL. Llama al (912) 230-6978.`),
    body,
    image: photo,
    schema: [
      cr.schema,
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: c.t(`Concrete coatings in ${place}`, `Recubrimientos de concreto en ${place}`),
        serviceType: 'Concrete coatings',
        provider: { '@id': `${ORIGIN}${BASE}/#business` },
        areaServed: { '@type': a.slug === '30a' ? 'Place' : 'City', name: a.slug === '30a' ? 'Scenic Highway 30A, FL' : `${a.name}, FL`, geo: { '@type': 'GeoCoordinates', latitude: a.lat, longitude: a.lng } },
        url: abs(c.lang, `/service-areas/${a.slug}/`),
      },
      faqSchema(c, localFaq),
    ],
  };
}

// ================================================================== GALLERY
export function gallery(c) {
  const cr = crumbs(c, [{ name: c.t('Project Gallery', 'Galería de proyectos'), href: '/gallery/' }]);
  const order = ['garage-interior', 'porch-sunset', 'splash-pad', 'garage-closeup', 'porch-front', 'splash-flake'];
  const used = { garage: ['flake-floor-systems', 'garage-floor-coatings', 'concrete-surface-preparation'], porch: ['concrete-coatings', 'residential-concrete-coatings', 'flake-floor-systems'], splash: ['decorative-concrete-finishes', 'flake-floor-systems', 'residential-concrete-coatings'] };
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Our work', 'Nuestro trabajo'),
    title: c.t('Project <em>gallery</em>', 'Galería de <em>proyectos</em>'),
    lead: c.t('Real floors installed by Concrete Coatings LLC. Tap any photo to see it larger.', 'Pisos reales instalados por Concrete Coatings LLC. Toca cualquier foto para verla en grande.'),
    actions: false,
  })}
<section class="section"><div class="container">
  <div class="filters" role="group" aria-label="${c.t('Filter projects', 'Filtrar proyectos')}">
    <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">${c.t('All', 'Todos')}<span>${order.length}</span></button>
    ${projects.map((p) => `<button type="button" class="filter" data-filter="${p.id}" aria-pressed="false">${esc(c.L(p.tag))}<span>${p.photos.length}</span></button>`).join('')}
  </div>
  <div class="gallery">${order
    .map((id, i) => {
      const p = projectOf(id);
      const full = (img(c, id).match(/srcset="([^"]+)"/)[1].split(', ').at(-1) || '').split(' ')[0];
      return `<figure class="g-item g-${i} reveal" data-project="${p.id}"><button type="button" class="g-open" data-lb data-full="${full}" data-caption="${esc(c.L(photos[id].alt))}">${img(c, id, { sizes: '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 380px' })}<span class="g-zoom">${icon('magnifying-glass-plus', 'bold')}</span></button><figcaption><span class="tag">${esc(c.L(p.tag))}</span>${esc(c.L(p.title))}</figcaption></figure>`;
    })
    .join('')}</div>
</div></section>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Project details', 'Detalles de los proyectos'), title: c.t('What went into <em>each floor</em>', 'Lo que lleva <em>cada piso</em>') })}
  <div class="proj-details">${projects
    .map(
      (p) => `<article class="pd reveal" id="${p.id}"><div class="pd-media">${img(c, p.photos[0], { sizes: '(max-width: 900px) 92vw, 360px' })}</div><div class="pd-body"><span class="tag">${esc(c.L(p.tag))}</span><h3>${esc(c.L(p.title))}</h3><p>${esc(c.L(p.text))}</p><p class="pd-used">${c.t('Services used', 'Servicios usados')}:</p><div class="chips">${used[p.id].map((s) => `<a class="chip" href="${c.u(`/services/${s}/`)}">${icon(svcBy[s].icon)}${esc(c.L(svcBy[s].name))}</a>`).join('')}</div></div></article>`,
    )
    .join('')}</div>
</div></section>
${ctaBand(c, { title: c.t('Want results like <em>these</em>?', '¿Quieres resultados como <em>estos</em>?') })}
<div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="${c.t('Photo viewer', 'Visor de fotos')}">
  <button type="button" class="lb-btn lb-close" aria-label="${c.t('Close', 'Cerrar')}">${icon('x', 'bold')}</button>
  <button type="button" class="lb-btn lb-prev" aria-label="${c.t('Previous photo', 'Foto anterior')}">${icon('caret-left', 'bold')}</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button type="button" class="lb-btn lb-next" aria-label="${c.t('Next photo', 'Foto siguiente')}">${icon('caret-right', 'bold')}</button>
</div>`;
  return {
    title: c.t('Project Gallery — Epoxy & Flake Floors in Panama City', 'Galería de proyectos — Pisos epóxicos y de escamas en Panama City'),
    desc: c.t('See real garage, porch and splash pad coatings installed by Concrete Coatings LLC in Northwest Florida.', 'Mira recubrimientos reales de garajes, porches y zonas de juegos acuáticas instalados por Concrete Coatings LLC en el noroeste de Florida.'),
    body,
    image: 'garage-interior',
    schema: [cr.schema],
  };
}

// ================================================================== BEFORE & AFTER
export function beforeAfterPage(c) {
  const cr = crumbs(c, [{ name: c.t('Before & After', 'Antes y después'), href: '/before-after/' }]);
  const layers = [
    ['tex-bare', c.t('Bare slab', 'Losa desnuda'), c.t('Stains, cracks, pits and dust. Paint or DIY epoxy would sit on top of all of it — and peel.', 'Manchas, grietas, poros y polvo. La pintura o el epóxico casero quedarían encima de todo eso, y se despegarían.')],
    ['tex-ground', c.t('Diamond grinding', 'Desbaste con diamante'), c.t('Grinding removes contaminants and opens the pores so the coating can bond. Cracks and pits are filled.', 'El desbaste quita contaminantes y abre el poro para que el recubrimiento se adhiera. Se rellenan grietas y poros.')],
    ['tex-base', c.t('Base coat', 'Capa base'), c.t('A pigmented base coat seals the slab and locks in the decorative layer.', 'Una capa base con color sella la losa y fija la capa decorativa.')],
    ['tex-flake-matte', c.t('Flake broadcast', 'Escamas a saturación'), c.t('Decorative flakes are broadcast until no base shows, then scraped and vacuumed smooth.', 'Se esparcen escamas decorativas hasta cubrir la base y luego se raspan y aspiran.')],
    ['tex-flake', c.t('Clear topcoat', 'Capa final transparente'), c.t('A UV-stable clear topcoat adds gloss, grip and protection against stains, hot tires and salt.', 'Una capa transparente estable a los rayos UV agrega brillo, agarre y protección contra manchas, llantas calientes y sal.')],
  ];
  const real = beforeAfter.length
    ? `<div class="ba-real">${beforeAfter.map((p) => baSlider(c, { before: p.before, after: p.after, beforeLabel: c.t('Before', 'Antes'), afterLabel: c.t('After', 'Después'), note: esc(c.L(p.caption)) })).join('')}</div>`
    : '';
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('The transformation', 'La transformación'),
    title: c.t('Before <em>& after</em>', 'Antes <em>y después</em>'),
    lead: c.t('See how a professional coating system turns plain, stained concrete into a seamless floor built for Florida.', 'Mira cómo un sistema de recubrimiento profesional convierte el concreto opaco y manchado en un piso continuo hecho para Florida.'),
  })}
<section class="section"><div class="container ba-split light">
  <div class="ba-copy">
    ${eyebrow(c.t('Compare', 'Compara'))}
    <h2>${c.t('Bare concrete vs. <em>a finished flake floor</em>', 'Concreto desnudo vs. <em>un piso de escamas terminado</em>')}</h2>
    <p>${c.t('Drag the handle. On the left, typical garage concrete: oil stains, cracks, pitting and dust. On the right, the same kind of slab after grinding, repair, a full flake broadcast and a clear topcoat.', 'Mueve el control. A la izquierda, el concreto típico de un garaje: manchas de aceite, grietas, poros y polvo. A la derecha, el mismo tipo de losa después del desbaste, la reparación, las escamas a saturación y la capa final transparente.')}</p>
    <ul class="check-list">
      <li>${icon('check', 'bold')}<span>${c.t('Stains and cracks hidden under the system', 'Manchas y grietas ocultas bajo el sistema')}</span></li>
      <li>${icon('check', 'bold')}<span>${c.t('No more concrete dust', 'Se acabó el polvo de concreto')}</span></li>
      <li>${icon('check', 'bold')}<span>${c.t('Textured, slip-resistant and easy to clean', 'Con textura, antideslizante y fácil de limpiar')}</span></li>
    </ul>
  </div>
  ${illustrationSlider(c, true)}
</div>${real}</section>
<section class="section section-ink"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Layer by layer', 'Capa por capa'), title: c.t('What happens <em>between</em> before and after', 'Lo que pasa <em>entre</em> el antes y el después'), lead: c.t('Tap each step to see how a flake floor is built.', 'Toca cada paso para ver cómo se construye un piso de escamas.'), light: true, center: true })}
  <div class="layers" data-layers>
    <div class="layer-tabs" role="tablist" aria-label="${c.t('Coating layers', 'Capas del recubrimiento')}">${layers
      .map(([, t], i) => `<button type="button" role="tab" id="lt-${i}" aria-controls="lp-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="lt-n">${i + 1}</span><span>${t}</span></button>`)
      .join('')}</div>
    <div class="layer-panels">${layers
      .map(
        ([tex, t, d], i) => `<div class="layer-panel" role="tabpanel" id="lp-${i}" aria-labelledby="lt-${i}"${i === 0 ? '' : ' hidden'}><div class="lp-img">${img(c, tex, { alt: t, sizes: '(max-width: 900px) 92vw, 640px' })}</div><div class="lp-copy"><span class="lp-step">${c.t('Step', 'Paso')} ${i + 1}/5</span><h3>${t}</h3><p>${d}</p></div></div>`,
      )
      .join('')}</div>
    <p class="layers-note">${icon('info')}${c.t('Illustrations for reference.', 'Ilustraciones de referencia.')}</p>
  </div>
</div></section>
<section class="section"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('The “after”', 'El “después”'), title: c.t('Finished floors <em>by our team</em>', 'Pisos terminados <em>por nuestro equipo</em>'), lead: c.t('Real projects completed by Concrete Coatings LLC.', 'Proyectos reales terminados por Concrete Coatings LLC.') })}
  <div class="proj-grid">${projects
    .map((p) => `<a class="proj reveal" href="${c.u(`/gallery/#${p.id}`)}"><div class="proj-media">${img(c, p.photos[0], { sizes: '(max-width: 900px) 92vw, 400px' })}<span class="proj-thumb">${img(c, p.photos[1], { sizes: '120px' })}</span></div><div class="proj-body"><span class="tag">${esc(c.L(p.tag))}</span><h3>${esc(c.L(p.title))}</h3><p>${esc(c.L(p.text))}</p></div></a>`)
    .join('')}</div>
  <div class="help-box reveal">${icon('camera')}<div><h3>${c.t('Send us a photo of your floor', 'Mándanos una foto de tu piso')}</h3><p>${c.t('Text or WhatsApp a picture of your concrete as it looks today. We’ll tell you what it needs and what it can become.', 'Manda por texto o WhatsApp una foto de tu concreto como está hoy. Te diremos qué necesita y en qué se puede convertir.')}</p></div>${contactBtn(c, { label: c.t('Send a photo', 'Mandar una foto'), topic: c.t('my floor (I’ll send a photo)', 'mi piso (les mando una foto)') })}</div>
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('Before & After — Concrete Coating Transformations', 'Antes y después — Transformaciones con recubrimiento de concreto'),
    desc: c.t('Compare bare concrete with a finished flake floor and see each layer of a professional coating system. Concrete Coatings LLC, Panama City, FL.', 'Compara el concreto desnudo con un piso de escamas terminado y mira cada capa de un sistema profesional. Concrete Coatings LLC, Panama City, FL.'),
    body,
    image: 'tex-flake',
    schema: [cr.schema],
  };
}

// ================================================================== BLOG
const fmtDate = (c, d) => new Intl.DateTimeFormat(c.lang === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T12:00:00Z`));
const readMins = (txt) => Math.max(2, Math.round(txt.split(/\s+/).length / 220));

function md(c, src) {
  const inline = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_, t, h) => `<a href="${c.u(h)}">${t}</a>`);
  return src
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split('\n');
      if (block.startsWith('## ')) return `<h2>${inline(block.slice(3))}</h2>`;
      if (lines.every((l) => l.startsWith('- '))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
      if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
      return `<p>${inline(block)}</p>`;
    })
    .join('\n');
}

function postCard(c, p) {
  return `<a class="post-card reveal" href="${c.u(`/blog/${p.slug}/`)}"><div class="pc-media">${img(c, p.img, { sizes: '(max-width: 700px) 92vw, 380px' })}<span class="tag">${esc(c.L(p.tag))}</span></div><div class="pc-body"><p class="pc-meta">${fmtDate(c, p.date)} · ${readMins(c.L(p.body))} min</p><h3>${esc(c.L(p.title))}</h3><p>${esc(c.L(p.excerpt))}</p><span class="pc-more">${c.t('Read article', 'Leer artículo')}${icon('arrow-right', 'bold')}</span></div></a>`;
}

export function blogIndex(c) {
  const cr = crumbs(c, [{ name: 'Blog', href: '/blog/' }]);
  const [first, ...rest] = posts;
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Tips & guides', 'Consejos y guías'),
    title: c.t('The concrete coatings <em>blog</em>', 'El <em>blog</em> de recubrimientos'),
    lead: c.t('Prices, materials, care tips and design ideas for concrete floors on the Florida Gulf Coast.', 'Precios, materiales, consejos de cuidado e ideas de diseño para pisos de concreto en la costa del Golfo de Florida.'),
    actions: false,
  })}
<section class="section"><div class="container">
  <a class="post-feature reveal" href="${c.u(`/blog/${first.slug}/`)}"><div class="pf-media">${img(c, first.img, { sizes: '(max-width: 900px) 92vw, 620px' })}</div><div class="pf-body"><span class="tag">${esc(c.L(first.tag))}</span><p class="pc-meta">${fmtDate(c, first.date)} · ${readMins(c.L(first.body))} min</p><h2>${esc(c.L(first.title))}</h2><p>${esc(c.L(first.excerpt))}</p><span class="pc-more">${c.t('Read article', 'Leer artículo')}${icon('arrow-right', 'bold')}</span></div></a>
  <div class="post-grid">${rest.map((p) => postCard(c, p)).join('')}</div>
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('Blog — Concrete Coating Tips for the Florida Gulf Coast', 'Blog — Consejos de recubrimientos de concreto para la costa del Golfo'),
    desc: c.t('Guides on garage floor coating costs, epoxy vs. polyaspartic, flake vs. metallic floors and protecting concrete in Bay County, FL.', 'Guías sobre el costo de recubrir un garaje, epóxico vs. poliaspártico, escamas vs. metálico y cómo proteger el concreto en el condado de Bay, FL.'),
    body,
    schema: [cr.schema, { '@context': 'https://schema.org', '@type': 'Blog', name: 'Concrete Coatings LLC Blog', url: abs(c.lang, '/blog/'), inLanguage: c.lang }],
  };
}

export function blogPost(c, p) {
  const title = c.L(p.title);
  const cr = crumbs(c, [{ name: 'Blog', href: '/blog/' }, { name: title, href: `/blog/${p.slug}/` }]);
  const related = posts.filter((x) => x !== p).slice(0, 3);
  const body = `<article class="post">
  <header class="post-hero"><div class="page-hero-bg" aria-hidden="true"></div><div class="container narrow">
    ${cr.html}
    <p class="post-meta"><span class="tag tag-light">${esc(c.L(p.tag))}</span><span>${fmtDate(c, p.date)}</span><span>${readMins(c.L(p.body))} ${c.t('min read', 'min de lectura')}</span></p>
    <h1>${esc(title)}</h1>
    <p class="ph-lead">${esc(c.L(p.excerpt))}</p>
  </div></header>
  <div class="container post-layout">
    <div class="post-main">
      <figure class="post-img">${img(c, p.img, { eager: true, sizes: '(max-width: 900px) 92vw, 760px' })}</figure>
      <div class="prose post-body">${md(c, c.L(p.body))}</div>
      <div class="post-author">${logoMark}<div><strong>Concrete Coatings LLC</strong><p>${c.t('Concrete coating specialists based in Panama City, FL, serving Bay County, 30A and Destin.', 'Especialistas en recubrimientos de concreto con base en Panama City, FL; servimos el condado de Bay, la 30A y Destin.')}</p></div></div>
    </div>
    <aside class="post-aside"><div class="aside-card aside-cta">
      <p class="aside-kicker">${icon('clipboard-text', 'fill')}${estimateWord(c)}</p>
      <h3>${c.t('Have a project in mind?', '¿Tienes un proyecto en mente?')}</h3>
      <p>${c.t('Get a clear price for your garage, porch, patio or commercial floor.', 'Recibe un precio claro para tu garaje, porche, patio o piso comercial.')}</p>
      ${contactBtn(c, { cls: 'btn btn-primary btn-block' })}
      <a class="btn btn-ghost btn-block" href="${telLink}">${icon('phone', 'fill')}<span>${B.phoneDisplay}</span></a>
    </div></aside>
  </div>
</article>
<section class="section section-sand"><div class="container">
  ${sectionHead(c, { eyebrowText: c.t('Keep reading', 'Sigue leyendo'), title: c.t('More from the <em>blog</em>', 'Más del <em>blog</em>') })}
  <div class="post-grid">${related.map((r) => postCard(c, r)).join('')}</div>
</div></section>
${ctaBand(c)}`;
  return {
    title,
    desc: c.L(p.excerpt),
    body,
    image: p.img,
    type: 'article',
    schema: [
      cr.schema,
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description: c.L(p.excerpt),
        datePublished: p.date,
        dateModified: p.date,
        inLanguage: c.lang,
        image: `${ORIGIN}${BASE}/assets/img/${p.img}-960.webp`,
        author: { '@type': 'Organization', name: 'Concrete Coatings LLC' },
        publisher: { '@id': `${ORIGIN}${BASE}/#business` },
        mainEntityOfPage: abs(c.lang, `/blog/${p.slug}/`),
      },
    ],
  };
}

// ================================================================== FAQ
export function faqPage(c) {
  const cr = crumbs(c, [{ name: c.t('FAQ', 'Preguntas frecuentes'), href: '/faq/' }]);
  const cats = [
    ['general', c.t('General', 'Generales'), 'info'],
    ['process', c.t('Process & timing', 'Proceso y tiempos'), 'clock'],
    ['products', c.t('Products & performance', 'Materiales y desempeño'), 'stack'],
    ['care', c.t('Care & maintenance', 'Cuidado y mantenimiento'), 'broom'],
  ];
  const body = `${pageHero(c, {
    cr,
    eyebrowText: 'FAQ',
    title: c.t('Frequently asked <em>questions</em>', 'Preguntas <em>frecuentes</em>'),
    lead: c.t('Everything you want to know about concrete coatings, epoxy floors and polishing — in plain language.', 'Todo lo que quieres saber sobre recubrimientos de concreto, pisos epóxicos y pulido, en palabras sencillas.'),
    actions: false,
  })}
<section class="section"><div class="container faq-layout">
  <div class="faq-main">${cats
    .map(([id, t, ic]) => `<div class="faq-cat" id="${id}"><h2>${icon(ic)}${t}</h2>${faqList(c, faq.filter((f) => f.cat === id))}</div>`)
    .join('')}</div>
  <aside class="svc-aside"><div class="aside-card aside-cta">
    <p class="aside-kicker">${icon('chats-circle', 'fill')}${c.t('Still have a question?', '¿Te quedó una duda?')}</p>
    <h3>${c.t('Talk to us', 'Habla con nosotros')}</h3>
    <p>${c.t('Ask our virtual assistant, or reach a real person by phone, text or WhatsApp.', 'Pregúntale a nuestro asistente virtual o habla con una persona por teléfono, texto o WhatsApp.')}</p>
    <button class="btn btn-soft btn-block" type="button" data-chat-open>${icon('chats-circle', 'fill')}${c.t('Open chat', 'Abrir chat')}</button>
    ${contactBtn(c, { cls: 'btn btn-primary btn-block', label: c.t('Contact options', 'Opciones de contacto') })}
  </div></aside>
</div></section>
${ctaBand(c)}`;
  return {
    title: c.t('FAQ — Epoxy & Concrete Coatings Questions', 'Preguntas frecuentes — Pisos epóxicos y recubrimientos'),
    desc: c.t('Answers about free estimates, installation time, cure times, epoxy vs. polyaspartic, slip resistance, outdoor coatings and maintenance.', 'Respuestas sobre cotizaciones gratis, tiempo de instalación, curado, epóxico vs. poliaspártico, antideslizante, exteriores y mantenimiento.'),
    body,
    schema: [cr.schema, faqSchema(c, faq)],
  };
}

// ================================================================== CONTACT
export function contact(c) {
  const cr = crumbs(c, [{ name: c.t('Contact Us', 'Contacto'), href: '/contact/' }]);
  const msg = waMsg(c, '');
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${B.street}, ${B.city}, ${B.region} ${B.zip}`)}`;
  const body = `${pageHero(c, {
    cr,
    eyebrowText: c.t('Contact', 'Contacto'),
    title: c.t('Let’s talk about <em>your floor</em>', 'Hablemos de <em>tu piso</em>'),
    lead: c.t('Call, text or WhatsApp — whichever is easiest for you. Photos of your concrete help us give you a faster answer.', 'Llama, manda mensaje de texto o WhatsApp, lo que te sea más fácil. Las fotos de tu concreto nos ayudan a responderte más rápido.'),
    actions: false,
  })}
<section class="section"><div class="container">
  <div class="contact-cards">
    <a class="cc cc-wa reveal" href="${waLink(msg)}" target="_blank" rel="noopener"><span class="cc-ic">${icon('whatsapp-logo', 'fill')}</span><strong>WhatsApp</strong><span>${c.t('Chat and send photos of your floor', 'Escríbenos y manda fotos de tu piso')}</span><em>${B.phoneDisplay}${icon('arrow-right', 'bold')}</em></a>
    <a class="cc cc-sms reveal" href="${smsLink(msg)}"><span class="cc-ic">${icon('chat-circle-text', 'fill')}</span><strong>${c.t('Text message', 'Mensaje de texto')}</strong><span>${c.t('Send us an SMS anytime', 'Mándanos un SMS cuando quieras')}</span><em>${B.phoneDisplay}${icon('arrow-right', 'bold')}</em></a>
    <a class="cc cc-call reveal" href="${telLink}"><span class="cc-ic">${icon('phone', 'fill')}</span><strong>${c.t('Call us', 'Llámanos')}</strong><span>${c.t('Talk to our team directly', 'Habla directo con nuestro equipo')}</span><em>${B.phoneDisplay}${icon('arrow-right', 'bold')}</em></a>
  </div>
  <div class="contact-info">
    <div class="ci-cards">
      <div class="aside-card"><h3>${icon('map-pin', 'fill')}${c.t('Address', 'Dirección')}</h3><p>${B.street}<br>${B.city}, ${B.region} ${B.zip}</p><div class="row-btns"><a class="btn btn-ghost btn-sm" href="${directions}" target="_blank" rel="noopener">${icon('navigation-arrow', 'fill')}${c.t('Directions', 'Cómo llegar')}</a><a class="btn btn-ghost btn-sm" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}${c.t('Google profile', 'Perfil de Google')}</a></div></div>
      <div class="aside-card"><h3>${icon('map-trifold', 'fill')}${c.t('Service area', 'Zona de servicio')}</h3><p>${c.t('Bay County and nearby: Panama City Beach, Lynn Haven, Callaway, Mexico Beach, 30A, Santa Rosa Beach, Destin and more.', 'El condado de Bay y alrededores: Panama City Beach, Lynn Haven, Callaway, Mexico Beach, la 30A, Santa Rosa Beach, Destin y más.')}</p><a class="aside-link" href="${c.u('/service-areas/')}">${c.t('See all 15 areas', 'Ver las 15 zonas')}${icon('arrow-right', 'bold')}</a></div>
      <div class="aside-card"><h3>${icon('clipboard-text', 'fill')}${c.t('Prefer a form?', '¿Prefieres un formulario?')}</h3><p>${c.t('Tell us about your project in a few fields and send it by WhatsApp or text.', 'Cuéntanos de tu proyecto en unos campos y envíalo por WhatsApp o texto.')}</p><a class="aside-link" href="${c.u('/free-estimate/')}">${estimateCta(c)}${icon('arrow-right', 'bold')}</a></div>
    </div>
    <div class="map-embed reveal"><iframe title="${c.t('Concrete Coatings LLC on Google Maps', 'Concrete Coatings LLC en Google Maps')}" src="${B.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
  </div>
</div></section>
${reviewsStrip(c, [1, 2, 3])}`;
  return {
    title: c.t('Contact Us — Call, Text or WhatsApp (912) 230-6978', 'Contacto — Llama, texto o WhatsApp (912) 230-6978'),
    desc: c.t('Contact Concrete Coatings LLC in Panama City, FL. Call, text or WhatsApp (912) 230-6978. 1001 McKenzie Ave, Panama City, FL 32401.', 'Contacta a Concrete Coatings LLC en Panama City, FL. Llama, texto o WhatsApp al (912) 230-6978. 1001 McKenzie Ave, Panama City, FL 32401.'),
    body,
    schema: [cr.schema, { '@context': 'https://schema.org', '@type': 'ContactPage', name: c.t('Contact Concrete Coatings LLC', 'Contacto Concrete Coatings LLC'), url: abs(c.lang, '/contact/') }],
  };
}

// ================================================================== FREE ESTIMATE
export function estimate(c) {
  const cr = crumbs(c, [{ name: estimateWord(c), href: '/free-estimate/' }]);
  const body = `${pageHero(c, {
    cr,
    eyebrowText: estimateWord(c),
    title: B.freeEstimates ? c.t('Request a <em>free estimate</em>', 'Pide tu <em>cotización gratis</em>') : c.t('Request an <em>estimate</em>', 'Pide una <em>cotización</em>'),
    lead: c.t('Fill out a few details and send them straight to us by WhatsApp or text message. No accounts, no spam.', 'Llena unos datos y mándanoslos directo por WhatsApp o mensaje de texto. Sin cuentas y sin spam.'),
    actions: false,
  })}
<section class="section"><div class="container est-layout">
  <form class="est-form" data-estimate novalidate>
    <div class="ef-head"><h2>${c.t('Tell us about your project', 'Cuéntanos de tu proyecto')}</h2><p>${c.t('Fields marked * are required.', 'Los campos con * son obligatorios.')}</p></div>
    <div class="ef-grid">
      <label class="field"><span>${c.t('Your name', 'Tu nombre')} *</span><input name="name" type="text" autocomplete="name" required></label>
      <label class="field"><span>${c.t('Phone', 'Teléfono')} *</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
      <label class="field"><span>${c.t('City', 'Ciudad')}</span><select name="city"><option value="">${c.t('Select…', 'Elige…')}</option>${areas.map((a) => `<option>${esc(a.name)}</option>`).join('')}<option value="other">${c.t('Other', 'Otra')}</option></select></label>
      <label class="field"><span>${c.t('Service', 'Servicio')}</span><select name="service"><option value="">${c.t('Not sure yet', 'Todavía no sé')}</option>${services.map((s) => `<option value="${s.slug}">${esc(c.L(s.name))}</option>`).join('')}</select></label>
      <fieldset class="field field-full"><legend>${c.t('Property type', 'Tipo de propiedad')}</legend><div class="seg">
        <label><input type="radio" name="ptype" value="${c.t('Residential', 'Residencial')}" checked><span>${icon('house-line')}${c.t('Residential', 'Residencial')}</span></label>
        <label><input type="radio" name="ptype" value="${c.t('Commercial', 'Comercial')}"><span>${icon('buildings')}${c.t('Commercial', 'Comercial')}</span></label>
      </div></fieldset>
      <label class="field"><span>${c.t('Approx. size (sq ft)', 'Tamaño aprox. (pies²)')}</span><input name="size" type="number" min="0" step="10" inputmode="numeric" placeholder="${c.t('e.g. 450', 'ej. 450')}"></label>
      <label class="field"><span>${c.t('Area', 'Área')}</span><select name="area"><option value="">${c.t('Select…', 'Elige…')}</option>${[
        c.t('Garage', 'Garaje'), c.t('Porch / lanai', 'Porche / lanai'), c.t('Patio / walkway', 'Patio / andador'), c.t('Pool deck', 'Terraza de alberca'), c.t('Splash pad', 'Zona de juegos acuática'), c.t('Driveway', 'Entrada de auto'), c.t('Interior floor', 'Piso interior'), c.t('Commercial space', 'Espacio comercial'),
      ].map((x) => `<option>${esc(x)}</option>`).join('')}</select></label>
      <label class="field field-full"><span>${c.t('Project details', 'Detalles del proyecto')}</span><textarea name="details" rows="4" placeholder="${c.t('Condition of the concrete, colors you like, timing…', 'Estado del concreto, colores que te gustan, cuándo lo necesitas…')}"></textarea></label>
    </div>
    <p class="ef-error" role="alert" hidden>${c.t('Please add your name and phone number.', 'Agrega tu nombre y número de teléfono.')}</p>
    <div class="ef-send">
      <button type="submit" class="btn btn-wa btn-lg" data-send="wa">${icon('whatsapp-logo', 'fill')}<span>${c.t('Send by WhatsApp', 'Enviar por WhatsApp')}</span></button>
      <button type="submit" class="btn btn-dark btn-lg" data-send="sms">${icon('chat-circle-text', 'fill')}<span>${c.t('Send by text message', 'Enviar por mensaje de texto')}</span></button>
    </div>
    <p class="ef-note">${icon('lock-simple')}${c.t('Your message opens in WhatsApp or your messages app so you can review it before sending. Tip: attach photos of your floor there.', 'Tu mensaje se abre en WhatsApp o en tu app de mensajes para que lo revises antes de enviarlo. Consejo: adjunta ahí fotos de tu piso.')}</p>
  </form>
  <aside class="est-aside">
    <div class="aside-card"><h3>${c.t('What happens next', 'Qué sigue')}</h3><ol class="next-steps">
      <li><span>1</span><div><strong>${c.t('We review your request', 'Revisamos tu solicitud')}</strong><p>${c.t('and reply by text, WhatsApp or a call.', 'y te respondemos por texto, WhatsApp o llamada.')}</p></div></li>
      <li><span>2</span><div><strong>${c.t('We look at your concrete', 'Revisamos tu concreto')}</strong><p>${c.t('in person or from your photos, and talk colors and options.', 'en persona o con tus fotos, y vemos colores y opciones.')}</p></div></li>
      <li><span>3</span><div><strong>${c.t('You get a clear price', 'Recibes un precio claro')}</strong><p>${c.t('in writing, with the system and timeline explained.', 'por escrito, con el sistema y los tiempos explicados.')}</p></div></li>
    </ol></div>
    <div class="aside-card aside-quote">${stars()}<p>“I highly recommend Concrete Coatings LLC! From start to finish, the experience was excellent.”</p><span>Kris Hefner · Google</span><a class="rv-link" href="${B.googleUrl}" target="_blank" rel="noopener">${googleG}<span>${c.t('View on Google', 'Ver en Google')}</span>${icon('arrow-up-right', 'bold')}</a></div>
    <div class="aside-card"><h3>${c.t('Rather talk now?', '¿Prefieres hablar ya?')}</h3><a class="btn btn-ghost btn-block" href="${telLink}">${icon('phone', 'fill')}<span>${B.phoneDisplay}</span></a></div>
  </aside>
</div></section>`;
  return {
    title: B.freeEstimates ? c.t('Request a Free Estimate', 'Pide tu cotización gratis') : c.t('Request an Estimate', 'Pide una cotización'),
    desc: c.t('Request a free estimate for epoxy flooring, flake garage floors, polishing or sealing in Panama City and Bay County, FL. Send it by WhatsApp or text.', 'Pide una cotización gratis de pisos epóxicos, garajes con escamas, pulido o sellado en Panama City y el condado de Bay, FL. Envíala por WhatsApp o texto.'),
    body,
    schema: [cr.schema],
  };
}

// ================================================================== 404
export function notFound(c) {
  const body = `<section class="page-hero nf"><div class="page-hero-bg" aria-hidden="true"></div><div class="container nf-in">
    <p class="nf-code">404</p>
    <h1>${c.t('This page took a <em>coffee break.</em>', 'Esta página se tomó un <em>descanso.</em>')}</h1>
    <p class="ph-lead">${c.t('The page you’re looking for doesn’t exist or has moved.', 'La página que buscas no existe o cambió de lugar.')}</p>
    <div class="ph-actions"><a class="btn btn-primary" href="${c.u('/')}">${c.t('Go to the home page', 'Ir al inicio')}${icon('arrow-right', 'bold')}</a><a class="btn btn-glass" href="${c.u('/services/')}">${c.t('See our services', 'Ver servicios')}</a></div>
  </div></section>`;
  return { title: c.t('Page not found', 'Página no encontrada'), desc: c.t('Page not found.', 'Página no encontrada.'), body };
}
