"""Testa o layout novo (v1.102): barra de baixo, cartão do dia com a Cena, galeria das Cenas, «Ver todas» e menu lateral no computador.
Uso (na pasta src/):  python3 -I tests/t54.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8854','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def nova(w,h):
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('http://localhost:8854/index.html');pg.wait_for_timeout(1000);return pg
    pg=nova(390,844)
    # Início: a Cena de hoje com ilustração e só os atalhos que não estão na barra
    assert 'img/cenas/' in pg.get_attribute('#today-img','src') and pg.inner_text('#today-go')=='Começar' and not pg.locator('#go-next').count()
    assert pg.locator('#tabs .tab:visible').count()==5 and pg.locator('#s-home .fold .mrow:visible').count()==3
    assert pg.evaluate("()=>[...document.images].filter(i=>i.complete&&!i.naturalWidth).length")==0,'imagem quebrada'
    # barra: marca a tela atual, some na lição e volta depois
    for i,s in (('#go-games','vol'),('#go-train','praticar'),('#go-garden','garden'),('#go-books','books'),('#go-home','home')):
        pg.click(i);assert pg.is_visible('#s-'+s) and pg.get_attribute(i,'aria-current')=='page' and pg.locator('#tabs [aria-current]').count()==1,s
    # galeria das Cenas
    pg.click('#go-games');pg.click('#go-train');pg.click('#go-lib');pg.click('[data-game="cena"]');n=pg.evaluate("()=>VOLUME3.pages.filter(x=>x.type==='cena'&&pageInLang(x)).length")
    assert pg.locator('.cn-gc').count()==n and pg.locator('.cn-gc.next').count()==1
    pg.locator('.cn-gc').nth(1).click();pg.wait_for_timeout(200);assert pg.is_visible('#s-game') and not pg.is_visible('#tabs')
    pg.click('#s-game [data-back]');assert pg.is_visible('.cn-gal') and pg.is_visible('#tabs')
    # listas longas: poucos itens e «Ver todas»
    pg.evaluate("()=>{S.vol=5;S.fGame='conheca';S.fTheme='all';save();go('index')}")
    tot=pg.locator('.toc-row').count();assert tot>14 and pg.locator('.toc-row:visible').count()==12
    pg.click('.toc-more');assert pg.locator('.toc-row:visible').count()==tot and pg.locator('.toc-more').count()==0
    # nada passa da largura da tela
    for w in (320,390,768):
        pg.set_viewport_size({'width':w,'height':800})
        for s in ('home','vol','etapa','lib','index','books','garden','stats','settings','profile'):
            pg.evaluate("s=>go(s)",s);pg.wait_for_timeout(60)
            r=pg.evaluate("s=>{const e=document.querySelector('#s-'+s+' .scroll');return e.scrollWidth-e.clientWidth}",s);assert r<=1,(w,s,r)
    # computador: menu lateral em grupos, sem repetir os atalhos no Início
    pc=nova(1280,800)
    assert pc.locator('#tabs .tab:visible').count()==10 and pc.locator('.side-h:visible').all_inner_texts()==['Estudar','Explorar','Você']
    assert not pc.is_visible('#s-home .fold')
    for t in ('dict','stats','profile','settings'):
        pc.click('[data-side=%s]'%t);assert pc.is_visible('#s-'+t) and pc.get_attribute('[data-side=%s]'%t,'aria-current')=='page',t
    pc.click('[data-side=friends]');assert pc.is_visible('#sheet');pc.click('#sheet-close')
    pc.click('#go-train');assert pc.is_visible('#s-praticar')
    print('erros:',errs);assert not errs
    print('OK t54')
finally: srv.terminate()
