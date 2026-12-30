"""Grava ../audio/<idioma>.txt (as chaves dos áudios que existem). Uso:  python3 -I tools/audio/indice.py"""
import os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','audio')
for l in sorted(x for x in os.listdir(d) if os.path.isdir(os.path.join(d,x))):
    k=sorted(f[:-4] for f in os.listdir(os.path.join(d,l)) if f.endswith('.mp3'));open(os.path.join(d,l+'.txt'),'w').write(''.join(k));print(l,len(k))
