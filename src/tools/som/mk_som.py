"""Gera src/som_data.js (lições «Do som à escrita», Volume 1) a partir de som.txt.
Uso (na pasta src/):  python3 -I tools/som/mk_som.py <pasta com fr_FR.txt, en_UK.txt, de.txt, fra_latn_broad.tsv, ita_latn_broad.tsv, eng_latn_uk_broad.tsv, deu_latn_broad.tsv>
Arquivos: github.com/open-dict-data/ipa-dict (data/) e github.com/CUNY-CL/wikipron (data/scrape/tsv). O IPA vem SEMPRE desses dados (Wikcionário);
palavra que não está neles interrompe a geração. Quando o app já tem o mesmo IPA em pron.js, usa a escrita de lá (com a sílaba forte)."""
import json,os,re,sys
B=sys.argv[1];HERE=os.path.dirname(os.path.abspath(__file__));SRC=os.path.join(HERE,'..','..')
def load(f):
    d={};wp=f.endswith('.tsv')
    for l in open(os.path.join(B,f),encoding='utf-8'):
        a=l.rstrip('\n').split('\t')
        if len(a)>1:d.setdefault(a[0],[]).extend([a[1].replace(' ','')] if wp else [x.strip(' /') for x in a[1].split(',')])
    return d
D={'fr':['fr_FR.txt','fra_latn_broad.tsv'],'it':['ita_latn_broad.tsv'],'en':['en_UK.txt','eng_latn_uk_broad.tsv'],'de':['de.txt','deu_latn_broad.tsv']}
D={l:[load(f) for f in fs] for l,fs in D.items()}
# quando os dados trazem várias pronúncias, qual delas a lição ensina
PICK={'it:chiesa':'kjɛza','it:schiena':'skjɛna','fr:est':'ɛ','it:gli':'ʎi','it:famiglia':'famiʎʎa','it:bacio':'batʃo','en:no':'nəʊ','en:mouth':'maʊθ'}
def clean(l,x):
    x=x.replace('ʼ','').replace('‿','')
    if l!='de':x=x.replace('\u0361','')
    if l=='en':x=x.replace('ˈ','').replace('ɹ','r').replace('ɐ','ə').replace('\u032f','')
    return x
flat=lambda x:re.sub('[ˈˌ.\u0361]','',x)
PRON=json.loads(re.search(r'const PRON=(\{.*?\});',open(os.path.join(SRC,'pron.js'),encoding='utf-8').read(),re.S).group(1))
out={};lang=None;bad=0
for l in open(os.path.join(HERE,'som.txt'),encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':lang=l[1:];out[lang]=[];continue
    if l[0]=='=':
        t,s,r=l[1:].strip().split('|');out[lang].append({'t':t,'s':s,'r':r.strip(),'w':[]});continue
    p=l.split('|');w=re.sub(r'[\[\]]','',p[0]);assert len(p) in(3,4) and p[0].count('[')==1,l
    ops=[clean(lang,x) for d in D[lang] for x in d.get(w,[])]
    if not ops:bad+=1;print('SEM IPA',lang,w);continue
    ipa=PICK.get(lang+':'+w,ops[0])
    if ipa not in ops:bad+=1;print('PICK fora dos dados',lang,w,ops);continue
    have=PRON.get(lang,{}).get(w,'').split('|')[0]
    if have and flat(have)==flat(ipa):ipa=have
    elif have:print('difere do app:',lang,w,ipa,'| app:',PRON[lang][w])
    out[lang][-1]['w'].append([p[0],ipa,p[1],p[2]]+([p[3]] if len(p)>3 else []))
for l,gs in out.items():
    ws=[re.sub(r'[\[\]]','',x[0]) for g in gs for x in g['w']]
    print(l,len(gs),'páginas,',len(ws),'palavras; repetidas:',{x for x in ws if ws.count(x)>1})
    for g in gs:assert len(g['w'])==8 or print('!!',l,g['t'],len(g['w']))
# O WikiPron em italiano não traz a sílaba forte. Ela vem do pron.js ou da própria escrita: acento no fim = última sílaba; duas sílabas sem acento = a primeira.
def forte(w,x):
    v='aeiouɛɔ';n=len(re.findall('['+v+']',x))
    if w[-1] in 'àèéìòù':
        i=len(x)-1;k=i
        while k>0 and x[k-1] not in v:k-=1
        on=x[k:i];c=1 if len(on)>1 and on[0]==on[1] else 0
        return x[:k+c]+'ˈ'+x[k+c:]
    return 'ˈ'+x if n==2 and 'j' not in x and 'w' not in x else x
# «Mesma letra, outro som» (dif.txt): cada grupo diz o trecho de IPA que a palavra precisa ter; o IPA escolhido é o primeiro dos dados que tem esse trecho
dif={};lang=None
for l in open(os.path.join(HERE,'dif.txt'),encoding='utf-8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':lang=l[1:];dif[lang]=[];continue
    if l[0]=='=':
        t,r=l[1:].strip().split('|');dif[lang].append({'t':t,'r':r.strip(),'s':[],'w':[]});continue
    if l[:2]=='- ':
        s,rx=l[2:].rstrip('|').split('|',1);dif[lang][-1]['s'].append(s);continue
    p=l.split('|');w=re.sub(r'[\[\]]','',p[0]);assert len(p)==3 and p[0].count('[')>0,l
    ops=[clean(lang,x) for d in D[lang] for x in d.get(w,[])]
    if lang=='it':
        h=PRON['it'].get(w,'').split('|')[0];ops=[h if h and flat(h)==flat(x) else forte(w,x) for x in ops]
    okp=[x for x in ops if re.search(rx,x)]
    have=PRON.get(lang,{}).get(w,'').split('|')[0]
    if not okp:bad+=1;print('SOM NAO CONFERE',lang,dif[lang][-1]['t'],w,rx,ops[:6]);continue
    ipa=have if have and re.search(rx,have) and flat(have) in [flat(x) for x in okp] else okp[0]
    dif[lang][-1]['w'].append([p[0],ipa,p[1],p[2],len(dif[lang][-1]['s'])-1])
for l,gs in dif.items():
    ws=[re.sub(r'[\[\]]','',x[0]) for g in gs for x in g['w']]
    print(l,'dif',len(gs),'páginas,',len(ws),'palavras; repetidas:',{x for x in ws if ws.count(x)>1})
if bad:sys.exit('%d palavras com problema'%bad)
open(os.path.join(SRC,'som_data.js'),'w',encoding='utf-8').write('/* Gerado por tools/som/mk_som.py (não edite à mão). [palavra com as letras do som entre colchetes, IPA, como fala, tradução, outras respostas aceitas] */\nconst SOM='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
  +'/* «Mesma letra, outro som»: o 5º campo é o grupo de som (posição em s) */\nconst DIF='+json.dumps(dif,ensure_ascii=False,separators=(',',':'))+';\n')
