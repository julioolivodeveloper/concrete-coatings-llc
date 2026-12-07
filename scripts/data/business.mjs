// Business facts. Everything here was given by the client or comes from the
// Google Business listing. Do not add claims (years, licences, warranties,
// hours, email) until the client confirms them.
export const business = {
  name: 'Concrete Coatings LLC',
  short: 'Concrete Coatings',
  phoneDisplay: '(912) 230-6978',
  phoneIntl: '+1 (912) 230-6978',
  phoneE164: '+19122306978',
  whatsapp: '19122306978',
  street: '1001 McKenzie Ave',
  city: 'Panama City',
  region: 'FL',
  zip: '32401',
  county: 'Bay County',
  lat: 30.166445,
  lng: -85.6580403,
  googleUrl: 'https://maps.app.goo.gl/YvrpHQwGCuNpaPR59',
  googlePlaceUrl:
    'https://www.google.com/maps/place/concrete+coatings+LLC/@30.166445,-85.6580403,17z/data=!4m6!3m5!1s0x889381f32ef2df25:0x3bfb84bf979bedd6!8m2!3d30.166445!4d-85.6580403!16s%2Fg%2F11z_gkbgdy',
  mapEmbed:
    'https://www.google.com/maps?q=concrete+coatings+LLC,+1001+McKenzie+Ave,+Panama+City,+FL+32401&z=14&output=embed',
  // Pending client confirmation; flip to false to change every "free estimate" label.
  freeEstimates: true,
};

// The six real project photos (source-photos/<id>.*), grouped by project.
export const photos = {
  'porch-sunset': {
    project: 'porch',
    alt: {
      en: 'Light flake coating on a covered front porch at sunset',
      es: 'Recubrimiento de escamas claras en un porche techado al atardecer',
    },
  },
  'porch-front': {
    project: 'porch',
    alt: {
      en: 'Front porch with a new light-gray flake floor coating',
      es: 'Porche de entrada con un nuevo recubrimiento de escamas gris claro',
    },
  },
  'garage-interior': {
    project: 'garage',
    alt: {
      en: 'Residential garage with a full gray flake floor and coated stem walls',
      es: 'Garaje residencial con piso completo de escamas grises y muros bajos recubiertos',
    },
  },
  'garage-closeup': {
    project: 'garage',
    alt: {
      en: 'Close-up of a full-broadcast gray flake garage floor',
      es: 'Acercamiento de un piso de garaje con escamas grises a saturación',
    },
  },
  'splash-pad': {
    project: 'splash',
    alt: {
      en: 'Backyard splash pad with a blue flake coating',
      es: 'Zona de juegos acuática en un patio con recubrimiento de escamas azules',
    },
  },
  'splash-flake': {
    project: 'splash',
    alt: {
      en: 'Close-up of the blue and teal flake coating on a splash pad',
      es: 'Acercamiento del recubrimiento de escamas azules y turquesa de la zona de juegos acuática',
    },
  },
};

export const projects = [
  {
    id: 'garage',
    photos: ['garage-interior', 'garage-closeup'],
    title: { en: 'Full flake garage floor', es: 'Piso de garaje con escamas' },
    text: {
      en: 'Gray full-broadcast flake system with the coating carried up the stem walls for clean, sealed edges.',
      es: 'Sistema de escamas grises a saturación con el recubrimiento subiendo por los muros bajos para orillas limpias y selladas.',
    },
    tag: { en: 'Garage', es: 'Garaje' },
  },
  {
    id: 'porch',
    photos: ['porch-sunset', 'porch-front'],
    title: { en: 'Front porch coating', es: 'Recubrimiento de porche' },
    text: {
      en: 'A light, sun-friendly flake finish that brightens the entry and rinses clean after summer storms.',
      es: 'Un acabado de escamas claras, ideal para el sol, que ilumina la entrada y se limpia fácil después de las tormentas.',
    },
    tag: { en: 'Porch', es: 'Porche' },
  },
  {
    id: 'splash',
    photos: ['splash-pad', 'splash-flake'],
    title: { en: 'Backyard splash pad', es: 'Zona de juegos acuática' },
    text: {
      en: 'Custom blue and teal flake blend with a textured, slip-resistant surface built for water play.',
      es: 'Mezcla personalizada de escamas azules y turquesa con superficie texturizada y antideslizante para jugar con agua.',
    },
    tag: { en: 'Splash pad', es: 'Zona acuática' },
  },
];

export const reviews = [
  {
    name: 'Kris Hefner',
    meta: { en: '8 reviews · 5 photos', es: '8 reseñas · 5 fotos' },
    title: 'Outstanding Work and Exceptional Service!',
    text: [
      'I highly recommend Concrete Coatings LLC! From start to finish, the experience was excellent. The quality of the concrete coatings, attention to detail, and professionalism really stand out.',
      "It's refreshing to see someone who takes genuine pride in their craftsmanship, cares about customer satisfaction, and doesn't cut corners. You can tell when someone stands behind their work and is committed to delivering a great finished product.",
      "If you're looking for professional concrete coatings and quality workmanship, give Mateen a call.",
      'Support a great local business that takes pride in doing things right! Five stars all the way! Highly recommended!',
    ],
    featured: true,
    color: '#2b5ea7',
  },
  {
    name: 'Rebeka Leggiero',
    meta: { en: '1 review', es: '1 reseña' },
    text: ['Very reliable and respectable business. Great service. Amazing results.'],
    color: '#3b82c4',
  },
  {
    name: 'Flossy Mulligan',
    meta: { en: '2 reviews', es: '2 reseñas' },
    text: ['Professional, honest & gets the job done fast!'],
    color: '#1f5c4a',
  },
  {
    name: 'Pooya Hoseinzadeh',
    meta: { en: 'Local Guide · 37 reviews', es: 'Local Guide · 37 reseñas' },
    text: ['Great work'],
    color: '#111827',
  },
  {
    name: 'Shahrzad Shafiei',
    meta: { en: '4 reviews', es: '4 reseñas' },
    text: [],
    ownerReply:
      "Thank you, Shahrzad! We truly appreciate the 5-star review and your trust in Concrete Coatings LLC. We're so glad you're happy with your concrete floor, and we hope you enjoy it for years to come.",
    color: '#7c4a2d',
  },
];

// Real before/after photo pairs. Empty until the client sends "before" photos;
// each entry: { before: '<photo id>', after: '<photo id>', caption: { en, es } }.
// While empty, the Before & After page shows a labeled illustration instead.
export const beforeAfter = [];
