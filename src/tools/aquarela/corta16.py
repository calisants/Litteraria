# uso: corta.py <G> <jpg>  : grade 4x4 -> /tmp/aq/out/<id>.webp + folha de contato
import sys,re,os
from PIL import Image
import numpy as np
from scipy import ndimage as nd
g,f=sys.argv[1:3]
t=open(os.path.dirname(os.path.abspath(__file__))+'/grades.txt').read()
b=re.search(r'# '+g+r'\b.*\n((?:[^#].*\n?)+)',t).group(1).split('\n')
ids=b[0].split() if ' ' in b[0] and '|' not in b[0] else [x.split('|')[0] for x in b if x]
assert len(ids)==16,ids
im=Image.open(f).convert('RGB');a=np.asarray(im).astype(int);H,W,_=a.shape
bg=np.median(a.reshape(-1,3)[::97],axis=0);print('bg',bg)
d=np.abs(a-bg).sum(2)>45
d=nd.binary_opening(d,iterations=1)
# componentes (juntando o que está perto) atribuídos à célula do centro
lab,n=nd.label(nd.binary_dilation(d,iterations=9))
own=[np.zeros(d.shape,bool) for _ in ids]
for i,s in enumerate(nd.find_objects(lab),1):
    m=(lab[s]==i)&d[s]
    if m.sum()<25: continue
    cy,cx=nd.center_of_mass(m);c=min(3,int((s[0].start+cy)*4/H))*4+min(3,int((s[1].start+cx)*4/W))
    own[c][s]|=(lab[s]==i)
    if s[0].stop-s[0].start>H/3.2 or s[1].stop-s[1].start>W/3.2: print('GRANDE perto de',ids[c])
os.makedirs('/tmp/aq/out',exist_ok=True);sh=Image.new('RGB',(4*256,4*256))
paper=np.array([254,250,237])
for k,i in enumerate(ids):
    ys,xs=np.where(own[k]&d)
    if not len(xs): print('VAZIO',i);continue
    x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();cx,cy=(x0+x1)//2,(y0+y1)//2;s=int(max(x1-x0,y1-y0)*1.1+14)//2
    X,Y=np.meshgrid(np.arange(cx-s,cx+s),np.arange(cy-s,cy+s));ok=(X>=0)&(X<W)&(Y>=0)&(Y<H)
    xx,yy=X.clip(0,W-1),Y.clip(0,H-1)
    o=a[yy,xx].copy();foreign=np.zeros(d.shape,bool)
    for j in range(16):
        if j!=k: foreign|=own[j]
    o[~ok|foreign[yy,xx]]=bg;o=o*(np.array([252,248,231])/bg)
    Image.fromarray(o.clip(0,255).astype('uint8')).resize((256,256),Image.LANCZOS).save(f'/tmp/aq/out/{i}.webp','WEBP',quality=78,method=6)
    sh.paste(Image.open(f'/tmp/aq/out/{i}.webp'),(k%4*256,k//4*256))
sh.resize((800,800)).save(f'/tmp/aq/folha_{g}.png');print(g,'ok')
