# Plantilla para gimnasios y estudios

Web de una sola página para un gimnasio o estudio de entrenamiento, hecha con [Astro 5](https://astro.build).
Viene montada con una marca inventada, **Brava Club**, para que veas cada pieza con contenido. Tú cambias los datos, los textos, las fotos y los colores.

Versión actual y novedades: [`CHANGELOG.md`](CHANGELOG.md) · Licencias: [`LICENCIAS.md`](LICENCIAS.md)

## Qué incluye

- Portada con once bloques: hero, manifiesto, clases, clases con calor, salas, wellness, horario, tarifas, equipo, comunidad y preguntas frecuentes con el pie.
- Página 404 y plantillas de aviso legal y privacidad.
- Título, descripción, imagen para compartir, datos del negocio para Google, `robots.txt` y mapa del sitio.
- Animaciones que se apagan solas si la persona ha pedido reducir el movimiento.
- **`/componentes`**: una página con cada pieza suelta y el archivo donde se edita.

No incluye formularios, reservas, pagos ni panel de administración: el contenido se cambia en los archivos.

## Instalación

Necesitas [Node.js](https://nodejs.org) 22 o posterior (también vale la 20 a partir de la 20.3). Compruébalo con `node -v`.

Abre una terminal dentro de la carpeta de la plantilla y escribe:

```bash
npm install     # descarga lo necesario (solo la primera vez)
npm run dev     # abre la web en tu ordenador: http://localhost:4321
```

Mientras `npm run dev` está en marcha, cada cambio que guardes se ve al momento. Para pararlo, `Ctrl + C`.

| Orden | Para qué |
|---|---|
| `npm run dev` | Trabajar en la web |
| `npm run build` | Crear la versión para publicar, en la carpeta `dist/` |
| `npm run preview` | Ver esa versión final antes de publicarla |

## Dónde se cambia cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Nombre, teléfono, WhatsApp, email, dirección, horario de apertura, redes y menú | `src/config/site.ts` |
| Titulares, etiquetas, entradillas y fotos de apoyo de cada sección | `src/data/textos.ts` |
| Clases y clases con calor | `src/data/clases.ts` |
| Salas | `src/data/estudio.ts` |
| Servicios de wellness | `src/data/wellness.ts` |
| Horario semanal de clases | `src/data/horario.ts` |
| Planes y precios | `src/data/tarifas.ts` |
| Equipo | `src/data/equipo.ts` |
| Fotos de clientas, cuenta y hashtag | `src/data/comunidad.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Colores, fuentes y efecto de las fotos | `src/themes/brava.css` |
| Aviso legal y privacidad | `src/pages/aviso-legal.astro` y `src/pages/privacidad.astro` |

En los archivos `.ts`, cambia solo lo que va **entre comillas** y respeta las comas. Si un texto lleva apóstrofo (`'`), escríbelo como `\'`.

Algunos datos se repiten en varios archivos. Si cambias un precio, el máximo de personas por clase o la temperatura de la sala, búscalo en toda la carpeta `src/`.

### Fotos

1. Guarda la foto en `src/assets/brava/`. El nombre empieza por un número de dos cifras y un guion: `02-clase-hyrox.jpg`.
2. Para sustituir una foto, borra la antigua y pon la nueva **con el mismo número**. No puede haber dos con el mismo.
3. Cambia su descripción (`alt`) en el archivo de datos: la leen los lectores de pantalla y Google.

Usa fotos grandes (2400 px de ancho para las de pantalla completa): la web crea sola las versiones ligeras. Si falta una foto, verás un hueco de color con su número. Si el recorte no te gusta, ajusta `position` (por ejemplo, `'center 30%'`).

En móvil, el encuadre de la foto del hero está en `src/components/Hero.astro`; busca `object-position`.

Fuera de esa carpeta hay dos imágenes más, en `public/`: `favicon.svg` (icono de la pestaña) y `og-brava.jpg` (la que sale al compartir el enlace, de 1200 × 630 px). Llevan la marca Brava: cámbialas siempre.

### Colores y fuentes

Todo está en el tema, `src/themes/brava.css`. Los colores de marca van arriba y debajo se reparte para qué se usa cada uno.

Para hacer un tema nuevo, copia `src/themes/neutro.css`, cambia sus valores y actívalo en `src/layouts/BaseLayout.astro`, en la línea `import '../themes/brava.css'`. La lista de variables está en [`DESIGN.md`](DESIGN.md).

Las fuentes se instalan con `npm install @fontsource/nombre-de-la-fuente`, se importan en `BaseLayout.astro` y se nombran en el tema. Quita las que dejes de usar.

Comprueba siempre que el texto se lee: el contraste mínimo es 4,5:1 ([comprobador](https://webaim.org/resources/contrastchecker/)).

### Quitar, mover o repetir secciones

- La portada es `src/pages/index.astro`: cada sección es una línea. Bórrala para quitarla o muévela para cambiar el orden.
- Si quitas una sección, quita también su enlace del menú (`nav` en `site.ts`) y ajusta los números de las etiquetas (`01 ·`, `02 ·`…) en `textos.ts`.
- Para quitar solo el bloque de clases con calor, deja la lista vacía en `clases.ts`: `export const clasesHot: Clase[] = [];`
- El botón flotante de WhatsApp viene apagado. Para mostrarlo, escribe `<BaseLayout showWhatsAppFloat …>` en la portada.

## Antes de publicar

- [ ] `site.ts` con los datos reales, incluidos `url` (tu dominio), `geo` (coordenadas) y `legal` (titular y NIF).
- [ ] `noindex: false` en `site.ts`. Mientras esté en `true`, la web **no sale en Google** y muestra avisos de «proyecto conceptual».
- [ ] Equipo, precios, preguntas y textos sustituidos: los de la muestra son inventados.
- [ ] Fotos propias o con licencia, y permiso de cada persona que aparezca. Lee antes [`LICENCIAS.md`](LICENCIAS.md).
- [ ] Icono de la pestaña e imagen para compartir cambiados.
- [ ] Aviso legal y privacidad revisados por un profesional: son plantillas, no asesoramiento legal.
- [ ] `src/pages/componentes.astro` borrado (y, si quieres, `src/data/componentes.ts` y `src/components/Ficha.astro`).
- [ ] `npm run build` termina sin errores y has mirado la web en un móvil y en un ordenador.

## Publicar

`npm run build` crea una web estática en `dist/`, que funciona en cualquier alojamiento. En [Vercel](https://vercel.com) o [Netlify](https://www.netlify.com), conecta el repositorio: detectan Astro y publican solos. Después, apunta tu dominio desde su panel.

## Si algo falla

- **`npm install` o `npm run dev` dan error**: casi siempre es una versión antigua de Node. Mira `node -v`.
- **La web deja de verse tras un cambio en un `.ts`**: falta una comilla o una coma. La terminal dice en qué línea.
- **No vuelve a salir la pantalla de carga**: solo aparece en la primera visita. En `/componentes` hay un botón para verla otra vez.
