/**
 * ingredientes.ts (kit belleza · Glossy) — Ingredientes de la marca (ficticia).
 * Los usan dos secciones:
 *   - Ingredientes.astro (cajas sobre el retrato): los que tienen `box` (posición en la foto).
 *   - Glosario.astro (gota + foto que cambia): todos, cada uno con su foto (`photo`).
 * Textos prudentes: nada de promesas médicas (ver docs/glossy-concepto.md).
 */
export interface Ingrediente {
  id: string;
  name: string;
  /** Lo que hace, en pocas palabras (dentro de la caja) */
  short: string;
  /** Una frase más (al abrir la caja y en el glosario) */
  text: string;
  /** Foto del glosario (número en src/assets/glossy/) */
  photo: string;
  photoAlt: string;
  /** Caja sobre el retrato: posición y tamaño en % de la foto (solo escritorio) */
  box?: { x: number; y: number; w: number; h: number };
}

export const ingredientes: Ingrediente[] = [
  {
    id: 'hialuronico',
    name: 'Ácido hialurónico',
    short: 'Agua para la piel',
    text: 'Retiene la hidratación y deja la piel jugosa y elástica desde el primer uso.',
    photo: '27',
    photoAlt: 'Gota de gel transparente sobre la piel',
    box: { x: 12, y: 14, w: 76, h: 22 },
  },
  {
    id: 'niacinamida',
    name: 'Niacinamida',
    short: 'Tono más uniforme',
    text: 'Ayuda a unificar el tono y a que la piel se vea más lisa y luminosa.',
    photo: '28',
    photoAlt: 'Mejilla luminosa con una gota de sérum',
    box: { x: 12, y: 42, w: 76, h: 20 },
  },
  {
    id: 'ceramidas',
    name: 'Ceramidas',
    short: 'Piel protegida y en calma',
    text: 'Refuerzan la barrera natural de la piel para que no pierda agua y esté cómoda.',
    photo: '29',
    photoAlt: 'Yemas de los dedos con textura de crema rosa',
    box: { x: 12, y: 68, w: 76, h: 20 },
  },
  {
    id: 'rosas',
    name: 'Agua de rosas',
    short: 'Frescor suave',
    text: 'Refresca y calma, con un aroma muy ligero. La base de nuestras brumas.',
    photo: '30',
    photoAlt: 'Pétalos de rosa con gotas de agua sobre la muñeca',
  },
];
