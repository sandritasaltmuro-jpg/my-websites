/**
 * estudio.ts — Salas de la sección "El estudio" (una foto a pantalla completa por sala).
 * photo = número de la foto en src/assets/brava/ (ver FilmImage.astro).
 * Con un cliente real: sus salas y sus fotos. Funciona con dos o más salas.
 */
import { site } from '../config/site';

export interface Sala {
  photo: string;
  name: string;
  /** Línea de datos en mono */
  line: string;
  /** Texto alternativo de la foto */
  alt: string;
}

export const salas: Sala[] = [
  { photo: '22', name: 'Sala de fuerza', line: 'Racks · mancuernas · trineo de Hyrox', alt: `Sala de fuerza de ${site.name} con mancuernas cromadas y paredes rojas` },
  { photo: '23', name: 'Sala hot', line: '35–38 °C · 14 plazas', alt: 'Sala hot con paneles de infrarrojos en el techo, barras de ballet y esterillas' },
  { photo: '24', name: 'Sala de pole', line: 'Ocho barras · grupos por nivel', alt: 'Sala de pole con barras verticales cromadas y cortinas rojas' },
  { photo: '25', name: 'Zona wellness', line: 'Sauna de infrarrojos · agua fría', alt: 'Zona wellness con sauna de infrarrojos y bañera de agua fría' },
];
