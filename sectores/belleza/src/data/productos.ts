/**
 * productos.ts — Líneas de producto de Glossy (concepto: nombres y precios ficticios).
 * Las usa Productos.astro. Cada línea es una polaroid con su foto (número en
 * src/assets/glossy/) y sus productos. Para un cliente real, cambiar solo este archivo.
 */
export interface Linea {
  /** Nombre en la polaroid (minúsculas y cursiva, como en el Figma) */
  name: string;
  /** Número de la foto en src/assets/glossy/ */
  photo: string;
  alt: string;
  /** Frase corta bajo el nombre */
  claim: string;
  items: { name: string; note: string }[];
}

export const lineas: Linea[] = [
  {
    name: 'piel',
    photo: '07',
    alt: 'Primer plano de mejilla y nariz con pecas y brillo húmedo',
    claim: 'Hidratación que se ve.',
    items: [
      { name: 'Glass Drops', note: 'sérum iluminador · 30 ml' },
      { name: 'Jelly Cream', note: 'crema gel hidratante · 50 ml' },
    ],
  },
  {
    name: 'labios',
    photo: '08',
    alt: 'Labios rosados con brillo intenso',
    claim: 'Color jugoso, efecto cristal.',
    items: [
      { name: 'Lip Glaze', note: 'brillo con color · 6 tonos' },
      { name: 'Ice Balm', note: 'bálsamo fresco · sin color' },
    ],
  },
  {
    name: 'ojos',
    photo: '09',
    alt: 'Ojo con sombra lila brillante en el párpado inferior',
    claim: 'Brillo que no se mueve.',
    items: [
      { name: 'Wet Shadow', note: 'sombra líquida metalizada · 5 tonos' },
      { name: 'Clear Brow', note: 'gel fijador de cejas' },
    ],
  },
  {
    name: 'cuerpo',
    photo: '10',
    alt: 'Piel del cuerpo con brillo y gotas de agua',
    claim: 'Piel de recién salida del agua.',
    items: [
      { name: 'Body Glow', note: 'aceite seco con brillo · 100 ml' },
      { name: 'Dew Mist', note: 'bruma hidratante · 150 ml' },
    ],
  },
];
