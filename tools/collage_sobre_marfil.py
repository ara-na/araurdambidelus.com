# Iguala la luz de una foto de cuaderno y pasa el blanco de la página al marfil de la web.
# Uso: from collage_sobre_marfil import limpia, pagina (el bloque final es el ejemplo de la serie de tres).
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, binary_dilation as BD
IV=np.array([247,247,243.])
def homo(src,W,H):
    A=[];b=[]
    for (X,Y),(x,y) in zip(((0,0),(W,0),(0,H),(W,H)),src): A+=[[X,Y,1,0,0,0,-X*x,-Y*x],[0,0,0,X,Y,1,-X*y,-Y*y]];b+=[x,y]
    return np.linalg.solve(np.array(A,float),np.array(b,float))
def pagina(im,src,W,H): return im.transform((W,H),Image.PERSPECTIVE,tuple(homo(src,W,H)),Image.BICUBIC)
def limpia(im,thr=.045,grado=4,lo=.035,hi=.075,sig=70,sube=None):
    a=np.asarray(im).astype(float);H,W=a.shape[:2];y,x=np.mgrid[-1:1:H*1j,-1:1:W*1j]
    s=8;B=np.stack([x**i*y**j for i in range(grado+1) for j in range(grado+1-i)],2)
    l=a.mean(2);c=a.max(2)-a.min(2);m=(l>np.percentile(l,45))&(c<40)
    for _ in range(25):
        bg=np.stack([B@np.linalg.lstsq(B[::s,::s][m[::s,::s]],a[::s,::s,k][m[::s,::s]],rcond=None)[0] for k in range(3)],2)
        r=a/bg-1;m2=(np.abs(r).max(2)<max(thr,.12*(.8**_)))
        if (m2!=m).mean()<1e-4: break
        m=m2
    # fondo local: media de la página alrededor, con el ajuste general donde no hay página cerca
    w=(~BD(~m,iterations=6)).astype(float);n=G(w,sig)
    loc=np.stack([G(r[:,:,k]*w,sig)/np.maximum(n,1e-3) for k in range(3)],2)*np.clip(n/.15,0,1)[:,:,None]
    q=a/(bg*(1+loc))
    # lo que es página pasa a ser el marfil de la web; lo demás conserva su diferencia
    d=np.maximum(1-q.min(2),0);e=np.maximum(d,(q.max(2)-q.min(2))*.9);e=G(e,.7)
    t=np.clip((e-lo)/(hi-lo),0,1);t=t*t*(3-2*t)
    o=(1-(1-q)*t[:,:,None])*IV
    return o.clip(0,255),t
if __name__=='__main__':
    K=900
    O=lambda n:Image.open(f'o{n}.png')
    f=1932/1659
    P={'1':pagina(O('1'),((475,20),(1445,20),(365,1950),(1512,1950)),1000,1750),
       '2':O('2').crop((325,300,1512,2016)),
       '3':O('3').crop((int(505*f),0,int(1640*f),2576))}
    for n,i in P.items():
        o,t=limpia(i);Image.fromarray(o.astype(np.uint8)).save(f'l{n}.png');print(n,i.size,round(t.mean(),3))
    h=1100;s=Image.new('RGB',(2100,h),(247,247,243));x=0
    for n in '123':
        i=Image.open(f'l{n}.png');i=i.resize((round(i.width*h/i.height),h));s.paste(i,(x,0));x+=i.width+10
    s.crop((0,0,x,h)).save('ver.jpg',quality=92)
