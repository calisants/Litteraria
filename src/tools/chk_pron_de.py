"""Confere o IPA da Pronúncia em alemão (alemao_pron.js) com o ipa-dict e mostra o que o WikiPron traz.
Uso (na pasta src/):  python3 -I tools/chk_pron_de.py <ipadict_de.txt> <deu_latn_broad.tsv>
Arquivos: github.com/open-dict-data/ipa-dict (data/de.txt) e github.com/CUNY-CL/wikipron (data/scrape/tsv)."""
import re,sys
def load(p):
    d={}
    for l in open(p,encoding='utf-8'):
        a=l.rstrip('\n').split('\t')
        if len(a)>1:d.setdefault(a[0],[]).append(a[1])
    return d
D,W=load(sys.argv[1]),load(sys.argv[2]);bad=n=0
src=open('alemao_pron.js',encoding='utf-8').read()
def itens(nome):
    b=re.search(nome+r'\.de=\[(.*?)\];',src,re.S).group(1)
    return [x for s in re.findall(r'"([^"]+)"',b) for x in s.split('||')]
for nome in ('ALFA','SONS','FALA'):
    for r in itens(nome):
        p=r.split('|');w,ipa=(p[1],p[2]) if nome=='ALFA' else (p[0],p[1]);n+=1
        ops=[x.strip(' /') for v in D.get(w,[]) for x in v.split(',')]
        if ipa not in ops:
            bad+=1;print(nome,w,ipa,'| ipa-dict:',ops,'| WikiPron:',[x.replace(' ','') for x in W.get(w,[])])
print(n,'itens;',bad,'fora do ipa-dict')
