"""Testa (v1.103): Séries em alemão (series.js): botão em Lições, ficha com fonte, leitura, conversa, exercícios, revisão, retomar, e fora da trilha «Hoje».
Uso (na pasta src/):  python3 -I tests/t54.py [pasta para capturas de tela]"""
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
    # só aparece no idioma que tem séries
    pg.evaluate("()=>{S.lang='fr';save();go('vol')}");assert not pg.locator('[data-game="serie"]').is_visible()
    pg.evaluate("()=>{S.lang='de';save();go('vol')}");assert pg.locator('[data-game="serie"]').is_visible();shot(pg,'1-licoes')
    pg.click('[data-game="serie"]');pg.wait_for_timeout(200)
    ids=pg.evaluate("()=>[...document.querySelectorAll('#toc [data-id]')].map(b=>b.dataset.id)");print(ids)
    assert len(ids)>=1 and all(i.startswith('serie-de-') for i in ids);shot(pg,'2-lista')
    # fora da trilha «Hoje»
    assert not pg.evaluate("()=>lessonPath().some(r=>r.page.type==='serie')")
    for n,pid in enumerate(ids):
        pg.evaluate("(i)=>{closeSheet();S.vol=3;S.rvv={};S.crv={};save();startPage(i)}",pid);pg.wait_for_timeout(300)
        d=pg.evaluate("()=>__cnState().c")
        assert len(d['words'])==14 and len(d['ex'])==8 and len(d['legend'])==6 and len(d['pins'])==6 and 6<=len(d['fic']),pid
        assert os.path.exists(os.path.join(root,'img','cenas',d['img']+'.webp')),d['img']
        for w in d['words']:
            if w['d']: assert os.path.exists(os.path.join(root,'img','d',w['d'][4:]+'.webp')),w
        for e in d['ex']:
            if e['t']!='ordenar': assert len(set(e['o']))==4,e
        t=pg.inner_text('#gstage');assert 'Ficha da série' in t and 'Conferido' in t and 'sem ligação com quem fez a série' in t and 'Idade' in t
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
                e=pg.evaluate("()=>{const c=__cnState(),r=c.ex[c.st[c.i].i];return {t:r.e.t,ans:r.ans,s:r.e.s||'',w:r.e.w?r.e.w.w:''}}");nex+=1
                if e['t']=='ordenar':
                    for w in e['s'].split(' '):
                        i=pg.evaluate("(w)=>{const c=__cnState(),r=c.ex[c.st[c.i].i];for(let k=0;k<r.tk.length;k++)if(r.tk[k]===w&&r.pick.indexOf(k)<0)return k}",w);pg.click('[data-ct="%d"]'%i)
                    pg.click('#cn-check')
                elif e['t']=='escrever': pg.fill('#cn-win',e['w']);pg.click('#cn-wok')
                else: pg.click('[data-cn="%d"]'%e['ans'])
            pg.click('#cn-next');pg.wait_for_timeout(40)
        assert nex==10 and kinds.index('frases')<kinds.index('txt')<kinds.index('dlg'),kinds
        assert pg.evaluate("()=>__cnState().pts")==10
        assert 'Série concluída' in seen and 'cena concluída' not in seen.lower()
        pg.click('#cn-next');pg.wait_for_timeout(200);assert 'Série concluída' in pg.inner_text('#sheet-title')
        assert pg.evaluate("(i)=>S.done['de:'+i]===1&&!Object.keys(S.crv).length",pid)
        assert pg.evaluate("()=>__cnState().c.words.every(w=>vIdx().de[w.w.toLowerCase()]&&S.rvv['de:v|'+w.w.toLowerCase()])"),'palavras na revisão'
    # dicionário mostra de onde veio a palavra
    pg.evaluate("()=>{closeSheet();dictOpen()}");pg.fill('#dict-q','zeitreise');assert 'die Zeitreise' in pg.inner_text('#dict-list')
    # reabrir o app em alemão e ir direto a Lições: sem volumes vazios
    pg.evaluate("()=>{closeSheet();S.lang='de';save();go('home')}");pg.reload();pg.wait_for_timeout(1000);pg.evaluate("()=>go('vol')")
    assert pg.locator('[data-game="serie"]').is_visible() and not pg.locator('[data-pick-vol="2"]').is_visible()
    # o piloto continua com as Cenas na trilha
    assert pg.evaluate("()=>lessonPath().filter(r=>pageInLang(r.page))[0].page.id")=='cena-de-hallo'
    assert not errs,errs;print('t54 ok');b.close()
finally:
    srv.terminate()
