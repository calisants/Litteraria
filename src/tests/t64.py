"""Testa (v1.106.3) a tradução em Estatísticas, as contagens, «1 dia seguido» e os avisos por revisão humana.
Uso (na pasta src/):  python3 -I tests/t64.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8864','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    pg=b.new_context(viewport={'width':390,'height':844},service_workers='block').new_page()
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto('http://localhost:8864/index.html');pg.wait_for_timeout(900)
    # rótulos antigos: a tela mostra a tradução; «scena» continua «cena» de verdade
    pg.evaluate("""()=>{S.lang='it';S.sk.it={stipendio:[0,4,'ciclo'],scena:[0,3,'cena'],giardino:[0,2,'ciclo'],naoexiste:[0,2,'jardim']};
      S.done={'it:som-1':1,'it:qualivro-it-1':1};S.plays={it:{cross:2,cena:3,qualivro:4,genero:1}};go('stats')}""")
    pg.evaluate("()=>document.querySelectorAll('#st-body details').forEach(d=>d.open=true)");t=pg.inner_text('#st-body')
    assert 'salário' in t and 'ciclo' not in t and 'jardim · errou 2x' in t,t
    assert pg.evaluate("()=>[skPt('it','scena'),skPt('it','naoexiste')]")==['cena','']
    n=pg.evaluate("()=>VOLUMES.reduce((n,v)=>n+v.pages.filter(pageInLang).length,0)")
    assert f'1 de {n} páginas concluídas em Italiano. Mais 1 de um jogo que saiu do app.' in t,t
    assert 'Cenas do dia a dia 3' in t and 'Gênero das palavras 1' in t and 'Jogos que saíram do app 4' in t and ': 10' in t,t
    # novas respostas gravam a tradução
    pg.evaluate("()=>{S.sk.it={};S.cad=[];S.rvv={'it:v|stipendio':[1,2,0]};startCiclo()}")
    pg.fill('#cic-in','stipendio');pg.click('#cic-check')
    assert pg.evaluate("()=>S.sk.it.stipendio")==[1,0,'salário'];pg.evaluate("()=>closeSheet()")
    for l in ('it','de'): assert pg.evaluate("l=>{S.lang=l;return vocabSet().size}",l)<4000
    # som: 35 lições na soma dos idiomas
    assert pg.evaluate("()=>['fr','it','en','de'].map(l=>{S.lang=l;return VOLUMES.flatMap(v=>v.pages).filter(p=>p.type==='som'&&pageInLang(p)).length})")==[10,8,8,9]
    # avisos
    pg.evaluate("()=>{S.lang='de';go('vol')}");assert 'Ainda sem revisão humana.' in pg.inner_text('#vol-pilot')
    for l,i in (('it','som-1'),('it','serie-it-baby'),('de','cena-de-hallo')):
        pg.evaluate("([l,i])=>{S.lang=l;S.vol=VOLUMES.find(v=>v.pages.some(p=>p.id===i)).id;startPage(i)}",[l,i]);pg.wait_for_timeout(300)
        if i!='som-1': pg.evaluate("()=>__cnGo(1)")
        else: pg.click('#sm-cv')
        assert 'Ainda sem revisão humana.' in pg.inner_text('#gstage'),i
    pg.evaluate("()=>{S.lang='fr';const i='cena-fr-cafe';S.vol=VOLUMES.find(v=>v.pages.some(p=>p.id===i)).id;startPage(i);__cnGo(1)}")
    assert 'revisão humana' not in pg.inner_text('#gstage')
    h=open(os.path.join(root,'index.html'),encoding='utf-8').read()
    assert '"dia":"dias")+" seguidos' not in h and h.count('dia seguido"')==2
    assert 'skRec(e.w,"ciclo"' not in h and 'skRec(e.w,"jardim"' not in h and 'skRec(w.w,"cena"' not in h
    assert errs==[],errs
    b.close()
  print('t64 ok')
finally: srv.terminate()
