"""Gera ../../alemao_voc.js: os 23 temas de Vocabulário do alemão (voc_de.txt), as frases de contexto (CTXC), as sílabas (Pyphen de_DE) e os diálogos e frases (dialogos_de.py).
Uso (dentro de src/tools/de):  python3 mk_de.py   (precisa de: pip install pyphen). Antes, confira com chk_voc_de.py."""
import json,re,sys
sys.path.insert(0,'.')
import pyphen
from dialogos_de import DIA,FRA
py=pyphen.Pyphen(lang='de_DE')
sy=lambda w:''.join(t if t in "-' " else '·'.join(py.inserted(t).split('-')) for t in re.split("([-' ])",w) if t)
voc,ctx,sil,cat={},{},{},None
for ln in open('voc_de.txt',encoding='utf8'):
    ln=ln.strip()
    if re.fullmatch(r'# [a-z]+',ln):cat=ln[2:];voc[cat]=[];continue
    if not ln or ln[0]=='#':continue
    w,a,pt,s,spt=ln.split('|')
    voc[cat].append([w,a,pt]);ctx[w]=[s,spt];sil[w]=sy(w)
assert len(voc)==23 and len(DIA)==18 and len(FRA)==6 and all(len(d)==4 for d in DIA+FRA)
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
pg=lambda P:J([[{'s':s,'pt':p,'note':n} for s,p,n in d] for d in P])
open('../../alemao_voc.js','w',encoding='utf8').write(
 '/* Gerado por tools/de/mk_de.py (não edite à mão). Alemão: palavras dos 23 temas, frase de contexto de cada palavra, sílabas (Pyphen de_DE), diálogos e frases.\n'
 '   Gênero e existência dos substantivos conferidos no Wikcionário em alemão (pacote german-nouns). Traduções, frases e notas: escritas por Claude, sem fonte conferida. */\n'
 '(function(){const V='+J(voc)+';\nfor(const c in V)VOCAB.de[c]=V[c].map(x=>({w:x[0],a:x[1],pt:x[2],s:norm(x[0]),cat:c}));\n'
 'SIL.de=Object.assign(SIL.de||{},'+J(sil)+');\nCTXC.de='+J(ctx)+';\nDIALOGS.de='+pg(DIA)+';\nFRASES.de='+pg(FRA)+';})();\n')
print(sum(map(len,voc.values())),'palavras;',{k:len(v) for k,v in voc.items()})
