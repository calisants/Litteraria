"""Testa (v1.103): Séries nos 4 idiomas (series.js, series2.js): botão em Lições, ficha com fonte, leitura, conversa, exercícios, revisão, retomar, e fora da trilha «Hoje».
Uso (na pasta src/):  python3 -I tests/t55.py [pasta para capturas de tela]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));OUT=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8794','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def shot(pg,n):
    if OUT: pg.wait_for_timeout(250);pg.screenshot(path=os.path.join(OUT,n+'.png'))
def step(pg): return pg.evaluate("()=>{const c=__cnState();return c.st[c.i].k}")
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if OUT else 1).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8794/index.html');pg.wait_for_timeout(1000)
    IDS={'fr':['lupin','dixpourcent','revenants','plancoeur'],'it':['baby','curon','montalbano','lidia','guida'],'en':['stranger','sherlock','downton','abbott'],'de':['dark','kaiserin','d83','biohackers']}
    LN={'fr':'francês','it':'italiano','en':'inglês','de':'alemão'};todos=[]
    # o botão e a lista de séries em cada idioma
    for L in IDS:
        pg.evaluate("(l)=>{S.lang=l;S.cat=true;save();go('vol')}",L);assert pg.locator('[data-game="serie"]').is_visible()
        assert pg.inner_text('#serie-t')=='Séries em '+LN[L]
        if L=='fr': shot(pg,'1-licoes')
        pg.click('[data-game="serie"]');pg.wait_for_timeout(200)
        ids=pg.evaluate("()=>[...document.querySelectorAll('#toc [data-id]')].map(b=>b.dataset.id)")
        assert ids==['serie-%s-%s'%(L,x) for x in IDS[L]],ids
        assert pg.inner_text('#idx-h')=='Séries em '+LN[L];shot(pg,'2-lista-'+L)
        assert not pg.evaluate("()=>lessonPath().some(r=>r.page.type==='serie')")
        todos+=[(L,i) for i in ids]
    for n,(L,pid) in enumerate(todos):
        pg.evaluate("([l,i])=>{closeSheet();S.lang=l;S.vol=3;S.rvv={};S.crv={};save();startPage(i)}",[L,pid]);pg.wait_for_timeout(300)
        d=pg.evaluate("()=>__cnState().c")
        assert len(d['words'])==14 and len(d['ex'])==11 and len(d['legend'])==6 and len(d['pins'])==6 and 6<=len(d['fic']),pid
        assert os.path.exists(os.path.join(root,'img','cenas',d['img']+'.webp')),d['img']
        for w in d['words']:
            if w['d']: assert os.path.exists(os.path.join(root,'img','d',w['d'][4:]+'.webp')),w
        for e in d['ex']:
            if e['t'] in ('ordenar','recado'):
                if e['t']=='recado': assert len(e['x'])==2 and not set(e['x'])&set(e['s'].split(' ')),e
            else: assert len(set(e['o']))==(2 if e['t']=='tom' else 4),e
        assert [e['t'] for e in d['ex'][8:]]==['recado','tom','lacouvir'],pid
        t=pg.inner_text('#gstage');assert 'Ficha da série' in t and 'Conferido' in t and 'sem ligação com quem fez a série' in t and 'Idade' in t and 'Onde se passa' in t and 'Nível para assistir' in t and 'estimativa nossa' in t
        shot(pg,'%d-serie'%(3+n));seen='';nex=0;kinds=[]
        while True:
            k=step(pg);kinds.append(k);s=pg.inner_text('#gstage');seen+=s;assert 'undefined' not in s,(pid,k)
            assert pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth"),(pid,k,'passa da borda')
            if k=='fim': break
            if k=='txt':
                assert d['txt'][0][0] in s and d['txt'][0][1] not in s
                if n==0: shot(pg,'6-leitura')
                pg.click('[data-cnr="t0"]');assert d['txt'][0][1] in pg.inner_text('#gstage')
                if n==0: # o aparelho descartou a página: volta ao mesmo passo
                    pg.reload();pg.wait_for_timeout(1200);assert pg.evaluate("()=>P&&P.type==='serie'") and step(pg)=='txt','retomar a série'
            if k=='dlg':
                if n==0: shot(pg,'7-conversa')
                pg.click('#cn-dskip')
            if k=='ex':
                e=pg.evaluate("()=>{const c=__cnState(),r=c.ex[c.st[c.i].i];return {t:r.e.t,ans:r.ans,s:r.e.s||'',pt:r.e.pt||'',fr:r.e.fr||'',w:r.e.w?r.e.w.w:''}}");nex+=1
                if n==0 and e['t'] in ('recado','tom','lacouvir'): shot(pg,'8-'+e['t'])
                if e['t']=='lacouvir': # sem áudio: a frase inteira não aparece escrita, e a tradução só a pedido
                    assert e['fr'] not in s and e['pt'] not in s and 'Ouvir a frase' in pg.inner_html('#gstage');pg.click('#cn-oshow');assert e['pt'] in pg.inner_text('#gstage')
                if e['t']=='recado': assert pg.locator('#cn-check').is_disabled()
                if e['t'] in ('ordenar','recado'):
                    for w in e['s'].split(' '):
                        i=pg.evaluate("(w)=>{const c=__cnState(),r=c.ex[c.st[c.i].i];for(let k=0;k<r.tk.length;k++)if(r.tk[k]===w&&r.pick.indexOf(k)<0)return k}",w);pg.click('[data-ct="%d"]'%i)
                    pg.click('#cn-check')
                elif e['t']=='escrever': pg.fill('#cn-win',e['w']);pg.click('#cn-wok')
                else: pg.click('[data-cn="%d"]'%e['ans'])
            pg.click('#cn-next');pg.wait_for_timeout(40)
        assert nex==12 and kinds.index('frases')<kinds.index('txt')<kinds.index('dlg'),kinds
        assert pg.evaluate("()=>__cnState().pts")==12
        assert 'Série concluída' in seen and 'cena concluída' not in seen.lower()
        pg.click('#cn-next');pg.wait_for_timeout(200);assert 'Série concluída' in pg.inner_text('#sheet-title')
        assert pg.evaluate("(i)=>S.done[S.lang+':'+i]===1&&!Object.keys(S.crv).length",pid)
        assert pg.evaluate("()=>__cnState().c.words.every(w=>vIdx()[S.lang][w.w.toLowerCase()]&&S.rvv[S.lang+':v|'+w.w.toLowerCase()])"),'palavras na revisão'
    # dicionário mostra de onde veio a palavra
    pg.evaluate("()=>{closeSheet();S.lang='de';save();dictOpen()}");pg.fill('#dict-q','zeitreise');assert 'die Zeitreise' in pg.inner_text('#dict-list')
    # a série que saiu (v1.106.1): a página não existe mais, mas as palavras dela continuam na revisão
    assert not pg.evaluate("()=>VOLUMES.flatMap(v=>v.pages).some(p=>p.id==='serie-it-amica')")
    assert pg.evaluate("()=>['bambola','maestra','dialetto','infanzia','vulcano','amica','puntata'].every(w=>vIdx().it[w]&&SIL.it[w])")
    # progresso antigo de quem já fez «L'amica geniale»: abre sem erro, a palavra vence na revisão, está no jardim, e as listas seguem certas
    pg.evaluate("()=>{closeSheet();S.lang='it';S.vol=3;S.done['it:serie-it-amica']=1;S.sk['it:vulcano']=[2,0];S.gd['it:vulcano']=[1,Math.floor(Date.now()/864e5),1,1,0,Math.floor(Date.now()/864e5),0];S.rvv={'it:v|vulcano':[Date.now()-1000,1,0]};save();go('home')}")
    pg.reload();pg.wait_for_timeout(1000)
    assert pg.evaluate("()=>S.done['it:serie-it-amica']===1&&dueWords().some(d=>d.k==='it:v|vulcano')&&!!S.gd['it:vulcano']")
    pg.evaluate("()=>openTrainMenu()");pg.wait_for_timeout(200);assert "amica geniale" not in pg.inner_text('#sheet');pg.evaluate("()=>closeSheet()")
    pg.evaluate("()=>go('garden')");pg.wait_for_timeout(200);assert 'vulcano' in pg.inner_text('#s-garden') and 'Outras palavras' in pg.inner_text('#s-garden')
    pg.evaluate("()=>{S.fGame='all';S.vol=3;save();renderIndex();go('index')}");pg.wait_for_timeout(200)
    while pg.locator('.toc-more:visible').count(): pg.locator('.toc-more:visible').first.click()
    n=pg.evaluate("()=>[...document.querySelectorAll('#toc [data-id^=\"serie-\"]')].filter(b=>b.offsetParent).length");assert n==5,n
    # reabrir o app em alemão e ir direto a Lições: sem volumes vazios
    pg.evaluate("()=>{closeSheet();S.lang='de';save();go('home')}");pg.reload();pg.wait_for_timeout(1000);pg.evaluate("()=>go('vol')")
    assert pg.locator('[data-game="serie"]').is_visible()
    # cada botão só aparece se houver página no idioma (desde a v1.104 a Pronúncia existe em alemão)
    assert pg.evaluate("""()=>[...document.querySelectorAll('#s-vol [data-pick-vol]')].every(b=>{const v=VOLUMES.find(x=>x.id===+b.dataset.pickVol);return b.hidden===!v.pages.some(p=>pageInLang(p)&&(!b.dataset.game||p.type===b.dataset.game))})""")
    # o piloto continua com as Cenas na trilha
    assert pg.evaluate("()=>lessonPath().filter(r=>pageInLang(r.page))[0].page.id")=='cena-de-hallo'
    assert not errs,errs;print('t55 ok');b.close()
finally:
    srv.terminate()
