"""Testa o alemão (v1.101, completado na v1.105): escolher o idioma, aviso «em construção», Hoje, gramática dos artigos, der/die/das, conto com tradução,
dicionário, treino, jardim, voz, e que nada disso muda os outros idiomas. Uso (na pasta src/):  python3 -I tests/t53.py"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
shots=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8793','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def shot(pg,n):
    if shots:pg.wait_for_timeout(400);pg.screenshot(path=os.path.join(shots,n+'.png'))
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if shots else 1).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8793/index.html');pg.wait_for_timeout(700)
    # Lições: seletor com Deutsch, aviso e só os volumes que existem
    pg.evaluate("()=>{go('vol')}");pg.wait_for_timeout(200)
    assert not pg.is_visible('#vol-pilot')
    pg.click('#go-lang');pg.click('[data-pick-lang=de]');pg.wait_for_timeout(200)
    assert pg.evaluate("()=>S.lang")=='de' and pg.is_visible('#vol-pilot') and 'sem fonte conferida' in pg.inner_text('#vol-pilot') and 'construção' not in pg.inner_text('#s-vol')
    pg.click('#go-lib');vis=pg.locator('#s-lib [data-pick-vol]:visible').all_inner_texts();print('volumes:',[v.split('\n')[0] for v in vis])
    assert any('Pronúncia' in v for v in vis) and any('Cenas' in v for v in vis) and any('Gramática' in v for v in vis)
    shot(pg,'1-licoes')
    # todos os volumes: nenhuma página de outro idioma aparece; todas as páginas do alemão abrem sem erro
    ids=pg.evaluate("()=>VOLUMES.flatMap(v=>v.pages.filter(pageInLang).map(p=>[v.id,p.id]))");print('páginas do alemão:',len(ids))
    g4=[i for v,i in ids if v==4];assert len(g4)==36 and 'artigos-1' in g4 and not any(i.startswith(('prep2','confusas')) for i in g4),g4
    gp=pg.evaluate("()=>VOLUME.pages.filter(p=>p.id.indexOf('genero-de-')===0).flatMap(p=>p.words)");print('der/die/das:',len(gp));assert 'kaffee' in gp and 'brötchen' in gp and 'topf' in gp
    for v,i in ids:
        pg.evaluate("([v,i])=>{closeSheet();S.vol=v;save();startPage(i)}",[v,i]);pg.wait_for_timeout(25)
        assert not errs,(i,errs)
    # a trilha começa pelas 17 Cenas, com uma página de pronúncia entre elas
    pg.evaluate("()=>{closeSheet();S.done={};S.rvv={};save();go('home')}")
    path=pg.evaluate("()=>lessonPath().filter(r=>pageInLang(r.page)).map(r=>r.page.id)");print('trilha:',path[:5])
    assert len([i for i in path if i.startswith('cena-')])==17 and [i for i in path if i.startswith('cena-')][:3]==['cena-de-hallo','cena-de-imcafe','cena-de-baeckerei'] and path[:2]==['cena-de-hallo','alfabeto-1'],path[:6]
    pg.click('#go-today');pg.wait_for_timeout(300);assert 'Guten Tag!' in pg.inner_text('#gstage');shot(pg,'2-cena-cumprimentos')
    for n,c in ((3,'imcafe'),(4,'baeckerei')):
        pg.evaluate("(c)=>startPage('cena-de-'+c)",c);pg.wait_for_timeout(300);shot(pg,'%d-cena-%s'%(n,c))
    pg.evaluate("()=>__cnGo(1)");pg.wait_for_timeout(200);t=pg.inner_text('#gstage');assert 'das Brötchen' in t and 'die Brezel' in t;shot(pg,'5-palavras')
    # tudo concluído: «Hoje» não quebra
    pg.evaluate("()=>{lessonPath().filter(r=>pageInLang(r.page)).forEach(r=>S.done['de:'+r.page.id]=1);save();go('home')}")
    pl=pg.evaluate("()=>{const t=todayPlan();return t&&t.kind}");print('tudo feito:',pl)
    pg.click('#go-today');pg.wait_for_timeout(300);assert not errs,errs
    # artigos: responde tudo certo
    pg.evaluate("()=>{closeSheet();S.done={};S.vol=4;save();startPage('artigos-1')}");pg.wait_for_timeout(200);shot(pg,'6-artigos')
    n=pg.evaluate("()=>gm.items.length");assert n==6
    assert pg.evaluate("()=>gm.items.every(it=>{const s=it.q.replace('___',it.o[it.a]).replace(/   .*/,'');return it.s===s&&it.k===it.o[it.a]})")
    # der/die/das
    pg.evaluate("()=>{S.vol=1;save();startPage('genero-de-1')}");pg.wait_for_timeout(200)
    assert pg.locator('[data-g]').all_inner_texts()==['der','die','das'];shot(pg,'7-der-die-das')
    # conto: original, literal, natural, toque na palavra
    pg.evaluate("()=>{S.trad='lit';save();go('books')}");pg.click('[data-bk-read="grimmde"]');pg.click('.chb[data-ch="1"]');pg.wait_for_selector('#rdr-pars .rd-line')
    assert pg.locator('#rdr-pars .rd-line').count()==6 and '1857' in pg.inner_text('#rdr-body')
    pg.click('#rdr-pars .rd-tr');assert 'Era uma vez uma pobre piedosa menina' in pg.inner_text('.rd-pt')
    pg.click('#rdr-mode');pg.wait_for_timeout(100);pg.click('#rdr-all');assert 'Era uma vez uma menina pobre' in pg.inner_text('#rdr-pars')
    pg.click('#rdr-pars .rw');assert '=' in pg.inner_text('#rdr-def')
    und=pg.locator('#rdr-pars .rw').all_inner_texts();assert 'Töpfchen' in und and 'Rand' in und,und
    # toda palavra do conto tem tradução ao toque (vocabulário ou glossário)
    miss=pg.evaluate("()=>[...document.querySelectorAll('#rdr-pars .tw')].map(w=>w.textContent.toLowerCase()).filter(w=>!vIdx().de[w]&&!GLOS.de[w])")
    assert not miss,miss
    shot(pg,'8-conto')
    # dicionário
    pg.evaluate("()=>dictOpen()");pg.wait_for_timeout(100);assert pg.inner_text('#dict-title')=='Dicionário de Alemão'
    assert 'undefined' not in pg.text_content('#dict-src')
    for q,w in (('strasse','die Straße'),('brotchen','das Brötchen'),('tschuss','tschüss')):
        pg.fill('#dict-q',q);assert w in pg.inner_text('#dict-list'),q
    # treino, 5 minutos, escrita com ß e trema opcionais
    pg.evaluate("()=>{go('home');openTrainMenu()}");pg.evaluate("()=>document.querySelectorAll('#sheet-in details').forEach(d=>d.open=true)")
    assert 'undefined' not in pg.inner_text('#sheet-in') and pg.locator('.trverbs').count()==1
    pg.click('#train-five');pg.wait_for_timeout(200);assert 'undefined' not in pg.inner_text('#f5')
    assert pg.evaluate("()=>__dictPlain('Straße')===__dictPlain('strasse')&&norm('Straße')==='STRASSE'")
    pg.evaluate("()=>{const c=document.querySelector('#f5-close');if(c)c.click();closeSheet()}")
    pg.evaluate("()=>openTrainMenu()");pg.evaluate("()=>startDrill('w')");pg.wait_for_timeout(200)
    # jardim e revisão sobrevivem ao recarregar
    pg.evaluate("()=>{closeSheet();skRec('Kaffee','café',true);S.rvv['de:v|kaffee']=[99999,1,0];S.done['de:cena-de-hallo']=1;S.crv={'de:cena-de-hallo':[99999,0]};save()}")
    pg.reload();pg.wait_for_timeout(700)
    assert pg.evaluate("()=>S.lang==='de'&&!!S.rvv['de:v|kaffee']&&!!S.crv['de:cena-de-hallo']&&S.done['de:cena-de-hallo']===1&&Object.keys(S.gd).some(k=>k.indexOf('de:')===0)")
    pg.evaluate("()=>go('garden')");pg.wait_for_timeout(200);assert 'undefined' not in pg.inner_text('#s-garden') and 'Kaffee' in pg.inner_text('#s-garden')
    # telas gerais
    for s in ('stats','profile','settings','books','lang','index'):
        pg.evaluate("(s)=>go(s)",s);pg.wait_for_timeout(80);assert 'undefined' not in pg.inner_text('#s-'+s),s
    # largura: nada passa da borda
    for s in ('vol','lang','stats'):
        pg.evaluate("(s)=>go(s)",s);assert pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth"),s
    # volta ao francês: tudo como antes
    pg.evaluate("()=>{go('vol')}");pg.click('#go-lang');pg.click('[data-pick-lang=fr]');assert not pg.is_visible('#vol-pilot');pg.click('#go-lib');assert pg.locator('#s-lib [data-pick-vol]:visible').count()==6
    print('erros:',errs);assert not errs
    b.close();print('t53 ok')
finally: srv.terminate()
