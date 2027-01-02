"""Liga as aquarelas novas (v1.114) às palavras. Uso: python3 tools/aquarela/mk_novas.py (em src/).
Lê novas.txt e grava desenhos_novas.js só com os ids que já têm arquivo em ../img/d."""
import os
h=os.path.dirname(os.path.abspath(__file__));src=os.path.join(h,'..','..')
out=[]
for l in open(os.path.join(h,'novas.txt'),encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    i,p=l.split('=')
    if os.path.exists(os.path.join(src,'..','img','d',i+'.webp')):out.append(i+'='+p)
open(os.path.join(src,'desenhos_novas.js'),'w',encoding='utf-8').write('/* GERADO por tools/aquarela/mk_novas.py: aquarela=traduções */\nwindow.IMGNOVAS="'+'|'.join(out)+'";\n')
print(len(out),'aquarelas ligadas')
