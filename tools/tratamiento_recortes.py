"""Luz y color comunes para las fotos recortadas (funciones neutro, tono y acabado). Ver DISENO.md, apartado 7."""
import numpy as np,cv2,sys
from PIL import Image
from pymatting import estimate_foreground_ml
O='site/assets/img/'
toL=lambda x:cv2.cvtColor(np.clip(x,0,1).astype(np.float32),cv2.COLOR_RGB2LAB); toR=lambda L:np.clip(cv2.cvtColor(L.astype(np.float32),cv2.COLOR_LAB2RGB),0,1)
s2l=lambda x:np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4); l2s=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.clip(x,0,None)**(1/2.4)-.055)
BL,BA,BB=247/255,247/255,243/255
def skin(L,a,am=6):
    h=np.degrees(np.arctan2(L[...,2],L[...,1])); C=np.hypot(L[...,1],L[...,2]); return (a>.98)&(h>15)&(h<74)&(C>14)&(C<50)&(L[...,0]>30)&(L[...,0]<90)&(L[...,1]>am)
def neutro(x,m,k=.8,tb=(1.,.995,.975)):   # lleva la zona blanca de referencia al mismo blanco (el marfil de la pagina)
    l=s2l(x); w=np.median(l[m],0); g=np.array(tb)*w.mean()/w; return l2s(l*(1+(g-1)*k))
def tono(x,a,tL,tC,m=None,k=.85):         # misma luz media y misma intensidad de color
    L=toL(x); sk=skin(L,a) if m is None else m; md=np.median(L[sk],0); c=np.hypot(md[1],md[2]); g=1+(np.log(tL/100)/np.log(md[0]/100)-1)*k; f=1+(tC/c-1)*k
    L[...,0]=100*np.clip(L[...,0]/100,0,1)**g; L[...,1:]*=np.clip(f,.75,1.15); return L,(md.round(1),round(float(g),2),round(float(f),2))
def acabado(L):                            # negros en antracita, luces contenidas, saturacion sobria: igual para todas
    l=L[...,0]/100; l=.075+l*(.972-.075); l=l+.10*l*(1-l)*(2*l-1)*1.2; L[...,0]=l*100; L[...,1:]*=.94; sh=np.clip(1-l*2.6,0,1)[...,None]; L[...,1:]+=sh*np.array([-.4,-2.2]); return toR(L)
if __name__=='__main__':
    R={}
    for n in sys.argv[1:] or('apertura','origen','ceramica','cuaderno','planta','letras'):
        x=np.array(Image.open(f'fin/{n}.png')).astype(np.float64)/255; a=np.load(f'fin/{n}_a.npy').astype(np.float64); L=toL(x)
        if n in('apertura','origen','planta'): m=a<.01; m&=np.abs(L[...,0]-np.median(L[m][:,0]))<8; x2=neutro(x,m,{'apertura':.3,'origen':.75,'planta':.75}[n])
        elif n=='ceramica': m=(a>.98)&(L[...,0]>80)&(np.hypot(L[...,1],L[...,2])<9); x2=neutro(x,m,.9)
        elif n=='cuaderno': m=(a>.98)&(L[...,0]>84)&(np.hypot(L[...,1],L[...,2])<14); x2=neutro(x,m,.9)
        else: m=(a>.98)&(L[...,0]>78)&(np.hypot(L[...,1],L[...,2])<34); x2=neutro(x,m,.12)
        f=estimate_foreground_ml(x2.clip(0,1),a) if a.shape[0]*a.shape[1]<9e6 else x2; f=np.where(a[...,None]>.995,x2,f)
        if n=='letras': mm=(a>.98)&(L[...,0]>70)&(np.hypot(L[...,1],L[...,2])<34); mt=mm&(np.hypot(L[...,1],L[...,2])>8); G,i=tono(f,a,86,17,mt,.8)
        elif n=='ceramica': G,i=tono(f,a,65,27)
        else: G,i=tono(f,a,61,27)
        y=acabado(G); q=toL(y); sk=skin(q,a); print(n,'ref',np.median(L[m],0).round(1),'antes/g/f',i,'-> piel',np.median(q[sk],0).round(1))
        np.save(f'fin/{n}_y.npy',y.astype(np.float32))
