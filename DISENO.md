# Sistema de diseño · zona corporativa (araurdambidelus.com)
*v2 · 29 dic 2026 · Aprobado por Ara: las fotos dejan de ir en cajas y pasan a ir recortadas («La mano entra en la página»).*

> **Concepto: Nordic editorial.** La zona de juegos invita a participar. La zona corporativa invita a conocer, leer, explorar y conectar.
> Referencia visual propia: las memorias de cerámica de Ara en la Escuela de Arte de Sevilla (2022-2023).

## 1. Reglas de oro
1. **Nada de la estética Fresca:** ni personajes, pegatinas, contornos gruesos, sombras marcadas, emojis ni degradados decorativos.
2. **La fotografía es el recurso principal.** Fotos reales de Ara, sin alumnos reconocibles. Si falta una imagen, se deja el hueco marcado (`.ph`) y se pide.
3. **No se inventan** proyectos, datos biográficos ni resultados.
4. **Tres idiomas siempre** (ES/SV/EN), con el selector.
5. **Sin cajas ni tarjetas.** Las fotos van recortadas sobre el marfil, y el contenido, en composición editorial.
6. **Las manos son el hilo de la página:** manos que muestran un objeto o hacen algo.

## 2. Color (`:root` en `assets/css/corporativo.css`)
| Token | Valor | Uso |
|---|---|---|
| `--ivory` | #F7F7F3 | Fondo general |
| `--white` | #FFFFFF | Superficies puntuales |
| `--mist` | #E8EEF2 | Separadores finos, fondo de capturas |
| `--ink` | #252B31 | Texto, líneas de 1 px, botones |
| `--grey` | #626C76 | Rótulos, pies de foto, metadatos |
| `--lime` | #e4f21c | **Solo** en el subrayado del titular principal |
| `--fuchsia` | #ff2fa0 | **Solo** en el subrayado de enlaces al pasar el ratón |
| `--cyan` | #33d4f2 | Reservado (sin uso en v1) |

Contraste: el texto antracita sobre marfil cumple WCAG AAA. El gris (4,98:1) cumple AA en textos secundarios. Nada de texto por debajo de 12,8 px, salvo la firma vertical, que es decorativa.

## 3. Tipografía
| Rol | Fuente | Peso | Tamaño |
|---|---|---|---|
| Titular de apertura (h1) | Museo | **100** en escritorio, 300 en móvil | clamp(2.6rem → 5.6rem) |
| Títulos de sección (h2) | Museo | 300 | clamp(2rem → 3.4rem) |
| Subtítulos (h3), tarjetas | Museo | 500 | 1.45rem |
| Rótulos `.label` / `.caps` | Museo | 500 | 0.72–0.8rem, versales espaciadas (0.32em) |
| Navegación, pies de foto | Museo | 300 | 0.82–0.95rem |
| Texto de lectura | Andada Pro | 400 / 600 / cursiva | 17–19 px, interlineado 1.65, máx. 36em |
| Entradilla `.lead` | Andada Pro | 400 | clamp(1.2rem → 1.45rem) |

- **Licencias:** Museo (exljbris): Ara tiene licencia web de los pesos 100 y 900; el 300, el 500 y el 700 son gratuitos y exigen crédito (nota en el CSS y enlace en el pie de página). Andada Pro: SIL OFL 1.1 (`assets/fonts/OFL-andada.txt`).
- Las fuentes se sirven desde la propia web (`/assets/fonts/`), nunca desde Google, por privacidad.

## 4. Retícula y espacio
- 12 columnas, ancho máximo de 1240 px y medianil `--gutter` = clamp(1.25rem → 3.5rem).
- Secciones con aire: padding vertical clamp(4rem → 8.5rem), separadas por espacio. Las líneas de 1 px en tinta se reservan para apoyar las fotos.
- Composición asimétrica: texto en 7 columnas e imagen en 5, o al revés. Orden de la portada: 01 apertura, 02 Perfil, 03 Proyectos, 04 Enfoque, 05 Trayectoria, 06 Contacto. En proyectos, cada uno ocupa su propia fila.
- **Móvil (≤720 px):** se reorganiza, no se encoge. La imagen va primero en la apertura, el menú es plegable, todo en una columna y la firma vertical se oculta.

## 5. Componentes
| Componente | Clase | Notas |
|---|---|---|
| Rótulo de sección | `.label` + `<b>NN</b>` | Línea de 2.25rem + numeración editorial 01, 02… |
| Firma vertical | `.spine` | «ARA URDAMBIDELUS · portfolio», fija a la derecha, solo en escritorio. Tomada de las memorias. |
| Entradilla | `.lead` | Primer párrafo de cada bloque |
| Figura con pie | `figure` + `figcaption` (`<i>` = título de la obra) | Pie en Museo 300 gris |
| Proyecto | `.proj` (+ `.img`, `.meta`, `.n`, `.tag`) | Foto recortada sobre una línea de 1 px, número, categoría, título y una frase. |
| Foto a sangre | `.pintando` | Alumnos coloreando: a todo el ancho entre dos líneas de 1 px, con el papel fundido con el marfil |
| Lista de principios | `.approach ol` | Numeración automática y líneas de 1 px |
| Enlace de texto | `a` | Subrayado de 1 px en tinta → 2 px fucsia al pasar el ratón |
| Enlace «ver más» | `.more` | Museo 500 + flecha →. Toda tarjeta que lleva a una historia acaba en «Leer la historia →» |
| Botón | `.btn` | Borde de 1 px, se invierte al pasar el ratón. Sin sombras. |
| Bloque de contacto | `.contact .links` | Lista con líneas y rótulos en versales |
| Icono de la pestaña | `favicon.ico`, `assets/img/icono-*.png` | «A» en Museo 500, tinta sobre marfil |
| Hueco de imagen | `.ph` | Rayado gris con texto: indica que falta una foto |

## 6. Accesibilidad
- `:focus-visible` con contorno de 2 px en tinta · enlace «Saltar al contenido» · `prefers-reduced-motion` desactiva las transiciones.
- Imágenes decorativas con `alt=""`. Las que aportan información llevan descripción en los tres idiomas.
- Idioma del documento (`lang`) actualizado al cambiar de idioma.
- Idioma al entrar: el elegido antes; si no, el primero del navegador que tengamos (catalán, euskera y gallego → español); si no hay ninguno, inglés.
- Botones de idioma y menú: 44 px de alto de pulsación.

## 7. Fotografía: recorte y tratamiento común
**Composición: «La mano entra en la página»**
1. Ninguna mano se corta en el aire: entra desde una línea fina de 1 px o desde el borde de la página.
2. Recorrido: en la portada el brazo sube desde la izquierda; en el cierre, desde la derecha.
3. Solo fotos reales de Ara. Ni ilustraciones ni imágenes hechas con IA.
4. Se pueden ver manos de alumnos, nunca caras ni nombres.

**Recorte**
1. Siempre desde el original, convirtiendo antes el perfil de color del iPhone a sRGB.
2. Bordes calculados píxel a píxel y color del borde limpio de fondo. Los objetos de contorno recto y las manos se trazan con curvas ajustadas al borde real; el corte entra 1–2 px y el filo toma el color de la propia piel u objeto.
3. Se revisan sobre marfil y sobre magenta **al aumento que permite el móvil** (tamaño real del archivo o mayor), no a tamaño reducido: sin ondas, motas, halos ni restos entre los dedos.

**Luz y color** (`tools/tratamiento_recortes.py`)
1. Blanco de referencia de cada foto llevado a un mismo neutro.
2. Luz e intensidad de color igualadas en las fotos de las manos de Ara. En las de alumnos solo se ajustan la luz y el color general, sin igualar el tono de piel.
3. Negros en antracita, luces contenidas y saturación −6 %. En pantallas y papel solo se neutraliza el blanco.

Salida: WebP con transparencia, `width`, `height` y `--ar` (proporción) en cada `<img>` para que nada salte al cargar.
`tools/tratamiento_fotos.py` queda para fotos rectangulares, como la imagen de compartir.

**Imagen para compartir:** ver el apartado 12.

**Imágenes de la portada**
| Sección | Archivo | Foto |
|---|---|---|
| Apertura | `r-apertura` | Mano con la pieza de gres y el helecho |
| Perfil | `r-origen` | Mano con el dibujo de 1981 |
| ¡A jugar! | `r-movil` | Mano jugando en el móvil |
| Pensar con las manos (banquete) | `r-pintando` | Alumnos coloreando la mesa dibujada |
| Pensar con las manos (plato) | `r-ceramica` | Plato partido |
| 100 días, 100 collages | `r-cuaderno` | «Squeeze the day» |
| Enfoque | `r-letras` | Manos con fichas de letras |
| Contacto | `r-planta` | Mano con la suculenta (reflejada) |

## 8. Páginas previstas (pendientes de acordar con Ara)
Perfil · Enfoque pedagógico · Proyectos (¡A jugar!, Creative Arts & Inquiry, Material Exploration, 100 días/100 collages) · Diseño de experiencias de aprendizaje · Recursos y publicaciones (no se publica mientras esté vacía) · Contacto.
Material reservado para esas páginas: la foto del abuelo de Ara y sus amigos sobre las rocas (inspiración cerámica), las memorias de la Escuela de Arte y el tatuaje de la amapola.

## 9. Páginas de caso (`/proyectos/…`)
- Primera página: `/proyectos/a-jugar/`, «Las ganas llegan después». Comparte cabecera, pie, idiomas y `corporativo.css` con la portada; lo propio está en `caso.css`.
- Estructura: título y foto · ficha breve al lado · relato en primera persona con frases destacadas · capturas reales por idioma · cómo se hizo (con IA).
- Las historias se enlazan en círculo: ¡A jugar! → manos → lectura → ¡A jugar!. En los textos, sin fechas relativas («este otoño», «este curso»), que envejecen.
- Los textos son de Ara. No añadir resultados que no se hayan medido: se dice «observado en el aula».
- Excepción a «sin personajes»: el dibujo original de Elliot (`caso-dibujo.webp`), solo en línea antracita, porque es un documento de la historia. Autorizado por él y su familia. Lleva siempre su crédito.

## 10. Trayectoria (sección 05, después de Enfoque)
- Etapas en lista con líneas finas, sin nombres de escuelas ni empresas. Los números 01–06 son solo de las secciones; ni las tarjetas de proyecto ni los principios de Enfoque llevan número.
- No se cuelga el CV en PDF (caduca pronto): el detalle está en LinkedIn y el CV se envía con cada oferta.

## 11. Caso de lectura (`/proyectos/lectura/`)
- «Un colegio que aprendió a contar historias». Tres imágenes, no más: `r-jacaranda-lila` (cuelga del borde superior derecho; color del original, sin subir la saturación), `r-libros` y `r-torres-entra` (niño en movimiento; encuadre de Ara: entra por la izquierda y corta bajo el pantalón). Las figuras cortadas por abajo se apoyan siempre en una línea fina.
- Créditos obligatorios: Atelier (taller) y Guridi («Pasen y vean»).
- En la foto de las torres, el niño sale desenfocado por el movimiento y con permiso. Los nombres de niños escritos en las cajas se borran. No usar las fotos del archivo en las que se ven caras de otros niños.
- Los recortes se revisan ampliados al 200–300 %, sobre el fondo marfil y sobre un color oscuro, antes de publicar.

## 12. Imagen para compartir
- Una por página e idioma (1200×630): `assets/img/compartir/NOMBRE-IDIOMA.jpg`. Se hacen con `tools/compartir.py`: nombre arriba, título en Museo 300, categoría abajo y la foto que abre esa página, entrando desde un borde.
- La dirección sin idioma se comparte con la versión inglesa.
- Si cambia una ya difundida, darle un nombre nuevo: WhatsApp y LinkedIn guardan la anterior. `compartir-movil.jpg` y `compartir-empezar.jpg` se conservan para los enlaces ya compartidos.

## 13. Página «Pensar con las manos» (`/proyectos/manos/`)
- Une arte y cerámica. En la portada tiene una sola tarjeta (`.p-manos`) con el mismo título: banquete a sangre, plato partido y texto.
- Hilo: la taza. Empieza y acaba en el aula; la cerámica explica por qué se suelta el plan.
- Ningún alumno se describe ni se identifica: se habla de cómo se entra en la clase, no de cómo es el niño.
- `r-tazas-2.webp`: cuatro pares de manos a todo el ancho (`.c-tazas`); los brazos entran desde los bordes de la página. Se borró el texto de una pulsera por privacidad.
- Cierre: «La taza se queda en el estante. Lo aprendido se queda en las manos.»

## 14. Una dirección por idioma
- Se edita solo `site/` (fuente única, con los tres idiomas en los diccionarios `T` y `ALT`). Al publicar, `tools/idiomas.mjs` genera `/es/…`, `/sv/…` y `/en/…` con el texto ya fijo, y `sitemap.xml`. No se guardan en el repositorio ni se editan a mano.
- La dirección sin idioma (`/`, `/proyectos/…`) lleva a cada visitante al suyo: `?lang=`, el elegido antes, el del navegador o inglés. Los enlaces antiguos siguen valiendo.
- Los títulos salen de cada página. Las descripciones para Google, el título y el texto al compartir están en `PAGINAS`, dentro de `tools/idiomas.mjs`. También salen de ahí los datos para buscadores (Schema.org: quién es Ara, cada caso y ¡A jugar! como recurso gratuito A1–A2).
- Si falta una traducción, la publicación se detiene y queda en línea la versión anterior.
- Página nueva (un caso o un artículo): 1) copiar una carpeta de `site/proyectos/`; 2) añadirla a `PAGINAS` con sus tres descripciones, la fecha y el nombre de la foto; 3) añadir su tarjeta en `tools/compartir.py` y ejecutarlo; 4) enlazarla desde la portada y desde una historia relacionada. Si falta un texto o una imagen, la publicación se detiene.
- El año del pie lo escribe el generador en cada publicación diaria.
- `/ajugar/` y `/ajugar/sobre/` llevan como dirección principal la de esta web, porque el mismo contenido está también en la web de clase.

## 15. Página de error (`404.html`)
- El plato partido y una frase con la idea de la web: equivocarse y volver a empezar. Lleva al inicio, a los proyectos y a ¡A jugar!. No aparece en Google.

## 16. Línea temporal (en `/proyectos/a-jugar/`)
- «Así ha ido creciendo»: una idea por fecha, centrada en el español; el inglés aparece solo como origen, porque la web de hoy es sobre todo de español. Va después del cierre de la historia y antes del apartado de la IA (`.c-linea`).
- Pareja antes / ahora (`.c-antes`), también en dos columnas en el móvil. La portada antigua sale del historial de `ara-na/juegos` (versión d7de079) y no se retoca.
- La cronología no lleva resultados ni dice de qué aula eran los primeros alumnos. El único dato de uso está en la ficha («Alcance»: de un grupo piloto a siete, enero de 2027), confirmado por Ara. Lleva fecha: si cambia el número, se cambia también el mes.

## 17. Página «100 días, 100 collages» (`/proyectos/collages/`) · aprobada por Ara el 1 ene 2027
- Selección de Ara: «Hold fast», «Xixón», «Outsider», «Sierra Alta», «Coffee roasters» y los mejillones. Seis cuadernos recortados con las reglas del apartado 7 (`r-collage-*.webp`). Uno abre la página, dos parejas en el centro (`.pareja`: dos cuadernos sueltos, sin línea) y otro acompaña al cierre.
- Cada brazo entra desde el borde de la página (`.izq`, `.der`) o cuelga de la línea (`.cuelga`). En el móvil, el cuaderno suelto va primero y la mano queda siempre apoyada en su línea.
- Animación (`assets/video/collage.mp4` y `.webm`): vídeo de Ara, foto a foto. Cuaderno y piezas recortados sobre marfil, sin mesa; se ha quitado un fotograma deformado. Se mueve solo cuando está a la vista, con botón para pausar, y no arranca si la persona ha pedido menos movimiento.
- Las descripciones cuentan solo lo que se ve en cada collage.
- Texto (2 ene 2027): el porqué en palabras de Ara: el horno que falta, los cinco minutos del aula de arte y la regla de las tres piezas. Corto a propósito.
- «Aquella primera pieza» (`r-collage-primera.webp`): sacada de un vídeo de Ara, enderezada y girada a su posición (apaisada, faro de pie), sin retocar el collage. Las páginas escritas a mano de sus cuadernos son privadas: nunca se publican.
- Serie de tres (`r-collage-tres-1`, `-2`, `-3`, `.c-tres`): los collages quedan directamente sobre el marfil, sin la página del cuaderno. Misma escala (un ancho de página = un ancho de columna) y misma base. En el móvil, la tercera va debajo y más grande. La luz se iguala con `tools/collage_sobre_marfil.py`; del collage no se toca nada.
- Es un cuaderno personal, no un caso de aula: la etiqueta dice «Práctica diaria · Cuaderno personal», no lleva «Reto» y va la última entre los proyectos.

## 18. Voz (revisión editorial del 2 ene 2027)
- Idea que une la web: Ara ayuda a empezar. Titular: «Diseño maneras de empezar» · «Jag designar sätt att komma i gång» · «I design ways to begin».
- Primero la escena, después la idea. En la portada, cada texto se entiende sin haber leído las historias; los ejemplos viven en ellas.
- Un texto publicado solo se cambia si corrige un dato, añade información que falta o quita una repetición. En caso de empate, se queda el de Ara.
- Lo no medido se presenta como «observado en el aula». Los términos especializados se explican la primera vez.
- Se evita: generar aprendizaje, apasionarse, innovar, transformar, reconectar.
- Nombres fijos: Fresca es «la mascota» (maskoten, mascot); el botón de contacto es «Escríbeme» (Skriv till mig, Write to me); «La colina de Puck».
- En el móvil, el pie de la foto de apertura va debajo de la línea.

## 19. Posicionamiento (auditoría del 2 ene 2027)
- La especialidad se lee antes que nada: el rótulo de la apertura dice «Diseño de experiencias de aprendizaje» · «Learning Experience Design» · «Learning experience design». En sueco se deja en inglés porque así lo escriben las ofertas de trabajo en Suecia; la entradilla lo explica con «designer av lärupplevelser».
- Términos fijos: recursos digitales · digitala lärresurser · digital learning resources. Arte: «PYP (IB)», nunca solo «Bachillerato Internacional», que en español suena a bachillerato.
- Contacto: lista `.abierta` con lo que Ara acepta (colaboraciones, diseño de aprendizaje, recursos digitales, consultoría). Las oportunidades de empleo no se mencionan: decisión de Ara, 2 ene 2027. Cada línea describe a quien escribe, no un servicio.
- Caso ¡A jugar!: «Lo que vi y lo que decidí» (`.c-decide`) une cada observación del aula con una decisión de diseño. Solo observaciones de Ara y decisiones que se pueden comprobar en los juegos.
- Botón «Entrar en ¡A jugar!» arriba y al final del caso.
