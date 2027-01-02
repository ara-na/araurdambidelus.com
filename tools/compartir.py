#!/usr/bin/env python3
"""Imágenes para compartir (1200×630), una por página e idioma: site/assets/img/compartir/NOMBRE-IDIOMA.jpg

    pip install playwright pillow && playwright install chromium
    python3 tools/compartir.py            (todas)
    python3 tools/compartir.py a-jugar    (solo una página)

Usa las fotos recortadas de Ara y las fuentes de la web. La foto entra siempre desde un borde, como en las páginas.
Si se cambia una imagen ya compartida, mejor darle un nombre nuevo: WhatsApp y LinkedIn guardan la anterior.
"""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parent.parent / "site"
SALIDA = SITE / "assets/img/compartir"
LXD = {"es": "Diseño de experiencias de aprendizaje", "sv": "Learning Experience Design", "en": "Learning experience design"}

# foto: (archivo, CSS de posición) · sobre: línea pequeña encima del título · titulo · pie
TARJETAS = {
    "inicio": dict(foto=("r-movil.webp", "right:72px;top:28px;width:450px"), pie=LXD,
        titulo={"es": "Diseño maneras<br>de empezar.", "sv": "Jag designar sätt<br>att komma i gång.", "en": "I design ways<br>to begin."}),
    "a-jugar": dict(foto=("r-movil.webp", "right:10px;top:40px;width:560px"), pie=LXD, sobre="¡A jugar!",
        titulo={"es": "Las ganas<br>llegan después", "sv": "Orken<br>kommer sedan", "en": "Motivation<br>comes later"}),
    "lectura": dict(foto=("r-jacaranda-lila.webp", "right:0;top:0;width:470px"),
        pie={"es": "Lectura y cultura escolar", "sv": "Läsning och skolkultur", "en": "Reading and school culture"},
        titulo={"es": "Un colegio que<br>aprendió a contar<br>historias", "sv": "En skola<br>som lärde sig<br>berätta", "en": "A school that<br>learned to tell<br>stories"}),
    "manos": dict(foto=("r-apertura.webp", "right:40px;bottom:-60px;width:520px"),
        pie={"es": "Arte y cerámica · PYP (IB)", "sv": "Bild och keramik · PYP (IB)", "en": "Art and ceramics · PYP (IB)"},
        titulo={"es": "Pensar con<br>las manos", "sv": "Att tänka<br>med händerna", "en": "Thinking with<br>your hands"}),
    "collages": dict(foto=("r-collage-hold.webp", "right:0;bottom:0;width:650px"),
        pie={"es": "Práctica diaria · Collage", "sv": "Daglig praktik · Collage", "en": "Daily practice · Collage"},
        titulo={"es": "100 días,<br>100 collages", "sv": "100 dagar,<br>100 collage", "en": "100 days,<br>100 collages"}),
}

def html(t, l):
    foto, pos = t["foto"]
    sobre = f'<p class="sobre">{t["sobre"]}</p>' if t.get("sobre") else ""
    return f"""<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="{(SITE / 'assets/css/corporativo.css').as_uri()}"><style>
body{{width:1200px;height:630px;overflow:hidden;position:relative;margin:0}}img{{position:absolute;max-width:none;{pos}}}
.n,.sobre,h1,.pie{{position:absolute;left:72px;margin:0;font-family:Museo}}
.n{{top:64px;font-weight:500;font-size:20px;letter-spacing:.14em}}.pie{{bottom:58px;font-weight:300;font-size:25px;color:var(--grey);max-width:none}}
.t{{position:absolute;left:72px;top:322px;transform:translateY(-50%)}}.t>*{{position:static}}.sobre{{font-weight:500;font-size:30px;margin-bottom:14px!important}}
h1{{font-weight:300;font-size:{56 if t["titulo"][l].count("<br>") > 1 else 62}px;line-height:1.1;letter-spacing:-.005em;white-space:nowrap}}</style>
<img src="{(SITE / 'assets/img' / foto).as_uri()}"><p class="n">ARA URDAMBIDELUS</p><div class="t">{sobre}<h1>{t["titulo"][l]}</h1></div><p class="pie">{t["pie"][l]}</p>"""

def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    quiero = sys.argv[1:] or TARJETAS
    tmp = SALIDA / "_tmp.html"
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1200, "height": 630})
        for nombre in quiero:
            for l in ("es", "sv", "en"):
                tmp.write_text(html(TARJETAS[nombre], l), encoding="utf8")
                pg.goto(tmp.as_uri())
                pg.evaluate("document.fonts.ready")
                im = Image.open(io.BytesIO(pg.screenshot())).convert("RGB")
                im.save(SALIDA / f"{nombre}-{l}.jpg", quality=88, optimize=True, progressive=True)
        nav.close()
    tmp.unlink()

main()
