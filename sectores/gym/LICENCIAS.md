# Licencias

Qué usa la plantilla, con qué licencia y qué falta por confirmar. Comprobado en las fuentes oficiales el **22 de diciembre de 2026**.
Es un resumen práctico, no asesoramiento legal: manda siempre el texto original.

## Fuentes

Las cuatro tienen la **SIL Open Font License 1.1**, que permite usarlas en webs comerciales, incluirlas y redistribuirlas junto a otro producto. No se pueden vender sueltas y, si las redistribuyes, hay que incluir su licencia.

| Fuente | Autoría que consta en la licencia | Texto oficial |
|---|---|---|
| Anton | The Anton Project Authors (2020) | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt) |
| Archivo | The Archivo Project Authors (2020) | [OFL.txt](https://github.com/Omnibus-Type/Archivo/blob/master/OFL.txt) |
| Inter Tight | The Inter Project Authors (2022) | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/intertight/OFL.txt) |
| Space Mono | The Space Mono Project Authors (2016) | [OFL.txt](https://github.com/google/fonts/blob/main/ofl/spacemono/OFL.txt) |

Se instalan con los paquetes de Fontsource (versión 5.3.0), que incluyen el archivo de licencia.

## Programas

| Paquete | Versión | Licencia |
|---|---|---|
| Astro | 5.18.2 | [MIT](https://github.com/withastro/astro/blob/main/LICENSE) |
| @astrojs/sitemap | 3.7.6 | MIT (archivo LICENSE del paquete) |
| sharp (lo usa Astro para las fotos) | 0.34.5 | Apache-2.0 (archivo LICENSE del paquete) |
| GSAP, con ScrollTrigger y SplitText | 3.15.1 | [Standard «no charge»](https://gsap.com/community/standard-license/), propia de Webflow |

### GSAP

- **Confirmado:** se puede usar gratis en webs comerciales, incluidos ScrollTrigger y SplitText. No se puede usar en herramientas para crear animaciones sin código que compitan con Webflow, ni quitar sus avisos de autoría.
- **⚠ Pendiente:** la licencia habla de «usar, reproducir, mostrar e implementar» GSAP en webs, pero no menciona las **plantillas que se venden**. Hay que preguntarlo a GSAP por escrito antes de poner la plantilla a la venta.
- La plantilla no lleva copia de GSAP: quien la compra la descarga con `npm install`. No incluyas `node_modules/` ni `dist/` en el paquete que vendas.

## Fotos

Las 25 fotos de `src/assets/brava/` se generaron con inteligencia artificial en **Higgsfield** (consta en el historial del proyecto, 20 de noviembre de 2026). `public/og-brava.jpg` está hecha con la foto del hero.

- **Confirmado** en sus [condiciones de uso](https://higgsfield.ai/terms-of-use-agreement) (apartado 4.4, versión del 16 de diciembre de 2026): Higgsfield no reclama la propiedad de las imágenes ni limita su uso comercial, y los derechos se pueden ceder o sublicenciar a clientes y a terceros.
- **Obligaciones:** no presentarlas como hechas por personas, avisar de que son artificiales cuando la ley lo exija y no quitar las marcas de origen que lleven.
- **Límite:** Higgsfield no garantiza que sean únicas; otra persona podría obtener una imagen parecida.
- **⚠ Pendiente:** confirmar que las imágenes de referencia que se subieran para generarlas eran propias o tenían licencia, y si las condiciones vigentes el día en que se generaron decían lo mismo.
- **⚠ Pendiente:** decidir si las fotos se incluyen en la venta o solo sirven de muestra.

Las personas de las fotos no existen: no las uses como equipo ni como clientas reales de un negocio.

## Por confirmar

- **⚠ Iconos** (`src/components/Icon.astro`): no consta de dónde salen los dibujos. Hay que confirmar su origen o cambiarlos por un juego con licencia conocida.
- **⚠ Logotipos de WhatsApp, Instagram, Facebook y TikTok:** son marcas de sus dueños. Falta revisar las normas de uso de cada una.
- **⚠ `public/favicon.svg` y `public/og-default.jpg`:** no consta su origen.
- **⚠ Licencia de la propia plantilla:** falta decidir qué puede hacer quien la compra (en cuántas webs usarla, si puede revenderla, qué soporte incluye). Hasta entonces no hay permiso de uso escrito.
