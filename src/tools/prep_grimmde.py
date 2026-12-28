"""Prepara os contos dos Grimm em alemão (7ª edição, 1857) a partir do HTML do Wikisource alemão.
Uso (em src/): python3 -I tools/prep_grimmde.py <pasta com 0.html … 4.html>
Mantém o capítulo 1 («Der süße Brei») e grava os outros em livros_txt/grimmde/orig.json. O texto não muda:
só junta linhas e corta parágrafos longos entre frases (~45 palavras), nunca dentro de uma fala."""
import re,sys,json
from html.parser import HTMLParser
T=["Rothkäppchen","Die Bremer Stadtmusikanten","Der Froschkönig oder der eiserne Heinrich","Rumpelstilzchen","Die Sternthaler"]
class P(HTMLParser):
    B=('p','dd','h2','h3','div','center')
    def __init__(s):super().__init__();s.out=[];s.b='';s.skip=0;s.st=[]
    def handle_starttag(s,t,a):
        c=dict(a).get('class') or ''
        if t=='br':s.b+=' '
        if t in('br','img','hr','link','meta','input'):return
        sk='PageNumber' in c or t in('style','sup','table') or 'noprint' in c
        if t in s.B and not s.skip:s.fl()
        s.st.append((t,sk));s.skip+=sk
    def handle_endtag(s,t):
        while s.st:
            x,sk=s.st.pop();s.skip-=sk
            if x==t:break
        if t in s.B and not s.skip:s.fl()
    def fl(s):
        b=re.sub(r'\s+',' ',s.b).strip()
        if b:s.out.append(b)
        s.b=''
    def handle_data(s,d):
        if not s.skip:s.b+=d
def corta(p,alvo=45):
    fr=[];ini=0
    for m in re.finditer(r'[.!?]“? (?=[A-ZÄÖÜ„])',p):
        x=p[ini:m.end()]
        if x.count('„')==x.count('“'):fr.append(x.strip());ini=m.end()
    fr.append(p[ini:].strip());out=[];cur=''
    for f in fr:
        if cur and len((cur+' '+f).split())>alvo+15:out.append(cur);cur=f
        else:cur=(cur+' '+f).strip()
        if len(cur.split())>=alvo:out.append(cur);cur=''
    if cur:
        if out and len(cur.split())<9:out[-1]+=' '+cur
        else:out.append(cur)
    assert ' '.join(out)==p
    return out
if __name__=='__main__':
    f='livros_txt/grimmde/orig.json';O=json.load(open(f,encoding='utf8'))[:1]
    import os
    for i,t in enumerate(T):
        if not os.path.exists("%s/%d.html"%(sys.argv[1],i)):print("falta",t);continue
        p=P();p.feed(open('%s/%d.html'%(sys.argv[1],i),encoding='utf8').read());p.fl()
        k=next(j for j,x in enumerate(p.out) if re.match(r'\d+\. .{0,60}\.$',x) or x.rstrip('.')==t)
        x=[]
        for q in p.out[k+1:]:
            if re.match(r'(Dieser Quellentext|Datei|Anmerkung|\[)',q):break
            x+=corta(q)
        O.append({'t':t,'p':x})
    json.dump(O,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1)
    for n,c in enumerate(O,1):print(n,c['t'],len(c['p']),sum(len(x.split()) for x in c['p']))
