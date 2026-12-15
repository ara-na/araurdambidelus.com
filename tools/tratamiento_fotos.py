"""Tratamiento común de fotografía para la zona corporativa (ver DISENO.md §7).
Uso:  python3 tools/tratamiento_fotos.py ENTRADA NOMBRE   -> site/assets/img/NOMBRE-800.webp y -1600.webp
Requiere: pip install pillow pillow-heif numpy
"""
import numpy as np, sys
from PIL import Image, ImageOps
import pillow_heif; pillow_heif.register_heif_opener()
def load(k):
    im=ImageOps.exif_transpose(Image.open(U+SEL[k])).convert("RGB")
    if k=="origen":
        from PIL import ImageChops
        bg=Image.new("RGB",im.size,(255,255,255)); bb=ImageChops.difference(im,bg).convert("L").point(lambda v:255 if v>12 else 0).getbbox(); im=im.crop(bb)
    return im
def srgb2lin(x): return np.where(x<=0.04045,x/12.92,((x+0.055)/1.055)**2.4)
def lin2srgb(x): return np.where(x<=0.0031308,x*12.92,1.055*np.power(np.clip(x,0,None),1/2.4)-0.055)
def grade(im):
    a=np.asarray(im).astype(np.float32)/255
    L=srgb2lin(a)
    # 1) balance de blancos parcial: gris medio de las zonas medias -> neutro cálido común
    lum=L@np.array([.2126,.7152,.0722])
    m=(lum>np.percentile(lum,20))&(lum<np.percentile(lum,95))
    mean=L[m].mean(0); target=np.array([1.0,0.98,0.935])*mean.mean()   # neutro ligeramente cálido
    gain=(target/mean)**0.55            # solo 55 %: conservar el color real
    L=L*gain
    # 2) exposición: llevar la luminancia media a un valor común
    lum=L@np.array([.2126,.7152,.0722]); g=np.clip((0.30/np.median(lum))**0.6,0.85,1.8); L=L*g
    a=np.clip(lin2srgb(L),0,1)
    # 3) curva suave tipo editorial: sombras levantadas, altas contenidas
    a=0.03+a*(0.975-0.03); a=a+0.10*a*(1-a)
    # 4) saturación contenida (-15 %)
    y=(a@np.array([.299,.587,.114]))[...,None]; a=y+(a-y)*0.88
    # 5) tono común: medios ligeramente cálidos, sombras hacia antracita (#252B31)
    sh=np.clip(1-y*2,0,1); a=a+sh*np.array([-.006,0,.008])*1.0
    return Image.fromarray((np.clip(a,0,1)*255+0.5).astype(np.uint8))
if __name__=="__main__":
    src,name=sys.argv[1],sys.argv[2]
    im=ImageOps.exif_transpose(Image.open(src)).convert("RGB"); g=grade(im)
    for w in (800,1600):
        x=g.copy()
        if x.width>w: x=x.resize((w,round(x.height*w/x.width)),Image.LANCZOS)
        x.save(f"site/assets/img/{name}-{w}.webp",quality=84)
    print("ok",name)
