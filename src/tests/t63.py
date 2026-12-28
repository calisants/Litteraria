"""Testa a Trilha da Cena (v1.109): 5 passos, cartão da Cena no Início com a revisão em linha menor, catálogo recolhido,
volumes com função e próximo passo, filtros («Atividade») e objetivo curto em Treino e Estatísticas.
Uso (na pasta src/):  python3 -I tests/t63.py"""
import subprocess,time,os
from playwright.sync_api import sync_playwright
root=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
srv=subprocess.Popen(['python3','-m','http.server','8863','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def faz(pg):
    """responde tudo o que aparecer até o fim da página da Cena"""
    for _ in range(80):
        if pg.is_visible('#sheet'):return
        pg.evaluate("""()=>{const c=__cnState(),s=c.st[c.i],q=x=>document.querySelector(x);
          if(s.k==='dlg'&&q('#cn-dskip')){q('#cn-dskip').click();return;}
          if(s.k==='ex'&&c.ex[s.i].ok===null){const r=c.ex[s.i];
            if(r.opts)q('[data-cn="'+r.ans+'"]').click();
            else if(r.tk){r.pick=[];const u=r.tk.slice();r.e.s.split(' ').forEach(t=>{const i=u.indexOf(t);u[i]=null;r.pick.push(i)});__cnGo(c.i);q('#cn-check').click();}
            else{const i=q('#cn-win');i.value=r.e.w.w;i.dispatchEvent(new Event('input',{bubbles:true}));q('#cn-wok').click();}return;}
          q('#cn-next').click();}""")
    raise AssertionError('não chegou ao fim')
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8863/index.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate
    for l in ('fr','it','en','de'):
        ev("l=>{Object.assign(S,{lang:l,done:{},trl:{},rvv:{},rv:{},sk:{},crv:{},dtd:null,sq:0});save();go('home')}",l)
        # 1 e 2: a própria Cena
        assert ev("()=>studyPlan().kind")=='scene' and not pg.is_visible('#go-review')
        k=ev("()=>trlActive().id")
        pg.click('#go-today');ev("()=>{const c=__cnState();__cnGo(c.st.findIndex(x=>x.k==='frases')-1)}");
        ev("()=>{const c=__cnState();if(c.st[c.i].k==='ex')c.ex[c.st[c.i].i].ok=true;__cnGo(c.i)}");pg.click('#cn-next')
        assert ev("()=>S.trl[S.lang+':'+P.id][0]")==1,l
        # saiu no meio: volta direto nas frases
        ev("()=>go('home')");assert 'passo 2 de 5' in pg.inner_text('#today-sub')
        pg.click('#go-today');assert ev("()=>__cnState().st[0].k")=='frases'
        faz(pg);assert ev("k=>S.trl[S.lang+':'+k][0]===3&&!!S.done[S.lang+':'+k]",k),l
        # 3: «Próximo» leva a ouvir e escrever
        assert pg.is_visible('#sheet-next');n0=ev("()=>Object.keys(S.done).length");pg.click('#sheet-next')
        assert ev("()=>__cnState().part")=='ouvir'
        ids=ev("()=>__cnState().ex.map(r=>r.id[0])");assert ids==sorted(ids) and set(ids)=={'o','w'},ids
        faz(pg);assert ev("k=>S.trl[S.lang+':'+k][0]",k)==7 and ev("()=>Object.keys(S.done).length")==n0
        # 4: leitura do tema da Cena
        pg.click('#sheet-next');assert ev("()=>P.type==='jardim'&&trlPending().themes.includes(P.tema)"),l
        ev("()=>{markDone();closeSheet()}");assert ev("k=>S.trl[S.lang+':'+k][0]",k)==15 and ev("()=>!trlPending()")
        # 5: rega: não segura a próxima Cena e conta quando as palavras vencidas da Cena foram revistas
        ev("()=>go('home')");assert ev("()=>studyPlan().kind")=='scene' and ev("()=>trlActive().id")!=k
        ev("k=>{Object.keys(S.rvv).forEach(x=>S.rvv[x][0]=1);const p=VOLUME3.pages.find(x=>x.id===k);window.__p=p;}",k)
        assert ev("()=>trlWater(__p).due")>0
        ev("()=>{Object.keys(S.rvv).forEach((x,i)=>{if(i)delete S.rvv[x]});startCiclo(new Set(trlData(__p).words.map(w=>S.lang+':v|'+w.w.toLowerCase())))}")
        ev("()=>{const c=__ciclo().cur,o=document.querySelector('[data-cic-opt=\"'+c.a+'\"]');if(o)o.click();else{document.querySelector('#cic-in').value=c.e.w;document.querySelector('#cic-check').click()}}")
        assert ev("k=>S.trl[S.lang+':'+k][0]",k)==31,l
        ev("()=>closeSheet()")
    # progresso antigo: Cena feita sem registro não vira pendência; refazê-la também não
    ev("()=>{Object.assign(S,{lang:'it',trl:{},rvv:{},crv:{}});trlScenes().slice(0,3).forEach(p=>S.done['it:'+p.id]=1);save();go('home')}")
    assert ev("()=>!trlPending()&&studyPlan().scene===trlScenes()[3]")
    ev("()=>trlMark(trlScenes()[0],3)");assert ev("()=>!trlPending()")
    # Início: revisão em linha menor, 4 próximas cenas com legendas da mesma altura
    ev("()=>{const w=Object.values(VOCAB.it).flat().slice(0,30);w.forEach(e=>S.rvv['it:v|'+e.w.toLowerCase()]=[1,0,1]);S.sk.it={stipendio:[1,4,'x']};save();go('home')}")
    assert pg.inner_text('#rv-t').startswith('Revisão curta: 10 de ') and pg.is_visible('#go-review') and pg.locator('.nx').count()==4
    assert len(set(ev("()=>[...document.querySelectorAll('.nx b')].map(x=>x.offsetHeight)")))==1
    pg.click('#go-review');assert pg.inner_text('#sheet-title')=='Ciclo da palavra';pg.click('#sheet-close')
    # Treino e Estatísticas: objetivo curto
    pg.click('#go-train');assert 'stipendio' in pg.inner_text('.trgoal') and 'Cena' in pg.inner_text('.trgoal')
    pg.click('#sheet [data-goal-go]');assert ev("()=>P.type==='treino'&&gm.items.length===1")
    ev("()=>go('stats')");assert 'Foco sugerido'.lower() in pg.inner_text('#st-next').lower() and 'stipendio' in pg.inner_text('#st-next')
    pg.click('#st-next [data-goal-go=scene]');assert ev("()=>P.type")=='cena'
    # pular: a Cena sai da vez
    ev("()=>{trlMark(P,3);S.done['it:'+P.id]=1;save();window.__p=P;go('vol')}");assert pg.locator('.trl-l li').count()==5
    pg.click('[data-trl=skip]');assert ev("()=>trlActive()!==__p")
    # catálogo recolhido e lembrado; volume com função e próximo passo; filtros
    assert not pg.is_visible('[data-pick-vol="5"]');pg.click('#vol-cat summary');pg.wait_for_timeout(100);assert pg.locator('.vols .tile:visible').count()==5
    pg.reload();pg.wait_for_timeout(1000);ev("()=>go('vol')");assert pg.is_visible('[data-pick-vol="5"]') and ev("()=>Object.keys(S.trl).length")>0
    for v in (1,2,3,4,5):
        ev("v=>{S.fTheme=S.fGame=S.fLevel='all';S.vol=v;go('index')}",v)
        assert 'Para que serve' in pg.inner_text('#vol-head') and pg.is_visible('#vol-head [data-id]') and not ev("()=>document.querySelector('#fltw').open"),v
    ev("()=>{S.vol=5;go('index')}");pg.click('#flt-sum');assert 'Atividade' in pg.inner_text('#filters') and 'Jogo' not in pg.inner_text('#filters')
    pg.select_option('#f-theme','casa');assert pg.inner_text('#flt-sum')=='Filtro: Casa' and not pg.is_visible('#vol-head')
    ev("()=>go('index')");assert ev("()=>document.querySelector('#fltw').open")
    pg.click('#flt-clear');assert pg.is_visible('#vol-head')
    # nada passa da largura
    for w in (320,390,768,1280):
        pg.set_viewport_size({'width':w,'height':800})
        for s in ('home','vol','index','stats'):
            ev("s=>go(s)",s);pg.wait_for_timeout(60);r=ev("s=>{const e=document.querySelector('#s-'+s+' .scroll');return e.scrollWidth-e.clientWidth}",s);assert r<=1,(w,s,r)
    # Frase do dia continua fora
    assert ev("()=>!document.querySelector('#qod')")
    print('erros:',errs);assert not errs
    print('OK t63')
finally: srv.terminate()
