/**
 * componentes.ts — Fichas de la página /componentes (el muestrario de la plantilla).
 * No forma parte de la web del negocio: si borras src/pages/componentes.astro,
 * puedes borrar también este archivo.
 */
export interface Pieza {
  /** Ancla de la pieza dentro de la página */
  id: string;
  name: string;
  /** Qué es, en una frase */
  text: string;
  /** Archivos donde se cambia su contenido */
  data: string;
  /** Cómo se escribe en una página */
  use: string;
}

export const intro = {
  seoTitle: 'Componentes de la plantilla',
  description: 'Todas las piezas de la plantilla, una a una, con el archivo donde se edita cada una.',
  label: 'Plantilla para gimnasios',
  title: 'Componentes',
  text: 'Cada pieza de la plantilla, suelta y funcionando. Debajo de su nombre tienes el archivo donde se cambian sus textos y fotos y la línea para usarla en una página.',
  aviso: 'Esta página es solo para ti: no aparece en Google ni en el menú. Bórrala antes de publicar la web de un negocio.',
  indice: 'Piezas',
  dataLabel: 'Se edita en',
  useLabel: 'Se usa así',
};

export const piezas = {
  header: {
    id: 'pieza-cabecera', name: 'Cabecera',
    text: 'Es la barra fija de arriba de esta misma página. Empieza transparente y se rellena de color al bajar. En móvil, el menú se abre a pantalla completa.',
    data: 'src/config/site.ts (name y nav)', use: 'Ya incluida en <BaseLayout>',
  },
  preloader: {
    id: 'pieza-carga', name: 'Pantalla de carga',
    text: 'Contador a pantalla completa. Sale solo en la primera visita y nunca si la persona ha pedido reducir el movimiento en su dispositivo.',
    data: 'src/data/textos.ts (carga)', use: 'Ya incluida en <BaseLayout> · se quita con showPreloader={false}',
  },
  hero: {
    id: 'pieza-hero', name: 'Hero',
    text: 'Primera pantalla: foto a sangre, titular principal y mini carrusel de clases.',
    data: 'src/data/textos.ts (hero) y src/data/clases.ts', use: '<Hero />',
  },
  manifesto: {
    id: 'pieza-manifiesto', name: 'Manifiesto',
    text: 'Titular gigante en tres líneas sobre una franja de foto.',
    data: 'src/data/textos.ts (manifiesto)', use: '<Manifesto />',
  },
  clases: {
    id: 'pieza-clases', name: 'Clases y bloque Hot',
    text: 'Tarjetas de clases con duración, intensidad y nivel, y debajo el bloque de clases con calor. Si vacías la lista clasesHot, el bloque desaparece.',
    data: 'src/data/clases.ts y src/data/textos.ts (clases y hot)', use: '<Clases />',
  },
  estudio: {
    id: 'pieza-estudio', name: 'El estudio',
    text: 'Salas a pantalla completa que suben una sobre otra al bajar por la página.',
    data: 'src/data/estudio.ts y src/data/textos.ts (estudio)', use: '<Estudio />',
  },
  wellness: {
    id: 'pieza-wellness', name: 'Wellness',
    text: 'Fotos con líneas finas y lista de servicios con duración y precio.',
    data: 'src/data/wellness.ts y src/data/textos.ts (wellness)', use: '<Wellness />',
  },
  horario: {
    id: 'pieza-horario', name: 'Horario',
    text: 'Semana de clases en columnas. En móvil, pestañas que empiezan en el día de hoy.',
    data: 'src/data/horario.ts, src/data/textos.ts (horario) y src/config/site.ts (hours)', use: '<Horario />',
  },
  tarifas: {
    id: 'pieza-tarifas', name: 'Tarifas',
    text: 'Planes en tarjetas, con uno destacado, y precios sueltos debajo.',
    data: 'src/data/tarifas.ts y src/data/textos.ts (tarifas)', use: '<Tarifas />',
  },
  equipo: {
    id: 'pieza-equipo', name: 'Equipo',
    text: 'Lista de personas con su especialidad y dos fotos de detalle.',
    data: 'src/data/equipo.ts y src/data/textos.ts (equipo)', use: '<Equipo />',
  },
  comunidad: {
    id: 'pieza-comunidad', name: 'Comunidad',
    text: 'Carrusel de fotos de clientas con su usuario. Publica solo fotos con permiso de su autora.',
    data: 'src/data/comunidad.ts y src/data/textos.ts (comunidad)', use: '<Comunidad />',
  },
  foto: {
    id: 'pieza-foto', name: 'Foto con efecto película',
    text: 'Pone el filtro y el grano del tema a cualquier foto. La busca por su número; si todavía no está, deja un hueco con el color de la marca.',
    data: 'src/assets/brava/ (fotos) y src/themes/ (filtro y grano)', use: '<FilmImage num="02" alt="Descripción de la foto" />',
  },
  puntos: {
    id: 'pieza-puntos', name: 'Marca en puntos',
    text: 'Una palabra hecha de puntos que se iluminan al pasar el cursor. Es decorativa: escribe también el nombre en texto.',
    data: 'src/themes/ (--font-display, --wordmark-dot y --wordmark-glow)', use: '<DotWordmark word="MARCA" />',
  },
  iconos: {
    id: 'pieza-iconos', name: 'Iconos',
    text: 'Iconos sencillos que toman el color del texto que los rodea.',
    data: 'src/components/Icon.astro', use: '<Icon name="arrow" size={24} />',
  },
  whatsapp: {
    id: 'pieza-whatsapp', name: 'Botón flotante de WhatsApp',
    text: 'Se queda fijo en la esquina inferior derecha de la pantalla. Viene desactivado.',
    data: 'src/config/site.ts (contact) y src/data/textos.ts (whatsapp)', use: '<BaseLayout showWhatsAppFloat>',
  },
  invisibles: {
    id: 'pieza-invisibles', name: 'Piezas que no se ven',
    text: 'SEO pone el título y la descripción para Google y para compartir en redes. LocalBusinessSchema le da a Google los datos del negocio. Las dos van en todas las páginas.',
    data: 'src/config/site.ts', use: 'Ya incluidas en <BaseLayout>',
  },
  footer: {
    id: 'pieza-pie', name: 'Preguntas frecuentes y pie',
    text: 'Es el bloque que cierra esta página: preguntas por categorías, llamada final, marca en puntos y datos de contacto.',
    data: 'src/data/faq.ts, src/data/textos.ts (pie) y src/config/site.ts', use: 'Ya incluido en <BaseLayout> · showFaq={false} deja solo el pie',
  },
} satisfies Record<string, Pieza>;

/** Muestras de la pieza "Foto con efecto película" */
export const fotosMuestra = [
  { num: '02', alt: 'Piernas de mujer empujando un trineo de entrenamiento', position: undefined, label: 'Normal' },
  { num: '01', alt: 'Mano con una mancuerna cromada junto a un tacón transparente', position: '44% 70%', label: 'Con otro encuadre' },
  { num: '00', alt: '', position: undefined, label: 'Foto que todavía no existe' },
];

export const iconos = ['whatsapp', 'phone', 'mail', 'pin', 'clock', 'instagram', 'facebook', 'tiktok', 'menu', 'close', 'arrow'] as const;

export const verCarga = 'Ver la pantalla de carga';
