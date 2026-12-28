"""Gera ../cenas_sil.js: sílabas das palavras das Cenas que ainda não estavam em SIL (v1.90).
Mesmo método de mk_livros.py: fr = syl_fr (regras), it = Pyphen (it_IT), en = syl_en (Pyphen + dicionário CMU), de = Pyphen (de_DE).
Entrada: cena_words.json ({idioma: [palavras]}), tirado do app (palavras das cenas sem sílabas em SIL).
Uso (dentro de src/tools):  python3 mk_cena_sil.py   (precisa de: pip install pyphen cmudict)"""
import json,re,sys
sys.path.insert(0,'.')
import syl_fr,syl_en,pyphen,cmudict
py=pyphen.Pyphen(lang='en_US');cm=cmudict.dict();pyit=pyphen.Pyphen(lang='it_IT');pyde=pyphen.Pyphen(lang='de_DE')
# exceções que o método separa errado (conferidas à mão: hiato «ma-e», vogal inicial isolada, «e» mudo)
FIX={'it':{'amica':'a·mi·ca','maestra':'ma·e·stra'},'en':{'fireplace':'fire·place'},'de':{'Blumenstrauß':'Blu·men·strauß'}}
def sy(lang,w):
    if w in FIX.get(lang,{}):return FIX[lang][w]
    out=[]
    for t in re.split("([-'’ ])",w if lang=='de' else w.lower()):
        if not t:continue
        if t in "-'’ ":out.append(t);continue
        p=(syl_fr.OVR.get(t) or syl_fr.syl(t,True)) if lang=='fr' else (syl_en.pick(t,py,cm) if lang=='en' else (pyde if lang=='de' else pyit).inserted(t).split('-'))
        assert ''.join(p)==t,(w,p)
        out.append('·'.join(p))
    return ''.join(out)
W=json.load(open('cena_words.json',encoding='utf8'))
old={}
try:
    src=open('../cenas_sil.js',encoding='utf8').read()
    a=src.index('const X=')+len('const X=');old=json.loads(src[a:src.index(';for(',a)])
except Exception:pass
R={l:dict(old.get(l,{})) for l in ('fr','it','en','de')}
for l,ws in W.items():
    for w in ws:R[l][w]=sy(l,w)
js='/* gerado por tools/mk_cena_sil.py: sílabas das palavras das Cenas (mesmo método do mk_livros.py) */\n(function(){const X='+json.dumps(R,ensure_ascii=False,sort_keys=True)+';for(const l in X){SIL[l]=SIL[l]||{};for(const w in X[l])if(!SIL[l][w])SIL[l][w]=X[l][w];}})();\n'
open('../cenas_sil.js','w',encoding='utf8').write(js)
print({l:len(R[l]) for l in R});print(R)
