"""Testa o mandarim em teste: escolher o idioma, a Cena inteira pelo caminho (palavras → caracteres → frases → pinyin), escrita com o dedo,
pinyin com tom na revisão e no Jardim, nada de outro idioma à vista, áudios presentes e os outros idiomas sem mudança.
Uso (na pasta src/):  python3 -I tests/t71.py [pasta das telas]"""
import subprocess,time,os,sys,re
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));shots=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8871','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def shot(pg,n):
    if shots:pg.wait_for_timeout(350);pg.screenshot(path=os.path.join(shots,n+'.png'))
def body(pg,sel):
    t=pg.inner_text(sel);assert 'undefined' not in t and 'NaN' not in t,(sel,t[:300]);return t
done=set()
def step(pg,wrong):
    """responde o passo da tela"""
    s=pg.evaluate("()=>{const z=__zh(),s=z.S[z.i],X=z.X;return {k:s.k,a:s.a,w:s.w&&s.w.w,p:s.w&&s.w.p,i:z.i,n:z.S.length,part:z.part}}");k=s['k'];body(pg,'#gstage')
    assert pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#gstage').scrollWidth<=document.querySelector('#gstage').clientWidth+1"),('transborda',s)
    if k not in done:shot(pg,'cena-'+k)
    if k in('qtom','qpal','qparte'):
        a=pg.evaluate("()=>{const X=__zh().X;return (X.l||[0,1,2,3]).indexOf(X.a)}");n=pg.locator('[data-zo]').count();pg.click('[data-zo="%d"]'%((a+1)%n if wrong else a));assert ('Quase' if wrong else 'Certo') in pg.inner_text('#gstage .note >> nth=-1')
    elif k=='par':
        ids=pg.evaluate("()=>{const z=__zh();return z.S[z.i].l.map(w=>z.c.words.indexOf(w))}")
        if wrong:pg.click('[data-zm="l%d"]'%ids[0]);pg.click('[data-zm="r%d"]'%ids[1]);assert 'não combina' in pg.inner_text('#gstage')
        for i in ids:pg.click('[data-zm="l%d"]'%i);pg.click('[data-zm="r%d"]'%i)
    elif k=='ord':
        n=pg.locator('[data-zk]').count()
        for i in (range(n) if not wrong else reversed(range(n))):pg.click('[data-zk="%d"]'%i)
        pg.click('#zh-chk')
    elif k=='dlg':
        for _ in range(12):
            if pg.locator('[data-zd]').count():
                j=pg.evaluate("()=>{const z=__zh(),X=z.X;return X.o[X.n].indexOf(z.c.conversa[X.n][1])}")
                if wrong:pg.click('[data-zd="%d"]'%((j+1)%3));assert 'não combina' in pg.inner_text('#gstage');wrong=False
                pg.click('[data-zd="%d"]'%j)
            else:pg.click('#zh-mor')
        if k not in done:shot(pg,'cena-dlg-fim')
    elif k=='dig':
        if wrong:
            pg.fill('#zh-in',re.sub(r'[̀-ͯ]','',__import__('unicodedata').normalize('NFD',s['p'])));pg.click('#zh-pok');assert 'Confira o tom' in pg.inner_text('#gstage')
        pg.fill('#zh-in',s['p']);pg.click('#zh-pok')
    elif k=='mao' and 'mao' not in done:
        # escreve 人 três vezes com o dedo, pelos pontos do meio de cada traço
        for v in range(3):
            pg.wait_for_function("v=>__zh().X.nn()===v",arg=v);pg.wait_for_timeout(1300 if v else 300);box=pg.locator('#zh-w').bounding_box()
            for st in pg.evaluate("()=>ZHLIB.hz['人'].medians"):
                P=[(box['x']+2+16+x*240/1024,box['y']+2+16+(900-y)*240/1024) for x,y in st];pg.mouse.move(*P[0]);pg.mouse.down()
                for q in P[1:]:pg.mouse.move(*q,steps=4)
                pg.mouse.up();pg.wait_for_timeout(250)
        pg.wait_for_function("()=>__zh().X.nn()===3",timeout=6000);pg.wait_for_timeout(1300);assert 'escreveu 人 3 vezes' in pg.inner_text('#zh-msg');shot(pg,'cena-mao-fim')
    done.add(k);pg.click('#zh-next');pg.wait_for_timeout(60);return s
def part(pg,name,wrong_every=4):
    n=0
    while True:
        s=step(pg,n%wrong_every==1);assert s['part']==name,s;n+=1
        if s['i']==s['n']-1:return n
try:
  with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2 if shots else 1,service_workers='block');pg=cx.new_page();errs=[];bad=[];dev=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
    pg.goto('http://localhost:8871/index.html');pg.wait_for_timeout(800)
    pg.evaluate("()=>{go('vol')}");assert not pg.is_visible('#zh-pilot');pg.click('#go-lang');shot(pg,'idioma');pg.click('[data-pick-lang=zh]');pg.wait_for_timeout(200)
    assert pg.evaluate("()=>S.lang")=='zh' and pg.is_visible('#zh-pilot') and not pg.is_visible('#vol-pilot');assert pg.locator('[data-etapa]').count()==1;body(pg,'#s-vol');shot(pg,'licoes')
    # só páginas do mandarim
    ids=pg.evaluate("()=>VOLUMES.flatMap(v=>v.pages.filter(pageInLang).map(p=>p.id))");assert ids==['hanzi-nihao','cena-zh-nihao'] or sorted(ids)==['cena-zh-nihao','hanzi-nihao'],ids
    pg.click('#go-home');body(pg,'#s-home');shot(pg,'inicio')
    # áudio de tudo que a Cena fala
    ks=set(re.findall('.{10}',open(root+'/audio/zh.txt').read()));assert ks=={f[:-4] for f in os.listdir(root+'/audio/zh')}
    falta=pg.evaluate("()=>{const t=[];CENAS_ZH.forEach(c=>{c.words.forEach(w=>t.push(full(Object.values(VOCAB.zh).flat().find(e=>e.w===w.w))));c.phrases.forEach(p=>t.push(p[0]));});return t.concat(['妈','麻','马','骂']).map(x=>[x,audioKey(spoken(x))])}")
    assert len(falta)==28 and all(k in ks for _,k in falta),falta
    pg.evaluate("()=>{window.__dev=[];deviceSpeak=(t,d,l)=>{__dev.push(t);if(d)d();}}")
    # pinyin
    assert pg.evaluate("()=>{const e={w:'你好',py:['nǐ','hǎo']};return ['nǐ hǎo','ni3 hao3','nǐhǎo','你好','ní hǎo','ni hao','hao',''].map(x=>zhCheck(x,e))}")==[2,2,2,2,1,1,0,0]
    assert pg.evaluate("()=>[zhTone('ni',3),zhTone('xie',4),zhTone('lao',3),zhTone('gou',3),zhTone('gui',4),zhTone('nǐ',2)]")==['nǐ','xiè','lǎo','gǒu','guì','ní']
    # o caminho inteiro
    pg.click('#go-today');pg.wait_for_timeout(300);print('palavras',part(pg,'palavras'));pg.wait_for_timeout(500)
    assert 'Do desenho ao caractere' in pg.inner_text('#g-title');print('caracteres',part(pg,'hanzi'));pg.wait_for_timeout(300)
    assert pg.evaluate("()=>!!S.done['zh:hanzi-nihao']");print('frases',part(pg,'frases'));pg.wait_for_timeout(300)
    assert pg.evaluate("()=>!!S.done['zh:cena-zh-nihao']");print('pinyin',part(pg,'ouvir'));pg.wait_for_timeout(300);assert 'Escrever em pinyin' in pg.inner_text('#sheet-title');shot(pg,'fim')
    assert pg.evaluate("()=>S.trl['zh:cena-zh-nihao'][0]&7")==7 and pg.evaluate("()=>Object.keys(S.rvv).filter(k=>k.startsWith('zh:')).length")==12
    assert pg.evaluate("()=>Object.keys(S.gd).filter(k=>k.startsWith('zh:')).length")==12
    # guarda e volta
    pg.evaluate("()=>{closeSheet();save();go('home')}");antes=pg.evaluate("()=>JSON.stringify([S.trl,S.rvv,S.gd,S.sk.zh,S.done])");pg.reload();pg.wait_for_timeout(800);assert pg.evaluate("()=>JSON.stringify([S.trl,S.rvv,S.gd,S.sk.zh,S.done])")==antes
    pg.evaluate("()=>{window.__dev=[];deviceSpeak=(t,d,l)=>{__dev.push(t);if(d)d();}}")
    body(pg,'#s-home');pg.evaluate("()=>{ETV=0;go('etapa')}");body(pg,'#s-etapa');shot(pg,'etapa');pg.click('[data-et="0.0"]');t=body(pg,'#sheet-in');assert 'Tons e palavras' in t and 'Escrever em pinyin' in t and 'Gramática' not in t;shot(pg,'passos');pg.evaluate("()=>closeSheet()")
    # revisão da etapa, ciclo: todas as formas; tom errado não passa
    pg.evaluate("()=>{Object.keys(S.rvv).forEach((k,i)=>{S.rvv[k]=[1,i%4,0]});save();openTrainMenu()}");t=body(pg,'#s-praticar');assert 'Jogos' not in t and 'Verbos' not in t;shot(pg,'praticar')
    pg.click('#train-now');forms=set();rg=0
    for n in range(12):
        c=pg.evaluate("()=>{const c=__ciclo();return c.cur&&c.ci<c.n?{f:c.cur.f,a:c.cur.a,p:c.cur.e.p,py:c.cur.e.py,ok:c.ok,bad:c.bad}:null}")
        if not c:break
        t=body(pg,'#sheet-in');
        if 'concluído' in t:break
        if c['f'] not in forms:shot(pg,'ciclo-%d'%c['f'])
        forms.add(c['f']);assert c['f'] in(0,1,2),c
        if c['f']<2:pg.click('[data-cic-opt="%d"]'%c['a'])
        else:
            pg.fill('#cic-in',c['py'][0][0]+'zzz' if rg==1 else pg.evaluate("p=>p.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')",c['p']));pg.click('#cic-check')
            if rg!=1:assert 'Confira o tom' in pg.inner_text('#cic-zh');pg.fill('#cic-in',c['p']);pg.click('#cic-check');assert 'Certo!' in pg.inner_text('#sheet-in')
            else:assert 'Ainda não' in pg.inner_text('#sheet-in')
            rg+=1
        pg.click('#cic-next');pg.wait_for_timeout(50)
    assert forms=={0,1,2},forms
    pg.evaluate("()=>{closeSheet();etReview(0)}");body(pg,'#sheet-in');pg.evaluate("()=>{closeSheet();etMark(0,3);go('vol')}");body(pg,'#s-vol');pg.evaluate("()=>go('home')");body(pg,'#s-home');shot(pg,'inicio-fim');pg.click('#go-today');pg.wait_for_timeout(200);pg.evaluate("()=>closeSheet()")
    # as outras telas abrem sem nada quebrado
    for t in ('lib','garden','books','stats','profile','settings','praticar'):pg.evaluate("t=>go(t)",t);pg.wait_for_timeout(120);body(pg,'#s-'+t);t in('garden','books','stats') and shot(pg,'tela-'+t)
    assert pg.evaluate("()=>{go('stats');const r=e=>document.querySelector(e).getBoundingClientRect();return r('#st-lang').right<=innerWidth&&document.querySelector('#st-lang').value==='zh'}")
    for t in ('#train-more','#train-short'):pg.evaluate("()=>openTrainMenu()");pg.click(t);x=body(pg,'#sheet-in');assert 'Cruzadas' not in x and 'Memória' not in x
    pg.click('#train-five');pg.wait_for_timeout(150);body(pg,'#f5');shot(pg,'cinco');pg.evaluate("()=>{closeSheet();startDrill('w')}");body(pg,'#sheet-in')
    pg.evaluate("()=>{closeSheet();dictOpen()}");x=body(pg,'#s-dict');assert pg.evaluate("()=>document.querySelector('#dict-lang').getBoundingClientRect().right<=innerWidth");assert '老师 lǎoshī' in x;shot(pg,'dicionario');pg.fill('#dict-q','laoshi');assert pg.inner_text('#dict-list').count('老师')==1
    # regar uma palavra no Jardim: só passa com o tom
    pg.evaluate("()=>{go('garden');document.querySelectorAll('#s-garden details').forEach(d=>d.open=true)}");pg.click('#s-garden [data-gd] >> nth=0');body(pg,'#sheet-in');pg.click('[data-gdw=start]');w=pg.inner_text('.gd-word').split();pg.fill('#gd-in',re.sub(r'[̀-ͯ]','',__import__('unicodedata').normalize('NFD',w[1])));shot(pg,'regar');pg.click('[data-gdw=ok]');assert 'Era' in pg.inner_text('#gd-res')
    for s in ('msg','palavra','frase','livro'):pg.evaluate("s=>{S.wd.src=s;save();}",s)
    # Cena inteira pela lista, e retomada no mesmo passo
    pg.evaluate("()=>{closeSheet();S.vol=3;save();startPage('cena-zh-nihao')}");pg.wait_for_timeout(300);assert pg.evaluate("()=>__zh().part")is None and pg.evaluate("()=>__zh().S.length")>30;pg.evaluate("()=>__zhGo(6)");st=pg.evaluate("()=>zhResume.get()");pg.evaluate("s=>{startPage('cena-zh-nihao');zhResume.set(s)}",st);pg.wait_for_timeout(200);assert pg.evaluate("()=>__zh().i")==6
    assert pg.evaluate("()=>__dev")==[],pg.evaluate("()=>__dev")
    # os outros idiomas continuam com tudo
    pg.evaluate("()=>{S.lang='it';save();go('vol')}");assert pg.locator('[data-etapa]').count()==6 and not pg.is_visible('#zh-pilot');pg.evaluate("()=>openTrainMenu()");assert 'Jogos' in pg.inner_text('#s-praticar');pg.evaluate("()=>go('books')");assert pg.is_visible('#books-games') and not pg.is_visible('#books-none')
    assert not errs,errs;assert not bad,bad;print('t71 ok')
finally: srv.terminate()
