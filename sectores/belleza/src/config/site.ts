/**
 * site.ts — DATOS DEL NEGOCIO (un solo sitio para todo)
 * ---------------------------------------------------------
 * Para cada cliente nuevo, rellena SOLO este archivo.
 * De aquí salen: header, footer, contacto, horario, mapa, botón de WhatsApp
 * y los datos estructurados para Google (LocalBusiness).
 *
 * Así el nombre, la dirección y el teléfono (NAP) son idénticos en toda la web,
 * y deben copiarse igual en el perfil de Google Business.
 */

export const site = {
  /** Nombre comercial tal cual aparece en Google Business */
  name: 'Glossy',

  /** Frase corta que describe el negocio (se usa como descripción por defecto) */
  description:
    'Glossy es cosmética para una piel jugosa y luminosa: maquillaje y cuidado de la piel con acabado brillante, hecha en Madrid. Descubre la colección.',

  /** Dominio final, sin barra al final. Debe coincidir con `site` en astro.config.mjs */
  url: 'https://kit-belleza.vercel.app',

  /** true = Google no indexa la web (conceptos de portfolio, webs en pruebas) */
  noindex: true, // concepto de portfolio: no debe competir con marcas reales

  /**
   * Tipo de negocio para Google (schema.org). Ejemplos:
   * HairSalon, BeautySalon, NailSalon, DaySpa, CafeOrCoffeeShop, Restaurant, ExerciseGym
   * 'Organization' = marca sin local (como Glossy): solo nombre, web, email y redes
   */
  schemaType: 'Organization',

  /** Rango de precios orientativo: €, €€, €€€ */
  priceRange: '€€',

  contact: {
    /** Teléfono tal como se muestra */
    phone: '+34 600 000 000',
    /** WhatsApp: solo números, con prefijo de país, sin + ni espacios */
    whatsapp: '34600000000',
    /** Mensaje que aparece escrito al abrir WhatsApp */
    whatsappMessage: 'Hola, os escribo desde la web de Glossy.',
    email: 'hola@glossybar.example',
  },

  address: {
    street: 'Calle Ficticia 24', // dirección inventada (concepto)
    postalCode: '28010',
    city: 'Madrid',
    region: 'Madrid',
    country: 'ES',
    /** Cómo llegar, en lenguaje natural (bueno para SEO local y GEO) */
    directions: 'A dos minutos del metro de Iglesia (línea 1).',
  },

  /** Coordenadas (clic derecho en Google Maps → copiar coordenadas) */
  geo: { latitude: 40.4328, longitude: -3.7004 },

  /** Búsqueda que se usa para el mapa incrustado */
  mapQuery: 'Chamberí, Madrid',

  /**
   * Horario. days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.
   * label: cómo se muestra en la web. Días cerrados: no se ponen.
   */
  hours: [
    { label: 'Martes a viernes', days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '20:00' },
    { label: 'Sábados', days: ['Saturday'], opens: '10:00', closes: '15:00' },
  ],
  /** Texto para los días sin horario */
  closedLabel: 'Domingos y lunes cerrado',

  /** Redes sociales (deja vacío lo que no tenga) */
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: '',
    tiktok: 'https://www.tiktok.com/', // concepto: perfil genérico
    googleMaps: '',
  },

  /** Imagen para compartir en redes (1200x630), dentro de /public */
  ogImage: '/og-default.jpg',

  /** Menú principal. En una one-page, los enlaces van a las secciones (#servicios…) */
  nav: [
    { label: 'Productos', href: '/#productos' },
    { label: 'Ingredientes', href: '/#ingredientes' },
    { label: 'Resultados', href: '/#resultados' },
    { label: 'Beneficios', href: '/#beneficios' },
    { label: 'Texturas', href: '/#texturas' },
    { label: 'Contacto', href: '/#contacto' },
  ],

  /** Datos del titular para el aviso legal (los rellena el cliente) */
  legal: {
    owner: 'Glossy (proyecto conceptual, no es un negocio real)',
    taxId: '—',
  },
} as const;

export type Site = typeof site;
