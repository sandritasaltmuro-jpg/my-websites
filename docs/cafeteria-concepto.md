# Concepto cafetería · 3 propuestas para elegir

Kit cafetería (`sectores/cafeteria/`), issue #6 · 22 dic 2026.
**Estado: pendiente de que Sandra elija una propuesta en los comentarios del pull request.** No se maqueta nada hasta entonces.

Sea cual sea la elegida: proyecto conceptual, `noindex: true` y etiqueta visible "Proyecto conceptual · no es un negocio real".
Nombres, precios, horarios, direcciones y teléfonos son ficticios.

## Resumen

| | A · Primer Hervor | B · Casa Perola | C · Doña Merienda |
|---|---|---|---|
| **Qué es** | Café de especialidad y desayunos | Casa de comidas con menú del día | Cafetería de tartas y meriendas |
| **Barrio** | Delicias | Lavapiés | Ibiza (Retiro) |
| **Público** | Gente del barrio que desayuna fuera o trabaja en remoto | Quien come fuera entre semana y grupos de fin de semana | Familias, grupos de amigas y quien encarga una tarta |
| **Acción principal** | Ver la carta y llegar | Reservar mesa por WhatsApp | Encargar una tarta por WhatsApp |
| **Color** | Azul cobalto y mantequilla | Verde azulejo y rosa | Amarillo yema y chocolate |
| **Carácter** | Gráfico, limpio, preciso | Cálido, de toda la vida puesto al día | Alegre, retro, goloso |
| **Cliente real al que ayuda a vender** | Cafeterías nuevas y tostadores | Bares y restaurantes de barrio | Pastelerías, obradores y cafeterías familiares |

### Recomendación: C · Doña Merienda
1. **El WhatsApp tiene un motivo claro.** Un encargo necesita fecha, sabor y número de personas: es una conversación. En una cafetería normal casi nadie escribe antes de ir.
2. **Es la más fácil de explicar a un cliente:** la web no solo enseña el local, también trae encargos.
3. **Se distingue de un vistazo** de Brava (rojo, deportivo) y de Glossy (lila, cosmética).

Su riesgo es que lo retro acabe pareciendo infantil. Se evita con pocos colores por pantalla, fotos reales de producto y nada de dibujos.
Si prefieres orientar el kit a **restaurantes**, la mejor es la B. La A es la más elegante, pero su acción principal es la más floja para vender.

---

## Estructura común

Una sola página. En el móvil, quien busca un sitio para comer quiere saber cuatro cosas: **qué hay, cuánto cuesta, si está abierto y dónde está**. Todo eso debe encontrarse sin buscar.

| Sección | Qué resuelve | Notas de uso |
|---|---|---|
| **Cabecera** | Orientarse | Logo, Carta, Horario, Cómo llegar. En móvil, menú desplegable |
| **Hero** | Qué es y dónde | H1 con la palabra clave, una foto, un botón principal y un enlace a la carta. Debajo, el horario |
| **Carta** | Qué hay y cuánto cuesta | **Texto en la página, nunca un PDF ni una imagen.** Categorías con enlaces que saltan a cada una. Precio siempre visible |
| **Destacado** | El motivo para elegir este sitio | Cambia en cada propuesta |
| **El local** | Cómo es por dentro | 3 fotos con una frase cada una. Terraza, accesibilidad, carritos y perros, si procede |
| **Horario** | Si está abierto | Tabla con todos los días, también los cerrados |
| **Cómo llegar** | Dónde está | Dirección y metro en texto. El mapa se carga solo al pulsar "Ver mapa" (velocidad y RGPD) |
| **Preguntas frecuentes** | Dudas antes de ir | 4 o 5, visibles, con `FAQPage` |
| **Pie** | Contacto | Dirección, teléfono, email, WhatsApp, redes, legales y etiqueta de proyecto conceptual |

### Reglas para el móvil (375 px)
- Barra inferior fija con **dos acciones como máximo**: la principal de cada propuesta y "Cómo llegar". Aparece al pasar el hero, no tapa el pie y respeta la zona segura del teléfono.
- Carta en una columna: nombre y precio en la misma línea, descripción debajo. Sin carruseles ni pestañas que escondan platos.
- Enlaces y botones de al menos 44 px. Texto de 16 px o más.
- "Abierto ahora" solo se muestra si se calcula con la hora de Madrid. Si el JavaScript falla, queda el horario completo.

### Alérgenos
Un cliente real tiene que informar de los alérgenos. La carta los lleva **escritos con palabras** ("Contiene gluten, huevo y lácteos"), no solo con iconos. Los de un negocio real los confirma siempre su dueño.

### WhatsApp
- Verde fijo `#0E7A41` con texto blanco (5,4:1), como en el resto de los kits.
- El mensaje ya va escrito y pide justo los datos necesarios. Al lado, siempre el teléfono en texto.
- Brava no lleva llamadas a la acción por ahora. Aquí se incluyen porque la issue pide contacto por WhatsApp.

---

## A · Primer Hervor

**Café de especialidad y desayunos en Delicias.** Idea de marca: el momento en que el agua rompe a hervir y empieza el día. Preciso con el café, sencillo con las personas.

- **Público:** 25–45 años, gente del barrio que desayuna fuera, compra café en grano o trabaja un rato con el portátil.
- **Tono:** tuteo, frases cortas, sin jerga cafetera. "Sabe a chocolate y naranja" antes que "notas de cata".
- **Datos ficticios:** a tres minutos del metro de Delicias (línea 3). Lunes a viernes 8:00–18:00, sábados y domingos 9:00–15:00.

### Color (contraste medido)
| Color | Uso | Contraste |
|---|---|---|
| Blanco frío `#F4F6F8` | Fondo general | — |
| Cobalto `#1B39B7` | Bloques grandes, enlaces, titulares | 8,3:1 sobre blanco frío · con texto blanco 9,0:1 |
| Tinta `#101B4D` | Texto | 15,0:1 sobre blanco frío |
| Gris azulado `#4A5578` | Texto secundario | 6,7:1 sobre blanco frío |
| Mantequilla `#FFE27A` | Destacados | Tinta encima 12,7:1 · sobre cobalto 7,0:1 |

No usar: mantequilla como texto sobre blanco (1,1:1) ni gris azulado sobre cobalto (1,2:1).

### Tipografía (libres, licencia OFL, en `@fontsource`)
- Titulares: **Bricolage Grotesque**. Cuerpo: **Instrument Sans**. Precios y datos de cada café: **DM Mono**.

### Fotos
Luz de mañana, dura y lateral, con sombras marcadas. Vistas desde arriba, vapor, vidrio y metal. Fondos lisos blancos o azules. Manos, no caras.

### Animación
- Una línea fina sube como un termómetro a medida que se baja por "Del grano a la taza", hasta 93 °C.
- Los titulares entran línea a línea (`data-reveal="lines"`).
- Con "reducir movimiento", la línea aparece completa y quieta.

### Orden y textos
1. **Hero.** H1: **Cafetería de especialidad en Delicias**. Titular: **El día empieza cuando hierve el agua.** Entradilla: *Café recién molido, tostadas de pan de masa madre y una mesa tranquila junto al metro de Delicias.* Botón: `Mira la carta`. Enlace: `Cómo llegar`.
2. **Carta: "Para empezar bien".**
   - Café: Espresso 1,90 € · Café con leche 2,40 € · Flat white 3,20 € · Café de filtro 3,80 €
   - Desayunos: Tostada con tomate y aceite 3,20 € · Tostada de aguacate y huevo 7,50 € · Yogur con granola de la casa 5,50 €
   - Dulces: Cruasán de mantequilla 2,50 € · Bizcocho de limón 3,50 €
3. **Destacado: "Del grano a la taza".** *Cambiamos de café cada mes. Te contamos de dónde viene, a qué sabe y cómo prepararlo en casa.* Bolsa de 250 g, 13 €. Botón: `Pregunta por el café de este mes` (WhatsApp).
4. **El local: "Quédate un rato".** *Hay wifi, enchufes y una mesa larga para trabajar. Los fines de semana la dejamos libre de portátiles.*
5. **Horario** · 6. **Cómo llegar**
7. **Preguntas:** ¿Puedo trabajar con el portátil? · ¿Tenéis bebidas vegetales? · ¿Vendéis café para casa? · ¿Puedo ir con mi perro?
8. **Pie.** Barra móvil: `Mira la carta` · `Cómo llegar`.

### SEO
- Palabra clave: **cafetería de especialidad en Delicias**. Secundarias: café de especialidad Arganzuela, desayunos en Delicias, café en grano Madrid.
- Title: `Cafetería de especialidad en Delicias | Primer Hervor`
- Description: `Café de especialidad, tostadas y dulces caseros junto al metro de Delicias, en Madrid. Desayuna con calma o llévate café para casa. Mira la carta.`
- Tipo schema.org: `CafeOrCoffeeShop`.

**A favor:** la más limpia y rápida de maquetar. **En contra:** el café de especialidad es un estilo muy visto, y el WhatsApp aporta poco.

---

## B · Casa Perola

**Casa de comidas con menú del día en Lavapiés.** Idea de marca: la perola que se pone temprano y se comparte al mediodía. Cocina de siempre en un sitio luminoso, sin nostalgia de cartón piedra.

- **Público:** quien trabaja cerca y come de menú; parejas y grupos el fin de semana.
- **Tono:** tuteo, hospitalario, con algo de guasa. Nada de "experiencia gastronómica".
- **Datos ficticios:** a dos minutos del metro de Lavapiés (línea 3). Martes a domingo 13:00–16:30, viernes y sábados también 20:30–23:30. Lunes cerrado.

### Color (contraste medido)
| Color | Uso | Contraste |
|---|---|---|
| Menta azulejo `#E3EFE6` | Fondo general | — |
| Verde botella `#0F4A3A` | Bloques grandes y titulares | 8,6:1 sobre menta · con texto blanco 10,1:1 |
| Verde noche `#0B2B23` | Texto | 12,8:1 sobre menta |
| Verde salvia `#456157` | Texto secundario | 5,7:1 sobre menta |
| Rosa jamón `#F3A6B5` | Destacados | Verde noche encima 7,8:1 · sobre verde botella 5,3:1 |

No usar: rosa como texto sobre menta (1,6:1). El botón verde de WhatsApp, sobre fondo menta o blanco y nunca sobre verde botella, donde se perdería.

### Tipografía (libres, licencia OFL, en `@fontsource`)
- Titulares: **Young Serif**. Cuerpo, carta y precios: **Figtree**.

### Fotos
Mesa puesta con luz de mediodía: azulejo verde, mantel blanco, cazuelas y pan partido. Platos a medio comer, manos sirviendo. Encuadre cercano, sin humo ni fondos negros.

### Animación
- Una cuadrícula de azulejos descubre la foto del hero pieza a pieza, una sola vez y en menos de 1,2 s.
- El menú del día entra plato a plato, como si alguien lo escribiera en la pizarra.
- Con "reducir movimiento", todo aparece ya colocado.

### Orden y textos
1. **Hero.** H1: **Casa de comidas en Lavapiés**. Titular: **Hay cuchara. Hay sitio. Ven con hambre.** Entradilla: *Guisos, verduras de temporada y postres caseros. De martes a viernes, menú del día por 15,50 €.* Botón: `Reserva tu mesa`. Enlace: `Mira el menú del día`.
2. **Destacado: "Hoy hay esto".** Va antes que la carta porque es lo que más se consulta.
   - Primeros: Lentejas con verduras · Ensalada de tomate y ventresca
   - Segundos: Albóndigas en salsa · Merluza al horno
   - Postre: Arroz con leche · Fruta de temporada
   - *Incluye pan, bebida y postre o café. 15,50 €.*
3. **Carta: "Para compartir o para ti".** Croquetas de cocido 9,50 € · Tortilla jugosa 8,50 € · Arroz del domingo 16 € por persona · Carrillera al vino 17 € · Pisto con huevo 12 € · Torrija 6 €
4. **El local: "Pasa, que hay mesa".** *Veintiocho sitios, una barra y una mesa grande para celebrar.*
5. **Reservas y grupos.** *Dinos qué día venís, a qué hora y cuántos sois. Te confirmamos la mesa por WhatsApp.* Botón: `Reserva tu mesa`.
6. **Horario** · 7. **Cómo llegar**
8. **Preguntas:** ¿Hace falta reservar? · ¿Hay menú del día el fin de semana? · ¿Tenéis platos vegetarianos o sin gluten? · ¿Podemos ir en grupo? · ¿Hay tronas?
9. **Pie.** Barra móvil: `Reserva tu mesa` · `Cómo llegar`.

Mensaje de WhatsApp: *Hola, quiero reservar mesa. Día: … Hora: … Personas: …*

### SEO
- Palabra clave: **casa de comidas en Lavapiés**. Secundarias: menú del día Lavapiés, restaurante de cuchara Madrid, comida casera Lavapiés.
- Title: `Casa de comidas y menú del día en Lavapiés | Casa Perola`
- Description: `Guisos, platos de temporada y menú del día en Lavapiés, a dos minutos del metro. Cocina casera para comer entre semana o en grupo. Reserva tu mesa.`
- Tipo schema.org: `Restaurant`.

**A favor:** sirve para muchos bares y restaurantes. **En contra:** el menú cambia a diario; con un cliente real hay que decidir quién lo actualiza (podría entrar en el mantenimiento mensual).

---

## C · Doña Merienda (recomendada)

**Cafetería de tartas y meriendas junto al Retiro.** Idea de marca: devolver a la merienda la importancia que tiene. Un sitio alegre, con vitrina, donde las tartas se comen allí o se encargan para casa.

- **Público:** familias que salen del parque, grupos de amigas y quien necesita una tarta de cumpleaños.
- **Tono:** tuteo, cariñoso y con humor, sin diminutivos empalagosos.
- **Datos ficticios:** a tres minutos del metro de Ibiza (línea 9). Miércoles a viernes 12:00–20:30, sábados y domingos 10:00–20:30. Lunes y martes cerrado.

### Color (contraste medido)
| Color | Uso | Contraste |
|---|---|---|
| Amarillo yema `#FFD65C` | Hero y bloques grandes | — |
| Vainilla `#FFF6D6` | Fondo de la carta y de los textos largos | — |
| Chocolate `#3A1D12` | Texto y titulares | 11,0:1 sobre yema · 14,2:1 sobre vainilla |
| Cacao `#6B4636` | Texto secundario | 5,8:1 sobre yema · 7,5:1 sobre vainilla |
| Celeste caja `#A8D8EA` | Bloque de encargos | Chocolate encima 10,0:1 |
| Azul lazo `#1F5F7A` | Enlaces y foco | 6,5:1 sobre vainilla · 5,0:1 sobre yema |

No usar: texto blanco sobre yema (1,3:1) ni yema como texto sobre vainilla (1,2:1). Azul lazo sobre celeste se queda en 4,5:1 justo: ahí, mejor chocolate.

### Tipografía (libres, licencia OFL, en `@fontsource`)
- Titulares: **Caprasimo**, redonda y de aire setentero; solo en tamaños grandes. Cuerpo, carta y precios: **Nunito Sans**.

### Fotos
Tartas de frente, a la altura de la mesa, con flash suave y fondo liso amarillo o celeste. Migas, cortes imperfectos y platos vintage. Sin caras de niños reconocibles.

### Animación
- La tarta del hero se separa en porciones al bajar por la página. Se hace con recortes de una foto, sin 3D.
- Los sabores de "Encarga tu tarta" cambian la foto con un barrido corto.
- Con "reducir movimiento", la tarta queda entera y las fotos cambian sin barrido.

### Orden y textos
1. **Hero.** H1: **Cafetería junto al Retiro con tartas caseras**. Titular: **La merienda es sagrada.** Entradilla: *Tartas hechas cada mañana, chocolate espeso y mesas para quedarse hablando. A tres minutos del metro de Ibiza.* Botón: `Encarga tu tarta`. Enlace: `Mira la carta`.
2. **Carta: "¿Qué te pongo?"**
   - Tartas (porción): Zanahoria 5,20 € · Queso al horno 5,50 € · Chocolate y naranja 5,50 € · Manzana 4,90 €
   - Para mojar: Chocolate a la taza 3,90 € · Churros (6) 3,50 € · Bizcocho del día 3,20 €
   - Salado: Sándwich mixto 5,50 € · Medianoche de jamón y queso 3,80 €
   - Bebidas: Café con leche 2,30 € · Infusión 2,50 € · Limonada de la casa 3,80 €
3. **Destacado: "Encarga tu tarta".** Tres pasos: *1. Elige sabor y tamaño. 2. Escríbenos con 48 horas de antelación. 3. Recógela lista para soplar las velas.*
   - Tamaños: 8 porciones 34 € · 12 porciones 46 €. Botón: `Encarga tu tarta`.
4. **El local: "Sitio para todos".** *Caben los carritos, hay tronas y nadie te mira mal si se cae el chocolate.*
5. **Meriendas en grupo.** *¿Cumpleaños o reencuentro? Preparamos la mesa a partir de 6 personas, desde 11 € cada una.* Botón: `Organiza tu merienda` (WhatsApp).
6. **Horario** · 7. **Cómo llegar**
8. **Preguntas:** ¿Con cuánta antelación encargo una tarta? · ¿Puedo poner un mensaje en la tarta? · ¿Tenéis opciones sin gluten o sin lactosa? · ¿Se puede ir con carrito? · ¿Celebráis cumpleaños?
9. **Pie.** Barra móvil: `Encarga tu tarta` · `Cómo llegar`.

Mensaje de WhatsApp: *Hola, quiero encargar una tarta. Sabor: … Porciones: … Día de recogida: …*

### SEO
- Palabra clave: **cafetería junto al Retiro**. Secundarias: tartas por encargo Madrid, tartas caseras Retiro, merendar en Madrid, chocolate con churros Retiro.
- Title: `Cafetería junto al Retiro y tartas caseras | Doña Merienda`
- Description: `Tartas caseras, chocolate a la taza y meriendas junto al Retiro, en Madrid. Ven a merendar o encarga tu tarta por WhatsApp con 48 horas de antelación.`
- Tipo schema.org: `CafeOrCoffeeShop`.

**A favor:** acción clara, personalidad fuerte y muchas fotos de producto. **En contra:** depende de tener fotos muy buenas de las tartas.

---

## Referencias de Land-book

**Ojo: no he podido ver los diseños.** Land-book bloquea la consulta automática. Estas fichas salen de un buscador y solo tomo la idea que se deduce de su descripción, no de la imagen. Conviene que Sandra las abra en su navegador antes de decidir el aspecto.

| Ficha | Idea que se toma | Dónde |
|---|---|---|
| [Munch, plantilla de restaurante](https://land-book.com/websites/102882-munch-restaurant-template-next-js-and-astro) | Un kit de restaurante en Astro se puede vender como plantilla | Todo el kit |
| [Marlund, plantilla de restaurante y café](https://land-book.com/websites/90081-marlund-a-premium-restaurant-template-for-modern-dining) | La página se ordena para llevar a la reserva | B |
| [Galería "big type"](https://land-book.com/?style=big-type) | Titulares muy grandes como recurso principal | A y C |

De ninguna se copian textos, fotos, logotipos ni código. Las paletas, los nombres y las ideas de animación son propios.

## Fotos: qué hará falta
Entre 12 y 16, propias, generadas o con licencia: hero (1–2), carta (4–6), destacado (3), local (3) e imagen para compartir (1). La lista numerada se escribe cuando haya propuesta elegida.

## Avisos
- **Nombres:** en una búsqueda rápida en internet no aparece ningún local con estos tres nombres exactos. No es una comprobación de marca: con un cliente real hay que mirar el registro. "Doña Merienda" se parece a La Merendona, una cafetería que existe en Madrid.
- **Reseñas:** no se inventan.

## Qué tiene que decidir Sandra
1. **¿Qué propuesta?** A, B o C. Se pueden mezclar piezas ("la C con los colores de la A"); en ese caso se vuelve a medir el contraste.
2. **¿Te convence el nombre?**
3. **¿De dónde salen las fotos?** Propias, generadas o de banco con licencia.
