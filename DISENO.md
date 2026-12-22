# Sistema de diseño · zona corporativa (araurdambidelus.com)
*v1 · 15 dic 2026 · Aprobado por Ara (propuesta de inicio v3).*

> **Concepto: Nordic editorial.** La zona de juegos invita a participar. La zona corporativa invita a conocer, leer, explorar y conectar.
> Referencia visual propia: las memorias de cerámica de Ara en la Escuela de Arte de Sevilla (2022-2023).

## 1. Reglas de oro
1. **Nada de la estética Fresca:** ni personajes, pegatinas, contornos gruesos, sombras marcadas, emojis ni degradados decorativos.
2. **La fotografía es el recurso principal.** Fotos reales de Ara, sin alumnos reconocibles. Si falta una imagen, se deja el hueco marcado (`.ph`) y se pide.
3. **No se inventan** proyectos, datos biográficos ni resultados.
4. **Tres idiomas siempre** (ES/SV/EN), con el selector.
5. **Las tarjetas solo se usan para proyectos.** El resto del contenido va en composición editorial.

## 2. Color (`:root` en `assets/css/corporativo.css`)
| Token | Valor | Uso |
|---|---|---|
| `--ivory` | #F7F7F3 | Fondo general |
| `--white` | #FFFFFF | Superficies puntuales |
| `--mist` | #E8EEF2 | Separadores finos, fondo de capturas |
| `--ink` | #252B31 | Texto, líneas de 1 px, botones |
| `--grey` | #69737D | Rótulos, pies de foto, metadatos |
| `--lime` | #e4f21c | **Solo** en el subrayado del titular principal |
| `--fuchsia` | #ff2fa0 | **Solo** en el subrayado de enlaces al pasar el ratón |
| `--cyan` | #33d4f2 | Reservado (sin uso en v1) |

Contraste: el texto antracita sobre marfil cumple WCAG AAA. El gris se usa solo para textos secundarios de 13 px o más (AA).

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
- Secciones con aire: padding vertical clamp(4rem → 8.5rem), separadas por una línea de 1 px en `--mist`.
- Composición asimétrica: texto en 7 columnas e imagen en 5, o al revés. La retícula de proyectos va desplazada (columnas pares bajadas).
- **Móvil (≤720 px):** se reorganiza, no se encoge. La imagen va primero en la apertura, el menú es plegable, todo en una columna y la firma vertical se oculta.

## 5. Componentes
| Componente | Clase | Notas |
|---|---|---|
| Rótulo de sección | `.label` + `<b>NN</b>` | Línea de 2.25rem + numeración editorial 01, 02… |
| Firma vertical | `.spine` | «ARA URDAMBIDELUS · portfolio», fija a la derecha, solo en escritorio. Tomada de las memorias. |
| Entradilla | `.lead` | Primer párrafo de cada bloque |
| Figura con pie | `figure` + `figcaption` (`<i>` = título de la obra) | Pie en Museo 300 gris |
| Proyecto | `.proj` (+ `.img`, `.meta`, `.n`, `.tag`) | Foto 4:3, número, categoría, título y una frase. Zoom de 2 % al pasar el ratón. |
| Captura de web | `.img.shot` | Captura sobre fondo `--mist` con margen (para proyectos digitales) |
| Lista de principios | `.approach ol` | Numeración automática y líneas de 1 px |
| Enlace de texto | `a` | Subrayado de 1 px en tinta → 2 px fucsia al pasar el ratón |
| Enlace «ver más» | `.more` | Museo 500 + flecha → |
| Botón | `.btn` | Borde de 1 px, se invierte al pasar el ratón. Sin sombras. |
| Bloque de contacto | `.contact .links` | Lista con líneas y rótulos en versales |
| Icono de la pestaña | `favicon.ico`, `assets/img/icono-*.png` | «A» en Museo 500, tinta sobre marfil |
| Hueco de imagen | `.ph` | Rayado gris con texto: indica que falta una foto |

## 6. Accesibilidad
- `:focus-visible` con contorno de 2 px en tinta · enlace «Saltar al contenido» · `prefers-reduced-motion` desactiva las transiciones.
- Imágenes decorativas con `alt=""`. Las que aportan información llevan descripción en los tres idiomas.
- Idioma del documento (`lang`) actualizado al cambiar de idioma.

## 7. Fotografía: tratamiento común
Todas las fotos pasan por `tools/tratamiento_fotos.py` (aprobado por Ara el 15 dic 2026):
1. Balance de blancos parcial (55 %) hacia un neutro ligeramente cálido, común a todas.
2. Exposición igualada (mediana de luminancia común).
3. Curva editorial: sombras levantadas (sin negro puro), luces suaves y un ligero contraste en los medios.
4. Saturación −12 %.
5. Sombras con un leve matiz antracita.

Salida: WebP en 800 y 1600 px (`srcset`). Las capturas de pantalla de webs **no** se tratan.

## 8. Páginas previstas (pendientes de acordar con Ara)
Perfil · Enfoque pedagógico · Proyectos (¡A jugar!, Creative Arts & Inquiry, Material Exploration, 100 días/100 collages) · Diseño de experiencias de aprendizaje · Recursos y publicaciones (no se publica mientras esté vacía) · Contacto.
Material reservado para esas páginas: la foto del abuelo de Ara y sus amigos sobre las rocas (inspiración cerámica), las fichas de letras (clases de español), las memorias de la Escuela de Arte y el tatuaje de la amapola.
