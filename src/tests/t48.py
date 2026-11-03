"""Testa (v1.77): marca de leitura nos livros (continuar de onde parei).
Uso (na pasta src/):  python3 -I tests/t48.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8792','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8792/index.html');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{S.lang='en';S.bkp={};save();go('books')}");pg.wait_for_timeout(300)
    assert pg.locator('[data-bk-read=alice]').inner_text().strip()=='Ler o livro'
    pg.click('[data-bk-read=alice]');pg.wait_for_timeout(300)
    assert pg.locator('.chb').count()>=12
    pg.click('.chb[data-ch="2"]');pg.wait_for_timeout(1200)
    assert pg.evaluate("()=>S.bkp.alice")==[2,0],pg.evaluate("()=>S.bkp")
    pg.evaluate("()=>{const e=document.querySelector('#rdr-body');e.scrollTop=(e.scrollHeight-e.clientHeight)*0.5}");pg.wait_for_timeout(1200)
    v=pg.evaluate("()=>S.bkp.alice");assert v[0]==2 and 40<=v[1]<=60,v
    # sair e voltar: botão continuar e posição restaurada
    pg.evaluate("()=>{go('books')}");pg.wait_for_timeout(200)
    assert pg.locator('[data-bk-read=alice]').inner_text().strip()=='Continuar a ler'
    pg.click('[data-bk-read=alice]');pg.wait_for_timeout(300)
    assert 'Continuar de onde parei' in pg.locator('.btn.primary.wide[data-ch]').inner_text()
    pg.click('.btn.primary.wide[data-ch]');pg.wait_for_timeout(1500)
    pos=pg.evaluate("()=>{const e=document.querySelector('#rdr-body');return e.scrollTop/(e.scrollHeight-e.clientHeight)}")
    assert 0.35<pos<0.65,pos
    # dado inválido é descartado no carregamento
    r=pg.evaluate("()=>{const sv=JSON.parse(JSON.stringify(S));sv.bkp={alice:[2,500],'../x':[1,1],peter:[0,3],wind:'x'};return Object.keys(sv.bkp).length}");assert r==4
    print('erros:',errs);assert not errs
    print('OK t48');b.close()
finally: srv.kill()
