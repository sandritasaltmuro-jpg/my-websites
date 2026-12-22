# DESIGN.md · Sistema de diseño de la plantilla

**Base común** (`src/styles/`): espaciado, tamaños, anchos y movimiento. Es igual en cualquier marca.
**Tema** (`src/themes/`): colores, fuentes, degradados y efecto de las fotos. Cambia con cada marca.

Para instalar y editar la plantilla, ver `README.md`.

---

## 1. Regla principal

Los componentes no llevan textos, fotos ni colores escritos: los textos y las fotos salen de `src/config/site.ts` y `src/data/`, y los colores, de las variables del tema. Los nombres de color de una marca (`--brava-…`) solo se usan dentro de su tema.

---

## 2. Tokens (src/styles/tokens.css)

| Grupo | Tokens | Notas |
|---|---|---|
| Espaciado | `--space-1` … `--space-9` (4px → 96px) | Siempre múltiplos de 4. `--section-space` para separar secciones |
| Tipografía | `--text-xs` … `--text-4xl` | Fluida (`clamp`). Cuerpo nunca menos de 16px |
| Interlineado | `--leading-tight / snug / normal` | Titulares 1.1, cuerpo 1.6 |
| Pesos | `--weight-regular / medium / bold` | Máximo 3 pesos por web |
| Anchos | `--container` (72rem), `--container-narrow`, `--measure` (65ch) | Párrafos nunca más anchos de 65 caracteres |
| Forma | `--radius` (lo fija el tema), `--radius-sm`, `--radius-pill` | |
| Sombras | `--shadow-sm`, `--shadow-md` | Solo para elevar (menú móvil, botón flotante) |
| Táctil | `--tap` (44px) | Altura mínima de botones y enlaces importantes |
| Movimiento | `--duration-fast/base/slow`, `--ease` | Se anulan con "reducir movimiento" |

## 3. Variables del tema

Todo tema debe definirlas todas.

| Variable | Uso |
|---|---|
| `--color-bg` | Fondo general, cabecera y etiquetas sobre fotos |
| `--color-surface` / `--color-surface-alt` | Superficies / tarifa destacada |
| `--color-border` | Líneas finas |
| `--color-hover` | Fondo de los botones al pasar el ratón |
| `--color-text` / `--color-muted` / `--color-link` | Texto, texto secundario y enlaces |
| `--color-primary` / `--color-on-primary` | Botón principal y su texto (reservado: aún no hay botones) |
| `--color-accent` / `--color-on-accent` | Etiquetas destacadas y su texto |
| `--color-focus` | Contorno de foco (teclado) |
| `--color-whatsapp` / `--color-on-whatsapp` | Botón flotante de WhatsApp |
| `--wordmark-dot` / `--wordmark-glow` | Puntos de la marca del pie, en RGB sin paréntesis: `251, 237, 218` |
| `--font-display` | Marca gigante, contador de carga y nombres del carrusel |
| `--font-title` | Titulares de sección |
| `--font-heading` / `--font-body` / `--font-mono` | Páginas interiores / texto / etiquetas, H1 del hero y datos |
| `--gradient-section` | Fondo de Manifiesto, Clases, Horario y Equipo |
| `--gradient-glow` / `--gradient-glow-corner` | Resplandor de las secciones / de Equipo |
| `--gradient-featured` | Resplandor de la tarifa destacada |
| `--gradient-hot` / `--gradient-hot-desktop` | Fondo del bloque Hot |
| `--gradient-wellness` / `--gradient-wellness-desktop` | Fondo de Wellness |
| `--gradient-heat` | Hueco de las fotos que faltan |
| `--gradient-photo` / `--gradient-photo-bottom` | Capas sobre fotos, para que se lea el texto |
| `--gradient-hero-center` / `-top` / `-menu` | Capas del hero |
| `--gradient-stage` / `--gradient-strip` | Capa de El estudio / del Manifiesto |
| `--film-filter` / `--film-grain` / `--film-grain-opacity` | Efecto película de las fotos |
| `--radius` | Esquinas |

**Regla de contraste:** todo texto ≥ 4,5:1 sobre su fondo (titulares grandes ≥ 3:1). Se comprueba y se anota en el propio archivo del tema.

---

## 4. Componentes

La página `/componentes` los enseña todos, con el archivo donde se edita cada uno.

---

## 5. Reglas de contenido

- Botones con verbo: "Escríbenos por WhatsApp", "Ver servicios", "Pide cita". Nunca "Enviar" u "OK".
- Un H1 por página; H2 por sección; H3 dentro. El tamaño visual se cambia con CSS, no con la etiqueta.
- Datos concretos mejor que adjetivos (precios orientativos, duración, zona).
- Imágenes siempre con `<Image>` de Astro y `alt` descriptivo (`alt=""` si es decorativa).
- Textos para clientes: cercanos y profesionales, sin tecnicismos.

## 6. Accesibilidad incluida

Enlace "Saltar al contenido", foco visible, menú móvil con `aria-expanded`, objetivos táctiles de 44px,
enlaces externos avisados para lectores de pantalla, `prefers-reduced-motion` respetado, HTML semántico
(`header`, `nav`, `main`, `section` con H2, `footer`, `address`, `dl` para horarios).
