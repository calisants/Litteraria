"""IPA e «como fala» das palavras dos 23 temas do alemão → ../../alemao_ipa.js (PRON.de).
IPA: ipa-dict (dados do Wikcionário em alemão). «Como fala»: calculado do IPA pelas regras abaixo, as mesmas da legenda de alemao_pron.js.
Uso (dentro de src/tools/de):  python3 -I ipa_de.py <ipadict_de.txt>   (github.com/open-dict-data/ipa-dict, data/de.txt)"""
import re,sys,json
# quando o dicionário traz mais de uma pronúncia: a escolhida (sem isto, vale a primeira; em «-ig», a forma com /ɪç/)
PICK={'beige':'beːʃ','tausend':'ˈtaʊ̯zn̩t','hallo':'ˈhalo','Mädchen':'ˈmɛːtçən','Käse':'ˈkɛːzə','Kaffee':'ˈkafe','Bus':'bʊs','Viertel':'ˈfɪʁtl̩','Kassenbon':'ˈkasn̩ˌbɔŋ','Abend':'ˈaːbn̩t','oben':'ˈoːbn̩','neben':'ˈneːbn̩','sieben':'ˈziːbn̩'}
V={'aɪ̯':'ai','aʊ̯':'au','ɔɪ̯':'ói','ɔʏ̯':'ói','eɪ̯':'êi','ɛɪ̯':'éi','oʊ̯':'ôu','ɔ̃ː':'õõ','ɔ̃':'õ','ɑ̃ː':'ãã','ɑ̃':'ã','ɛ̃ː':'ẽẽ','ɛ̃':'ẽ','aː':'aa','eː':'êê','ɛː':'éé','iː':'ii','oː':'ôô','ɔː':'óó','uː':'uu','yː':'üü','øː':'öö','œː':'öö',
   'a':'a','ɑ':'a','e':'ê','ɛ':'é','ə':'e','ɐ':'a','i':'i','ɪ':'i','o':'ô','ɔ':'ó','u':'u','ʊ':'u','y':'ü','ʏ':'ü','ø':'ö','œ':'ö','æ':'é','n̩':'en','l̩':'el','m̩':'em','ŋ̍':'en','ŋ̩':'en'}
C={'t͡ʃ':'tch','d͡ʒ':'dj','t͡s':'ts','p͡f':'pf','ʃ':'ch','ʒ':'j','ç':'hj','x':'rr','χ':'rr','h':'h','j':'i','v':'v','z':'z','s':'s','ŋ':'ng','ʁ':'r','r':'r','ʀ':'r','ɹ':'r','ɡ':'g','k':'k','b':'b','p':'p','d':'d','t':'t','f':'f','m':'m','n':'n','l':'l','w':'u','ɱ':'n','i̯':'i','u̯':'u','o̯':'u','y̯':'ü'}
TOK=sorted(list(V)+list(C)+['ɐ̯','ˈ','ˌ','ʔ'],key=len,reverse=True)
R2={(a,b) for a in ('p','b','t','d','k','ɡ','f','ʃ','p͡f') for b in ('ʁ',)}|{(a,'l') for a in ('p','b','k','ɡ','f','ʃ','p͡f')}|{('ʃ',b) for b in 'ptmnv'}|{('k','v'),('k','n'),('ɡ','n'),('t͡s','v')}
R3={('ʃ','p','ʁ'),('ʃ','t','ʁ'),('ʃ','p','l')}
GL=('i̯','u̯','o̯','y̯')
def toks(s):
    out=[]
    while s:
        for t in TOK:
            if s.startswith(t):out.append(t);s=s[len(t):];break
        else:raise ValueError(repr(s[:3])+' '+s)
    return out
def fala(ipa):
    T=toks(ipa);S=[];cur={'c':[],'s':0};brk=False        # sílabas: lista de tokens, com acento
    # núcleos
    chunks=[[]]                                          # pedaços entre marcas de acento/oclusão
    marks=[0]
    for t in T:
        if t in 'ˈˌʔ':
            if t=='ʔ' and not chunks[-1]:continue
            if chunks[-1]:chunks.append([]);marks.append(0)
            if t=='ˈ':marks[-1]=1
        else:chunks[-1].append(t)
    sil=[]
    for ch,mk in zip(chunks,marks):
        nuc=[i for i,t in enumerate(ch) if t in V]
        if not nuc:
            if sil:sil[-1][0]+=ch
            else:sil.append([ch,mk])
            continue
        st=0
        for a,i in enumerate(nuc):
            if a+1<len(nuc):
                j=nuc[a+1];c=ch[i+1:j];k=len(c)          # consoantes entre as duas vogais
                g=1 if c and c[-1] in GL else 0          # semivogal acompanha o ataque
                base=c[:len(c)-g]
                n=min(1,len(base))
                if len(base)>=2 and tuple(base[-2:]) in R2:n=2
                if len(base)>=3 and tuple(base[-3:]) in R3:n=3
                if n and base[-n] in('ŋ','ɐ̯'):n-=1
                cut=j-g-n
            else:cut=len(ch)
            sil.append([ch[st:cut],mk if a==0 else 0]);st=cut
    out=[];last=None
    for t0,mk in sil:
        s='';prev=None
        for q,t in enumerate(t0):
            nx=t0[q+1] if q+1<len(t0) else None
            if t=='ɐ̯':x='' if prev in('aː','a') else 'a'
            elif t in V:x=V[t]
            elif t=='s' and prev is None and last and last in V and nx in V:x='ss'
            elif t=='ɡ' and nx in V and V[nx][0] in 'eêéiẽ':x='gu'
            elif t=='ŋ' and (nx in('k','ɡ') or nx is None and False):x='n'
            else:x=C[t]
            s+=x;prev=t
        last=prev;out.append((s,mk))
    # ŋ antes de k na sílaba seguinte: «n» (DAN-ke)
    r=[]
    for i,(s,mk) in enumerate(out):
        if s.endswith('ng') and i+1<len(out) and out[i+1][0][:1] in 'kg':s=s[:-1]
        r.append(s.upper() if mk and len(out)>1 else s)
    return '-'.join(r)
if __name__=='__main__':
    D={}
    for l in open(sys.argv[1],encoding='utf8'):
        a=l.rstrip('\n').split('\t')
        if len(a)>1:D.setdefault(a[0],a[1])
    # confere as regras com os exemplos escritos à mão em alemao_pron.js
    src=open('../../alemao_pron.js',encoding='utf8').read();dif=0;tot=0
    if '-v' in sys.argv:
        for w,i,f in re.findall(r'["|]([A-Za-zÄÖÜäöüß]+)\|([^|"]+)\|([^|"]+)\|[^|"]+',src[src.index('SONS.de'):]):
            f2=re.sub(r' \(.*','',f);g=fala(i);tot+=1
            if f2!=g:dif+=1;print('  ',w,i,'| à mão:',f2,'| regra:',g)
        print(tot,'exemplos,',dif,'diferentes')
    P={}
    for ln in open('voc_de.txt',encoding='utf8'):
        if '|' not in ln or ln[0]=='#':continue
        w=ln.split('|')[0];I=[]
        for t in w.split():
            op=[x.strip(' /') for x in D[t].split(',')]
            ig=[x for x in op if x.endswith('ɪç')] if t.endswith('ig') else []
            cu=[x for x in op if 'm̩' not in x and 'ŋ̍' not in x]   # forma cuidada: «-en», não «-em»
            I.append(PICK[t] if t in PICK else (ig or cu or op)[0]);assert I[-1] in op,(t,op)
        P[w]=' '.join(I)+'|'+' '.join(map(fala,I))
    open('../../alemao_ipa.js','w',encoding='utf8').write('/* Gerado por tools/de/ipa_de.py: IPA (ipa-dict, dados do Wikcionário em alemão) e «como fala» (aproximação calculada do IPA) das palavras dos 23 temas do alemão. */\nPRON.de='+json.dumps(P,ensure_ascii=False,separators=(',',':'),sort_keys=True)+';\n')
    print(len(P),'palavras');
    if '-v' in sys.argv:print('; '.join(k+' '+v.replace('|',' → ') for k,v in P.items()))
