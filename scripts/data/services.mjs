// The 15 services the client provides, in the order the client gave them.
// Each text is { en, es }. `family` picks the shared 4-step process below.

export const processes = {
  coating: [
    { t: { en: 'Inspect & test', es: 'Inspección y prueba' }, d: { en: 'We measure the area, check slab moisture and note cracks or old coatings.', es: 'Medimos el área, revisamos la humedad de la losa y anotamos grietas o recubrimientos viejos.' } },
    { t: { en: 'Grind & repair', es: 'Desbaste y reparación' }, d: { en: 'Diamond grinding opens the concrete; cracks, pits and joints are filled.', es: 'Desbastamos con diamante y rellenamos grietas, poros y juntas.' } },
    { t: { en: 'Base & design coat', es: 'Capa base y diseño' }, d: { en: 'Primer and base coat, plus your flakes, pigments or metallic effects.', es: 'Primer y capa base, más las escamas, pigmentos o efectos metálicos que elijas.' } },
    { t: { en: 'Topcoat & walkthrough', es: 'Capa final y revisión' }, d: { en: 'A clear, durable topcoat seals everything in. Then we review the floor with you.', es: 'Una capa transparente y resistente sella todo. Luego revisamos el piso contigo.' } },
  ],
  polish: [
    { t: { en: 'Evaluate the slab', es: 'Evaluar la losa' }, d: { en: 'We check hardness, cracks, patches and old adhesives to set expectations.', es: 'Revisamos dureza, grietas, parches y adhesivos viejos para definir el resultado esperado.' } },
    { t: { en: 'Progressive grinding', es: 'Desbaste progresivo' }, d: { en: 'Coarse to fine diamonds remove defects and open the surface.', es: 'Diamantes de grueso a fino eliminan defectos y abren la superficie.' } },
    { t: { en: 'Densify & hone', es: 'Densificar y afinar' }, d: { en: 'A penetrating densifier hardens the concrete before honing.', es: 'Un densificador penetrante endurece el concreto antes de afinarlo.' } },
    { t: { en: 'Polish & guard', es: 'Pulido y protector' }, d: { en: 'Final polishing to the sheen you chose, plus a stain-resistant guard.', es: 'Pulido final al brillo que elegiste, más un protector contra manchas.' } },
  ],
  seal: [
    { t: { en: 'Deep clean', es: 'Limpieza profunda' }, d: { en: 'Pressure washing and treatment of stains, mildew and failing sealer.', es: 'Lavado a presión y tratamiento de manchas, moho y sellador dañado.' } },
    { t: { en: 'Repair', es: 'Reparación' }, d: { en: 'Cracks, chips and spalled spots are patched first.', es: 'Primero parchamos grietas, despostilladuras y zonas desprendidas.' } },
    { t: { en: 'Apply sealer', es: 'Aplicar sellador' }, d: { en: 'Penetrating or film-forming sealer, with anti-slip grit where needed.', es: 'Sellador penetrante o de película, con grano antideslizante donde haga falta.' } },
    { t: { en: 'Cure & review', es: 'Curado y revisión' }, d: { en: 'We let it cure and walk the finished surface with you.', es: 'Dejamos que cure y revisamos contigo la superficie terminada.' } },
  ],
  prep: [
    { t: { en: 'Assess & test', es: 'Evaluar y medir' }, d: { en: 'Moisture readings and a close look at coatings, glue and damage.', es: 'Lecturas de humedad y revisión de recubrimientos, pegamento y daños.' } },
    { t: { en: 'Remove', es: 'Retirar' }, d: { en: 'Old coatings, adhesives and contaminants come off.', es: 'Quitamos recubrimientos viejos, adhesivos y contaminantes.' } },
    { t: { en: 'Grind & profile', es: 'Desbastar y perfilar' }, d: { en: 'Dust-controlled diamond grinding to the right surface profile.', es: 'Desbaste con diamante y control de polvo hasta el perfil correcto.' } },
    { t: { en: 'Repair & clean', es: 'Reparar y limpiar' }, d: { en: 'Cracks are filled and the slab is vacuumed, ready for the next system.', es: 'Rellenamos grietas y aspiramos la losa, lista para el siguiente sistema.' } },
  ],
  repair: [
    { t: { en: 'Inspect', es: 'Inspección' }, d: { en: 'We map cracks, spalls and stains and flag anything that looks structural.', es: 'Ubicamos grietas, desprendimientos y manchas, y te avisamos si algo parece estructural.' } },
    { t: { en: 'Clean out damage', es: 'Limpiar el daño' }, d: { en: 'Loose material is removed and edges are squared up.', es: 'Quitamos el material suelto y emparejamos las orillas.' } },
    { t: { en: 'Rebuild', es: 'Reconstruir' }, d: { en: 'Repair mortars and flexible fillers rebuild the surface.', es: 'Morteros de reparación y rellenos flexibles reconstruyen la superficie.' } },
    { t: { en: 'Finish & protect', es: 'Terminar y proteger' }, d: { en: 'Ground flush, then sealed or coated for lasting results.', es: 'Lo emparejamos y lo sellamos o recubrimos para que dure.' } },
  ],
};

const b = (ten, tes, den, des) => ({ t: { en: ten, es: tes }, d: { en: den, es: des } });
const q = (qen, qes, aen, aes) => ({ q: { en: qen, es: qes }, a: { en: aen, es: aes } });

export const services = [
  {
    slug: 'epoxy-flooring',
    card: { img: 'svc-epoxy', pos: '50% 50%' }, // stock background on the home cards
    icon: 'paint-roller',
    img: 'garage-interior',
    family: 'coating',
    featured: true,
    name: { en: 'Epoxy Flooring', es: 'Pisos epóxicos' },
    short: {
      en: 'Seamless, high-gloss epoxy floors that resist stains, chemicals and daily wear for years.',
      es: 'Pisos epóxicos sin juntas y de alto brillo que resisten manchas, químicos y el desgaste diario por años.',
    },
    intro: {
      en: 'Epoxy flooring turns plain, dusty concrete into a seamless surface that is easy to clean and built to take a beating. We start with diamond-ground concrete so the coating bonds mechanically, then build the system in layers — primer, body coat and a protective topcoat — matched to how you use the space.',
      es: 'Un piso epóxico convierte el concreto opaco y polvoso en una superficie continua, fácil de limpiar y hecha para aguantar uso pesado. Empezamos con el concreto desbastado con diamante para que el recubrimiento se adhiera mecánicamente y luego construimos el sistema por capas —primer, capa base y capa protectora— según el uso que le darás al espacio.',
    },
    gulf: {
      en: 'In Bay County, humidity and moisture vapor coming up through the slab are the number-one reason DIY epoxy peels. That is why we check the slab before we quote and choose primers and topcoats made for Florida conditions — not the kit from the big-box store.',
      es: 'En el condado de Bay, la humedad y el vapor que sube por la losa son la razón número uno por la que el epóxico casero se despega. Por eso revisamos la losa antes de cotizar y elegimos primers y capas finales hechos para las condiciones de Florida, no el kit de la tienda.',
    },
    benefits: [
      b('Seamless & easy to clean', 'Sin juntas y fácil de limpiar', 'No grout lines or pores where dirt, oil and moisture can hide.', 'Sin juntas ni poros donde se acumulen suciedad, aceite o humedad.'),
      b('Chemical & stain resistant', 'Resiste químicos y manchas', 'Stands up to oil, gas, cleaners and the salt tracked in from the beach.', 'Aguanta aceite, gasolina, limpiadores y la sal que llega de la playa.'),
      b('A brighter space', 'Un espacio más iluminado', 'The glossy finish reflects light and makes any room feel cleaner and bigger.', 'El acabado brillante refleja la luz y hace que el espacio se vea más limpio y amplio.'),
      b('Custom colors', 'Colores a tu gusto', 'Solid colors, flake blends or metallic effects to fit your style.', 'Colores sólidos, mezclas de escamas o efectos metálicos según tu estilo.'),
    ],
    bestFor: {
      en: ['Garages & workshops', 'Laundry & utility rooms', 'Showrooms & retail', 'Warehouses & light industrial', 'Kitchens & service areas'],
      es: ['Garajes y talleres', 'Lavanderías y cuartos de servicio', 'Salas de exhibición y tiendas', 'Bodegas e industria ligera', 'Cocinas y áreas de servicio'],
    },
    faqs: [
      q('How long does an epoxy floor last?', '¿Cuánto dura un piso epóxico?',
        'With proper surface preparation and a quality topcoat, a professionally installed epoxy floor commonly lasts 10–20 years in a home. Heavy commercial traffic may need a fresh topcoat sooner — we will tell you what to expect for your space.',
        'Con buena preparación y una capa final de calidad, un piso epóxico instalado por profesionales suele durar de 10 a 20 años en una casa. Con tráfico comercial pesado puede necesitar una capa final nueva antes; te diremos qué esperar en tu espacio.'),
      q('Is epoxy slippery when wet?', '¿El epóxico resbala cuando se moja?',
        'A smooth high-gloss finish can be slick, so we add an anti-slip additive or a flake broadcast in areas that may get wet. You choose the texture level during your estimate.',
        'Un acabado liso y brillante puede resbalar, por eso agregamos aditivo antideslizante o escamas en las áreas que se pueden mojar. Tú eliges el nivel de textura durante tu cotización.'),
    ],
    related: ['flake-floor-systems', 'metallic-epoxy-flooring', 'garage-floor-coatings'],
  },
  {
    slug: 'metallic-epoxy-flooring',
    card: { img: 'svc-metallic', pos: '58% 72%' }, // stock background on the home cards
    icon: 'sparkle',
    img: 'splash-flake',
    family: 'coating',
    featured: true,
    name: { en: 'Metallic Epoxy Flooring', es: 'Pisos epóxicos metálicos' },
    short: {
      en: 'One-of-a-kind floors with depth, movement and a pearl-like shine — no two are alike.',
      es: 'Pisos únicos con profundidad, movimiento y un brillo perlado; no hay dos iguales.',
    },
    intro: {
      en: 'Metallic epoxy uses reflective pigments that are worked by hand while the resin is wet, creating swirls, ripples and a three-dimensional look similar to marble, lava or moving water. It is the statement floor for homes, studios, showrooms and businesses that want to impress.',
      es: 'El epóxico metálico usa pigmentos reflejantes que se trabajan a mano mientras la resina está fresca, creando remolinos, ondas y un efecto tridimensional parecido al mármol, la lava o el agua en movimiento. Es el piso que llama la atención en casas, estudios, salas de exhibición y negocios que quieren impresionar.',
    },
    gulf: {
      en: 'Coastal homes along 30A and Panama City Beach look stunning with metallic floors in ocean blues, sand tones and pearl whites. Indoors they shine for years; for spaces that get direct sun we finish with a UV-stable topcoat so the colors stay true.',
      es: 'Las casas costeras de la 30A y Panama City Beach lucen increíbles con pisos metálicos en azules de mar, tonos arena y blancos perlados. En interiores brillan por años; en espacios con sol directo terminamos con una capa final estable a los rayos UV para que los colores no cambien.',
    },
    benefits: [
      b('Truly unique design', 'Diseño realmente único', 'Every floor is crafted by hand, so yours will never look like anyone else’s.', 'Cada piso se hace a mano, así que el tuyo nunca será igual a otro.'),
      b('Luxury that is practical', 'Lujo práctico', 'The look of polished stone with a seamless, easy-to-clean surface.', 'El aspecto de piedra pulida con una superficie continua y fácil de limpiar.'),
      b('Endless color options', 'Colores sin límite', 'Blend two or three tones to match cabinets, walls or your brand.', 'Combina dos o tres tonos que hagan juego con muebles, paredes o tu marca.'),
      b('Durable topcoat', 'Capa final resistente', 'Protected by a clear topcoat that resists scuffs and stains.', 'Protegido con una capa transparente que resiste rayones y manchas.'),
    ],
    bestFor: {
      en: ['Living rooms & open-concept homes', 'Home gyms & game rooms', 'Retail stores & showrooms', 'Salons, studios & offices', 'Restaurants & bars'],
      es: ['Salas y casas de concepto abierto', 'Gimnasios y cuartos de juego', 'Tiendas y salas de exhibición', 'Salones, estudios y oficinas', 'Restaurantes y bares'],
    },
    faqs: [
      q('Can I choose my own colors?', '¿Puedo elegir mis colores?',
        'Yes. We review color combinations and finished samples with you so you can pick the base color and metallic accents before we start.',
        'Sí. Revisamos contigo combinaciones de colores y muestras terminadas para que elijas el color base y los acentos metálicos antes de empezar.'),
      q('Is metallic epoxy good for outdoor areas?', '¿El epóxico metálico sirve en exteriores?',
        'Metallic epoxy performs best indoors or in covered areas. For sun-exposed porches and patios we usually recommend a UV-stable flake or polyaspartic system instead.',
        'El epóxico metálico funciona mejor en interiores o áreas techadas. Para porches y patios al sol normalmente recomendamos un sistema de escamas o poliaspártico estable a los rayos UV.'),
    ],
    related: ['epoxy-flooring', 'decorative-concrete-finishes', 'residential-concrete-coatings'],
  },
  {
    slug: 'flake-floor-systems',
    card: { img: 'svc-flake', pos: '50% 60%' }, // stock background on the home cards
    icon: 'dots-nine',
    img: 'garage-closeup',
    family: 'coating',
    featured: true,
    name: { en: 'Flake Floor Systems', es: 'Pisos con escamas decorativas' },
    short: {
      en: 'Full-broadcast decorative flake floors with texture, grip and a granite-like finish.',
      es: 'Pisos con escamas decorativas a saturación, con textura, agarre y un acabado tipo granito.',
    },
    intro: {
      en: 'A flake system is the go-to floor for Florida garages and porches. After grinding the concrete, we apply a base coat and broadcast decorative vinyl flakes until the surface is fully covered, then scrape, vacuum and seal it with a clear topcoat. The result is a textured, granite-like finish that hides dust and small imperfections and gives tires and shoes extra grip.',
      es: 'El sistema de escamas es el piso favorito para garajes y porches en Florida. Después de desbastar el concreto, aplicamos una capa base y esparcimos escamas decorativas de vinilo hasta cubrir toda la superficie; luego raspamos, aspiramos y sellamos con una capa final transparente. El resultado es un acabado con textura tipo granito que disimula el polvo y pequeñas imperfecciones y da más agarre a llantas y zapatos.',
    },
    gulf: {
      en: 'Every project in our gallery — the garage, the front porch and the backyard splash pad — is a flake system. It handles heat, humidity and wet feet, and with a UV-stable topcoat it holds its color in the Florida sun.',
      es: 'Todos los proyectos de nuestra galería —el garaje, el porche y la zona de juegos acuática— son sistemas de escamas. Aguanta el calor, la humedad y los pies mojados, y con una capa final estable a los rayos UV mantiene su color bajo el sol de Florida.',
    },
    benefits: [
      b('Slip-resistant texture', 'Textura antideslizante', 'The flake texture adds grip for bare feet, shoes and tires.', 'La textura de las escamas da agarre a pies descalzos, zapatos y llantas.'),
      b('Hides dirt & imperfections', 'Disimula polvo e imperfecciones', 'Multi-color blends keep the floor looking clean between washes.', 'Las mezclas de colores mantienen el piso con aspecto limpio entre lavadas.'),
      b('Dozens of color blends', 'Decenas de mezclas de color', 'From classic grays to custom blues and beach-sand tones.', 'Desde grises clásicos hasta azules personalizados y tonos arena.'),
      b('Indoor & outdoor', 'Interior y exterior', 'Works in garages, porches, patios, pool decks and splash pads.', 'Funciona en garajes, porches, patios, terrazas de alberca y zonas de juegos acuáticas.'),
    ],
    bestFor: {
      en: ['Garages', 'Front porches & lanais', 'Pool decks & splash pads', 'Patios & walkways', 'Gyms, kennels & locker rooms'],
      es: ['Garajes', 'Porches y lanais', 'Terrazas de alberca y zonas de juegos acuáticas', 'Patios y andadores', 'Gimnasios, perreras y vestidores'],
    },
    faqs: [
      q('What does “full broadcast” mean?', '¿Qué significa “a saturación”?',
        'It means we cover the wet base coat with flakes until no base color shows through. It uses more material than a light sprinkle, but it gives the best texture, durability and color consistency.',
        'Que cubrimos la capa base fresca con escamas hasta que no se vea el color de fondo. Usa más material que una aplicación ligera, pero da la mejor textura, resistencia y uniformidad de color.'),
      q('Can a flake floor go up the wall?', '¿El piso de escamas puede subir por la pared?',
        'Yes. We can run the coating up the stem wall or add a cove base — like the garage in our gallery — so the edges are sealed and easy to clean.',
        'Sí. Podemos subir el recubrimiento por el muro bajo o hacer un zoclo curvo —como en el garaje de nuestra galería— para que las orillas queden selladas y fáciles de limpiar.'),
    ],
    related: ['garage-floor-coatings', 'epoxy-flooring', 'residential-concrete-coatings'],
  },
  {
    slug: 'concrete-polishing',
    card: { img: 'svc-polish', pos: '40% 60%' }, // stock background on the home cards
    icon: 'diamond',
    img: 'porch-sunset',
    family: 'polish',
    featured: true,
    name: { en: 'Concrete Polishing', es: 'Pulido de concreto' },
    short: {
      en: 'Diamond-polished concrete with a natural, low-maintenance shine that lasts.',
      es: 'Concreto pulido con diamante, con un brillo natural, duradero y de poco mantenimiento.',
    },
    intro: {
      en: 'Concrete polishing uses a series of progressively finer diamond tools to grind, hone and polish the slab itself — there is no coating to peel. A penetrating densifier hardens the surface and a final guard adds stain protection. You get a sleek, reflective floor that is extremely durable and simple to maintain.',
      es: 'El pulido de concreto usa una serie de herramientas de diamante cada vez más finas para desbastar, afinar y pulir la propia losa, sin un recubrimiento que se pueda despegar. Un densificador penetrante endurece la superficie y un protector final agrega resistencia a las manchas. Obtienes un piso elegante, reflejante, muy resistente y fácil de mantener.',
    },
    gulf: {
      en: 'Polished concrete is a smart choice for busy commercial spaces in Panama City and Destin: it does not trap moisture, handles heavy foot traffic and only needs a damp mop. We can stop at a satin finish or go all the way to high gloss.',
      es: 'El concreto pulido es una gran opción para negocios con mucho movimiento en Panama City y Destin: no atrapa humedad, aguanta tráfico pesado y solo necesita un trapeador húmedo. Podemos dejarlo satinado o llegar hasta alto brillo.',
    },
    benefits: [
      b('Nothing to peel', 'Nada que se despegue', 'The shine comes from the concrete itself, not a film on top.', 'El brillo sale del mismo concreto, no de una película encima.'),
      b('Very low maintenance', 'Muy poco mantenimiento', 'Dust-free and easy to clean with a mop and neutral cleaner.', 'No suelta polvo y se limpia con trapeador y limpiador neutro.'),
      b('Brighter interiors', 'Interiores más iluminados', 'Reflective surfaces help light the space.', 'Las superficies reflejantes ayudan a iluminar el espacio.'),
      b('Long service life', 'Larga vida útil', 'Densified concrete resists abrasion from carts and foot traffic.', 'El concreto densificado resiste el desgaste de carritos y tráfico peatonal.'),
    ],
    bestFor: {
      en: ['Retail & grocery stores', 'Offices & lobbies', 'Warehouses', 'Restaurants', 'Modern homes'],
      es: ['Tiendas y supermercados', 'Oficinas y recepciones', 'Bodegas', 'Restaurantes', 'Casas de estilo moderno'],
    },
    faqs: [
      q('Can any concrete be polished?', '¿Cualquier concreto se puede pulir?',
        'Most structurally sound slabs can be polished. Heavy cracking, patches or old adhesives can affect the final look, so we evaluate the floor first and recommend polishing or a coating based on what we find.',
        'La mayoría de las losas en buen estado se pueden pulir. Grietas grandes, parches o adhesivos viejos pueden afectar el resultado, así que primero evaluamos el piso y te recomendamos pulido o recubrimiento según lo que encontremos.'),
      q('How shiny can polished concrete get?', '¿Qué tan brillante puede quedar?',
        'Polish levels range from matte to high gloss depending on the final diamond grit. We review samples with you so you can pick the sheen you want.',
        'El nivel va desde mate hasta alto brillo según el grano final del diamante. Revisamos muestras contigo para que elijas el brillo que quieres.'),
    ],
    related: ['floor-polishing', 'concrete-grinding', 'commercial-concrete-coatings'],
  },
  {
    slug: 'concrete-grinding',
    card: { img: 'svc-grinding', pos: '62% 45%' }, // stock background on the service cards
    icon: 'disc',
    img: 'garage-closeup',
    family: 'prep',
    name: { en: 'Concrete Grinding', es: 'Desbaste de concreto' },
    short: {
      en: 'Diamond grinding that removes old coatings, glue and high spots for a flat, clean slab.',
      es: 'Desbaste con diamante que quita recubrimientos viejos, pegamento y desniveles para dejar la losa plana y limpia.',
    },
    intro: {
      en: 'Concrete grinding is the foundation of every quality floor. Using heavy diamond grinders connected to dust-control vacuums, we remove paint, old epoxy, thin-set, glue and surface contaminants, flatten lips and high spots, and open the pores of the concrete so new coatings can grab on.',
      es: 'El desbaste de concreto es la base de todo buen piso. Con desbastadoras de diamante conectadas a aspiradoras con control de polvo, quitamos pintura, epóxico viejo, mortero, pegamento y contaminantes, emparejamos bordes y desniveles, y abrimos el poro del concreto para que los recubrimientos nuevos se adhieran.',
    },
    gulf: {
      en: 'Many floors around Bay County were patched, painted or re-tiled during hurricane repairs. Grinding takes the slab back to clean, sound concrete so your next floor — coating, stain or polish — starts on the right foot.',
      es: 'Muchos pisos del condado de Bay se parcharon, pintaron o cambiaron durante reparaciones por huracanes. El desbaste regresa la losa a concreto limpio y sano para que tu nuevo piso —recubrimiento, tinte o pulido— empiece bien.',
    },
    benefits: [
      b('Removes old coatings', 'Quita recubrimientos viejos', 'Peeling paint, failed epoxy, tile adhesive and mastic come off.', 'Elimina pintura despegada, epóxico dañado, adhesivo de loseta y mastique.'),
      b('Flatter, safer floors', 'Pisos más parejos y seguros', 'Grinds down lips at joints and uneven slabs that cause trips.', 'Rebaja bordes en juntas y losas disparejas que provocan tropiezos.'),
      b('Better adhesion', 'Mejor adherencia', 'Creates the surface profile coatings need to bond for the long run.', 'Crea el perfil que necesitan los recubrimientos para adherirse a largo plazo.'),
      b('Dust-controlled', 'Con control de polvo', 'Our grinders run with vacuums to keep your home or business clean.', 'Nuestras desbastadoras trabajan con aspiradoras para mantener limpio tu espacio.'),
    ],
    bestFor: {
      en: ['Removing old paint or epoxy', 'Prep before a new coating', 'Tile and carpet glue removal', 'Uneven slabs and joints', 'Prep before polishing'],
      es: ['Quitar pintura o epóxico viejo', 'Preparación antes de recubrir', 'Quitar pegamento de loseta o alfombra', 'Losas y juntas disparejas', 'Preparación antes de pulir'],
    },
    faqs: [
      q('Is concrete grinding dusty?', '¿El desbaste hace mucho polvo?',
        'We use grinders connected to industrial vacuums, which capture the vast majority of dust at the source. We also mask off doors and openings when needed.',
        'Usamos desbastadoras conectadas a aspiradoras industriales que capturan la gran mayoría del polvo desde el origen. También cubrimos puertas y aberturas cuando hace falta.'),
      q('Why not just acid-etch the floor?', '¿Por qué no solo usar ácido?',
        'Acid etching is inconsistent and can leave residue that weakens adhesion. Diamond grinding gives a uniform, measurable profile, which is why it is the industry standard for long-lasting coatings.',
        'El grabado con ácido es irregular y puede dejar residuos que debilitan la adherencia. El desbaste con diamante deja un perfil uniforme y medible; por eso es el estándar de la industria para recubrimientos duraderos.'),
    ],
    related: ['concrete-surface-preparation', 'concrete-polishing', 'concrete-repairs'],
  },
  {
    slug: 'concrete-sealing',
    card: { img: 'svc-sealing', pos: '45% 55%' }, // stock background on the service cards
    icon: 'shield-check',
    img: 'porch-front',
    family: 'seal',
    name: { en: 'Concrete Sealing', es: 'Sellado de concreto' },
    short: {
      en: 'Clear protective sealers that block water, stains, salt and UV damage.',
      es: 'Selladores transparentes que protegen contra agua, manchas, sal y daño UV.',
    },
    intro: {
      en: 'Bare concrete is porous — it soaks up water, oil and salt, which leads to stains, mildew, surface scaling and cracks. Sealing adds an invisible or color-enhancing layer of protection to driveways, patios, walkways, pool decks and garage floors, and it can bring back the color of faded decorative concrete.',
      es: 'El concreto sin protección es poroso: absorbe agua, aceite y sal, lo que causa manchas, moho, desprendimientos y grietas. El sellado agrega una capa de protección invisible o realzadora a entradas, patios, andadores, terrazas de alberca y pisos de garaje, y puede devolverle el color al concreto decorativo desgastado.',
    },
    gulf: {
      en: 'Between afternoon storms, salty sea air and year-round sun, concrete on the Gulf Coast works hard. A quality sealer, reapplied on schedule, is one of the most affordable ways to protect your investment.',
      es: 'Entre las tormentas de la tarde, el aire salado y el sol todo el año, el concreto en la costa del Golfo trabaja duro. Un buen sellador, reaplicado a tiempo, es una de las formas más económicas de proteger tu inversión.',
    },
    benefits: [
      b('Water & stain protection', 'Protección contra agua y manchas', 'Spills bead up instead of soaking in.', 'Los líquidos quedan en la superficie en lugar de absorberse.'),
      b('Fights mold & mildew', 'Combate moho y hongos', 'Less moisture in the slab means less green growth in shady spots.', 'Menos humedad en la losa significa menos verde en las zonas con sombra.'),
      b('Restores color', 'Recupera el color', 'Enhancing sealers bring out the color of stamped and stained concrete.', 'Los selladores realzadores resaltan el color del concreto estampado y teñido.'),
      b('Matte to wet-look', 'De mate a efecto mojado', 'Choose a natural look or a rich, glossy finish.', 'Elige un aspecto natural o un acabado brillante y profundo.'),
    ],
    bestFor: {
      en: ['Driveways', 'Patios & walkways', 'Pool decks', 'Stamped & stained concrete', 'Garage floors'],
      es: ['Entradas de auto', 'Patios y andadores', 'Terrazas de alberca', 'Concreto estampado y teñido', 'Pisos de garaje'],
    },
    faqs: [
      q('How often should concrete be sealed?', '¿Cada cuánto se debe sellar el concreto?',
        'It depends on the sealer and the exposure. Many exterior sealers are refreshed every 2–3 years in Florida, while high-performance systems last longer. We will recommend a schedule for your surface.',
        'Depende del sellador y de la exposición. Muchos selladores exteriores se renuevan cada 2 o 3 años en Florida, mientras que los sistemas de alto desempeño duran más. Te recomendaremos un calendario para tu superficie.'),
      q('Will sealer make my driveway slippery?', '¿El sellador hace resbalosa la entrada?',
        'Some glossy sealers can be slick when wet, so we add a fine anti-slip grit to walkways, pool decks and slopes.',
        'Algunos selladores brillantes pueden resbalar mojados, así que agregamos un grano fino antideslizante en andadores, terrazas de alberca y pendientes.'),
    ],
    related: ['concrete-restoration', 'concrete-coatings', 'decorative-concrete-finishes'],
  },
  {
    slug: 'concrete-coatings',
    card: { img: 'svc-coatings', pos: '35% 50%' }, // stock background on the service cards
    icon: 'stack',
    img: 'porch-sunset',
    family: 'coating',
    featured: true,
    name: { en: 'Concrete Coatings', es: 'Recubrimientos de concreto' },
    short: {
      en: 'Complete coating systems — epoxy, polyaspartic and polyurea — for any concrete surface.',
      es: 'Sistemas completos de recubrimiento —epóxico, poliaspártico y poliurea— para cualquier superficie de concreto.',
    },
    intro: {
      en: 'Concrete coatings are what we do every day. We design each system around your slab and the way you use it: epoxy for color and build, polyaspartic and polyurea topcoats for UV stability and fast curing, and anti-slip textures where feet get wet. Inside or outside, the goal is the same — a beautiful floor that lasts.',
      es: 'Los recubrimientos de concreto son lo que hacemos todos los días. Diseñamos cada sistema según tu losa y el uso que le das: epóxico para color y espesor, capas finales de poliaspártico y poliurea para resistir los rayos UV y curar rápido, y texturas antideslizantes donde se mojan los pies. Adentro o afuera, la meta es la misma: un piso bonito que dure.',
    },
    gulf: {
      en: 'Our front porch project shows what a light flake coating does in full Florida sun: a clean, bright surface that feels cooler underfoot than dark colors and wipes clean after summer storms.',
      es: 'Nuestro proyecto del porche muestra lo que logra un recubrimiento de escamas claras bajo el sol de Florida: una superficie limpia y luminosa que se siente más fresca que los colores oscuros y se limpia fácil después de las tormentas de verano.',
    },
    benefits: [
      b('The right system for the job', 'El sistema correcto', 'Epoxy, polyaspartic or polyurea, chosen for your slab and exposure.', 'Epóxico, poliaspártico o poliurea, según tu losa y la exposición.'),
      b('Indoor & outdoor', 'Interior y exterior', 'Garages, porches, lanais, pool decks, patios and commercial floors.', 'Garajes, porches, lanais, terrazas de alberca, patios y pisos comerciales.'),
      b('Fast return to service', 'Uso rápido', 'Fast-cure topcoats get many spaces back in use within a day or two.', 'Las capas finales de curado rápido permiten usar muchos espacios en uno o dos días.'),
      b('Protects the slab', 'Protege la losa', 'Seals the concrete against water, salt, oil and abrasion.', 'Sella el concreto contra agua, sal, aceite y desgaste.'),
    ],
    bestFor: {
      en: ['Garages & carports', 'Porches & lanais', 'Pool decks & splash pads', 'Patios & walkways', 'Commercial floors'],
      es: ['Garajes y cocheras', 'Porches y lanais', 'Terrazas de alberca y zonas de juegos acuáticas', 'Patios y andadores', 'Pisos comerciales'],
    },
    faqs: [
      q('What is the difference between epoxy and polyaspartic?', '¿Cuál es la diferencia entre epóxico y poliaspártico?',
        'Epoxy builds thickness and bonds well, but it can yellow in sunlight. Polyaspartic is UV-stable, flexible and cures fast. Many professional systems combine both: an epoxy or polyurea base with a polyaspartic topcoat.',
        'El epóxico da espesor y se adhiere bien, pero puede amarillarse con el sol. El poliaspártico es estable a los rayos UV, flexible y cura rápido. Muchos sistemas profesionales combinan ambos: una base de epóxico o poliurea con capa final de poliaspártico.'),
      q('Can you coat outdoor concrete?', '¿Pueden recubrir concreto exterior?',
        'Yes — porches, lanais, pool decks and patios are great candidates. We use UV-stable topcoats and slip-resistant textures for outdoor surfaces.',
        'Sí: porches, lanais, terrazas de alberca y patios son ideales. Usamos capas finales estables a los rayos UV y texturas antideslizantes para exteriores.'),
    ],
    related: ['flake-floor-systems', 'residential-concrete-coatings', 'commercial-concrete-coatings'],
  },
  {
    slug: 'concrete-surface-preparation',
    card: { img: 'svc-prep', pos: '50% 62%' }, // stock background on the service cards
    icon: 'toolbox',
    img: 'garage-interior',
    family: 'prep',
    name: { en: 'Concrete Surface Preparation', es: 'Preparación de superficies de concreto' },
    short: {
      en: 'Moisture testing, grinding, crack filling and cleaning — the step that makes coatings last.',
      es: 'Pruebas de humedad, desbaste, relleno de grietas y limpieza: el paso que hace que los recubrimientos duren.',
    },
    intro: {
      en: 'Most coating failures have nothing to do with the coating — they come from poor prep. Before any product goes down we test moisture, remove contaminants, diamond-grind to the right profile, fill cracks and pitting, and treat joints. It is the least glamorous part of the job, and we never skip it.',
      es: 'La mayoría de las fallas de un recubrimiento no tienen que ver con el producto, sino con una mala preparación. Antes de aplicar cualquier material medimos la humedad, quitamos contaminantes, desbastamos con diamante al perfil correcto, rellenamos grietas y poros, y tratamos las juntas. Es la parte menos vistosa del trabajo, y nunca nos la saltamos.',
    },
    gulf: {
      en: 'Florida slabs often hold moisture, salt and old sealers. Testing and proper preparation are the difference between a floor that lasts for years and one that bubbles after the first summer.',
      es: 'Las losas en Florida suelen tener humedad, sal y selladores viejos. Medir y preparar bien es la diferencia entre un piso que dura años y uno que se ampolla después del primer verano.',
    },
    benefits: [
      b('Moisture testing', 'Prueba de humedad', 'We check the slab so the right primer goes down.', 'Revisamos la losa para usar el primer correcto.'),
      b('Proper profile', 'Perfil correcto', 'Diamond grinding opens the surface for a strong bond.', 'El desbaste con diamante abre la superficie para una buena adherencia.'),
      b('Cracks & pits filled', 'Grietas y poros rellenos', 'Repairs blend in and keep defects from showing through.', 'Las reparaciones se integran y evitan que los defectos se noten después.'),
      b('Contaminants removed', 'Sin contaminantes', 'Oil, sealers, paint and adhesives are taken off first.', 'Primero quitamos aceite, selladores, pintura y adhesivos.'),
    ],
    bestFor: {
      en: ['New coatings', 'Re-coating failed floors', 'Polishing projects', 'Tile or carpet removal', 'New construction slabs'],
      es: ['Recubrimientos nuevos', 'Pisos con recubrimiento dañado', 'Proyectos de pulido', 'Retiro de loseta o alfombra', 'Losas de construcción nueva'],
    },
    faqs: [
      q('How do you test for moisture?', '¿Cómo miden la humedad?',
        'We use moisture meters and, when needed, more detailed tests to see how much vapor the slab releases. High readings mean we use a moisture-mitigating primer.',
        'Usamos medidores de humedad y, si hace falta, pruebas más detalladas para saber cuánto vapor libera la losa. Si la lectura es alta, usamos un primer que controla la humedad.'),
      q('Can you coat over my old epoxy?', '¿Pueden aplicar sobre mi epóxico viejo?',
        'Only if it is still well bonded. Peeling or chipped coatings are ground off completely; sound coatings can sometimes be scuffed and re-coated. We will tell you honestly which one your floor needs.',
        'Solo si sigue bien adherido. Los recubrimientos que se despegan o se descascaran se quitan por completo; los que están firmes a veces se pueden lijar y recubrir. Te diremos con honestidad qué necesita tu piso.'),
    ],
    related: ['concrete-grinding', 'concrete-repairs', 'epoxy-flooring'],
  },
  {
    slug: 'concrete-repairs',
    card: { img: 'svc-repairs', pos: '42% 50%' }, // stock background on the service cards
    icon: 'hammer',
    img: 'garage-closeup',
    family: 'repair',
    name: { en: 'Concrete Repairs', es: 'Reparación de concreto' },
    short: {
      en: 'Crack, spall, pit and joint repairs that restore a smooth, safe concrete surface.',
      es: 'Reparación de grietas, desprendimientos, poros y juntas para dejar el concreto liso y seguro.',
    },
    intro: {
      en: 'Cracks, chipped joints, spalled spots and pitting make floors look worn and can become trip hazards. We clean out damaged areas and rebuild them with fast-setting repair mortars and epoxy or polyurea fillers, then grind them flush — on their own or as part of a new coating.',
      es: 'Las grietas, juntas despostilladas, zonas desprendidas y poros hacen que un piso se vea desgastado y pueden provocar tropiezos. Limpiamos las áreas dañadas y las reconstruimos con morteros de fraguado rápido y rellenos de epóxico o poliurea; luego las emparejamos con desbaste, solas o como parte de un recubrimiento nuevo.',
    },
    gulf: {
      en: 'Sandy soils, heat and storm water can move and stress slabs along the coast. We repair the damage and tell you if a crack looks structural, so you can have it checked before we cover it.',
      es: 'Los suelos arenosos, el calor y el agua de las tormentas pueden mover y estresar las losas en la costa. Reparamos el daño y te avisamos si una grieta parece estructural para que la revisen antes de cubrirla.',
    },
    benefits: [
      b('Safer surfaces', 'Superficies más seguras', 'Removes lips, holes and broken edges that cause trips.', 'Elimina bordes, hoyos y orillas rotas que causan tropiezos.'),
      b('Stops further damage', 'Evita más daño', 'Sealed repairs keep water and debris out of cracks.', 'Las reparaciones selladas impiden que entre agua y basura a las grietas.'),
      b('Clean, flush finish', 'Acabado parejo', 'Repairs are ground smooth and ready for coating.', 'Las reparaciones quedan lisas y listas para recubrir.'),
      b('Honest assessment', 'Evaluación honesta', 'We tell you what can be repaired and what needs an engineer.', 'Te decimos qué se puede reparar y qué necesita un ingeniero.'),
    ],
    bestFor: {
      en: ['Cracked garage floors', 'Chipped control joints', 'Spalled patios & walkways', 'Pitted pool decks', 'Repairs before coating'],
      es: ['Garajes con grietas', 'Juntas de control despostilladas', 'Patios y andadores desprendidos', 'Terrazas de alberca con poros', 'Reparaciones antes de recubrir'],
    },
    faqs: [
      q('Will repaired cracks show through the new coating?', '¿Las grietas reparadas se notarán bajo el recubrimiento nuevo?',
        'Properly filled and ground cracks are hidden under a flake system. Moving cracks can reappear, which is why we treat them with flexible fillers and talk through the options during your estimate.',
        'Las grietas bien rellenas y desbastadas quedan ocultas bajo un sistema de escamas. Las grietas que se mueven pueden volver a aparecer; por eso las tratamos con rellenos flexibles y lo platicamos durante tu cotización.'),
      q('Do you repair driveways and sidewalks?', '¿Reparan entradas y banquetas?',
        'We repair surface damage like cracks, spalls and pitting. Fully broken or sunken slabs may need replacement by a concrete contractor — we will let you know.',
        'Reparamos daños de superficie como grietas, desprendimientos y poros. Las losas rotas por completo o hundidas pueden necesitar reemplazo por un contratista de concreto; te lo diremos.'),
    ],
    related: ['concrete-restoration', 'concrete-surface-preparation', 'concrete-sealing'],
  },
  {
    slug: 'garage-floor-coatings',
    card: { img: 'svc-garage', pos: '50% 55%' }, // stock background on the home cards
    icon: 'garage',
    img: 'garage-interior',
    family: 'coating',
    featured: true,
    name: { en: 'Garage Floor Coatings', es: 'Recubrimientos de pisos de garajes' },
    short: {
      en: 'Showroom-style garage floors that resist hot tires, oil, salt and stains.',
      es: 'Pisos de garaje tipo sala de exhibición que resisten llantas calientes, aceite, sal y manchas.',
    },
    intro: {
      en: 'Your garage is the most-used entrance to your home — it deserves more than bare, stained concrete. Our garage floor coatings combine diamond grinding, crack repair, a full flake broadcast and a durable clear topcoat to create a floor that is easy to clean, comfortable to walk on and ready for cars, tools and storage.',
      es: 'Tu garaje es la entrada más usada de tu casa y merece algo mejor que concreto manchado. Nuestros recubrimientos para garaje combinan desbaste con diamante, reparación de grietas, escamas a saturación y una capa final transparente y resistente para crear un piso fácil de limpiar, cómodo y listo para autos, herramientas y almacenamiento.',
    },
    gulf: {
      en: 'Take a look at the garage in our gallery: a full gray flake floor with the coating carried up the stem walls. It is the kind of finish that turns a Bay County garage into a clean, usable extension of the home.',
      es: 'Mira el garaje de nuestra galería: un piso completo de escamas grises con el recubrimiento subiendo por los muros bajos. Es el tipo de acabado que convierte un garaje del condado de Bay en una extensión limpia y útil de la casa.',
    },
    benefits: [
      b('No hot-tire pickup', 'Sin marcas de llanta caliente', 'Professional topcoats don’t lift when warm tires sit on them.', 'Las capas finales profesionales no se levantan con las llantas calientes.'),
      b('Oil & salt resistant', 'Resiste aceite y sal', 'Spills wipe up instead of staining the slab.', 'Los derrames se limpian en lugar de manchar la losa.'),
      b('Seals out dust', 'Adiós al polvo', 'No more concrete dust tracked into the house.', 'Se acabó el polvo de concreto que entra a la casa.'),
      b('Adds curb appeal', 'Más valor a tu casa', 'A finished garage is a selling point buyers notice.', 'Un garaje terminado es un detalle que los compradores notan.'),
    ],
    bestFor: {
      en: ['1-, 2- and 3-car garages', 'Workshops & hobby rooms', 'Home gyms', 'Carports', 'Golf cart garages'],
      es: ['Garajes de 1, 2 y 3 autos', 'Talleres y cuartos de hobby', 'Gimnasios en casa', 'Cocheras', 'Garajes para carritos de golf'],
    },
    faqs: [
      q('How soon can I park in my garage?', '¿Cuándo puedo estacionar en mi garaje?',
        'With a fast-cure polyaspartic topcoat you can usually walk on the floor the same day and park within about 24–48 hours. Epoxy-only systems take longer. We will give you exact times for your system.',
        'Con una capa final de poliaspártico de curado rápido normalmente puedes caminar el mismo día y estacionar en unas 24 a 48 horas. Los sistemas solo de epóxico tardan más. Te daremos los tiempos exactos de tu sistema.'),
      q('Do I need to empty my garage?', '¿Tengo que vaciar el garaje?',
        'Yes, the floor needs to be clear. Many homeowners move items to the driveway or a storage pod for the day or two we are working.',
        'Sí, el piso debe quedar libre. Muchos propietarios mueven sus cosas a la entrada o a un contenedor durante el día o dos que trabajamos.'),
    ],
    related: ['flake-floor-systems', 'epoxy-flooring', 'concrete-repairs'],
  },
  {
    slug: 'commercial-concrete-coatings',
    card: { img: 'svc-commercial', pos: '50% 62%' }, // stock background on the home cards
    icon: 'buildings',
    img: 'splash-flake',
    family: 'coating',
    featured: true,
    name: { en: 'Commercial Concrete Coatings', es: 'Recubrimientos de concreto comerciales' },
    short: {
      en: 'Durable, slip-resistant floors for businesses, built to keep you open.',
      es: 'Pisos resistentes y antideslizantes para negocios, hechos para que sigas operando.',
    },
    intro: {
      en: 'From retail stores and restaurants to warehouses, shops, clinics and HOA amenities, commercial floors take a beating. We install coating and polishing systems that handle heavy traffic, chemicals and constant cleaning, and we plan the schedule with you to minimize downtime.',
      es: 'Desde tiendas y restaurantes hasta bodegas, talleres, clínicas y áreas comunes de residenciales, los pisos comerciales sufren mucho. Instalamos sistemas de recubrimiento y pulido que aguantan tráfico pesado, químicos y limpieza constante, y planeamos el calendario contigo para reducir el tiempo sin operar.',
    },
    gulf: {
      en: 'Tourism businesses from Panama City Beach to Destin cannot afford a closed floor in peak season. Fast-cure systems and clear planning help get commercial spaces back in service quickly.',
      es: 'Los negocios turísticos de Panama City Beach a Destin no pueden cerrar en temporada alta. Los sistemas de curado rápido y una buena planeación ayudan a reabrir pronto los espacios comerciales.',
    },
    benefits: [
      b('Built for traffic', 'Hecho para el tráfico', 'Withstands carts, forklifts, foot traffic and equipment.', 'Resiste carritos, montacargas, tráfico peatonal y equipo.'),
      b('Safety textures', 'Texturas de seguridad', 'Slip-resistant finishes for wet and food-service areas.', 'Acabados antideslizantes para áreas mojadas y de alimentos.'),
      b('Easy sanitation', 'Fácil de sanitizar', 'Seamless surfaces clean fast and have no grout lines to trap bacteria.', 'Las superficies continuas se limpian rápido y no tienen juntas que acumulen bacterias.'),
      b('Minimal downtime', 'Menos tiempo cerrado', 'Fast-cure options and phased schedules.', 'Opciones de curado rápido y trabajo por etapas.'),
    ],
    bestFor: {
      en: ['Restaurants & commercial kitchens', 'Retail & showrooms', 'Warehouses & shops', 'Medical & dental offices', 'Pool decks, splash pads & HOA amenities'],
      es: ['Restaurantes y cocinas comerciales', 'Tiendas y salas de exhibición', 'Bodegas y talleres', 'Consultorios médicos y dentales', 'Terrazas de alberca, zonas acuáticas y áreas comunes'],
    },
    faqs: [
      q('Can you work in phases so we stay open?', '¿Pueden trabajar por etapas para no cerrar?',
        'Yes. We can divide large floors into sections and plan the work around your operations.',
        'Sí. Podemos dividir pisos grandes por secciones y planear el trabajo según tu operación.'),
      q('Are commercial coatings slip-resistant?', '¿Los recubrimientos comerciales son antideslizantes?',
        'We add slip-resistant aggregates and choose textures suited to wet, greasy or sloped areas. Tell us how the space is used and we will specify the right finish.',
        'Agregamos agregados antideslizantes y elegimos texturas adecuadas para áreas mojadas, con grasa o con pendiente. Cuéntanos cómo se usa el espacio y especificamos el acabado correcto.'),
    ],
    related: ['concrete-polishing', 'epoxy-flooring', 'concrete-coatings'],
  },
  {
    slug: 'residential-concrete-coatings',
    card: { img: 'svc-residential', pos: '42% 60%' }, // stock background on the service cards
    icon: 'house-line',
    img: 'porch-front',
    family: 'coating',
    name: { en: 'Residential Concrete Coatings', es: 'Recubrimientos de concreto residenciales' },
    short: {
      en: 'Beautiful, family-friendly coatings for garages, porches, patios and lanais.',
      es: 'Recubrimientos bonitos y seguros para la familia en garajes, porches, patios y lanais.',
    },
    intro: {
      en: 'We help homeowners across Bay County and the beaches upgrade the concrete they use every day. Whether it is a garage, front porch, back patio, lanai, pool deck or backyard splash pad, we bring the same prep, products and care — and we treat your home with respect while we work.',
      es: 'Ayudamos a propietarios de todo el condado de Bay y las playas a renovar el concreto que usan todos los días. Ya sea un garaje, porche, patio, lanai, terraza de alberca o zona de juegos acuática, llevamos la misma preparación, materiales y cuidado, y respetamos tu casa mientras trabajamos.',
    },
    gulf: {
      en: 'Our gallery shows three ways the same system can transform a home: a gray flake garage, a sunlit front porch and a blue-and-teal backyard splash pad.',
      es: 'Nuestra galería muestra tres formas en que el mismo sistema transforma una casa: un garaje de escamas grises, un porche iluminado por el sol y una zona de juegos acuática azul y turquesa.',
    },
    benefits: [
      b('Family & pet friendly', 'Seguro para familia y mascotas', 'Textured finishes give grip to kids, adults and paws.', 'Los acabados con textura dan agarre a niños, adultos y mascotas.'),
      b('Curb appeal', 'Mejor imagen', 'Fresh porches, walkways and garages make the whole house look newer.', 'Porches, andadores y garajes renovados hacen que toda la casa luzca más nueva.'),
      b('Easy upkeep', 'Mantenimiento fácil', 'Rinse with a hose or mop — no scrubbing stains.', 'Se limpia con manguera o trapeador, sin tallar manchas.'),
      b('Respect for your home', 'Respeto por tu casa', 'Clean, organized job sites and clear communication.', 'Áreas de trabajo limpias y ordenadas, y comunicación clara.'),
    ],
    bestFor: {
      en: ['Garages', 'Front porches', 'Lanais & patios', 'Pool decks', 'Backyard splash pads'],
      es: ['Garajes', 'Porches de entrada', 'Lanais y patios', 'Terrazas de alberca', 'Zonas de juegos acuáticas'],
    },
    faqs: [
      q('Do I need to be home during the installation?', '¿Tengo que estar en casa durante la instalación?',
        'Not the whole time. We just need access to the area, water and power, plus a quick walkthrough at the start and the end.',
        'No todo el tiempo. Solo necesitamos acceso al área, agua y electricidad, y una revisión rápida al inicio y al final.'),
      q('Is the coating safe for kids and pets once cured?', '¿Es seguro para niños y mascotas ya curado?',
        'Yes. Once fully cured, coatings are inert and safe to walk and play on. We will tell you when the floor is ready for people, pets and vehicles.',
        'Sí. Una vez curados por completo, los recubrimientos son inertes y seguros para caminar y jugar. Te diremos cuándo el piso está listo para personas, mascotas y vehículos.'),
    ],
    related: ['garage-floor-coatings', 'flake-floor-systems', 'concrete-sealing'],
  },
  {
    slug: 'decorative-concrete-finishes',
    card: { img: 'svc-decorative', pos: '50% 60%' }, // stock background on the service cards
    icon: 'palette',
    img: 'splash-pad',
    family: 'coating',
    name: { en: 'Decorative Concrete Finishes', es: 'Acabados decorativos de concreto' },
    short: {
      en: 'Custom colors, flake blends, metallic effects and stains that make concrete a design feature.',
      es: 'Colores personalizados, mezclas de escamas, efectos metálicos y tintes que convierten el concreto en parte del diseño.',
    },
    intro: {
      en: 'Concrete does not have to be gray. Decorative finishes let you choose colors, patterns and textures that match your home or brand — from custom flake blends and metallic epoxy to tinted sealers and stains. Our blue-and-teal splash pad is a good example: a bright, playful surface that looks great and handles water every day.',
      es: 'El concreto no tiene que ser gris. Los acabados decorativos te permiten elegir colores, diseños y texturas que combinen con tu casa o tu marca: desde mezclas de escamas personalizadas y epóxico metálico hasta selladores con color y tintes. Nuestra zona de juegos acuática azul y turquesa es un buen ejemplo: una superficie alegre que luce increíble y aguanta el agua todos los días.',
    },
    gulf: {
      en: 'Coastal colors are popular here — sea-glass blues, sand and shell tones, and crisp whites that stay cooler in the sun.',
      es: 'Aquí son populares los colores costeros: azules de vidrio de mar, tonos de arena y concha, y blancos que se mantienen más frescos al sol.',
    },
    benefits: [
      b('Your colors', 'Tus colores', 'Pick from proven blends or design a custom combination.', 'Elige entre mezclas probadas o diseña una combinación propia.'),
      b('Color zones & borders', 'Zonas de color y bordes', 'Define spaces with borders and contrasting color areas.', 'Delimita espacios con bordes y áreas de colores contrastantes.'),
      b('Beauty that lasts', 'Belleza que dura', 'Decorative layers are protected by a clear, tough topcoat.', 'Las capas decorativas quedan protegidas por una capa transparente y resistente.'),
      b('Indoor or outdoor', 'Interior o exterior', 'Systems for living spaces, patios, pool decks and play areas.', 'Sistemas para interiores, patios, terrazas de alberca y áreas de juego.'),
    ],
    bestFor: {
      en: ['Splash pads & play areas', 'Pool decks & patios', 'Showrooms & lobbies', 'Restaurants & bars', 'Living spaces'],
      es: ['Zonas acuáticas y áreas de juego', 'Terrazas de alberca y patios', 'Salas de exhibición y recepciones', 'Restaurantes y bares', 'Interiores de casa'],
    },
    faqs: [
      q('Can you match a specific color?', '¿Pueden igualar un color específico?',
        'We can get very close by choosing from available blends and pigments, and we review samples with you before installation.',
        'Podemos acercarnos mucho eligiendo entre mezclas y pigmentos disponibles, y revisamos muestras contigo antes de instalar.'),
      q('Will decorative colors fade outdoors?', '¿Los colores se decoloran en exteriores?',
        'Outdoor systems use UV-stable topcoats that greatly slow fading and yellowing. Like any finish in the Florida sun, a maintenance topcoat down the road keeps it looking new.',
        'Los sistemas exteriores usan capas finales estables a los rayos UV que reducen mucho la decoloración y el amarillamiento. Como cualquier acabado bajo el sol de Florida, una capa de mantenimiento más adelante lo mantiene como nuevo.'),
    ],
    related: ['metallic-epoxy-flooring', 'flake-floor-systems', 'concrete-sealing'],
  },
  {
    slug: 'concrete-restoration',
    card: { img: 'svc-restoration', pos: '45% 55%' }, // stock background on the service cards
    icon: 'clock-counter-clockwise',
    img: 'porch-sunset',
    family: 'repair',
    name: { en: 'Concrete Restoration', es: 'Restauración de concreto' },
    short: {
      en: 'Bring tired, stained and damaged concrete back to life — clean, repaired and protected.',
      es: 'Devuelve la vida al concreto desgastado, manchado o dañado: limpio, reparado y protegido.',
    },
    intro: {
      en: 'Restoration is for concrete that is still structurally sound but looks old: stains, rust marks, mildew, failed paint, scaling and small cracks. We deep-clean, remove old coatings, repair damage and finish with the right protection — a sealer, a coating or a polish — so the surface looks new again for a fraction of the cost of replacing it.',
      es: 'La restauración es para concreto que sigue firme pero se ve viejo: manchas, óxido, moho, pintura dañada, desprendimientos y grietas pequeñas. Limpiamos a fondo, quitamos recubrimientos viejos, reparamos daños y terminamos con la protección adecuada —sellador, recubrimiento o pulido— para que la superficie luzca nueva por una fracción del costo de reemplazarla.',
    },
    gulf: {
      en: 'Years of sun, salt air and storms leave their mark on porches, pool decks and walkways from Mexico Beach to Destin. Restoring the slab you already have is often faster, cleaner and more affordable than tearing it out.',
      es: 'Años de sol, aire salado y tormentas dejan huella en porches, terrazas de alberca y andadores de Mexico Beach a Destin. Restaurar la losa que ya tienes suele ser más rápido, limpio y económico que demolerla.',
    },
    benefits: [
      b('Saves money', 'Ahorra dinero', 'Restoring costs far less than demolition and new concrete.', 'Restaurar cuesta mucho menos que demoler y colar concreto nuevo.'),
      b('Removes stains', 'Quita manchas', 'Rust, oil, mildew and old paint are treated or removed.', 'Tratamos o quitamos óxido, aceite, moho y pintura vieja.'),
      b('Repairs damage', 'Repara daños', 'Cracks, spalls and chipped edges are rebuilt.', 'Reconstruimos grietas, desprendimientos y orillas despostilladas.'),
      b('Long-term protection', 'Protección a largo plazo', 'Finished with a sealer or coating to keep it looking good.', 'Terminado con sellador o recubrimiento para que se mantenga bien.'),
    ],
    bestFor: {
      en: ['Porches & lanais', 'Pool decks', 'Driveways & walkways', 'Older garage floors', 'Commercial entrances'],
      es: ['Porches y lanais', 'Terrazas de alberca', 'Entradas y andadores', 'Garajes antiguos', 'Entradas de negocios'],
    },
    faqs: [
      q('Restore or replace — how do I know?', '¿Restaurar o reemplazar? ¿Cómo saberlo?',
        'If the slab is mostly level and not crumbling, restoration is usually the smarter option. Broken, heaving or sinking slabs may need replacement. We will give you an honest recommendation.',
        'Si la losa está casi nivelada y no se desmorona, restaurar suele ser la mejor opción. Las losas rotas, levantadas o hundidas pueden necesitar reemplazo. Te daremos una recomendación honesta.'),
      q('Can rust stains be removed?', '¿Se pueden quitar las manchas de óxido?',
        'Many rust stains can be removed or greatly reduced with specialized cleaners and grinding. Deep stains can also be hidden under a flake coating.',
        'Muchas manchas de óxido se quitan o se reducen bastante con limpiadores especiales y desbaste. Las manchas profundas también se pueden ocultar bajo un recubrimiento de escamas.'),
    ],
    related: ['concrete-repairs', 'concrete-sealing', 'concrete-coatings'],
  },
  {
    slug: 'floor-polishing',
    card: { img: 'svc-floorpolish', pos: '72% 60%' }, // stock background on the service cards
    icon: 'sun',
    img: 'splash-flake',
    family: 'polish',
    name: { en: 'Floor Polishing', es: 'Pulido de pisos' },
    short: {
      en: 'Polish and refresh existing concrete and coated floors for a like-new shine.',
      es: 'Pulimos y renovamos pisos de concreto y recubiertos para que brillen como nuevos.',
    },
    intro: {
      en: 'Floor polishing brings back the shine on floors that have dulled with traffic. For polished concrete we re-hone and re-polish the surface and refresh the guard; for coated floors we deep-clean, lightly abrade and apply a fresh clear topcoat. It is a quick way to make a lobby, store or garage look new again.',
      es: 'El pulido de pisos devuelve el brillo a los pisos opacados por el tráfico. En concreto pulido volvemos a afinar y pulir la superficie y renovamos el protector; en pisos recubiertos limpiamos a fondo, lijamos ligeramente y aplicamos una capa final transparente nueva. Es una forma rápida de que una recepción, tienda o garaje se vea como nuevo.',
    },
    gulf: {
      en: 'Sand is the enemy of shine on the Gulf Coast. Periodic polishing keeps high-traffic floors near the beach looking sharp.',
      es: 'La arena es enemiga del brillo en la costa del Golfo. El pulido periódico mantiene impecables los pisos con mucho tráfico cerca de la playa.',
    },
    benefits: [
      b('Like-new shine', 'Brillo como nuevo', 'Removes dull traffic patterns and light scratches.', 'Elimina zonas opacas por el tráfico y rayones ligeros.'),
      b('Fast turnaround', 'Rápido', 'A refresh takes far less time than a full installation.', 'Una renovación toma mucho menos tiempo que una instalación completa.'),
      b('Extends floor life', 'Alarga la vida del piso', 'A fresh guard or topcoat protects the floor underneath.', 'Un protector o capa final nueva protege el piso de abajo.'),
      b('Better first impression', 'Mejor primera impresión', 'Clean, bright floors make customers feel welcome.', 'Pisos limpios y brillantes hacen sentir bienvenidos a los clientes.'),
    ],
    bestFor: {
      en: ['Polished concrete refresh', 'Dull epoxy floors', 'Retail & lobbies', 'Restaurants', 'Garages before a home sale'],
      es: ['Renovación de concreto pulido', 'Pisos epóxicos opacos', 'Tiendas y recepciones', 'Restaurantes', 'Garajes antes de vender la casa'],
    },
    faqs: [
      q('How often should floors be re-polished?', '¿Cada cuánto se debe volver a pulir?',
        'It depends on traffic. Busy commercial floors may benefit from a refresh every year or two; homes need it much less often.',
        'Depende del tráfico. Los pisos comerciales con mucho movimiento pueden necesitar una renovación cada uno o dos años; en casas, mucho menos.'),
      q('Can you polish an epoxy floor?', '¿Pueden pulir un piso epóxico?',
        'Epoxy is not polished like concrete, but we can deep-clean it, lightly sand it and apply a new clear topcoat to restore its gloss.',
        'El epóxico no se pule como el concreto, pero podemos limpiarlo a fondo, lijarlo ligeramente y aplicar una capa transparente nueva para devolverle el brillo.'),
    ],
    related: ['concrete-polishing', 'concrete-grinding', 'epoxy-flooring'],
  },
];
