# Concepto Glossy · kit belleza

Concepto de portfolio para el kit belleza (actualizado 9 dic 2026). Parte del diseño propio de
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
Productos · Resultados · Beneficios · Texturas · Contacto (+ Instagram y TikTok a la derecha, logo centrado)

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

## Secciones

### Hero · tres paneles que se superponen al hacer scroll (frames 1, 3 y 4)
Cada panel ocupa una pantalla y se queda fijo; el siguiente sube y lo tapa. El de debajo se
encoge y oscurece un poco.
1. **Glossy Skin**: fotos partidas de ojos y labios con píldoras. H1:
   "Cosmética glossy · maquillaje y cuidado de la piel" + **Glossy Skin** / *Every Day* +
   *Descubre la magia de nuestra línea de maquillaje y rutina de cuidado de la piel, pensada para realzar tu brillo natural.*
2. **Explora** (mitad y mitad): burbujas, titular *Descubre toda la colección: tonos y texturas pensados para
   todo tipo de piel* (subrayado a mano), foto pequeña de labios con hielo y retrato con píldora "Piel".
3. **Cool as ice**: doble página de revista (en código) sobre fondo de hielo con las fotos de la maqueta original (vientre y retrato con "COOL AS / ICE") y píldora "Cuerpo".

### Productos (frame 2)
Polaroids 2 × 2 (piel, labios, ojos, cuerpo) con frase y dos productos ficticios por línea
(`src/data/productos.ts`): Glass Drops, Jelly Cream · Lip Glaze, Ice Balm · Wet Shadow, Clear Brow · Body Glow, Dew Mist.

### Texturas (sección nueva)
Fondo lila papel, *Tres texturas, una piel jugosa.* y tres fotos altas con arco arriba y píldora:
**Agua** (jugosa) · **Hielo** (fresca) · **Cristal** (brillante).

### Antes y después (`#resultados`)
Lámina "colgada" con chincheta y etiquetas de cinta; comparador que se arrastra (input range).
Fotos 13/14 a partir del retrato 03 (el "antes" apagado a propósito): **imagen ilustrativa**, así se indica.
Con un cliente real: fotos reales, misma persona y luz, sin retoque.

### Beneficios "Happy skin" (`#beneficios`)
Primer plano (foto 15, generada con IA; mientras falte, la 03) con un menú escarchado tipo menú contextual:
Hidrata · Ilumina · Calma · Happy Skin. Cada opción cambia el texto y enciende una capa de luz en la foto;
Happy Skin lanza corazones dibujados y un aviso tipo recordatorio ("Bebe agua, ponte tu crema y sonríe").
Iconos: pack "Hand Drawn Emojis" (comunidad de Figma) en `src/icons/` (revisar licencia).

### Texturas (rehecha 9 dic)
Cuadrícula 2 × 2 a sangre: Agua · Hielo · Cristal · Rocío. Nombre en mayúsculas espaciadas; al pulsar
se abre la descripción.

### Carta (`#contacto`)
Papel azul grisáceo; sobre que se abre y saca una carta escrita a mano (Homemade Apple) con email e
Instagram; alrededor, fotos de "Glossy friends" pegadas con celo y caritas dibujadas que se arrastran
(también con las flechas del teclado). Fotos y usuarias ficticias, indicado en la web.

### Pie + barra escarchada
Barra fija en escritorio (en el Figma era la newsletter; aquí, sin formularios, invita a Instagram).
Pie: wordmark gigante, *Glossy skin, every day.*, email, redes, legales y etiqueta de concepto.

---

## Imágenes (`sectores/belleza/src/assets/glossy/`)
| # | Archivo | Uso | Origen |
|---|---|---|---|
| 01 | 01-hero-ojos | Hero panel 1 | Figma, ampliada (EDSR ×2) |
| 02 | 02-hero-labios | Hero panel 1 · Texturas "Cristal" | Figma, ampliada |
| 03 | 03-retrato-piel | Hero panel 2 | Figma, ampliada |
| 04 | 04-labios-hielo | Hero panel 2 (foto pequeña) | Figma, ampliada (×4) |
| 05 | 05-textura-burbujas | Hero panel 2 · Texturas "Agua" | Figma, ampliada |
| 06 | 06-textura-hielo | Hero panel 3 · Texturas "Hielo" | IA (Higgsfield) |
| 07–10 | piel, labios, ojos, cuerpo | Polaroids | Figma, recortadas de las polaroids y ampliadas (×4) |
| 11 | 11-revista-vientre | Revista, hoja izquierda | Figma (maqueta de revista, 3x) |
| 12 | 12-revista-retrato | Revista, hoja derecha (trae "COOL AS / ICE" en Bloverly) | Figma (3x) |

01–05 exportadas a 3x desde el Figma (la nitidez la limita el original que hay dentro del Figma).

## Avisos
- "Glossy" se parece a Glossier (marca de cosmética conocida): Sandra decide mantenerlo (8 dic).
- Algunas fotos del Figma no son de Unsplash y su origen no está claro (decisión de Sandra, 9 dic:
  usarlas en el concepto). Con un cliente real, solo fotos propias o con licencia.
- Bloverly: no publicar el archivo de uso personal; hace falta la licencia web.
