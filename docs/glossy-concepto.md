# Concepto Glossy · kit belleza

Concepto de portfolio para el kit belleza (actualizado 9 dic 2026, tarde). Parte del diseño propio de
Sandra "GlossyBar" (Figma, 2023). **Glossy es una marca de cosmética** (maquillaje y cuidado de la piel),
sin equipo ni local. Web de escaparate: sin tienda online ni carrito.

Proyecto conceptual: `noindex: true` y etiqueta visible "Proyecto conceptual · no es un negocio real".

---

## Posicionamiento y tono
- Piel jugosa y luminosa, sin filtros. Frases cortas, cercanas, femeninas sin ser cursis.
- Palabras: brillo, jugosa, luminosa, fresca, cristal, hielo, agua. Nada de "imperfecciones", "antiedad" ni promesas médicas.
- Guiños en inglés como en el Figma ("Glossy Skin / Every Day", "Cool as ice"); el texto que informa, en español.

## SEO
- Palabra clave principal: **cosmética glossy** · maquillaje y cuidado de la piel.
- Title: `Cosmética glossy: maquillaje y cuidado de la piel | Glossy`
- Description: `Glossy es cosmética para una piel jugosa y luminosa: maquillaje y cuidado de la piel con acabado brillante, hecha en Madrid. Descubre la colección.`
- schema.org: `Organization` (marca sin local: nombre, web, email y redes).

## Menú
Productos · Ingredientes · Resultados · Beneficios · Texturas · Contacto (+ Instagram y TikTok a la derecha, logo centrado)

---

## Estética (del Figma)
- **Paleta medida**: lila papel `#C9C5D0` · hielo `#B8B7C5` / `#A9ACBD` · escarcha `#DFD8DD` ·
  blanco roto `#F8F8F8` · blanco `#FFFFFF` · violeta profundo `#150036` (texto y velo sobre fotos) ·
  violeta suave `#4A3F5C` (texto secundario) · rosa gloss `#8E2F63` (acentos).
- **Contraste**: el blanco sobre lila del original no llega (1,7–2:1). Las fotos van limpias, sin velo
  de color (decisión 9 dic); el texto blanco lleva detrás solo una sombra neutra suave (`--shade-text`,
  `--pill-bg` en las píldoras).
- **Tipografías**: titulares **Bloverly** (de pago, licencia web en Creative Market · ToniStudio;
  hasta tenerla se ve Italiana, salvo en ordenadores que la tengan instalada) · cuerpo, menú y
  etiquetas **Work Sans** (fina y fina cursiva) · logo: el wordmark "Glossy" del Figma (pendiente de
  exportar en SVG; de momento, texto en Work Sans 800).
- **Firma**: píldoras con borde fino sobre las fotos ("Ojos", "Labios", "Piel", "Cuerpo"),
  fotos partidas a sangre, polaroids, doble página de revista sobre hielo, barra escarchada abajo,
  subrayado a mano.
- **Fotos**: solo piel y cara, primerísimos planos con brillo húmedo; ningún producto cosmético a la vista.

---

## Orden de la página (9 dic)
Pantalla de carga → Hero (3 paneles) → **Banda editorial** → Productos → **Ingredientes sobre la cara**
→ **Glosario** → **Colección** → Antes y después → **Dato sobre el ojo** → Beneficios "Happy skin" → Texturas → **Manifiesto** → Carta → Pie.
Ninguna foto se repite en dos sitios (decisión 9 dic).

## Secciones

### Pantalla de carga
"Cortina de hielo" (9 dic): fondo de hielo (06) que se mueve despacio, "Glossy" pequeño en el centro y una
barra fina de progreso; al terminar, el hielo se abre en dos mitades hacia los lados. Solo primera visita de la sesión, nunca con "reducir movimiento", ni en legales ni 404.

### Hero · tres paneles que se superponen al hacer scroll (frames 1, 3 y 4)
Cabecera en blanco liso con texto violeta, igual en toda la web y sin cambios al hacer scroll (27 dic); las fotos
empiezan debajo. Cada panel ocupa el resto de la pantalla y se queda fijo; el siguiente sube y lo tapa. El de debajo se
encoge y oscurece un poco. Antes de que entren las fotos, el fondo es claro (escarcha), nunca violeta.
1. **Glossy Skin**: fotos partidas de ojos y labios con píldoras y, encima, solo **Glossy Skin** / *Every Day*.
   Debajo, en una franja blanca dentro del mismo panel y con texto oscuro sin sombra (27 dic): la línea
   "Cosmética glossy · maquillaje y cuidado de la piel" (palabra clave, sigue dentro del H1) y
   *Descubre la magia de nuestra línea de maquillaje y rutina de cuidado de la piel, pensada para realzar tu brillo natural.*
2. **Explora** (mitad y mitad): burbujas, titular *Descubre toda la colección: tonos y texturas pensados para
   todo tipo de piel* (subrayado a mano), foto pequeña de labios con hielo y, a la derecha, primer plano de pecas y rubor (22) con píldora "Piel" (9 dic: sustituye al retrato 03, que se veía borroso).
3. **Cool as ice**: doble página de revista (en código) sobre fondo de hielo con las fotos de la maqueta original (vientre y retrato con "COOL AS / ICE") y píldora "Cuerpo".

### Banda editorial partida (ref. Plum · Section 4)
Dos fotos a sangre, mitad y mitad (en móvil, una encima de otra). Izquierda: cara con la mano en el labio (24)
y tres palabras sobre la foto: *Hidrata. Ilumina. Brilla.* Derecha: macro de labios (25) con el titular
(H2) *Jugosa como una fruta. Lisa como el cristal.* y un párrafo corto. Texto blanco con sombra neutra.

### Productos (frame 2)
Polaroids 2 × 2 (piel, labios, ojos, cuerpo) con frase y dos productos ficticios por línea
(`src/data/productos.ts`): Glass Drops, Jelly Cream · Lip Glaze, Ice Balm · Wet Shadow, Clear Brow · Body Glow, Dew Mist.

### Ingredientes sobre la cara (ref. retrato con cajas · Section 4)
Retrato de perfil con cuello y escote (26) y tres cajas de línea fina encima, cada una con el ingrediente
a la izquierda y lo que hace a la derecha: **Ácido hialurónico** · agua para la piel · **Niacinamida** ·
tono más uniforme · **Ceramidas** · piel protegida y en calma. Cada caja es un botón que abre una frase más.
En móvil las cajas pasan debajo de la foto, numeradas, con un punto en la foto. Datos: `src/data/ingredientes.ts`.

### Glosario (ref. Ina · Section 4)
Panel crema a la izquierda: "Glosario", titular *Ingredientes*, una gota líquida brillante (CSS) que se
mueve despacio y el ingrediente activo con su texto; flechas para pasar. A la derecha, una foto por
ingrediente (27–30) que cambia con un fundido. Mismos datos que la sección anterior + agua de rosas.

### Colección (tubos de metal · 9 dic)
Fondo de hielo vivo; titular **BRILLO** *en tubo de metal* a la izquierda y fila de tarjetas de cristal escarchado
que se desliza en horizontal (flechas, dedo o trackpad): Glass Drops · Jelly Cream · Lip Glaze · Ice Balm
(`src/data/coleccion.ts`). **Única sección con productos a la vista**: tubos de aluminio plateado sin texto
(el nombre va en la tarjeta), como las referencias de la Section 3. Sin precios ni tienda.

### Antes y después (`#resultados`)
Lámina "colgada" con chincheta y etiquetas de cinta; comparador que se arrastra (input range).
Fotos 13/14 (misma cara y luz): **imagen ilustrativa**, así se indica.
Con un cliente real: fotos reales, misma persona y luz, sin retoque.

### Dato sobre el ojo (ref. "Clarity starts from within" · Section 4)
Mitad crema con círculos concéntricos (Agua · Luz · Calma · Piel) y titular *La luz empieza por dentro*;
mitad con macro de ojo (31), puntitos que parpadean y una cifra enorme que cuenta al llegar: **92 %**
*notó la piel más jugosa en dos semanas*. Debajo: "Dato ilustrativo · proyecto conceptual".

### Beneficios "Happy skin" (`#beneficios`)
La foto de la toalla (15) ocupa toda la sección: se funde con el fondo beige de la propia foto y el texto
va encima, a la izquierda. Menú escarchado tipo menú contextual:
Hidrata · Ilumina · Calma · Happy Skin. Cada opción cambia el texto y enciende una capa de luz en la foto;
Happy Skin lanza corazones dibujados y un aviso tipo recordatorio ("Bebe agua, ponte tu crema y sonríe").
Iconos: pack "Hand Drawn Emojis" (comunidad de Figma) en `src/icons/` (revisar licencia).

### Texturas
Cuadrícula 2 × 2 a sangre: Agua (16) · Hielo (17) · Cristal (18) · Rocío (19), con el titular encima en el
centro (sin franja blanca aparte). Nombre en mayúsculas espaciadas; con ratón, la descripción sube al pasar por
encima (sin clics); en móvil se ve siempre.

### Manifiesto (ref. True Kind · 9 dic)
Rehecho el 9 dic: frase gigante **BRILLO** *sin filtros.* **PIEL** *de verdad.* cuyas letras se rellenan de violeta
de izquierda a derecha al hacer scroll (como leyendo). Debajo, cuatro compromisos numerados 01–04 en una fila con
línea fina, sin iconos: Fórmulas ligeras · Sin promesas imposibles · Para todas las pieles · Hecha en Madrid.

### Carta (`#contacto`)
Papel azul grisáceo; sobre que se abre SOLO al llegar a la sección (sin botón) y saca una carta escrita a mano (Homemade Apple) con email e
Instagram; alrededor, fotos de "Glossy friends" (20–23) pegadas con celo y caritas dibujadas que se arrastran
(también con las flechas del teclado). Fotos y usuarias ficticias, indicado en la web.

### Pie + barra escarchada
Barra fija en escritorio (en el Figma era la newsletter; aquí, sin formularios, invita a Instagram).
Pie minimal en blanco (9 dic): línea fina con *Glossy skin, every day.* y los enlaces en fila (email, redes, legales); debajo "Glossy" enorme en violeta (misma letra que el logo: Work Sans 800) y la etiqueta de concepto.

---

## Fondos (9 dic)
Nada de fondos lila oscuro ni beige: blanco claro o **fondos vivos** de textura (`FondoVivo.astro`): hielo (06),
espuma (05) o cristal (06 más frío), con velo blanco encima, deriva lenta tipo vídeo y un leve desplazamiento
hacia el ratón. Glosario: espuma · Colección: hielo · Dato sobre el ojo: hielo · Beneficios: espuma · Carta: cristal.
Las texturas del Hero se reutilizan solo como fondo (no como foto de contenido).

## Recursos de la web (ref. True Kind, vista en Land-book · 9 dic)
- **Titulares mixtos**: una parte en MAYÚSCULAS Work Sans (clase `.t-sans`, en `base.css`) y el resto en la serif.
- **Líneas a mano** que se dibujan con el scroll (`LineaMano.astro`: arco en Productos, onda en Ingredientes,
  ya no en el Manifiesto). Efectos de scroll en `src/scripts/scroll-fx.ts`.
- Galería de inspiración que usa Sandra: **Land-book** (land-book.com).

## Imágenes (Parte 3) · `sectores/belleza/src/assets/glossy/`

Cómo se usan: se dejan en la carpeta con su número delante (`24-editorial-cara.jpg`) y la web las coge
sola. Mientras falte una, sale un hueco lila con su número. JPG, lado largo de 2000 px como mínimo.

**Reglas de estilo** (referencias de la Section 3 del FigJam): primerísimos planos de piel cortados por el
encuadre, piel cálida y húmeda con pecas y poros naturales, brillo tipo gloss, rubor rosado, labios
rosa-rojo jugosos, gotas, hielo y espuma. Luz suave de estudio, aire de revista de belleza. La web es
lila y hielo: las fotos ponen el calor. **Nunca** envases, tubos ni productos a la vista, ni texto, ni marcos.
Variar tonos de piel entre fotos.

**Texto base para la IA** (se añade al final de cada descripción):
`Beauty editorial macro photograph, cropped tightly by the frame, warm natural skin with visible pores and freckles, ultra glossy wet dewy highlights, rosy pink flush, soft diffused studio light, high-end beauty magazine look, plain soft background. No makeup packaging, no tubes, no bottles, no text, no border.`

### Ya hechas
| # | Archivo | Uso | Origen |
|---|---|---|---|
| 01 | 01-hero-ojos | Hero panel 1 | Figma, ampliada (EDSR ×2) |
| 02 | 02-hero-labios | Hero panel 1 | Figma, ampliada |
| 04 | 04-labios-hielo | Hero panel 2 (foto pequeña) | Figma, ampliada (×4) |
| 05 | 05-textura-burbujas | Hero panel 2 (fondo) | Figma, ampliada |
| 06 | 06-textura-hielo | Hero panel 3 (fondo) | IA (Higgsfield) |
| 07–10 | piel, labios, ojos, cuerpo | Polaroids de Productos | Figma, recortadas y ampliadas (×4) |
| 11 | 11-revista-vientre | Revista, hoja izquierda | Figma (3x) |
| 12 | 12-revista-retrato | Revista, hoja derecha | Figma (3x) |

### 13–31 · generadas por Sandra con IA (9 dic)
Hechas con los textos de abajo; las 4:5 venían a 895 × 1120 y se han ampliado ×2 (Lanczos + enfoque suave).
La 14 (antes) se sacó en código de la 13: sin reflejos, menos color y piel más plana. Imagen ilustrativa.
| # | Archivo | Formato | Uso | Descripción para la IA (+ texto base) |
|---|---|---|---|---|
| 13 | 13-antes-despues-despues | 4:5 | Antes y después: DESPUÉS | Front view from the eyes down to the chin, plump hydrated cheeks, glowing glass skin, glossy natural lips slightly parted. |
| 14 | 14-antes-despues-antes | 4:5 | Antes y después: ANTES | **La misma foto 13 editada** (usarla de referencia): same face, same light and framing, but dull, dry, matte skin with no glow, slightly uneven tone, dry lips. |
| 15 | 15-beneficios-toalla | 4:5 | Beneficios | Side of a smiling face with a white fluffy towel turban at the top, fingertips resting on the glossy cheek, eyes closed. Leave calm space on the left. |
| 16 | 16-textura-agua | 1:1 | Texturas · Agua | Shoulder and collarbone covered in clear water droplets. |
| 17 | 17-textura-hielo | 1:1 | Texturas · Hielo | Fingertips pressing a melting ice cube against the cheek, drops running down. |
| 18 | 18-textura-cristal | 1:1 | Texturas · Cristal | Cheekbone with a mirror-like glass-skin highlight and a soft pink iridescent shimmer. |
| 19 | 19-textura-rocio | 1:1 | Texturas · Rocío | Closed eyelid and lashes covered in tiny dew droplets. |
| 20 | 20-carta-labios | 1:1 | Carta · polaroid | Wide smile with juicy clear-gloss lips, freckles, direct camera flash, grainy film look. |
| 21 | 21-carta-ojo | 1:1 | Carta · foto | One open eye looking up, glossy lid, wet lashes, direct flash, grainy film look. |
| 22 | 22-carta-pecas | 1:1 | Hero panel 2 (antes Carta) | Nose tip and cheek with lots of freckles and a rosy flush, very shiny skin, a strand of hair crossing, direct flash. |
| 23 | 23-carta-dedo | 1:1 | Carta · polaroid | Fingertip with a short pink nail touching a glossy plump lower lip, deep brown skin, direct flash. |
| 24 | 24-editorial-cara | 4:5 | Banda editorial · izquierda | Young woman's face, fingertips touching her lower lip, peachy flushed cheeks, very light background. Upper middle area calm for white text. |
| 25 | 25-editorial-labios | 4:5 | Banda editorial · derecha | Extreme macro of plump lips with thick glossy cherry-pink gloss, wet reflections, lips slightly parted. Darker, richer tones so white text reads on top. |
| 26 | 26-ingredientes-retrato | 4:5 | Ingredientes sobre la cara | Three-quarter profile from the temple to the chest, hair in a low bun, small gold hoop earring, sun-kissed glowing skin on neck and shoulders, light grey background, a lot of calm skin area. |
| 27 | 27-glosario-hialuronico | 4:5 | Glosario · Ácido hialurónico | Macro of a clear gel drop sitting on glowing skin, magnified pores under the drop. |
| 28 | 28-glosario-niacinamida | 4:5 | Glosario · Niacinamida | Macro of a cheek with an even, luminous tone and a single drop of clear serum rolling down. |
| 29 | 29-glosario-ceramidas | 4:5 | Glosario · Ceramidas | Fingertips with a swirl of soft pink cream texture (texture only, no jar), resting on the back of a hand. |
| 30 | 30-glosario-rosas | 4:5 | Glosario · Agua de rosas | Pink rose petals with water drops on wet skin of a wrist. |
| 31 | 31-dato-ojo | 4:5 | Dato sobre el ojo | Extreme macro of one open eye with a warm hazel iris, glossy lid and dewy undereye skin, darker warm tones so light text reads on top. |

### 32–35 · Colección (por hacer, Sandra con IA)
Texto base: `Luxury minimal cosmetics product photography, brushed silver aluminium squeeze tube with no text and no logo, chrome reflections, soft diffused studio light, pale icy lilac background with frosted ice texture, clean composition, high-end beauty campaign. No text, no labels, no border.`
| # | Archivo | Formato | Descripción para la IA (+ texto base) |
|---|---|---|---|
| 32 | 32-coleccion-glass-drops | 4:5 | Tube lying diagonally, a single large clear glossy serum drop coming out of the open nozzle. |
| 33 | 33-coleccion-jelly-cream | 4:5 | Tube squeezed from the bottom, a soft swirl of translucent pink jelly cream coming out like a ribbon. |
| 34 | 34-coleccion-lip-glaze | 4:5 | Slim tube standing upright, thick cherry-pink lip gloss dripping glossily from the nozzle onto the surface. |
| 35 | 35-coleccion-ice-balm | 4:5 | Small tube resting on crushed ice cubes with melting droplets, cap off. |

## Avisos
- "Glossy" se parece a Glossier (marca de cosmética conocida): Sandra decide mantenerlo (8 dic).
- Algunas fotos del Figma no son de Unsplash y su origen no está claro (decisión de Sandra, 9 dic:
  usarlas en el concepto). Con un cliente real, solo fotos propias o con licencia.
- Bloverly: no publicar el archivo de uso personal; hace falta la licencia web.
