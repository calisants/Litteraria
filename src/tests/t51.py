"""Testa (v1.89): auditoria, fase 1 — trilha sem repetir os temas das Cenas, retomar a Cena, Cenas no topo de Lições, topo enxuto.
Uso (na pasta src/):  python3 -I tests/t51.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8851','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844});pg=ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8851/index.html');pg.wait_for_timeout(1200)
    for LG in ['fr','it','en']:
      # todas as cenas feitas: «Hoje» não volta para os temas que as cenas cobrem
      r=pg.evaluate("""(l)=>{S.lang=l;S.done={};S.sk={};S.rvv={};S.sq=0;
        VOLUME3.pages.filter(p=>p.type==='cena'&&p.langs[0]===l).forEach(p=>{S.done[l+':'+p.id]=1});save();
        const cov=sceneCats(),n=nextNewPage();
        const bad=lessonPath().filter(eligible).filter(x=>cov.has(x.page.cat||x.page.main||'')&&(x.voc||isGameRef(x)));
        return {n:n&&n.page.id,cat:n&&(n.page.cat||n.page.main),bad:bad.length,cov:[...cov]}}""",LG)
      assert r['n'] and r['bad']==0 and r['cat'] not in r['cov'],(LG,r)
      assert 'saudacoes' in r['cov'],r
      # quem abre uma lição do tema por conta própria segue o tema no «Próximo»
      nx=pg.evaluate("(l)=>{const p=VOLUME5.pages.find(x=>x.id==='conheca-saudacoes-1');S.done[l+':conheca-saudacoes-1']=1;const r=nextAfter(p);return r&&(r.page.cat||r.page.main)}",LG)
      assert nx=='saudacoes',(LG,nx)
    # tela Lições: Cenas no topo, abre a lista só de cenas
    pg.evaluate("()=>{S.lang='fr';S.cat=true;save();go('vol')}");pg.wait_for_timeout(200)
    t=pg.inner_text('#s-vol');assert 'Cenas do dia a dia' in t and 'Siga a ordem' not in t
    pg.click('[data-game="cena"]');pg.wait_for_timeout(300)
    assert pg.evaluate("()=>S.vol===3&&S.fGame==='cena'")
    rows=pg.locator('.toc-row').all_inner_texts();assert rows and all('#' not in x.split('\n')[0] for x in rows),rows[:3]
    # topo enxuto: título é o nome da cena, sem «Cena #», e «Recomeçar» escondido até o fim
    pg.evaluate("()=>{S.vol=3;S.done={};save();startPage('cena-fr-restaurant')}");pg.wait_for_timeout(300)
    assert pg.inner_text('#g-title')=='No restaurante',pg.inner_text('#g-title')
    assert not pg.is_visible('#g-new')
    assert 'Passo 1 de' in pg.inner_text('#gstage')
    # retomar: avança 3 passos, recarrega (simula o Android descartar a página) e volta no mesmo passo
    pg.click('#cn-next');pg.wait_for_timeout(120)
    pg.evaluate("()=>{const c=__cnState();__cnGo(c.st.findIndex(s=>s.k==='frases'))}");pg.wait_for_timeout(120)
    i0=pg.evaluate("()=>__cnState().i");pg.evaluate("()=>document.dispatchEvent(new Event('freeze'))");pg.wait_for_timeout(200)
    pg.reload();pg.wait_for_timeout(1500)
    assert pg.evaluate("()=>P&&P.type==='cena'&&__cnState().i")==i0,'retomar a cena no passo'
    # outra página mostra «Recomeçar» de novo
    pg.evaluate("()=>{S.vol=1;startPage(VOLUME.pages.find(p=>p.type==='odd').id)}");pg.wait_for_timeout(300)
    assert pg.is_visible('#g-new')
    # imagem da cena com altura reservada (sem a imagem, os números não se amontoam)
    pg.evaluate("()=>{S.vol=3;startPage('cena-it-bar')}");pg.wait_for_timeout(300)
    ar=pg.evaluate("()=>getComputedStyle(document.querySelector('.cn-pic img')).aspectRatio");assert '3' in ar,ar
    print('ok t51 errs',errs);assert not errs,errs
    b.close()
finally:
    srv.terminate()
