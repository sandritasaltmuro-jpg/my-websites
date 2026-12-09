/**
 * coleccion.ts (kit belleza · Glossy) — Productos destacados en tubo metálico (concepto).
 * Los usa Coleccion.astro. Nombres de src/data/productos.ts; sin precios (web sin tienda).
 * Fotos 32–35 en src/assets/glossy/ (lista y textos para la IA en docs/glossy-concepto.md).
 */
export interface ProductoColeccion {
  id: string;
  name: string;
  /** Etiqueta en píldora: la línea a la que pertenece */
  tag: string;
  /** Qué es, en pocas palabras */
  type: string;
  text: string;
  photo: string;
  alt: string;
}

export const coleccion: ProductoColeccion[] = [
  {
    id: 'glass-drops',
    name: 'Glass Drops',
    tag: 'Piel',
    type: 'Sérum iluminador · 30 ml',
    text: 'Unas gotas antes de la crema y la piel brilla como el cristal.',
    photo: '32',
    alt: 'Tubo de aluminio plateado con una gota de sérum transparente',
  },
  {
    id: 'jelly-cream',
    name: 'Jelly Cream',
    tag: 'Piel',
    type: 'Crema gel hidratante · 50 ml',
    text: 'Textura de gelatina que se funde y deja la piel jugosa todo el día.',
    photo: '33',
    alt: 'Tubo de aluminio plateado con un remolino de crema gel rosa',
  },
  {
    id: 'lip-glaze',
    name: 'Lip Glaze',
    tag: 'Labios',
    type: 'Brillo con color · 6 tonos',
    text: 'Color jugoso con acabado de cristal, sin pegar.',
    photo: '34',
    alt: 'Tubo metálico plateado del que sale brillo de labios rosa cereza',
  },
  {
    id: 'ice-balm',
    name: 'Ice Balm',
    tag: 'Labios',
    type: 'Bálsamo fresco · sin color',
    text: 'Frescor al momento y labios suaves, en el bolso o en la nevera.',
    photo: '35',
    alt: 'Tubo pequeño de aluminio plateado sobre hielo picado',
  },
];
