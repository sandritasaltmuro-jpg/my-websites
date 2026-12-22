/**
 * textos.ts — TEXTOS Y FOTOS FIJAS DE CADA SECCIÓN (un solo sitio para todos).
 * ---------------------------------------------------------------------------
 * Aquí están los titulares, etiquetas, entradillas y fotos de apoyo, en el mismo
 * orden en que aparecen en la página. Los componentes no llevan textos escritos.
 *
 * Lo que NO está aquí:
 *   - Nombre, dirección, contacto, horario de apertura y menú → src/config/site.ts
 *   - Listas (clases, salas, servicios, sesiones, planes, equipo, publicaciones,
 *     preguntas) → su propio archivo en esta carpeta
 *   - Aviso legal y privacidad → src/pages/aviso-legal.astro y privacidad.astro
 *
 * Fotos: `num` es el número con el que empieza el archivo en src/assets/brava/.
 * `position` es el encuadre: qué parte se conserva al recortar (CSS object-position).
 */
import { site } from '../config/site';

export interface Foto {
  num: string;
  /** Texto alternativo: describe la foto. Vacío ('') si es decorativa */
  alt: string;
  position?: string;
}

const { district, city } = site.address;

export const textos = {
  /** Título de la portada en Google; detrás se añade "| Nombre del negocio" */
  inicio: {
    title: 'Gimnasio para mujeres en Madrid',
  },

  /** Textos que se repiten en varias piezas */
  comun: {
    saltar: 'Saltar al contenido',
    pestanaNueva: 'se abre en una pestaña nueva',
    fotoPendiente: 'Foto',
    /** Posición en un carrusel, para lectores de pantalla */
    posicion: (n: number, total: number) => `${n} de ${total}`,
  },

  cabecera: {
    nav: 'Principal',
    abrirCerrar: 'Abrir o cerrar el menú',
  },

  carga: {
    label: 'Cargando',
  },

  hero: {
    label: `Gimnasio para mujeres · ${district}, ${city}`,
    /** H1: lleva la palabra clave principal */
    title: 'Gimnasio para mujeres en Madrid.',
    /** Segunda parte del H1, en línea aparte */
    tagline: 'Entrena brava.',
    intro:
      'Hyrox, HIIT, barre, pole y clases hot en grupos reducidos. Y después, fisio, spa y sauna. Llegas como quieras; sales más fuerte.',
    foto: {
      num: '01',
      alt: 'Mujer haciendo una sentadilla de perfil con tacones transparentes y una mancuerna cromada',
      position: '70% center', // en móvil el encuadre lo fija Hero.astro
    } as Foto,
    carrusel: 'Nuestras clases',
    carruselLabel: 'Clases',
    anterior: 'Clase anterior',
    siguiente: 'Clase siguiente',
    ver: 'Ver',
    /** Dato que acompaña a la clase hot, que no tiene nivel */
    metaHot: 'Sala a 35–38 °C',
  },

  manifiesto: {
    label: '01 · Manifiesto',
    labelDerecha: `${site.name} · ${district}`,
    /** Tres líneas que se leen como una sola frase */
    lines: ['Aquí nadie', 'viene a', 'encogerse'] as [string, string, string],
    text: 'Venimos a levantar peso, a sudar, a subir a la barra y a ocupar todo el espacio. Con tacones o con zapatillas: fuerte es fuerte.',
    valores: 'Fuerza · Energía · Cuidado · Comunidad',
    foto: {
      num: '09',
      alt: 'Mujer haciendo una sentadilla de perfil con una mancuerna cromada en cada mano',
      position: 'center 62%',
    } as Foto,
  },

  clases: {
    label: '02 · Clases',
    labelDerecha: 'Máximo 12 por clase',
    title: 'Hyrox, HIIT, barre y pole.',
    intro:
      'Cuatro formas de entrenar fuerte, en grupos reducidos y con entrenadoras que te corrigen de verdad. Tu primera clase, la que tú elijas, es gratis.',
    duracion: 'Duración',
    intensidad: 'Intensidad',
    nivel: 'Nivel',
  },

  /** Bloque destacado dentro de Clases. Para quitarlo, vacía `clasesHot` en clases.ts */
  hot: {
    label: '02b · Hot',
    title: 'Sube la temperatura.',
    intro:
      'Nuestra sala hot se calienta a 35–38 °C con paneles de infrarrojos. Más sudor, más flexibilidad, la misma actitud.',
    /** Aviso de salud: no lo quites si hay clases con calor */
    aviso:
      'Hidrátate antes y después. Si estás embarazada o tienes alguna condición médica, consulta antes con tu médico.',
    etiqueta: 'Sala hot · 35–38 °C · 14 plazas',
    /** Se lee antes del nivel de intensidad en lectores de pantalla */
    intensidad: 'intensidad',
    foto: {
      num: '23',
      alt: `Sala hot de ${site.name} iluminada con paneles de infrarrojos`,
    } as Foto,
  },

  estudio: {
    label: '03 · El estudio',
    labelDerecha: `${district}, ${city}`,
    title: 'Bienvenida al club',
  },

  wellness: {
    label: '04 · Wellness',
    labelDerecha: 'Recupera brava',
    title: 'Entrenar fuerte también es saber parar.',
    intro: 'Después del esfuerzo, el cuidado. Fisio, spa y sauna en el mismo sitio donde entrenas.',
    foto: {
      num: '06',
      alt: 'Hombros de una mujer envuelta en una toalla dentro de la sauna de infrarrojos',
      position: 'center 35%',
    } as Foto,
    fotoDatos: ['Sauna · 20 min', 'Infrarrojos · luz roja'],
    /** Dos fotos pequeñas con su etiqueta */
    minis: [
      { num: '07', label: 'Fisio', alt: 'Manos de una fisioterapeuta trabajando el gemelo de una mujer' },
      { num: '08', label: 'Spa', alt: 'Gotas de agua y vapor sobre el hombro de una mujer al salir del agua fría' },
    ] as (Foto & { label: string })[],
  },

  horario: {
    label: '05 · Horario',
    labelDerecha: 'Semana tipo',
    title: 'Elige tu hora.',
    pestanas: 'Elige el día',
    marcaHot: 'Hot',
  },

  tarifas: {
    label: '06 · Tarifas',
    labelDerecha: 'Sin matrícula',
    title: 'Tu ritmo, tu tarifa.',
    destacada: 'La más elegida',
    foto: {
      num: '12',
      alt: 'Mujer con gafas de sol negras y una mancuerna cromada apoyada en el hombro',
      position: 'center 40%',
    } as Foto,
  },

  equipo: {
    label: '07 · Equipo',
    /** Va detrás del número de personas: "6 entrenadoras" */
    unidad: 'entrenadoras',
    title: 'Las que te van a hacer sudar.',
    fotos: [
      { num: '11', alt: 'Patada alta congelada en el aire, con mallas y zapatillas negras' },
      { num: '10', alt: 'Mandíbula y cuello con gotas de sudor después de entrenar' },
    ] as Foto[],
    /** Solo se muestra si site.noindex es true (web de muestra) */
    avisoConcepto: 'Equipo ficticio · proyecto conceptual',
  },

  comunidad: {
    label: '08 · Comunidad',
    title: 'you + brava',
    /** Se lee: intro + cuenta + introEntre + hashtag + introFin */
    intro: 'Así entrenáis vosotras. Etiqueta',
    introEntre: 'con',
    introFin: 'y aparece aquí.',
    carrusel: 'Publicaciones de la comunidad',
    anterior: 'Publicación anterior',
    siguiente: 'Publicación siguiente',
    /** Solo se muestra si site.noindex es true (web de muestra) */
    avisoConcepto: 'Publicaciones y @usuarios ficticios · proyecto conceptual',
  },

  pie: {
    faqLabel: '09 · Preguntas frecuentes',
    /** Va detrás del número de preguntas: "12 respuestas" */
    faqUnidad: 'respuestas',
    faqTitle: 'Lo que nos preguntáis.',
    faqCategorias: 'Categorías de preguntas',
    /** Va delante del email */
    faqMas: '¿Más dudas? Escríbenos a',
    finalTitle: 'Tu primera clase va por nuestra cuenta.',
    finalText: 'Elige disciplina, escríbenos y te reservamos sitio. Quédate después a la sauna.',
    nav: 'Pie de página',
    menu: 'Menú',
    club: 'El club',
    contacto: 'Contacto',
    comunidad: 'Únete a la comunidad',
    avisoLegal: 'Aviso legal',
    privacidad: 'Privacidad',
    /** Solo se muestra si site.noindex es true (web de muestra) */
    avisoConcepto: 'Proyecto conceptual · no es un negocio real',
  },

  whatsapp: {
    label: 'Escríbenos por WhatsApp',
  },

  noEncontrada: {
    seoTitle: 'Página no encontrada',
    description: 'Esta página no existe.',
    title: 'No encontramos esta página',
    text: 'Puede que el enlace esté mal escrito o que la página ya no exista.',
    volver: 'Volver al inicio',
  },
};
