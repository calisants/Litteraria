"""Testa: frase de contexto (passo 2), botão Próximo, negrito no lugar de « », botão Ampliar do jogo.
Uso (na pasta src/):  python3 -I tests/t19.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8776','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8776/index.html');pg.wait_for_timeout(700)
    # 1) cobertura: toda palavra de CATS tem frase (Wikcionário ou Claude)
    miss=pg.evaluate("""()=>{const o={};for(const l of ['fr','it','en']){S.lang=l;o[l]=[];CATS.forEach(c=>VOCAB[l][c[0]].forEach(e=>{if(!ctxFor(e))o[l].push(e.w)}))}return o}""")
    print('sem frase:',miss);assert all(not v for v in miss.values())
    # 2) a palavra aparece uma vez como lacuna e o enunciado não a revela
    for l in ('fr','it','en'):
        r=pg.evaluate("""(l)=>{S.lang=l;let bad=[];CATS.forEach(c=>VOCAB[l][c[0]].forEach(e=>{const it=itemContexto(e);const g=it.q.split('\\n')[1];const re=new RegExp('(^|[^\\\\p{L}\\\\p{N}])'+e.w.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+'(?![\\\\p{L}\\\\p{N}])','iu');if(!/_____/.test(g)||re.test(g))bad.push(e.w)}));return bad}""",l)
        assert not r,(l,r[:10])
    # 3) jogar uma página de contexto (digitando a resposta certa) e usar o Próximo
    pg.evaluate("()=>{S.lang='fr';S.done={};S.sk={};S.vol=5;save();syncPrefs();go('vol');_path=null;startPage('contexto-pessoas-1')}");pg.wait_for_timeout(300)
    n=pg.evaluate("()=>gm.items.length");assert n>=3
    for i in range(n):
        ans=pg.evaluate("()=>gm.items[gm.i].ok[0]")
        pg.fill('#gm-typed',ans);pg.click('#gm-submit');pg.wait_for_timeout(60)
        assert pg.evaluate("()=>gm.solved"),i
        pg.click('#gm-next');pg.wait_for_timeout(60)
    assert pg.is_visible('#sheet-next'),'Próximo deveria aparecer'
    nx=pg.evaluate("()=>nextAfter(P).page.id");print('próxima depois do contexto:',nx)
    pg.click('#sheet-next');pg.wait_for_timeout(300)
    assert pg.evaluate("()=>P.id")==nx and not pg.is_visible('#sheet') and pg.is_visible('#s-game')
    # 4) sem « » na tela; negrito de verdade
    pg.evaluate("()=>{S.lang='fr';startPage('conheca-pessoas-1')}");pg.wait_for_timeout(250)
    h=pg.inner_html('#gstage');t=pg.inner_text('#gstage');assert '«' not in t and '»' not in t,t[:200];assert '<b>' in h
    # 5) Ampliar no jogo: mudar o estado ao tocar
    pg.evaluate("()=>{S.lang='fr';S.vol=1;save();syncPrefs();go('vol');startPage('cross-pessoas-easy')}");pg.wait_for_timeout(300)
    assert pg.is_visible('#zoom-toggle')
    a=pg.evaluate("()=>ZOOM");pg.click('#zoom-toggle');pg.wait_for_timeout(100)
    assert pg.evaluate("()=>ZOOM")!=a
    # 6) desenhos das palavras concretas (Alice): aparecem no «Conheça» e na revelação; palavras sem desenho não mostram nada
    pid=pg.evaluate("()=>{S.lang='en';for(const p of VOLUME5.pages){if(p.type!=='conheca'||!p.cat.startsWith('alice'))continue;S.lang='en';P=p;if(vocWords().some(e=>e.w==='house'))return p.id}return null}")
    print('página com house:',pid);assert pid
    pg.evaluate("(id)=>{S.lang='en';S.vol=5;save();syncPrefs();go('vol');startPage(id)}",pid);pg.wait_for_timeout(250)
    assert pg.evaluate("()=>!!document.querySelector('#gstage .wdraw svg, #gstage .wdraw img')") or pg.evaluate("()=>gm.items[0].draw===''")
    k=pg.evaluate("()=>gm.items.findIndex(i=>i.draw)");print('item com desenho:',k);assert k>=0
    pg.evaluate("(k)=>{gm.i=k;loadGram()}",k);pg.wait_for_timeout(100)
    assert pg.evaluate("()=>!!document.querySelector('#gstage .wdraw svg, #gstage .wdraw img')")
    # passo 3 («sem olhar») esconde o desenho até acertar
    k3=pg.evaluate("()=>gm.items.findIndex(i=>i.drawAfter&&!i.draw)");assert k3>=0
    pg.evaluate("(k)=>{gm.i=k;loadGram()}",k3);pg.wait_for_timeout(100)
    assert not pg.evaluate("()=>!!document.querySelector('#gstage .wdraw svg, #gstage .wdraw img')")
    pg.fill('#gm-typed',pg.evaluate("()=>gm.items[gm.i].ok[0]"));pg.click('#gm-submit');pg.wait_for_timeout(80)
    assert pg.evaluate("()=>!!document.querySelector('#gstage .wdraw svg, #gstage .wdraw img')")
    # 4) jogo da memória: achar todos os pares conclui a página
    pg.evaluate("()=>{S.lang='en';S.done={};S.sk={};S.vol=1;save();syncPrefs();go('vol');startPage('memoria-en-1')}");pg.wait_for_timeout(300)
    n=pg.evaluate("()=>memState().cards.length");print('cartas:',n);assert n>=8
    for w in pg.evaluate("()=>[...new Set(memState().cards.map(c=>c.w))]"):
        ix=pg.evaluate("(w)=>memState().cards.map((c,i)=>c.w===w?i:-1).filter(i=>i>=0)",w)
        for i in ix:pg.click('.mcard[data-i="%d"]'%i);pg.wait_for_timeout(40)
    pg.wait_for_timeout(700)
    assert pg.evaluate("()=>isDone(P)");print('memória concluída')
    # par errado desvira
    pg.evaluate("()=>{closeSheet();startPage('memoria-en-2')}");pg.wait_for_timeout(200)
    a,b2=pg.evaluate("()=>{const c=memState().cards;const i=0;const j=c.findIndex((x,k)=>k>0&&x.w!==c[0].w);return [i,j]}")
    pg.click('.mcard[data-i="%d"]'%a);pg.click('.mcard[data-i="%d"]'%b2);pg.wait_for_timeout(1300)
    assert pg.evaluate("()=>memState().open.length===0&&memState().done.size===0")
    # 5) memória em francês e italiano (palavras com desenho de todos os temas)
    for l in ('fr','it'):
        pg.evaluate("(l)=>{closeSheet();S.lang=l;S.done={};S.vol=1;save();syncPrefs();go('vol');startPage('memoria-'+l+'-1')}",l);pg.wait_for_timeout(250)
        assert pg.evaluate("()=>memState().cards.length")>=8
        for w in pg.evaluate("()=>[...new Set(memState().cards.map(c=>c.w))]"):
            for i in pg.evaluate("(w)=>memState().cards.map((c,i)=>c.w===w?i:-1).filter(i=>i>=0)",w):pg.click('.mcard[data-i="%d"]'%i);pg.wait_for_timeout(30)
        pg.wait_for_timeout(650);assert pg.evaluate("()=>isDone(P)");print('memória',l,'ok')
    n=pg.evaluate("()=>({fr:Object.keys(DRAW.fr).length,it:Object.keys(DRAW.it).length,en:Object.keys(DRAW.en).length})");print('desenhos',n);assert n['fr']>150 and n['it']>120 and n['en']>200
    print('erros:',errs);assert not errs
    b.close()
finally:
  srv.terminate()
print('t19 ok')
