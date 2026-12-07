"""Testa (v1.91): auditoria, fase 3 — a Cena volta no «Hoje» dias depois (revisitar), sem botões do Jardim no Treino,
regra única da revisão espaçada (srsNext) e notas antigas carregadas só ao abrir Novidades.
Uso (na pasta src/):  python3 -I tests/t52.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8852','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844});pg=ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8852/index.html');pg.wait_for_timeout(1200)
    # notas antigas fora do app até abrir Novidades
    assert pg.evaluate("()=>!window.NOVIDADES_OLD&&NOVIDADES.length<=10")
    # concluir a cena pela 1ª vez agenda a revisita (4 dias)
    pg.evaluate("()=>{S.lang='fr';S.vol=3;S.done={};S.crv={};S.rvv={};save();startPage('cena-fr-bonjour')}");pg.wait_for_timeout(300)
    pg.evaluate("()=>__cnGo(__cnState().st.length-1)");pg.wait_for_timeout(200);pg.click('#cn-next');pg.wait_for_timeout(300)
    v=pg.evaluate("()=>S.crv['fr:cena-fr-bonjour']")
    assert v and v[1]==0 and v[0]>time.time()*1000+3*86400e3,v
    assert pg.evaluate("()=>todayPlan().kind")!='revisit'
    # vencida: «Hoje» sugere revisitar e abre a cena com o passo de introdução
    pg.evaluate("()=>{closeSheet();S.crv['fr:cena-fr-bonjour'][0]=Date.now()-1000;S.rvv={};save();go('index')}")
    r=pg.evaluate("()=>{const t=todayPlan();return [t.kind,t.ref.page.id,planText(t)]}")
    assert r[0]=='revisit' and r[1]=='cena-fr-bonjour' and 'revisitar' in r[2],r
    pg.evaluate("()=>startToday()");pg.wait_for_timeout(300)
    assert pg.evaluate("()=>P.id==='cena-fr-bonjour'&&__cnState().st[0].k==='rv'"),'passo rv'
    pg.evaluate("()=>__cnGo(__cnState().st.length-1)");pg.wait_for_timeout(200);pg.click('#cn-next');pg.wait_for_timeout(300)
    v=pg.evaluate("()=>S.crv['fr:cena-fr-bonjour']");assert v and v[1]==1,v
    assert 'revisitada' in pg.inner_text('#sheet')
    # 3ª revisita tira a cena da fila
    pg.evaluate("()=>{closeSheet();S.crv['fr:cena-fr-bonjour']=[Date.now()-1,2];save();startToday()}");pg.wait_for_timeout(300)
    pg.evaluate("()=>__cnGo(__cnState().st.length-1)");pg.wait_for_timeout(200);pg.click('#cn-next');pg.wait_for_timeout(300)
    assert pg.evaluate("()=>!S.crv['fr:cena-fr-bonjour']")
    # Treino sem os botões do Jardim
    pg.evaluate("()=>{closeSheet();openTrainMenu()}");pg.wait_for_timeout(200)
    assert pg.locator('#train-garden,#train-garden-t').count()==0
    # regra única: acerto sobe degrau, erro volta (Flor/Fruto 1, outros 2), último degrau sai da fila
    r=pg.evaluate("""()=>{const a=srsNext([0,1,0],true,null),e=srsNext([0,3,2],false,null),f=srsNext([0,RV_STEPS.length-1,0],true,null);
      const o={d:0,s:RV_STEPS.length-1,w:'x',l:'fr'};S.cad=[o];srsCad(o,true);return [a[1],e[1],e[2],f,S.cad.length]}""")
    assert r==[2,1,3,None,0],r
    # Novidades carrega as antigas
    pg.evaluate("()=>{closeSheet();go('news');renderNews()}")
    pg.wait_for_function("()=>!!window.NOVIDADES_OLD&&!document.querySelector('#news-more')",timeout=8000)
    assert 'Versão 1.27.0' in pg.inner_text('#news-list')
    print('erros:',errs);assert not errs
    print('OK t52')
finally: srv.terminate()
