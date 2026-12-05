import os
import sys,glob,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from rotulos import L
from PIL import Image
import numpy as np
src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
for f in sorted(glob.glob(src+'/*.png')):
    mid=os.path.basename(f)[23:-4]
    if mid not in L: print('sem rotulo',mid); continue
    names=L[mid].split()
    im=Image.open(f).convert('RGB'); a=np.asarray(im).astype(int); H,W,_=a.shape
    bg=np.median(np.concatenate([a[:8].reshape(-1,3),a[-8:].reshape(-1,3)]),axis=0)
    diff=np.abs(a-bg).sum(2)>40
    nc=len(names)//2; cw,ch=W/nc,H/2
    for i,n in enumerate(names):
        if n=='-':continue
        x0,y0=int((i%nc)*cw),int((i//nc)*ch); x1,y1=int(x0+cw),int(y0+ch)
        m=diff[y0:y1,x0:x1]
        ys,xs=np.where(m)
        if len(xs)<50: print('vazio',mid,n); continue
        # recorte robusto: percentis para ignorar pontinhos
        bx0,bx1=np.percentile(xs,0.5),np.percentile(xs,99.5); by0,by1=np.percentile(ys,0.5),np.percentile(ys,99.5)
        cx,cy=x0+(bx0+bx1)/2,y0+(by0+by1)/2; s=max(bx1-bx0,by1-by0)*1.12+16
        box=(int(cx-s/2),int(cy-s/2),int(cx+s/2),int(cy+s/2))
        t=Image.new('RGB',(box[2]-box[0],box[3]-box[1]),tuple(int(v) for v in bg))
        cx0,cy0,cx1,cy1=max(box[0],x0),max(box[1],y0),min(box[2],x1),min(box[3],y1)
        t.paste(im.crop((cx0,cy0,cx1,cy1)),(cx0-box[0],cy0-box[1]))
        t=t.resize((256,256),Image.LANCZOS)
        t.save(f'{out}/{n}.webp','WEBP',quality=78,method=6)
print(len(os.listdir(out)))
