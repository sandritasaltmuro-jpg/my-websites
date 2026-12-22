# Bots de Orca · cómo trabajan en este repositorio

Sandra usa **Orca** (orca.dev) en su ordenador con varios bots que trabajan sobre issues de GitHub.
Este documento es la norma común para todos. Léelo junto con `CLAUDE.md` antes de empezar una tarea.

## Los bots
| Bot | Qué hace | Etiqueta de rol |
|---|---|---|
| **UX** | Estructura de páginas, orden de secciones, textos para el cliente final, usabilidad y móvil | `rol:ux` |
| **Diseñadora web** | Maqueta en Astro: componentes, temas, animaciones, imágenes | `rol:diseño-web` |
| **Revisora SEO y accesibilidad** | Pasa el checklist de `docs/seo-bases.md`, contraste, encabezados, Lighthouse, móvil 375 px | `rol:seo-a11y` |
| **Fotografía y vídeo** | Genera las fotos (y vídeos si se piden) de cada concepto con la API de Gemini | `rol:fotos` |
| **Coordinadora** | Planifica, crea las issues, reparte el trabajo y revisa antes de pasárselo a Sandra | — |

## Fotos y vídeo (bot Fotografía y vídeo)
- Herramienta: `tools/fotos/generar-imagen.mjs` (`npm install` dentro de `tools/fotos/`). La clave de la API
  está en la variable de entorno `GEMINI_API_KEY` del ordenador de Sandra: **nunca** se escribe en el código,
  en un commit, en una issue ni en un chat.
- Cada foto sale de la lista numerada del concepto (`docs/*-concepto.md`, Parte 3) con su prompt. Se guarda en
  `src/assets/<concepto>/` con número y nombre descriptivo (ej.: `05-clase-pole.png`).
- Antes de dar una foto por buena: sin texto, logotipos ni bordes de película con números; ninguna repetida
  en la página; encuadre que funcione en móvil; estilo coherente con el resto de fotos del concepto.
- Coste: genera solo las fotos de la issue, como mucho 2 intentos por foto. Si no sale, se explica en la issue.
  Vídeo solo cuando la issue lo pida expresamente (es mucho más caro).
- Apunta en la issue qué modelo hizo cada foto (para la lista de licencias del kit).

## Proyectos (etiquetas)
- `proyecto:glossy` → `sectores/belleza/` (rama base: `kit-belleza`, concepto en `docs/glossy-concepto.md`)
- `proyecto:cafeteria` → `sectores/cafeteria/` (kit nuevo, nace copiando `base/`)
- `proyecto:portfolio` → `portfolio/` (web de Sandra: servicios, conceptos y venta de plantillas)

Contexto del negocio: lo explica cada issue (precios y decisiones están fuera del repositorio, que es público).

## Cómo coge un bot una tarea
1. Solo issues **abiertas**, con su etiqueta de rol y **sin** la etiqueta `espera-a-sandra`.
2. Comenta en la issue que la empiezas.
3. Trabaja en una rama nueva: `bot/<numero-issue>-<nombre-corto>`, creada desde la rama base del proyecto
   (`kit-belleza` para Glossy, `main` para el resto).
4. Commits en español, explicando el porqué.
5. Al terminar: sube la rama y abre un **pull request** hacia la rama base. Vercel crea la vista previa.
6. Comenta en la issue: qué has hecho, el enlace a la vista previa y lo que Sandra tiene que revisar o decidir.
7. Si te falta algo de Sandra (fotos, textos, una decisión), no lo inventes: pon `espera-a-sandra`, explica qué falta y para.

## Lo que un bot NUNCA hace
- Subir a `main` ni hacer merge de un pull request. Eso lo hace Sandra después de revisar la vista previa.
- Tocar Vercel, dominios, ajustes de GitHub o secretos.
- Comprar, contratar o registrarse en servicios.
- Copiar textos, fotos, logotipos o código de las webs de referencia (ver "Marcas y derechos" en `CLAUDE.md`).
- Repetir fotos o usar fotos sin derechos.

## Antes de dar algo por terminado
- Revisar móvil (375 px) y escritorio.
- Pasar el checklist de `docs/seo-bases.md` en las páginas tocadas.
- `npm run build` sin errores dentro de la carpeta del proyecto.
