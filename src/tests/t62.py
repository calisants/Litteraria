"""Testa o nível estimado por idioma (v1.108): regra, teto, faixa dupla, telas (Início, Estatísticas, pontos) e a opção de Amigos.
Uso (na pasta src/):  python3 -I tests/t62.py [pasta para capturas]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));out=sys.argv[1] if len(sys.argv)>1 else None
srv=subprocess.Popen(['python3','-m','http.server','8862','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
# monta um progresso: w palavras dominadas (ctx = já usadas em frase), s cenas, g assuntos de gramática, r capítulos
SET="""([l,w,ctx,s,g,r])=>{S.lang=l;S.sk[l]={};Object.keys(S.gd).forEach(k=>{if(k.startsWith(l+':'))delete S.gd[k]});Object.keys(S.done).forEach(k=>{if(k.startsWith(l+':'))delete S.done[k]});S.cap={};
 [...vocabSet()].slice(0,w).forEach(k=>{S.sk[l][k]=[2,0,''];if(ctx)S.gd[l+':'+k.slice(0,40)]=[1,1,8,1,0,1,3]});
 const all=VOLUMES.flatMap(v=>v.pages).filter(pageInLang),d=p=>S.done[l+':'+p.id]=1;
 all.filter(p=>['cena','serie','conversa'].includes(p.type)).slice(0,s).forEach(d);
 const ts=[...new Set(VOLUME4.pages.filter(pageInLang).map(p=>p.type))].slice(0,g);VOLUME4.pages.filter(p=>pageInLang(p)&&ts.includes(p.type)).forEach(d);
 BOOKS.filter(b=>b.lang===l&&BOOKTXT_INFO[b.id]).flatMap(b=>BOOKTXT_INFO[b.id].chs.map(c=>b.id+'-'+c.n)).slice(0,r).forEach(k=>S.cap[k]=1);
 save();const x=cefrOf(l);return [x.code,x.have.w,x.max]}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2 if out else 1,service_workers='block').new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8862/index.html');pg.wait_for_timeout(1000)
    ev=lambda *a:pg.evaluate(SET,list(a))
    # sem progresso: nada no Início e nenhum nível inventado
    assert not pg.is_visible('#gam-chip') and pg.evaluate("()=>[cefrOf('it').code,cefrOf('it').any]")==['<A1',False]
    # peso: 300 palavras só de jogos valem 225; usadas em frase valem 300
    assert ev('it',300,0,0,0,0)[:2]==['<A1',225] and ev('it',300,1,0,0,0)[:2]==['<A1',300]
    # todos os critérios precisam ser cumpridos
    assert ev('it',649,1,5,5,0)[0]=='<A1' and ev('it',650,1,5,5,0)[0]=='A1' and ev('it',1600,1,4,17,30)[0]=='<A1'
    assert ev('it',900,1,7,7,2)[0]=='A1/A2' and ev('it',900,1,7,7,0)[0]=='A1' and ev('it',1250,1,10,10,2)[0]=='A2'
    # teto: com tudo feito, nenhum idioma passa do que o conteúdo permite, nem chega a C1
    for l in ('fr','it','en','de'):
        r=ev(l,9999,1,999,99,999);i=['<A1','A1','A2','B1','B2'].index(r[0].split('/')[0])-1;print(l,'teto:',r);assert i==r[2] and 'C' not in r[0],r
    # mais de 1.500 palavras acertadas não são mais descartadas
    n=pg.evaluate("()=>{S.lang='en';S.sk.en={};const v=[...vocabSet()];v.forEach(w=>skRec(w,'',true));return [Object.keys(S.sk.en).length,v.length]}");assert n[0]==n[1]>1500,n
    # telas
    pg.evaluate("()=>{S.sk={};S.gd={};S.done={};S.cap={}}")
    ev('de',210,1,3,2,0);ev('fr',40,0,2,0,0);ev('it',820,1,8,8,2)
    pg.evaluate("()=>{S.player='Camila';S.motto='parlandoo';S.gam.on=true;save();renderMe();go('home')}")
    assert ' '.join(pg.inner_text('#gam-chip').split())=='1 Italiano ~A1' and 'Nív' not in pg.inner_text('#s-home') and pg.inner_text('#me-motto')=='parlandoo'
    for w in (320,390):
        pg.set_viewport_size({'width':w,'height':844});pg.wait_for_timeout(150)
        assert pg.evaluate("()=>{const e=document.querySelector('#s-home .scroll');return e.scrollWidth-e.clientWidth}")<=1
        assert pg.evaluate("()=>document.querySelector('.me .who').getBoundingClientRect().right<=document.querySelector('#gam-chip').getBoundingClientRect().left")
        if out:pg.screenshot(path=f'{out}/inicio-{w}.png')
    pg.click('#gam-chip');t=pg.inner_text('#sheet').lower();assert 'nível estimado' in t and 'nível 1' not in t and 'pontos' in t;pg.evaluate('()=>closeSheet()')
    pg.evaluate("()=>{S.gam.on=false;save();renderGam()}");assert pg.inner_text('#gam-chip').startswith('Italiano');pg.click('#gam-chip');assert 'Como o app calcula' in pg.inner_text('#sheet')
    pg.evaluate("()=>{closeSheet();go('stats')}");pg.wait_for_timeout(200);t=pg.inner_text('#cefr-box')
    assert 'Para chegar ao A2' in t and 'Não é certificado' in t and 'Francês rumo ao A1' in t and 'Alemão rumo ao A1' in t,t
    if out:pg.screenshot(path=f'{out}/estatisticas.png')
    pg.click('.cefr-d>summary');pg.wait_for_timeout(100);assert '2.400' in pg.inner_text('#cefr-box') and pg.locator('#cefr-box .srcbox a').count()==5
    if out:pg.locator('#cefr-box .cefr-d').screenshot(path=f'{out}/como-calcula.png')
    pg.select_option('#st-lang','de');assert 'rumo ao A1' in pg.inner_text('.cefr-n') and 'Para chegar ao A1' in pg.inner_text('#cefr-box') and 'não tem conteúdo suficiente' not in pg.inner_text('#cefr-box')
    # v1.109: com as 17 Cenas o alemão alcança o A1; o aviso de falta de conteúdo passa a valer para o A2
    assert pg.evaluate("()=>document.querySelector('.cefr-d').open")
    for w in (320,1280):
        pg.set_viewport_size({'width':w,'height':844});pg.wait_for_timeout(100)
        assert pg.evaluate("()=>{const e=document.querySelector('#s-stats .scroll');return e.scrollWidth-e.clientWidth}")<=1,w
    ev('de',9999,1,999,99,999);pg.evaluate("()=>go('stats')");pg.wait_for_timeout(200)
    t=pg.inner_text('#cefr-box');assert 'não tem conteúdo suficiente em alemão para estimar A2' in t,t
    print('erros:',errs);assert not errs
    print('OK t62')
finally: srv.terminate()
