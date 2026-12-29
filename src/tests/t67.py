"""Testa (v1.113): Praticar como tela, «Por assunto», vocabulário em 3 grupos, jogos de livro em Livros, Estatísticas e expressões da leitura.
Uso (na pasta src/):  python3 -I tests/t67.py [pasta para as capturas de tela]"""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'));SH=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8867','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block',device_scale_factor=2 if SH else 1);pg=ctx.new_page();pg.set_default_timeout(5000);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8867/index.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    def shot(n):
        if SH: pg.wait_for_timeout(600);pg.screenshot(path=os.path.join(SH,n+'.png'))
    # instalação nova: sem aviso de mudança
    pg.click('#go-games');assert not pg.is_visible('#lib-moved') and pg.locator('#s-vol #go-lib').count()==0
    # nada para rever: 5 minutos
    pg.click('#go-train');assert pg.is_visible('#s-praticar') and pg.inner_text('#train-now')=='Praticar 5 minutos' and pg.locator('#s-praticar .tile').count()==4
    pg.click('#train-now');assert pg.is_visible('#f5');ev("()=>{closeSheet();go('home')}")
    # com palavras vencidas; a barra e a tela mostram o mesmo número
    ev("()=>{Object.assign(S,{lang:'it',done:{},rvv:{},sk:{}});trlScenes().slice(0,4).forEach(p=>S.done['it:'+p.id]=1);Object.values(VOCAB.it).flat().slice(0,8).forEach(e=>S.rvv['it:v|'+e.w.toLowerCase()]=[1,0,0]);save();localStorage.removeItem('mots-parole-libmv')}")
    pg.reload();pg.wait_for_timeout(900);pg.click('#go-games');assert pg.is_visible('#lib-moved');shot('3-licoes')
    pg.click('#lib-ok');assert not pg.is_visible('#lib-moved');pg.reload();pg.wait_for_timeout(900);pg.click('#go-games');assert not pg.is_visible('#lib-moved')
    pg.click('#go-train');assert pg.inner_text('#train-now')=='Revisar agora' and pg.inner_text('.pr-now .help').startswith(pg.inner_text('#tr-n')+' ') and pg.is_visible('#train-trad');shot('1-praticar')
    pg.click('#train-more');assert pg.locator('#sheet-in .btn').count()==4 and pg.is_disabled('[data-train=r]');shot('2-outro-jeito');pg.click('[data-train=w]')
    pg.click('#s-game [data-back]');assert pg.is_visible('#s-praticar')
    pg.click('#train-short');assert pg.locator('#sheet-in .btn').count()==3;pg.click('#train-night');pg.click('[data-nt]');pg.click('#s-game [data-back]');assert pg.is_visible('#s-praticar')
    pg.click('#train-verbs');assert pg.locator('#sheet-in [data-train]').count()>3;pg.click('#sheet-close')
    # idioma volta para onde foi aberto
    pg.click('#pr-lang');pg.click('[data-pick-lang=en]');assert pg.is_visible('#s-praticar') and 'Inglês' in pg.inner_text('#pr-lang')
    pg.click('#go-games');pg.click('#go-lang');pg.click('[data-pick-lang=it]');assert pg.is_visible('#s-vol')
    # Jogos: sem os 4 de livros, na lista e no filtro
    BG=('citacao','trecho','regra','ouvir')
    pg.click('#go-train');pg.click('#s-praticar [data-pick-vol="1"]')
    ids=ev("()=>[...document.querySelectorAll('#toc [data-id]')].map(b=>b.dataset.id)");assert ids and not [i for i in ids if i.split('-')[0] in BG]
    assert not ev("()=>[...document.querySelectorAll('#f-game option')].map(o=>o.value).filter(v=>BKGAME[v])") and pg.get_attribute('#go-train','aria-current')=='page'
    pg.click('#s-index [data-back]');assert pg.is_visible('#s-praticar')
    # Vocabulário em 3 grupos: nenhuma página some nem se repete
    pg.click('#go-lib');shot('4-por-assunto');pg.click('#s-lib [data-pick-vol="5"]')
    for l in ('fr','it','en','de'):
        ev("l=>{S.lang=l;S.fTheme=S.fGame='all';save();go('index')}",l)
        assert pg.locator('#toc h2.lab').all_text_contents()==['Conhecer','Reconhecer','Escrever'],l
        ids=ev("()=>[...document.querySelectorAll('#toc [data-id]')].map(b=>b.dataset.id)");al=ev("()=>VOLUMES.find(v=>v.id===5).pages.filter(pageShown).map(p=>p.id)")
        assert sorted(ids)==sorted(al),(l,len(ids),len(al))
    assert ev("()=>VOCTYPES.every(t=>VOCGR.filter(g=>g[2].indexOf(t[0])>=0).length===1)")
    ev("()=>{S.lang='it';save();go('index')}");shot('5-vocabulario')
    pg.click('#s-index [data-back]');assert pg.is_visible('#s-lib');pg.click('#s-lib [data-back]');assert pg.is_visible('#s-praticar')
    # Livros: os 4 jogos em cada idioma
    pg.click('#go-books');shot('6-livros')
    for l in ('fr','it','en','de'):
        ev("l=>{S.lang=l;save();go('books')}",l)
        for t in BG:
            pg.click('#books-games');pg.click('[data-bkgame=%s]'%t);n=pg.locator('#toc .toc-row').count();assert n and not pg.is_visible('#fltw') and pg.get_attribute('#go-books','aria-current')=='page',(l,t)
            pg.locator('#toc .toc-row').first.click();pg.wait_for_timeout(80);assert ev("()=>P.type")==t;pg.click('#s-game [data-back]');pg.click('#s-index [data-back]');assert pg.is_visible('#s-books')
    # expressões: cada uma está no trecho, 5 por trecho
    bad=ev("""()=>Object.keys(BOOKREAD).flatMap(b=>BOOKREAD[b].flatMap((r,k)=>{const x=(BOOKEXP[b]||[])[k]||[];
      return x.length!==5?[b+k]:x.filter(e=>!r.segs.some(s=>s.s.toLowerCase().includes(e[0].toLowerCase()))).map(e=>e[0])}))""");assert bad==[],bad
    ev("()=>{closeSheet();S.lang='en';S.cad=[];S.rvv={};S.vol=3;save();startPage('leitura-alice-1')}");pg.wait_for_timeout(200);pg.click('#rd-done')
    assert pg.locator('[data-exp]').count()==5 and pg.is_disabled('#exp-save');pg.locator('[data-exp]').nth(0).check();pg.locator('[data-exp]').nth(2).check();pg.locator('[data-exp]').nth(3).check()
    assert pg.inner_text('#exp-save')=='Guardar 3';shot('7-guardar');pg.click('#exp-save');assert ev("()=>S.cad.length===3&&S.cad.every(c=>c.d>Date.now()&&c.b==='alice')")
    pg.reload();pg.wait_for_timeout(900);assert ev("()=>S.cad.length")==3
    # no dia seguinte: ver, escrever a frase, ouvir
    ev("()=>{S.cad=S.cad.slice(0,1);S.cad[0].d=1;save();go('praticar')}");pg.click('#train-now')
    st=ev("()=>{const c=__ciclo().cur;return [c.f,c.o.length,new Set(c.o).size,c.o[c.a]===c.e.pt]}");assert st==[0,4,4,True],st;shot('8-volta')
    pg.locator('[data-cic-opt]').nth(ev("()=>__ciclo().cur.a")).click();pg.click('#cic-next');assert ev("()=>S.cad[0].s")==1
    ev("()=>{closeSheet();S.cad[0].d=1;save();startReview()}");assert ev("()=>__ciclo().cur.f")==5;pg.click('#cic-hint')
    pg.fill('#cic-in',ev("()=>__ciclo().cur.e.w.toUpperCase()+'.'"));pg.click('#cic-check');assert pg.is_visible('#cic-next') and ev("()=>S.cad[0].s")==2;pg.click('#cic-next')
    ev("()=>{closeSheet();S.cad[0].d=1;save();startReview()}");assert ev("()=>__ciclo().cur.f")==1
    # capítulos: frases do próprio texto, cabem na validação do load
    for bk in ('alice','peter','frank','grimm','sherlock','principe','perrault','racconti','pinocchio','grimmde'):
        r=ev("""async id=>{if(!(window.BOOKTXT||{})[id])await new Promise(k=>{const s=document.createElement('script');s.src='books/'+id+'.js';s.onload=k;document.head.append(s)});
          const L=BOOKTXT[id].map(c=>chapExpr(c.p));return [L.length,L.filter(x=>x.length).length,L.every((x,i)=>x.length<=5&&x.every(e=>e[0].length<=100&&e[1].length<=140&&BOOKTXT[id][i].p.some(q=>q[0].includes(e[0]))))]}""",bk)
        print(bk,r);assert r[2],bk
    # Estatísticas: palavras primeiro, partidas recolhidas
    ev("()=>{closeSheet();S.sk.en={house:[4,0,'casa']};S.plays={en:{cross:2}};save();go('stats')}");assert pg.inner_text('#st-line').startswith('1 palavra dominada')
    assert (lambda h:h.index(next(x for x in h if x.startswith('Palavras dominadas')))<h.index(next(x for x in h if x.startswith('Páginas'))))(pg.locator('#st-body h3').all_text_contents()) and not ev("()=>document.querySelector('#st-body details').open");shot('9-estatisticas')
    # nada passa da borda em 320 px
    pg.set_viewport_size({'width':320,'height':640})
    for s in ('praticar','lib','books','stats','vol'):
        ev("s=>go(s)",s);assert ev("()=>document.documentElement.scrollWidth<=320&&[...document.querySelectorAll('.screen:not([hidden]) .scroll')].every(e=>e.scrollWidth<=e.clientWidth+1)"),s
    print('erros:',errs);assert not errs
    print('OK t67');b.close()
finally: srv.kill()
