// The 15 service areas the client gave, in the client's order.
// Coordinates are approximate town centers (for the map pins only).
export const areas = [
  {
    slug: 'panama-city',
    name: 'Panama City',
    county: 'Bay County',
    lat: 30.1588, lng: -85.6602,
    intro: {
      en: 'Panama City is home base for Concrete Coatings LLC — we are at 1001 McKenzie Ave, minutes from downtown, St. Andrews and the Cove. From historic homes with original slabs to new builds and storefronts along 23rd Street, we coat, polish and protect concrete all over town, and we are usually the closest crew to your project.',
      es: 'Panama City es la base de Concrete Coatings LLC: estamos en 1001 McKenzie Ave, a minutos del centro, St. Andrews y el Cove. Desde casas históricas con losas originales hasta construcciones nuevas y locales sobre la calle 23, recubrimos, pulimos y protegemos concreto en toda la ciudad, y casi siempre somos el equipo más cercano a tu proyecto.',
    },
    notes: {
      en: ['Older slabs in neighborhoods like St. Andrews and the Cove often need crack repair and grinding before coating.', 'Many homes rebuilt after Hurricane Michael have newer garages and porches that are ideal for a flake system.', 'Storefronts and offices benefit from polished or coated floors that handle daily traffic.'],
      es: ['Las losas antiguas en barrios como St. Andrews y el Cove suelen necesitar reparación de grietas y desbaste antes de recubrir.', 'Muchas casas reconstruidas después del huracán Michael tienen garajes y porches más nuevos, ideales para un sistema de escamas.', 'Locales y oficinas se benefician de pisos pulidos o recubiertos que aguantan el tráfico diario.'],
    },
    popular: ['garage-floor-coatings', 'flake-floor-systems', 'concrete-repairs', 'commercial-concrete-coatings'],
  },
  {
    slug: 'panama-city-beach',
    name: 'Panama City Beach',
    county: 'Bay County',
    lat: 30.1766, lng: -85.8055,
    intro: {
      en: 'Panama City Beach is all about outdoor living — pool decks, lanais, balconies and garages full of beach gear. Sand, salt air and wet feet are hard on bare concrete, so we install slip-resistant, UV-stable coatings that look great in the sun and rinse clean with a hose. Vacation rentals, condos and restaurants along Front Beach Road and Thomas Drive need floors that stay clean and safe between guests.',
      es: 'Panama City Beach vive al aire libre: terrazas de alberca, lanais, balcones y garajes llenos de cosas de playa. La arena, el aire salado y los pies mojados desgastan el concreto, por eso instalamos recubrimientos antideslizantes y estables a los rayos UV que lucen bien al sol y se limpian con manguera. Las rentas vacacionales, condominios y restaurantes de Front Beach Road y Thomas Drive necesitan pisos que se mantengan limpios y seguros entre huéspedes.',
    },
    notes: {
      en: ['Slip-resistant textures for pool decks, outdoor showers and walkways.', 'Light, cool-toned flake blends that stay comfortable in direct sun.', 'Fast-cure systems that help rentals get back on the calendar quickly.'],
      es: ['Texturas antideslizantes para terrazas de alberca, regaderas exteriores y andadores.', 'Mezclas de escamas claras que se mantienen cómodas bajo el sol directo.', 'Sistemas de curado rápido para que las rentas vuelvan pronto al calendario.'],
    },
    popular: ['concrete-coatings', 'flake-floor-systems', 'concrete-sealing', 'commercial-concrete-coatings'],
  },
  {
    slug: 'lynn-haven',
    name: 'Lynn Haven',
    county: 'Bay County',
    lat: 30.2455, lng: -85.6483,
    intro: {
      en: 'Lynn Haven’s family neighborhoods along North Bay are full of busy garages — cars, bikes, tools, freezers and sports gear. A coated garage floor makes that space easier to keep clean and a lot nicer to walk into every day. We are a short drive up US-77 from our Panama City base, so scheduling an estimate in Lynn Haven is easy.',
      es: 'Los barrios familiares de Lynn Haven junto a North Bay tienen garajes con mucho uso: autos, bicicletas, herramientas, congeladores y equipo deportivo. Un piso de garaje recubierto hace que ese espacio sea más fácil de limpiar y mucho más agradable todos los días. Estamos a un corto trayecto por la US-77 desde nuestra base en Panama City, así que agendar una cotización en Lynn Haven es fácil.',
    },
    notes: {
      en: ['Garage coatings that turn cluttered garages into clean, usable space.', 'Porch and patio coatings for the outdoor spaces families use most.', 'Crack repair for slabs that have settled over the years.'],
      es: ['Recubrimientos de garaje que convierten un garaje desordenado en un espacio limpio y útil.', 'Recubrimientos para porches y patios, los espacios exteriores que más usa la familia.', 'Reparación de grietas en losas que se han asentado con los años.'],
    },
    popular: ['garage-floor-coatings', 'residential-concrete-coatings', 'flake-floor-systems', 'concrete-repairs'],
  },
  {
    slug: 'callaway',
    name: 'Callaway',
    county: 'Bay County',
    lat: 30.1527, lng: -85.5699,
    intro: {
      en: 'Callaway sits between Panama City and Tyndall Air Force Base, with established neighborhoods, newer homes and plenty of local businesses along Tyndall Parkway. Whether you are upgrading a garage, refreshing a porch or protecting a shop floor, we bring the same prep-first approach to every Callaway project.',
      es: 'Callaway está entre Panama City y la Base Aérea Tyndall, con barrios establecidos, casas nuevas y muchos negocios locales sobre Tyndall Parkway. Ya sea que quieras renovar un garaje, un porche o proteger el piso de un taller, llevamos el mismo enfoque de preparación primero a cada proyecto en Callaway.',
    },
    notes: {
      en: ['Durable garage and workshop floors for homeowners and military families.', 'Concrete sealing for driveways and patios exposed to sun and storms.', 'Commercial coatings for shops and service businesses along Tyndall Parkway.'],
      es: ['Pisos de garaje y taller resistentes para propietarios y familias militares.', 'Sellado de concreto para entradas y patios expuestos al sol y las tormentas.', 'Recubrimientos comerciales para talleres y negocios de servicio sobre Tyndall Parkway.'],
    },
    popular: ['garage-floor-coatings', 'epoxy-flooring', 'concrete-sealing', 'commercial-concrete-coatings'],
  },
  {
    slug: 'springfield',
    name: 'Springfield',
    county: 'Bay County',
    lat: 30.1533, lng: -85.6113,
    intro: {
      en: 'Springfield is right next door to our Panama City base, which makes it one of the easiest places for us to schedule estimates and installs. Many Springfield homes have older slabs with cracks, stains and patched areas — exactly the kind of concrete that looks brand new after grinding, repair and a fresh coating.',
      es: 'Springfield está justo al lado de nuestra base en Panama City, así que es de los lugares donde más fácil agendamos cotizaciones e instalaciones. Muchas casas de Springfield tienen losas antiguas con grietas, manchas y parches: justo el tipo de concreto que queda como nuevo después de desbastar, reparar y recubrir.',
    },
    notes: {
      en: ['Quick scheduling thanks to our nearby location.', 'Restoration for older slabs with stains, cracks and patches.', 'Affordable sealing to protect driveways and walkways.'],
      es: ['Agenda rápida gracias a nuestra cercanía.', 'Restauración de losas antiguas con manchas, grietas y parches.', 'Sellado económico para proteger entradas y andadores.'],
    },
    popular: ['concrete-restoration', 'concrete-repairs', 'garage-floor-coatings', 'concrete-sealing'],
  },
  {
    slug: 'parker',
    name: 'Parker',
    county: 'Bay County',
    lat: 30.1305, lng: -85.6030,
    intro: {
      en: 'Parker’s waterfront location on East Bay means beautiful views — and plenty of humidity and salt air working on your concrete. We help Parker homeowners protect garages, porches, waterfront patios and walkways with coatings and sealers designed for coastal conditions.',
      es: 'La ubicación de Parker frente a East Bay ofrece vistas hermosas, pero también mucha humedad y aire salado que afectan el concreto. Ayudamos a los propietarios de Parker a proteger garajes, porches, patios frente al agua y andadores con recubrimientos y selladores pensados para la costa.',
    },
    notes: {
      en: ['Moisture-tolerant primers for slabs close to the water.', 'Salt-resistant coatings for garages and outdoor living areas.', 'Slip-resistant finishes for porches and waterfront patios.'],
      es: ['Primers tolerantes a la humedad para losas cerca del agua.', 'Recubrimientos resistentes a la sal para garajes y áreas exteriores.', 'Acabados antideslizantes para porches y patios frente al agua.'],
    },
    popular: ['concrete-coatings', 'concrete-sealing', 'garage-floor-coatings', 'residential-concrete-coatings'],
  },
  {
    slug: 'youngstown',
    name: 'Youngstown',
    county: 'Bay County',
    lat: 30.3641, lng: -85.4363,
    intro: {
      en: 'Up US-231 in northern Bay County, Youngstown has more room to spread out — larger lots, shops, barns and detached garages. Those workspaces deserve floors that can handle tools, equipment, oil and heavy use. We install tough epoxy and flake systems that make shop floors brighter, safer and much easier to clean.',
      es: 'Subiendo por la US-231, al norte del condado de Bay, Youngstown tiene más espacio: terrenos grandes, talleres, graneros y garajes separados. Esos espacios de trabajo merecen pisos que aguanten herramientas, equipo, aceite y uso pesado. Instalamos sistemas epóxicos y de escamas que hacen los pisos de taller más luminosos, seguros y fáciles de limpiar.',
    },
    notes: {
      en: ['Heavy-duty epoxy for shops, barns and detached garages.', 'Chemical-resistant floors for equipment and vehicle maintenance.', 'Grinding and repair for older, uneven slabs.'],
      es: ['Epóxico de alta resistencia para talleres, graneros y garajes separados.', 'Pisos resistentes a químicos para mantenimiento de equipo y vehículos.', 'Desbaste y reparación para losas antiguas y disparejas.'],
    },
    popular: ['epoxy-flooring', 'garage-floor-coatings', 'concrete-grinding', 'concrete-repairs'],
  },
  {
    slug: 'mexico-beach',
    name: 'Mexico Beach',
    county: 'Bay County',
    lat: 29.9480, lng: -85.4199,
    intro: {
      en: 'Mexico Beach has rebuilt beautifully since Hurricane Michael, and many of its new and elevated homes have ground-level garages, carports and outdoor living areas. Those slabs see sand, salt water and full sun, so we recommend UV-stable, slip-resistant coating systems that protect the concrete and look great for years.',
      es: 'Mexico Beach se ha reconstruido de forma admirable desde el huracán Michael, y muchas de sus casas nuevas y elevadas tienen garajes, cocheras y áreas exteriores a nivel de suelo. Esas losas reciben arena, agua salada y sol directo, por eso recomendamos sistemas estables a los rayos UV y antideslizantes que protegen el concreto y lucen bien por años.',
    },
    notes: {
      en: ['Coatings for under-house parking and storage areas of elevated homes.', 'Salt- and UV-resistant topcoats for beachfront properties.', 'Easy-rinse finishes that shed sand after a day at the beach.'],
      es: ['Recubrimientos para estacionamientos y bodegas bajo casas elevadas.', 'Capas finales resistentes a la sal y los rayos UV para propiedades frente a la playa.', 'Acabados que se enjuagan fácil y sueltan la arena después de un día de playa.'],
    },
    popular: ['concrete-coatings', 'flake-floor-systems', 'concrete-sealing', 'residential-concrete-coatings'],
  },
  {
    slug: 'rosemary-beach',
    name: 'Rosemary Beach',
    county: 'Walton County',
    lat: 30.2780, lng: -86.0151,
    intro: {
      en: 'Rosemary Beach is known for its walkable streets, refined architecture and attention to detail — and floors should match. For homes, carriage houses and businesses in Rosemary Beach, we offer premium finishes like metallic epoxy, polished concrete and custom flake blends, installed with the clean, careful process these properties deserve.',
      es: 'Rosemary Beach es conocida por sus calles caminables, su arquitectura refinada y su atención al detalle, y los pisos deben estar a la altura. Para casas, casas de huéspedes y negocios en Rosemary Beach ofrecemos acabados premium como epóxico metálico, concreto pulido y mezclas de escamas personalizadas, instalados con el proceso limpio y cuidadoso que estas propiedades merecen.',
    },
    notes: {
      en: ['Designer finishes in coastal colors to match high-end interiors.', 'Polished concrete for shops, galleries and restaurants.', 'Careful scheduling that respects neighbors and community guidelines.'],
      es: ['Acabados de diseño en colores costeros para interiores de alto nivel.', 'Concreto pulido para tiendas, galerías y restaurantes.', 'Planeación cuidadosa que respeta a los vecinos y las reglas de la comunidad.'],
    },
    popular: ['metallic-epoxy-flooring', 'concrete-polishing', 'decorative-concrete-finishes', 'garage-floor-coatings'],
  },
  {
    slug: 'inlet-beach',
    name: 'Inlet Beach',
    county: 'Walton County',
    lat: 30.2735, lng: -86.0021,
    intro: {
      en: 'At the eastern end of Scenic 30A, Inlet Beach blends beach cottages, new custom homes and quick access to Lake Powell and the Gulf. Garages full of paddleboards and bikes, outdoor showers and pool decks all benefit from coatings that resist sand, salt and moisture.',
      es: 'En el extremo este de la carretera escénica 30A, Inlet Beach combina casitas de playa, casas nuevas a la medida y fácil acceso al lago Powell y al Golfo. Los garajes llenos de tablas de remo y bicicletas, las regaderas exteriores y las terrazas de alberca se benefician de recubrimientos que resisten la arena, la sal y la humedad.',
    },
    notes: {
      en: ['Garage coatings for gear-filled beach garages.', 'Slip-resistant pool decks and outdoor showers.', 'Coatings for new construction before move-in.'],
      es: ['Recubrimientos para garajes llenos de equipo de playa.', 'Terrazas de alberca y regaderas exteriores antideslizantes.', 'Recubrimientos para casas nuevas antes de la mudanza.'],
    },
    popular: ['garage-floor-coatings', 'flake-floor-systems', 'concrete-coatings', 'decorative-concrete-finishes'],
  },
  {
    slug: '30a',
    name: '30A',
    longName: { en: 'Scenic 30A', es: 'la 30A' },
    county: 'Walton County',
    lat: 30.3213, lng: -86.1416,
    intro: {
      en: 'Scenic Highway 30A connects some of the most beautiful beach communities on the Gulf — Seaside, WaterColor, Seagrove, Grayton Beach, Blue Mountain Beach, Alys Beach and more. From vacation homes and rentals to boutiques and restaurants, we install concrete coatings and polished floors that keep up with beach life and match the 30A style.',
      es: 'La carretera escénica 30A conecta algunas de las comunidades de playa más bonitas del Golfo: Seaside, WaterColor, Seagrove, Grayton Beach, Blue Mountain Beach, Alys Beach y más. Desde casas vacacionales y rentas hasta boutiques y restaurantes, instalamos recubrimientos de concreto y pisos pulidos que aguantan la vida de playa y van con el estilo de la 30A.',
    },
    notes: {
      en: ['Durable, good-looking floors for vacation rentals and second homes.', 'Coastal color palettes that match 30A architecture.', 'Commercial finishes for boutiques, cafés and restaurants.'],
      es: ['Pisos resistentes y atractivos para rentas vacacionales y segundas casas.', 'Paletas de colores costeros que combinan con la arquitectura de la 30A.', 'Acabados comerciales para boutiques, cafés y restaurantes.'],
    },
    popular: ['decorative-concrete-finishes', 'metallic-epoxy-flooring', 'flake-floor-systems', 'commercial-concrete-coatings'],
  },
  {
    slug: 'santa-rosa-beach',
    name: 'Santa Rosa Beach',
    county: 'Walton County',
    lat: 30.3960, lng: -86.2288,
    intro: {
      en: 'Santa Rosa Beach covers the western stretch of 30A and the neighborhoods along US-98 and Choctawhatchee Bay. With full-time residents, custom homes and growing businesses, it is a great fit for everything from garage flake floors to polished commercial concrete.',
      es: 'Santa Rosa Beach abarca el tramo oeste de la 30A y los barrios sobre la US-98 y la bahía de Choctawhatchee. Con residentes de tiempo completo, casas a la medida y negocios en crecimiento, es ideal para todo: desde pisos de garaje con escamas hasta concreto pulido comercial.',
    },
    notes: {
      en: ['Garage and porch coatings for custom homes.', 'Polished and coated floors for offices and storefronts on US-98.', 'Pool deck coatings with slip-resistant textures.'],
      es: ['Recubrimientos de garaje y porche para casas a la medida.', 'Pisos pulidos y recubiertos para oficinas y locales sobre la US-98.', 'Recubrimientos para terrazas de alberca con texturas antideslizantes.'],
    },
    popular: ['garage-floor-coatings', 'concrete-polishing', 'flake-floor-systems', 'residential-concrete-coatings'],
  },
  {
    slug: 'destin',
    name: 'Destin',
    county: 'Okaloosa County',
    lat: 30.3935, lng: -86.4958,
    intro: {
      en: 'Destin’s harbor, beaches and busy tourist corridor mean floors take constant traffic — from restaurants and shops to condos and luxury homes. We bring durable, slip-resistant coatings and polished concrete to Destin properties that need to look sharp and stay open, along with garage and outdoor upgrades for homeowners.',
      es: 'El puerto, las playas y el corredor turístico de Destin hacen que los pisos reciban tráfico constante: restaurantes, tiendas, condominios y casas de lujo. Llevamos recubrimientos resistentes y antideslizantes y concreto pulido a las propiedades de Destin que necesitan lucir bien y seguir operando, además de mejoras de garaje y exteriores para propietarios.',
    },
    notes: {
      en: ['Commercial coatings for restaurants, retail and hospitality.', 'Polished concrete for high-traffic showrooms and lobbies.', 'Luxury garage floors and metallic finishes for homes.'],
      es: ['Recubrimientos comerciales para restaurantes, tiendas y hotelería.', 'Concreto pulido para salas de exhibición y recepciones con mucho tráfico.', 'Pisos de garaje de lujo y acabados metálicos para casas.'],
    },
    popular: ['commercial-concrete-coatings', 'concrete-polishing', 'metallic-epoxy-flooring', 'garage-floor-coatings'],
  },
  {
    slug: 'freeport',
    name: 'Freeport',
    county: 'Walton County',
    lat: 30.4983, lng: -86.1361,
    intro: {
      en: 'Freeport has grown quickly in recent years, with new neighborhoods along US-331 and near LaGrange Bayou. New construction is the perfect moment to coat a garage or porch — the slab is clean, the space is empty and the result lasts for years.',
      es: 'Freeport ha crecido rápidamente en los últimos años, con barrios nuevos sobre la US-331 y cerca de LaGrange Bayou. Una casa nueva es el momento perfecto para recubrir el garaje o el porche: la losa está limpia, el espacio vacío y el resultado dura años.',
    },
    notes: {
      en: ['Move-in-ready garage coatings for new construction.', 'Moisture testing for newer slabs that are still curing.', 'Shop and outbuilding floors for larger rural lots.'],
      es: ['Recubrimientos de garaje listos para la mudanza en casas nuevas.', 'Prueba de humedad para losas nuevas que siguen curando.', 'Pisos para talleres y construcciones auxiliares en terrenos grandes.'],
    },
    popular: ['garage-floor-coatings', 'concrete-surface-preparation', 'epoxy-flooring', 'flake-floor-systems'],
  },
  {
    slug: 'southport',
    name: 'Southport',
    county: 'Bay County',
    lat: 30.2866, lng: -85.6375,
    intro: {
      en: 'Southport is a quiet community in northern Bay County across North Bay, with roomy lots, workshops and family homes. Whether it is a garage, a shop, a porch or a patio, we help Southport homeowners get clean, durable concrete that stands up to daily life.',
      es: 'Southport es una comunidad tranquila al norte del condado de Bay, del otro lado de North Bay, con terrenos amplios, talleres y casas familiares. Ya sea un garaje, un taller, un porche o un patio, ayudamos a los propietarios de Southport a tener concreto limpio y resistente para el día a día.',
    },
    notes: {
      en: ['Workshop and detached-garage floors built for tools and equipment.', 'Porch and patio coatings for outdoor living.', 'Sealing for long driveways and walkways.'],
      es: ['Pisos para talleres y garajes separados, hechos para herramientas y equipo.', 'Recubrimientos de porches y patios para disfrutar el exterior.', 'Sellado para entradas largas y andadores.'],
    },
    popular: ['garage-floor-coatings', 'epoxy-flooring', 'residential-concrete-coatings', 'concrete-sealing'],
  },
];
