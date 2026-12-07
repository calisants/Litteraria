"""Testa (v1.77): Cruzadas da noite e Só 2 minutos.
Uso (na pasta src/):  python3 -I tests/t46.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8790','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8790/index.html');pg.wait_for_timeout(1200)
    for l in ['fr','it','en']:
        pg.evaluate("(l)=>{S.lang=l;S.done={};S.gam.on=true;S.gam.pts=0;save();go('home');openTrainMenu();document.querySelectorAll('#sheet-in details').forEach(d=>d.open=true)}",l)
        assert pg.locator('#train-night').count()==1 and pg.locator('#train-two').count()==1
        pg.click('#train-night');assert pg.locator('[data-nt]').count()==2
        pg.click('[data-nt=easy]');pg.wait_for_timeout(500)
        assert pg.evaluate("()=>window.__night===true && P.night===true && P.id==='cross-noite'")
        assert pg.evaluate("()=>getComputedStyle(document.documentElement).getPropertyValue('--bg0').trim()")=='#0f1624'
        assert pg.locator('#stage .cc').count()>=8
        # resolve tudo: sem pontos, sem lição concluída, tela calma no fim
        pg.evaluate("()=>{cw.order.forEach(e=>e.cells.forEach(x=>{const k=kk(x);cw.vals[k]=cw.p.sol[k];}));paintCross();checkDone();}");pg.wait_for_timeout(700)
        assert 'Pronto por hoje' in pg.inner_text('#sheet-title'),pg.inner_text('#sheet-title')
        assert pg.evaluate("()=>S.gam.pts")==0 and pg.evaluate("()=>Object.keys(S.done).filter(k=>k.indexOf('noite')>=0).length")==0
        pg.click('#nt-more');pg.wait_for_timeout(500);assert pg.locator('#stage .cc').count()>=8
        pg.evaluate("()=>go('home')")
        assert pg.evaluate("()=>window.__night===false")
        assert pg.evaluate("()=>getComputedStyle(document.documentElement).getPropertyValue('--bg0').trim()")!='#0f1624'
    # Só 2 minutos: 3 passos
    pg.evaluate("()=>{S.lang='fr';S.done={};save();go('home');openTrainMenu();document.querySelectorAll('#sheet-in details').forEach(d=>d.open=true)}")
    pg.click('#train-two');pg.wait_for_timeout(300)
    assert pg.evaluate("()=>__f5State().st.length")==3,pg.evaluate("()=>__f5State().st.length")
    print('erros:',errs);assert not errs
    print('OK t46');b.close()
finally: srv.kill()
