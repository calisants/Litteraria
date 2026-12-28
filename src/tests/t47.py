"""Testa (v1.77): hora de dormir nos lembretes e sequência com dia de descanso.
Uso (na pasta src/):  python3 -I tests/t47.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8791','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8791/index.html');pg.wait_for_timeout(1200)
    # sequência: hoje, anteontem e 3 dias atrás estudados; ontem em branco = descanso
    pg.evaluate("""()=>{const d=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-n);return dstr(x)};
      S.gam.on=true;S.gam.days=[d(0),d(2),d(3)];S.gam.rest=true;S.gam.hide=false;save();}""") if False else None
    r=pg.evaluate("""()=>{const f=n=>{const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
      S.gam.on=true;S.gam.days=[f(0),f(2),f(3)];S.gam.rest=true;const a=gamStreak();
      S.gam.rest=false;const c=gamStreak();
      S.gam.rest=true;S.gam.days=[f(0),f(3)];const e=gamStreak();
      return [a,c,e]}""")
    assert r[0]['n']==3 and r[0]['rest']==1,r
    assert r[1]['n']==1,r
    assert r[2]['n']==1,r   # dois dias em branco quebram
    # esconder a sequência
    pg.evaluate("()=>{S.gam.on=true;S.gam.hide=true;save();go('home');renderGam()}")
    assert 'Nív' not in pg.inner_text('#gam-chip') and pg.locator('#gam-chip svg').count()==1   # sem dados de nível: só os pontos
    pg.evaluate("()=>{S.gam.hide=false;renderGam()}");assert pg.locator('#gam-chip svg').count()==1 and pg.inner_text('#gam-chip').strip()=='1'
    pg.evaluate("()=>openGam()");assert pg.locator('#gam-rest').count()==1 and pg.locator('#gam-hide').count()==1
    pg.click('#gam-hide');assert pg.evaluate("()=>S.gam.hide")==True
    pg.evaluate("()=>closeSheet()")
    # hora de dormir: horas de madrugada e perto de dormir ficam desabilitadas
    pg.evaluate("()=>{S.rm.on=true;S.rm.q=22;S.rm.h=21;save();go('settings');document.querySelectorAll('details').forEach(d=>d.open=true);syncRm()}")
    assert pg.evaluate("()=>S.rm.h")==19,pg.evaluate("()=>S.rm.h")
    dis=pg.evaluate("()=>[...document.querySelectorAll('#rm-hour option')].filter(o=>o.disabled).map(o=>+o.value)")
    assert 3 in dis and 21 in dis and 20 not in dis and 7 not in dis,dis
    pg.select_option('#rm-q','20');assert pg.evaluate("()=>S.rm.q")==20 and pg.evaluate("()=>S.rm.h")<=18
    print('erros:',errs);assert not errs
    print('OK t47');b.close()
finally: srv.kill()
