# Registro de cambios

Los cambios importantes de la plantilla, del más nuevo al más antiguo.
Los números siguen el [versionado semántico](https://semver.org/lang/es/): el primero sube si al actualizar hay que rehacer algo, el segundo cuando hay novedades y el tercero cuando solo hay arreglos.

## 0.9.0 · 22 de diciembre de 2026

Primera versión preparada como plantilla. Pasará a 1.0.0 cuando se cierren los pendientes de [`LICENCIAS.md`](LICENCIAS.md).

### Añadido
- Página `/componentes` con cada pieza suelta. No aparece en Google ni en el mapa del sitio.
- `src/data/textos.ts` y `src/data/estudio.ts`: los textos y las fotos que estaban escritos dentro de los componentes.
- `district` (barrio) en `site.ts`.
- README de instalación y edición, `LICENCIAS.md` y este registro.

### Cambiado
- Todos los colores y degradados salen del tema. La marca en puntos del pie toma de él su fuente y sus colores.
- El tema `neutro.css` ya define todas las variables, así que sirve de base para otra marca.
- El bloque de clases con calor desaparece si su lista está vacía.
- El horario admite cualquier número de días y, si hoy no hay clases, empieza en el primero.

El aspecto de la portada no cambia.

## 0.1.0 · 8 de diciembre de 2026

- Web completa del concepto Brava Club: todas las secciones, animaciones, pantalla de carga y revisión de SEO y accesibilidad.
