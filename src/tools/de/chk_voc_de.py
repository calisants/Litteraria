"""Confere voc_de.txt: frase com a palavra inteira 1 vez; gênero do substantivo no german-nouns; repetidas; maiúscula.
Uso: python3 -I chk_voc_de.py <nouns.csv do pacote german-nouns 1.2.5>"""
import csv,re,sys,os,collections
H=os.path.dirname(os.path.abspath(__file__))
G=collections.defaultdict(set);PL=collections.defaultdict(set);PONLY=set()
for r in csv.DictReader(open(sys.argv[1],encoding='utf8')):
    for k in ('genus','genus 1','genus 2','genus 3','genus 4'):
        if r[k]:G[r['lemma']].add(r[k])
    for k,v in r.items():
        if k and k.startswith('nominativ plural') and v:PL[r['lemma']].add(v)
A={'der':'m','die':'f','das':'n'}
cat=None;seen={};low={};n=0;bad=0;cnt=collections.Counter()
for ln in open(H+'/voc_de.txt',encoding='utf8'):
    ln=ln.rstrip('\n')
    if ln.startswith('# ') and re.fullmatch('# [a-z]+',ln):cat=ln[2:];continue
    if not ln or ln[0]=='#':continue
    p=ln.split('|')
    if len(p)!=5:print('formato',ln);bad+=1;continue
    w,a,pt,s,st=p;n+=1;cnt[cat]+=1
    c=len(re.findall(r'(?<!\w)'+re.escape(w)+r'(?!\w)',s,re.I))
    if c!=1:print(c,'x',w,'|',s);bad+=1
    if w.lower() in low:print('repetida',w,low[w.lower()]);bad+=1
    low[w.lower()]=w
    if a:
        g=G.get(w)
        if not g or A[a] not in g:
            pl=[k for k,v in PL.items() if w in v]
            if a=='die' and pl:print('plural de',pl[:3],':',w)
            else:print('GÊNERO',w,a,g);bad+=1
        elif len(g)>1:print('dois gêneros',w,a,g)
print(n,'palavras;',bad,'problemas',dict(cnt))
