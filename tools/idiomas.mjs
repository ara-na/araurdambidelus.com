// Genera una dirección por idioma a partir de las páginas de site/ (fuente única).
//
//   node tools/idiomas.mjs CARPETA_PUBLICADA        (lo ejecuta GitHub Actions al publicar)
//
// De cada página salen cuatro:
//   /es/…  /sv/…  /en/…   texto fijo en su idioma, con su título y su descripción
//   /…                    la dirección de siempre: lleva a cada visitante a su idioma
// También escribe sitemap.xml. No hace falta tocar nada aquí al cambiar textos:
// se leen de los diccionarios T y ALT de cada página. Solo las descripciones
// para Google y para compartir están en PAGINAS.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const WEB = "https://araurdambidelus.com";
const IDIOMAS = ["es", "sv", "en"];
const LOCALE = { es: "es_ES", sv: "sv_SE", en: "en_GB" };
const MENU = { es: "Principal", sv: "Huvudmeny", en: "Main" };

// Datos para buscadores (Schema.org). Solo lo que ya se lee en la web: ni cifras ni cargos añadidos.
const ARA = (l) => ({
  "@type": "Person", "@id": WEB + "/#ara", name: "Ara Urdambidelus", url: `${WEB}/${l}/`,
  jobTitle: { es: ["Diseñadora de experiencias de aprendizaje", "Profesora de español"], sv: ["Learning Experience Designer", "Spansklärare"], en: ["Learning experience designer", "Spanish teacher"] }[l],
  knowsAbout: {
    es: ["Diseño de experiencias de aprendizaje", "Recursos educativos digitales", "Enseñanza de español como lengua extranjera", "Aprendizaje basado en juegos", "Fomento de la lectura", "Educación artística"],
    sv: ["Design av lärupplevelser", "Digitala lärresurser", "Undervisning i spanska som främmande språk", "Spelbaserat lärande", "Läsfrämjande", "Bildundervisning"],
    en: ["Learning experience design", "Digital learning resources", "Teaching Spanish as a foreign language", "Game-based learning", "Reading promotion", "Art education"],
  }[l],
  knowsLanguage: ["es", "sv", "en", "de"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad de Sevilla" },
  sameAs: ["https://www.linkedin.com/in/ara-urdan/", "https://www.instagram.com/ara_ahora/"],
});
const JUEGOS = (l) => ({
  "@type": ["WebApplication", "LearningResource"], "@id": WEB + "/ajugar/#app", name: "¡A jugar!", url: WEB + "/ajugar/",
  applicationCategory: "EducationalApplication", operatingSystem: "Web", isAccessibleForFree: true, inLanguage: IDIOMAS,
  about: { es: "Español como lengua extranjera", sv: "Spanska som främmande språk", en: "Spanish as a foreign language" }[l],
  educationalLevel: "A1–A2", typicalAgeRange: "11-16", creator: { "@id": WEB + "/#ara" },
});
function datos(ruta, l, url, titulo, imagen) {
  const m = PAGINAS[ruta], ara = ARA(l);
  const grafo = ruta === "/" ? [
    { "@type": "WebSite", "@id": WEB + "/#web", url: WEB + "/", name: "Ara Urdambidelus", inLanguage: IDIOMAS, publisher: { "@id": WEB + "/#ara" } },
    { "@type": "ProfilePage", url, name: titulo, description: m[l].desc, inLanguage: l, isPartOf: { "@id": WEB + "/#web" }, mainEntity: ara },
  ] : [
    { "@type": "Article", headline: titulo, description: m[l].desc, url, mainEntityOfPage: url, image: imagen, inLanguage: l, datePublished: m.fecha, author: ara, ...(m.obra ? { about: m.obra(l) } : {}) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ara Urdambidelus", item: `${WEB}/${l}/` },
      { "@type": "ListItem", position: 2, name: titulo, item: url }] },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replace(/</g, "\\u003c");
}

// titulo: título al compartir · compartir: texto al compartir (si falta, se usa desc) · foto: nombre de
// la imagen para compartir (assets/img/compartir/NOMBRE-IDIOMA.jpg, hecha con tools/compartir.py) ·
// alt: clave de la descripción de esa foto · fecha: día de publicación
const PAGINAS = {
  "/": {
    foto: "inicio", alt: 3,
    es: { titulo: "Ara Urdambidelus · Diseño de experiencias de aprendizaje", desc: "Profesora de español y diseñadora de experiencias de aprendizaje en Suecia. Creo juegos, recursos digitales, proyectos de lectura y clases de arte.", compartir: "Diseño maneras de empezar: juegos, recursos digitales, proyectos de lectura y clases de arte." },
    sv: { titulo: "Ara Urdambidelus · Learning Experience Designer", desc: "Spansklärare och Learning Experience Designer i Sverige. Jag skapar spel, digitala lärresurser, läsprojekt och bildlektioner.", compartir: "Jag designar sätt att komma i gång: spel, digitala lärresurser, läsprojekt och bildlektioner." },
    en: { titulo: "Ara Urdambidelus · Learning experience design", desc: "Learning experience designer and Spanish teacher in Sweden. I create games, digital learning resources, reading projects and art lessons.", compartir: "I design ways to begin: games, digital learning resources, reading projects and art lessons." },
  },
  "/proyectos/a-jugar/": {
    foto: "a-jugar", alt: "alt", fecha: "2026-12-30", obra: JUEGOS,
    es: { titulo: "¡A jugar! Las ganas llegan después · Ara Urdambidelus", desc: "Caso de estudio: cómo diseñé ¡A jugar!, una web de juegos para aprender español sin miedo a equivocarse. Del problema en el aula a la versión de hoy." },
    sv: { titulo: "¡A jugar! Orken kommer sedan · Ara Urdambidelus", desc: "Fallstudie: så designade jag ¡A jugar!, en webbplats med spel för att våga göra fel på spanska. Från problemet i klassrummet till dagens version." },
    en: { titulo: "¡A jugar! Motivation comes later · Ara Urdambidelus", desc: "Case study: how I designed ¡A jugar!, a website of games for learning Spanish without fear of mistakes. From a classroom problem to today’s version." },
  },
  "/proyectos/lectura/": {
    foto: "lectura", alt: "alt", fecha: "2026-12-31",
    es: { desc: "Diez años coordinando la lectura de un colegio: álbum ilustrado, narración oral, familias y librerías. Y un árbol que se convirtió en cuento." },
    sv: { desc: "Tio år som samordnare för läsningen på en skola: bilderböcker, muntligt berättande, familjer och bokhandlar. Och ett träd som blev en saga." },
    en: { desc: "Ten years coordinating a school’s reading programme: picture books, oral storytelling, families and bookshops. And a tree that became a tale." },
  },
  "/proyectos/manos/": {
    foto: "manos", alt: "alt", fecha: "2026-12-31",
    es: { desc: "Clases de arte en primaria (PYP, IB) y cerámica: lo que el barro, el papel y el horno enseñan sobre empezar, soltar un plan y volver a mirar." },
    sv: { desc: "Bildlektioner för yngre elever (PYP, IB) och keramik: vad leran, papperet och ugnen lär oss om att börja, släppa en plan och se på nytt." },
    en: { desc: "Art lessons in the IB Primary Years Programme and ceramics: what clay, paper and the kiln teach about beginning, letting go and looking again." },
  },
  "/proyectos/collages/": {
    foto: "collages", alt: "alt", fecha: "2027-01-01",
    es: { desc: "Un verano, un cuaderno y un collage al día: cien días de práctica creativa, empezando sin saber qué va a salir." },
    sv: { desc: "En sommar, en skissbok och ett collage om dagen: hundra dagar av kreativ praktik, att börja utan att veta vad det ska bli." },
    en: { desc: "One summer, one sketchbook and one collage a day: a hundred days of creative practice, starting without knowing what will come out." },
  },
};

// Otras páginas que van en el mapa del sitio (cambian de idioma con su propio selector)
const OTRAS = ["/ajugar/", "/ajugar/sobre/"];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");
const falla = (m) => { throw new Error("idiomas.mjs: " + m); };

/** Cambia exactamente una aparición; si no está, se detiene y la web no se publica a medias. */
function cambia(html, patron, nuevo, que) {
  const n = (html.match(new RegExp(patron.source, "g")) || []).length;
  if (n !== 1) falla(`esperaba 1 «${que}» y hay ${n}`);
  return html.replace(patron, () => nuevo);
}

/** Lee T, ALT y los títulos del código de la página. */
function textos(html) {
  const codigo = html.match(/<script>\s*(const T=[\s\S]*?)function setL/);
  if (!codigo) falla("no encuentro el diccionario T");
  const titulo = html.match(/<title>([\s\S]*?)<\/title>/)[1];
  const caja = { document: { title: titulo, querySelectorAll: () => [] } };
  const r = vm.runInNewContext(
    `${codigo[1]};({T,ALT:typeof ALT==="undefined"?null:ALT,titles:typeof titles==="undefined"?null:titles})`, caja);
  return { T: r.T, ALT: r.ALT, titulo: (l) => (r.titles ? r.titles[l] : r.T[l].title) };
}

/** Recorre las etiquetas de apertura que llevan un atributo y cambia su contenido. */
function cambiaContenido(html, nuevo) {
  const abre = /<([a-z][a-z0-9]*)\b[^>]*\sdata-t="([^"]+)"[^>]*>/g;
  let sale = "", desde = 0, m;
  while ((m = abre.exec(html))) {
    const [etiqueta, nombre, clave] = m, ini = m.index + etiqueta.length;
    const mismas = new RegExp(`<(/?)${nombre}\\b[^>]*>`, "g");
    mismas.lastIndex = ini;
    let nivel = 1, c;
    while (nivel && (c = mismas.exec(html))) nivel += c[1] ? -1 : 1;
    if (nivel) falla(`«${clave}» no se cierra`);
    const v = nuevo(clave, etiqueta);
    sale += html.slice(desde, ini) + (v == null ? html.slice(ini, c.index) : v);
    desde = c.index;
    abre.lastIndex = c.index;
  }
  return sale + html.slice(desde);
}

// Código de las páginas con idioma fijo
const CODIGO = (l) => `const L="${l}";
const guarda=l=>{try{localStorage.setItem("lang",l);localStorage.setItem("aJugar-lang",l)}catch(e){}}; /* misma elección en /ajugar/ */
const guardado=()=>{try{return localStorage.getItem("aJugar-lang")||localStorage.getItem("lang")}catch(e){return null}};
const enlaces=[...document.querySelectorAll(".lang a")];
/* Cambiar de idioma: misma altura de la página, y sin sumar un paso al botón «atrás» */
const ir=l=>{const a=enlaces.find(a=>a.dataset.l===l);if(!a)return;
  const s=[...document.querySelectorAll("main>section,main>article>section,footer")],i=Math.max(0,s.findLastIndex(e=>e.getBoundingClientRect().top<=1)),r=s[i].getBoundingClientRect();
  try{sessionStorage.setItem("altura",JSON.stringify([i,-r.top/r.height,scrollY>0]))}catch(e){}
  guarda(l);location.replace(a.href)};
enlaces.forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(a.dataset.l!==L)ir(a.dataset.l)}));
/* Al volver atrás desde ¡A jugar! con otro idioma elegido, se respeta */
const vuelve=()=>{const g=guardado();if(g&&g!==L&&enlaces.some(a=>a.dataset.l===g)){ir(g);return true}};
const atras=(performance.getEntriesByType("navigation")[0]||{}).type==="back_forward";
if(!(atras&&vuelve()))guarda(L);
addEventListener("pageshow",e=>{if(e.persisted)vuelve()});
try{const p=JSON.parse(sessionStorage.getItem("altura"));sessionStorage.removeItem("altura");
  if(p&&p[2]){const e=document.querySelectorAll("main>section,main>article>section,footer")[p[0]],r=e.getBoundingClientRect();scrollTo({top:scrollY+r.top+p[1]*r.height,behavior:"instant"})}}catch(e){}
const mb=document.getElementById("menuBtn"),nv=document.getElementById("nav");
mb.onclick=()=>{const o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nv.querySelectorAll("a").forEach(a=>a.onclick=()=>{nv.classList.remove("open");mb.setAttribute("aria-expanded",false)});
document.getElementById("anio").textContent=Math.max(2027,new Date().getFullYear());
`;

// Código de la dirección sin idioma: ?lang=, lo elegido antes, el navegador (catalán, euskera y gallego → español) o inglés
const REPARTO = `<script>
(function(){var OK=["es","sv","en"],q=new URLSearchParams(location.search),l=q.get("lang"),g=null,i,x;
try{g=localStorage.getItem("aJugar-lang")||localStorage.getItem("lang")}catch(e){}
if(OK.indexOf(l)<0)l=OK.indexOf(g)<0?null:g;
if(!l){var n=navigator.languages||[navigator.language||"en"];for(i=0;i<n.length&&!l;i++){x=n[i].slice(0,2).toLowerCase();x={ca:"es",eu:"es",gl:"es"}[x]||x;if(OK.indexOf(x)>=0)l=x}}
l=l||"en";q.delete("lang");var s=q.toString(),d=document.documentElement;
d.style.visibility="hidden";setTimeout(function(){d.style.visibility=""},3000);
location.replace("/"+l+location.pathname+(s?"?"+s:"")+location.hash)})();
</script>`;

const salida = process.argv[2];
if (!salida) falla("falta la carpeta publicada");

function pagina(fuente, ruta, l, reparto) {
  const { T, ALT, titulo } = textos(fuente);
  const meta = PAGINAS[ruta], casa = ruta === "/";
  const url = reparto ? WEB + ruta : `${WEB}/${l}${ruta}`;
  let h = fuente;

  // Textos, descripciones de las fotos y capturas
  h = cambiaContenido(h, (k, etiqueta) => {
    const v = T[l][k];
    if (v == null) { if (l !== "es") falla(`${ruta}: falta «${k}» en ${l}`); return null; }
    return casa && !/\sdata-html\b/.test(etiqueta) ? esc(v) : v;
  });
  h = h.replace(/<img\b[^>]*>/g, (img) => {
    const a = img.match(/\sdata-ta="([^"]+)"/), c = img.match(/\sdata-img="([^"]+)"/);
    if (a) {
      const v = ALT ? ALT[l][a[1].slice(1) - 1] : T[l][a[1]];
      if (!v) falla(`${ruta}: falta la descripción «${a[1]}» en ${l}`);
      img = img.replace(/\salt="[^"]*"/, () => ` alt="${escAttr(v)}"`);
    }
    if (c) img = img.replace(/\ssrc="[^"]*"/, () => ` src="/assets/img/caso-${c[1]}-${l}.webp"`);
    return img;
  });

  // Cabecera
  h = cambia(h, /<html lang="es">/, `<html lang="${l}">`, "html lang");
  h = cambia(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(titulo(l))}</title>`, "title");
  h = cambia(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escAttr(meta[l].desc)}">`, "description");
  h = cambia(h, /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${url}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Ara Urdambidelus">` +
    (reparto ? "" : `\n<meta property="og:locale" content="${LOCALE[l]}">`) +
    `\n<link rel="canonical" href="${url}">\n` +
    IDIOMAS.map((x) => `<link rel="alternate" hreflang="${x}" href="${WEB}/${x}${ruta}">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${WEB}${ruta}">`, "og:url");
  // Al compartir: título, texto, imagen y descripción propios de cada página. La dirección general se comparte en inglés
  const s = reparto ? "en" : l, imagen = `${WEB}/assets/img/compartir/${meta.foto}-${s}.jpg`;
  if (!fs.existsSync(path.join(salida, `assets/img/compartir/${meta.foto}-${s}.jpg`))) falla(`${ruta}: falta la imagen para compartir en ${s} (tools/compartir.py)`);
  const foto = ALT ? ALT[s][meta.alt - 1] : T[s][meta.alt];
  const og = (campo, v) => { h = cambia(h, new RegExp(`<meta property="og:${campo}" content="[^"]*">`), `<meta property="og:${campo}" content="${escAttr(v)}">`, "og:" + campo); };
  og("title", meta[s].titulo || `${T[s].h} · Ara Urdambidelus`);
  og("description", meta[s].compartir || meta[s].desc);
  og("image", imagen);
  og("image:alt", foto);
  if (!reparto) h = cambia(h, /<\/head>/, `<script type="application/ld+json">${datos(ruta, l, url, casa ? titulo(l) : (meta[l].titulo || T[l].h).replace(" · Ara Urdambidelus", ""), imagen)}</script>\n</head>`, "head");
  h = cambia(h, /<span id="anio">\d{4}<\/span>/, `<span id="anio">${new Date().getFullYear()}</span>`, "año");
  if (reparto) h = cambia(h, /<meta name="viewport"[^>]*>/, `<meta name="viewport" content="width=device-width, initial-scale=1">\n${REPARTO}`, "viewport");

  // Menú, selector y enlaces internos
  h = cambia(h, /aria-label="Principal"/, `aria-label="${MENU[l]}"`, "menú");
  h = cambia(h, /<button data-l="es"[\s\S]*?EN<\/button>/,
    IDIOMAS.map((x) => `<a data-l="${x}" href="/${x}${ruta}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ""}>${x.toUpperCase()}</a>`).join(""), "selector");
  h = h.replace(/href="\/(#|proyectos\/)/g, (_, r) => `href="/${l}/${r}`);

  return cambia(h, /<script>\s*const T=[\s\S]*?<\/script>/, `<script>\n${CODIGO(l)}</script>`, "script");
}

for (const ruta of Object.keys(PAGINAS)) {
  const f = path.join(salida, ruta, "index.html"), fuente = fs.readFileSync(f, "utf8");
  for (const l of IDIOMAS) {
    const d = path.join(salida, l, ruta);
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, "index.html"), pagina(fuente, ruta, l, false));
  }
  fs.writeFileSync(f, pagina(fuente, ruta, "es", true));
}

// ¡A jugar! público: la dirección buena es la de esta web, no la de la web de clase (mismo contenido en github.io)
for (const ruta of OTRAS) {
  const f = path.join(salida, ruta, "index.html");
  let h = fs.readFileSync(f, "utf8").replace(/(<meta property="og:[a-z]+" content=")https:\/\/ara-na\.github\.io\/juegos\//g, `$1${WEB}/ajugar/`);
  if (!h.includes('rel="canonical"')) h = cambia(h, /<\/title>/, `</title>\n<link rel="canonical" href="${WEB}${ruta}">`, "title");
  fs.writeFileSync(f, h);
}

const alternas = (ruta) => IDIOMAS.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${WEB}/${x}${ruta}"/>`).join("\n") +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${WEB}${ruta}"/>`;
const mapa = Object.keys(PAGINAS).flatMap((r) => IDIOMAS.map((l) => `  <url>\n    <loc>${WEB}/${l}${r}</loc>\n${alternas(r)}\n  </url>`))
  .concat(OTRAS.map((r) => `  <url>\n    <loc>${WEB}${r}</loc>\n  </url>`));
fs.writeFileSync(path.join(salida, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${mapa.join("\n")}\n</urlset>\n`);
console.log(`idiomas.mjs: ${Object.keys(PAGINAS).length} páginas × ${IDIOMAS.length} idiomas y sitemap.xml`);
